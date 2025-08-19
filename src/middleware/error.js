export function notFound(_, res, __) {
  return res.status(404).json({ error: "Not Found" });
}

export function errorHandler(err, req, res, __) {
  console.error("❌", err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Server Error" });
}
