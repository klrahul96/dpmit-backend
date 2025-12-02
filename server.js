require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const connectDB = require('./config/db');

// CONNECT DB
connectDB(process.env.MONGO_URI);

// CORS
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization']
}));

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// ROUTES
app.use('/api/auth', require('./routes/auth'));
app.use('/api/content', require('./routes/content'));

// ROOT ROUTE
app.get("/", (req, res) => {
  res.send("Backend Running Successfully — Upload Disabled For Now");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 SERVER RUNNING ON PORT ${PORT}`)
);
