// server/routes/wishlistRoutes.js
const express = require("express");
const router = express.Router();
const wishlistController = require("../controllers/wishlistController");
const authMiddleware = require("../middleware/authMiddleware"); // assuming JWT/Auth middleware

// Add product to wishlist
router.post("/wishlist", authMiddleware, wishlistController.addToWishlist);

// Get wishlist with Shopify product details
router.get("/wishlist", authMiddleware, wishlistController.getWishlist);

// Remove product from wishlist
router.delete("/wishlist/:productId", authMiddleware, wishlistController.removeFromWishlist);

module.exports = router;




// // wishlistRoutes.js

// const express = require("express");
// const router = express.Router();
// const {
//   addToWishlist,
//   getWishlist,
//   removeFromWishlist,
// } = require("../controllers/wishlistController");
// const { protect, authorizeRole } = require("../middlewares/authMiddleware");

// // All routes protected for buyers only
// router.use(protect, authorizeRole("buyer"));

// router.post("/", addToWishlist);
// router.get("/", getWishlist);
// router.delete("/:productId", removeFromWishlist);

// module.exports = router;
