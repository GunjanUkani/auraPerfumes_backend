const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");

connectDB();

const app = express();

// Enable CORS
app.use(cors());

// Body parser
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "../public/uploads")));

app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/product", require("./routes/productRoutes") );
app.use("/api/orders", require("./routes/orderRoutes") );
app.use("/api/notification", require("./routes/notificationRoutes") );
module.exports = app;
