# ZyvenStudio

Upload plugin `.jar` files (or any file) into projects, download them, and delete files or whole projects.

## Deploy on Vercel
1. Push this folder to GitHub and import it in Vercel (or run `npx vercel`).
2. In the Vercel dashboard: **Storage → Create → Blob**, connect it to the project. This adds `BLOB_READ_WRITE_TOKEN` automatically.
3. **Settings → Environment Variables**: add `ADMIN_PASSWORD` with a password of your choice.
4. Redeploy. Enter that password at the top of the site to upload or delete.

Files are public by URL (so plugins can be downloaded); only people with the password can upload or delete.
