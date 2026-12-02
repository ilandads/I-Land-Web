import crypto from "node:crypto";

const sessionHours = 8;
const configured = () => Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET);
const equal = (left, right) => {
  const a = Buffer.from(String(left));
  const b = Buffer.from(String(right));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};
const signature = (value) => crypto.createHmac("sha256", process.env.ADMIN_SESSION_SECRET).update(value).digest("base64url");

export function loginAdmin(req, res) {
  if (!configured()) return res.status(503).json({ error: "Admin login is not configured." });
  const { username, password } = req.body;
  if (!equal(username, process.env.ADMIN_USERNAME) || !equal(password, process.env.ADMIN_PASSWORD)) {
    return res.status(401).json({ error: "Incorrect username or password." });
  }
  const payload = Buffer.from(JSON.stringify({ username, expiresAt: Date.now() + sessionHours * 60 * 60 * 1000 })).toString("base64url");
  res.json({ token: `${payload}.${signature(payload)}`, username });
}

export function requireAdmin(req, res, next) {
  if (!configured()) return res.status(503).json({ error: "Admin login is not configured." });
  const token = req.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return res.status(401).json({ error: "Please sign in to access the admin panel." });
  const [payload, tokenSignature] = token.split(".");
  if (!payload || !tokenSignature || !equal(tokenSignature, signature(payload))) return res.status(401).json({ error: "Your admin session is invalid." });
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (session.username !== process.env.ADMIN_USERNAME || session.expiresAt <= Date.now()) throw new Error("Expired session");
    req.admin = session;
    next();
  } catch {
    res.status(401).json({ error: "Your admin session has expired. Please sign in again." });
  }
}
