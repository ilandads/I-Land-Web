export function notFound(_req, res) { res.status(404).json({ error: "API route not found." }); }
export function errorHandler(error, _req, res, _next) {
  console.error(error);
  res.status(error.status || 500).json({ error: error.message || "An unexpected server error occurred." });
}
