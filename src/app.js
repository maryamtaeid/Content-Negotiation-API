const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const productRoutes = require("./routes/productRoutes");
const {
  notFoundHandler,
  errorHandler
} = require("./middleware/errorHandler");

const swaggerDocument = YAML.load("./src/docs/openapi.yaml");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Content Negotiation API"
  });
});

app.get("/api/v1/status", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Content Negotiation API is running"
  });
});

app.use("/api/v1/products", productRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;