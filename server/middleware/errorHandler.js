export async function notFound(req, res) {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
}
export async function errorHandler(err, req, res,next) {
  console.error(err);
  res.status(500).json({ message: err.message || "Server error" });
}
