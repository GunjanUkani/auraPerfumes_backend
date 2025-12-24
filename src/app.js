const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();

// Enable CORS
app.use(cors());

// Body parser
app.use(express.json());

app.use("/api/users", require("./routes/userRoutes"));

module.exports = app;
