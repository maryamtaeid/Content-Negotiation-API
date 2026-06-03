function notFoundHandler(req, res) {
  res.status(404).json({
    error: "Not Found",
    message: "The requested endpoint does not exist"
  });
}

function errorHandler(err, req, res, next) {
  console.error(err);

  res.status(err.status || 500).json({
    error: err.name || "Internal Server Error",
    message: err.message || "Something went wrong"
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};