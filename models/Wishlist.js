// server/models/Wishlist.js
const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // assuming you already have User model
    required: true,
    unique: true
  },
  products: [
    {
      type: String, // Shopify product ID (use String for safety, IDs can be big)
    }
  ],
}, { timestamps: true });

module.exports = mongoose.model("Wishlist", wishlistSchema);


// // Wishlist.js

// const mongoose = require("mongoose");

// const wishlistSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       unique: true,
//       required: true,
//     },
//     products: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Product",
//       },
//     ],
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Wishlist", wishlistSchema);
