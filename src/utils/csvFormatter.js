function formatProductsAsCsv(products) {
  const header = "id,name,category,price";

  const rows = products.map((product) => {
    return `${product.id},${product.name},${product.category},${product.price}`;
  });

  return [header, ...rows].join("\n");
}

module.exports = {
  formatProductsAsCsv
};