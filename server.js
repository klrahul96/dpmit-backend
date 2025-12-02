require('dotenv').config();
const express = require('express');
const app = express();
const path = require('path');
const cors = require('cors');
const multer = require('multer');
const connectDB = require('./config/db');

// CONNECT DB
connectDB(process.env.MONGO_URI);

// CORS
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization']
}));

// 🔥 Increased body size limit to fix PayloadTooLargeError
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MULTER STORAGE
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// UPLOAD API
app.post("/api/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.json({ success: false, message: "No file uploaded" });
  }

  const fileUrl = `https://your-domain.com/uploads/${req.file.filename}`;
  res.json({ success: true, url: fileUrl });
});

// ROUTES
app.use('/api/auth', require('./routes/auth'));
app.use('/api/content', require('./routes/content'));

app.get("/", (req, res) => res.send("Backend Running — Atlas Connected"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 SERVER RUNNING ON PORT ${PORT}`)
);
