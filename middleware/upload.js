const multer = require("multer");
const path = require("path");

//  Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads")); // save inside /uploads
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); // unique filename
  }
});

//  Multer instance
const upload = multer({ storage });

module.exports = upload;
