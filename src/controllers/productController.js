const productService = require("../services/productService");
const { formatProductsAsCsv } = require("../utils/csvFormatter");
const { formatProductsAsHtml } = require("../utils/htmlFormatter");
const { formatProductsAsXml } = require("../utils/xmlFormatter");

const supportedFormats = [
  "application/json",
  "text/csv",
  "text/html",
  "application/xml"
];

function getProducts(req, res) {
  const products = productService.getAllProducts();

  const acceptedType = req.accepts(supportedFormats);

  res.set("Vary", "Accept");

  if (!acceptedType) {
    return res.status(406).json({
      error: "Not Acceptable",
      message: "Requested response format is not supported.",
      supportedFormats
    });
  }

  if (acceptedType === "text/csv") {
    res.type("text/csv");
    return res.status(200).send(formatProductsAsCsv(products));
  }

  if (acceptedType === "text/html") {
    res.type("text/html");
    return res.status(200).send(formatProductsAsHtml(products));
  }

  if (acceptedType === "application/xml") {
    res.type("application/xml");
    return res.status(200).send(formatProductsAsXml(products));
  }

  return res.status(200).json(products);
}

module.exports = {
  getProducts
};