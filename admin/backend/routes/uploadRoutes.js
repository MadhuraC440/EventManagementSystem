const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/"); 
    },
    filename: function (req, file, cb) {
        cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname)); 
    }
});


const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
        cb(null, true);
    } else {
        cb(new Error("Only images are allowed"), false);
    }
};


const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter
});


router.post("/upload", upload.single("image"), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Please upload an image" });
        }
        res.json({ 
            message: "Image uploaded successfully", 
            filePath: `/uploads/${req.file.filename}` 
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


router.post("/upload-multiple", upload.array("images", 5), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: "Please upload at least one image" });
        }
        const filePaths = req.files.map(file => `/uploads/${file.filename}`);
        res.json({ 
            message: "Images uploaded successfully", 
            filePaths 
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
