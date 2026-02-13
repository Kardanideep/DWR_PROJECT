const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const vendorRoutes = require("./routes/vendorRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const searchRoutes = require("./routes/searchRoutes");
const adminRoutes = require("./routes/adminRoutes")

const cors = require("cors");

app.use(cors({
  origin: "http://localhost:3000", // React app
}));


// Middlewares
app.use(express.json());

// Connect to DB
connectDB();

app.use("/user", userRoutes);
app.use("/vendor", vendorRoutes);
app.use("/service", serviceRoutes);
app.use("/search", searchRoutes);
app.use("/admin", adminRoutes);



// Port
const PORT = process.env.PORT;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
