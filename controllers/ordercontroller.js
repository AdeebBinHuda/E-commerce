const db = require('../config/db');

// Place an order
exports.placeOrder = (req, res) => {
  const { items, total } = req.body;

  // Insert order
  const orderQuery = 'INSERT INTO orders (total) VALUES (?)';
  db.query(orderQuery, [total], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Server error');
    }
    
    const orderId = result.insertId;
    const orderItemsQuery = 'INSERT INTO order_items (order_id, product_id, quantity) VALUES ?';
    
    // Create array of order items
    const orderItems = items.map(item => [orderId, item.productId, item.quantity]);

    // Insert order items
    db.query(orderItemsQuery, [orderItems], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).send('Server error');
      }
      
      res.json({ success: true, orderId });
    });
  });
};
