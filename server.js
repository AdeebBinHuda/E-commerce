const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./config/db'); // Using db.js from config folder

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// API routes

// Fetch products
app.get('/api/products', (req, res) => {
  const query = 'SELECT * FROM products';
  db.query(query, (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// Place order
app.post('/api/orders', (req, res) => {
  const { items, total } = req.body;
  const orderQuery = 'INSERT INTO orders (total) VALUES (?)';
  db.query(orderQuery, [total], (err, result) => {
    if (err) throw err;
    const orderId = result.insertId;

    const orderItemsQuery = 'INSERT INTO order_items (order_id, product_id, quantity) VALUES ?';
    const orderItems = items.map(item => [orderId, item.productId, item.quantity]);

    db.query(orderItemsQuery, [orderItems], (err) => {
      if (err) throw err;
      res.json({ success: true, orderId });
    });
  });
});

// Start the server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
