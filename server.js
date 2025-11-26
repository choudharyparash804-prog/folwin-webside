const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Sample product data
const products = [
  {
    id: 1,
    name: "Folwin LCD Mobile Display for Infinix S5 Pro",
    brand: "Infinix",
    model: "S5 Pro",
    price: 1259,
    originalPrice: 2599,
    discount: "52% off",
    rating: 3.8,
    reviews: 45,
    image: "https://cdn.beebom.com/mobile/apple-iphone-17-pro-max-front-back-1.png",
    category: "Mobile Displays"
  },
  {
    id: 2,
    name: "Folwin LCD Mobile Display for Samsung Galaxy S23",
    brand: "Samsung",
    model: "Galaxy S23",
    price: 1500,
    originalPrice: 3000,
    discount: "50% off",
    rating: 4.2,
    reviews: 120,
    image: "https://cdn.beebom.com/mobile/apple-iphone-17-pro-max-front-back-1.png",
    category: "Mobile Displays"
  },
  {
    id: 3,
    name: "Folwin Touchscreen for iPhone 14",
    brand: "Apple",
    model: "iPhone 14",
    price: 2000,
    originalPrice: 4000,
    discount: "50% off",
    rating: 4.5,
    reviews: 89,
    image: "https://cdn.beebom.com/mobile/apple-iphone-17-pro-max-front-back-1.png",
    category: "Touchscreen"
  },
  // Add more products as needed
];

// API endpoint to get products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// API endpoint to search products by model name
app.get('/api/products/search', (req, res) => {
  const query = req.query.q ? req.query.q.toLowerCase() : '';
  const filteredProducts = products.filter(product =>
    product.model.toLowerCase().includes(query) ||
    product.name.toLowerCase().includes(query)
  );
  res.json(filteredProducts);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
