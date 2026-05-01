const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const app = express();

// ✅ Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Make sure uploads folder exists (important for hosting)
const uploadPath = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}

// ✅ Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// 🏠 Home route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// 📤 Upload route
app.post("/upload", upload.single("file"), (req, res) => {
  const fileName = req.file.filename;
  const fileUrl = `/uploads/${fileName}`;

  console.log("Saved file:", fileName);

  res.send(`
    <h2>Upload Success ✅</h2>

    <p>📄 Original: ${req.file.originalname}</p>
    <p>💾 Saved: ${fileName}</p>

    <p>
      👁️ <a href="${fileUrl}" target="_blank">View File</a>
    </p>

    <p>
      ⬇️ <a href="${fileUrl}" download>Download File</a>
    </p>
  `);
});

// 🌐 Dynamic PORT (for Render)
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});