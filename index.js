const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/database");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const { createServer } = require("http");
const { Server } = require("socket.io");

// Import routes
const authRouter = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const shopifyRoutes = require("./routes/shopifyRoutes");
const goaffproRoutes = require("./routes/goaffpro");
const delhiveryRoutes = require("./routes/delhiveryRoutes");
const shopifyWebhook = require("./routes/shopifyWebhook"); // ✅ new

dotenv.config();
const app = express();

// trust proxy
app.set("trust proxy", 1);

// middlewares
app.use(express.json());
app.use(cors());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Mount routes
app.use("/api/auth", authRouter);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/shopify-customer", shopifyRoutes);
app.use("/api/affiliates", goaffproRoutes);
app.use("/api/delhivery", delhiveryRoutes);

// ✅ Mount webhook route
app.use("/api/webhook/shopify", shopifyWebhook);

// root
app.get("/", (req, res) => {
  res.send("API is running…");
});

// error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Server Error", error: err.message });
});

// connect DB
connectDB();

// ✅ HTTP server + Socket.IO
const PORT = process.env.PORT || 5000;
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // change to frontend url in prod
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// make io available in routes/controllers
app.set("io", io);

server.listen(PORT, () =>
  console.log(`Server running in ${process.env.NODE_ENV} on port ${PORT}`)
);




// const express = require("express");
// const dotenv = require("dotenv");
// const connectDB = require("./config/database");
// const cors = require("cors");
// const rateLimit = require("express-rate-limit");

// const authRouter = require("./routes/authRoutes");
// const productRoutes = require("./routes/productRoutes");
// const cartRoutes = require("./routes/cartRoutes");
// const orderRoutes = require("./routes/orderRoutes");
// const wishlistRoutes = require("./routes/wishlistRoutes")
// const shopifyRoutes = require("./routes/shopifyRoutes"); // shopify routes
// const goaffproRoutes = require("./routes/goaffpro"); // GoAffPro routes
// const delhiveryRoutes = require("./routes/delhiveryRoutes"); // delhivery routes

// dotenv.config();
// const app = express();

// // ✅ FIX 1: Add trust proxy setting (MUST be before rate limiting)
// app.set('trust proxy', 1);

// app.use(express.json());
// app.use(cors()); // ✅ Add CORS middleware

// // Rate limiting
// const limiter = rateLimit({ 
//   windowMs: 15 * 60 * 1000, 
//   max: 100,
//   standardHeaders: true, // ✅ Add these
//   legacyHeaders: false   // ✅ Add these
// });
// app.use(limiter);

// // Mount routes
// app.use("/api/auth", authRouter);
// app.use("/api/products", productRoutes);
// app.use("/api/cart", cartRoutes);
// app.use("/api/orders", orderRoutes);
// app.use("/api/wishlist", wishlistRoutes);
// app.use("/api/shopify-customer", shopifyRoutes);
// app.use("/api/affiliates", goaffproRoutes);
// app.use("/api/delhivery", delhiveryRoutes);

// // Checking is API live
// app.get("/", (req, res) => {
//   res.send("API is running…");
// });

// // Error handler (basic)
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ message: "Server Error", error: err.message });
// });

// // Connect to MongoDB
// connectDB();
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () =>
//   console.log(`Server running in ${process.env.NODE_ENV} on port ${PORT}`)
// );