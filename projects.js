import { list, del } from "@vercel/blob";
import { isAdmin, cleanName } from "./_auth.js";

async function listAll(prefix) {
  let blobs = [], cursor;
  do {
    const r = await list({ prefix, cursor, limit: 1000 });
    blobs.push(...r.blobs);
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return blobs;
}

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const blobs = await listAll("projects/");
      const projects = {};
      for (const b of blobs) {
        const [, name, ...rest] = b.pathname.split("/");
        const file = rest.join("/");
        if (!name) continue;
        projects[name] ||= [];
        if (file && file !== ".keep")
          projects[name].push({ name: file, url: b.url, size: b.size, uploadedAt: b.uploadedAt });
      }
      return res.status(200).json({ projects });
    }

    if (req.method === "DELETE") {
      const { password, project, fileUrl } = req.body || {};
      if (!isAdmin(password)) return res.status(401).json({ error: "Wrong password" });
      if (fileUrl) {
        await del(fileUrl);
      } else {
        const name = cleanName(project);
        if (!name) return res.status(400).json({ error: "Missing project" });
        const blobs = await listAll(`projects/${name}/`);
        if (blobs.length) await del(blobs.map((b) => b.url));
      }
      return res.status(200).json({ ok: true });
    }

    res.status(405).json({ error: "Method not allowed" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
