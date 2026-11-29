import { handleUpload } from "@vercel/blob/client";
import { isAdmin } from "./_auth.js";

export default async function handler(req, res) {
  try {
    const json = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        if (!isAdmin(clientPayload)) throw new Error("Wrong password");
        if (!pathname.startsWith("projects/")) throw new Error("Invalid path");
        return { addRandomSuffix: false, allowOverwrite: true };
      },
      onUploadCompleted: async () => {},
    });
    res.status(200).json(json);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
