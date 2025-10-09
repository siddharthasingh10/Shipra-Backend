// server/controllers/wishlistController.js
const Wishlist = require("../models/Wishlist");
const axios = require("axios");

const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN; // e.g. mystore.myshopify.com
const SHOPIFY_ACCESS_TOKEN = process.env.SHOPIFY_ACCESS_TOKEN; // Storefront or Admin token

// Fetch product details from Shopify Admin API
const fetchProductFromShopify = async (productId) => {
  try {
    const response = await axios({
      url: `https://${SHOPIFY_STORE_DOMAIN}/admin/api/2023-07/products/${productId}.json`,
      method: "GET",
      headers: {
        "X-Shopify-Access-Token": SHOPIFY_ACCESS_TOKEN,
        "Content-Type": "application/json",
      },
    });
    return response.data.product;
  } catch (err) {
    console.error("Shopify API Error:", err.response?.data || err.message);
    return null;
  }
};

// Add product to wishlist
exports.addToWishlist = async (req, res) => {
  const userId = req.user._id;
  const { productId } = req.body;

  try {
    let wishlist = await Wishlist.findOne({ user: userId });

    if (!wishlist) {
      wishlist = new Wishlist({ user: userId, products: [productId] });
    } else {
      if (wishlist.products.includes(productId)) {
        return res.status(400).json({ message: "Product already in wishlist" });
      }
      wishlist.products.push(productId);
    }

    await wishlist.save();
    res.status(200).json({ message: "Product added to wishlist", wishlist });
  } catch (error) {
    res.status(500).json({ message: "Failed to add", error: error.message });
  }
};

// Get wishlist (fetch product details from Shopify)
exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) return res.status(200).json({ products: [] });

    const products = await Promise.all(
      wishlist.products.map((id) => fetchProductFromShopify(id))
    );

    res.status(200).json({
      user: req.user._id,
      products: products.filter(Boolean),
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch", error: error.message });
  }
};

// Remove product from wishlist
exports.removeFromWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist)
      return res.status(404).json({ message: "Wishlist not found" });

    wishlist.products = wishlist.products.filter(
      (prd) => prd.toString() !== req.params.productId
    );

    await wishlist.save();
    res.status(200).json({ message: "Product removed", wishlist });
  } catch (error) {
    res.status(500).json({ message: "Failed to remove", error: error.message });
  }
};





// // server/controllers/wishlistController.js

// const Wishlist = require("../models/Wishlist");

// //  Add product to wishlist
// //  POST /api/wishlist
// exports.addToWishlist = async (req, res) => {
//   const userId = req.user._id;
//   const { productId } = req.body;

//   try {
//     let wishlist = await Wishlist.findOne({ user: userId });

//     if (!wishlist) {
//       wishlist = new Wishlist({ user: userId, products: [productId] });
//     } else {
//       if (wishlist.products.includes(productId)) {
//         return res.status(400).json({ message: "Product already in wishlist" });
//       }
//       wishlist.products.push(productId);
//     }

//     await wishlist.save();
//     res.status(200).json({ message: "Product added to wishlist", wishlist });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to add", error: error.message });
//   }
// };

// //  Get wishlist
// //  GET /api/wishlist
// exports.getWishlist = async (req, res) => {
//   try {
//     const wishlist = await Wishlist.findOne({ user: req.user._id }).populate(
//       "products"
//     );
//     res.status(200).json(wishlist || { products: [] });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch", error: error.message });
//   }
// };

// //  Remove product from wishlist
// //  DELETE /api/wishlist/:productId
// exports.removeFromWishlist = async (req, res) => {
//   try {
//     const wishlist = await Wishlist.findOne({ user: req.user._id });

//     if (!wishlist)
//       return res.status(404).json({ message: "Wishlist not found" });

//     wishlist.products = wishlist.products.filter(
//       (prd) => prd.toString() !== req.params.productId
//     );

//     await wishlist.save();
//     res.status(200).json({ message: "Product removed", wishlist });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to remove", error: error.message });
//   }
// };
