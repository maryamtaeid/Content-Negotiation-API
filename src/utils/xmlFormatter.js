function formatProductsAsXml(products) {
  const items = products
    .map((product) => {
      return `
        <product>
          <id>${product.id}</id>
          <name>${product.name}</name>
          <category>${product.category}</category>
          <price>${product.price}</price>
        </product>
      `;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<products>
  ${items}
</products>`;
}

module.exports = {
  formatProductsAsXml
};