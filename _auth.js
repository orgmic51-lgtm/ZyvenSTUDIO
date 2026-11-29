export function isAdmin(pw) {
  return !!process.env.ADMIN_PASSWORD && pw === process.env.ADMIN_PASSWORD;
}
export function cleanName(s = "") {
  return String(s).trim().replace(/[^a-zA-Z0-9 _.-]/g, "").replace(/\s+/g, "-").slice(0, 60);
}
