const productService = require("../services/productService");

function getProducts(req, res) {
  const products = productService.getAllProducts();

  res.status(200).json(products);
}

module.exports = {
  getProducts
};