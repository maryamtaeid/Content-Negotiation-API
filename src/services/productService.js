const products = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 999
  },
  {
    id: 2,
    name: "Book",
    category: "Education",
    price: 29
  },
  {
    id: 3,
    name: "Headphones",
    category: "Electronics",
    price: 79
  },
  {
    id: 4,
    name: "Coffee Mug",
    category: "Kitchen",
    price: 12
  }
];

function getAllProducts() {
  return products;
}

module.exports = {
  getAllProducts
};