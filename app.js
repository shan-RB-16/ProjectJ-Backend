const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const connectDatabase = require('./Config/ConnectDatabase');
const cors = require('cors');

// Load environment variables
dotenv.config({ path: path.join(__dirname, 'config', 'config.env') });

// Middleware
app.use(express.json());
app.use(cors({
  origin: [
    "https://porjectj-16.web.app", 
    "http://localhost:5173",
    "https://project-j-hsos.vercel.app"      
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// Routes
const Products = require('./Routes/Product');
const Orders = require('./Routes/Order');
app.use('/api/v1', Products);
app.use('/api/v1', Orders);

// ✅ Connect to MongoDB and start server
const PORT = process.env.PORT || 8000;
const NODE_ENV = process.env.NODE_ENV || "development";

connectDatabase()
  .then(() => {
    console.log("MongoDB connection successful.");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} in ${NODE_ENV} mode`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1); // Exit if DB connection fails
  });
