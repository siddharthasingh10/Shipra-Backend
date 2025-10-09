// routes/shopifyWebhook.js
const express = require("express");
const router = express.Router();

// Shopify webhook for order creation
router.post("/orders", (req, res) => {
  try {  
    const io = req.app.get("io"); // socket instance from index.js
    const order = req.body;

    // ✅ Send realtime notification to clients
    io.emit("notification", {
      type: "order",
      message: `New Order #${order.id} created!`,
      order,
    });

    res.status(200).send("Webhook received");
  } catch (err) {
    console.error("Webhook error:", err);
    res.status(500).send("Error");
  }
});

module.exports = router;
