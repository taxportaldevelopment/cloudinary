const express = require("express");
const router = express.Router();
const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const Image = require("../models/Image");
const { body, validationResult } = require("express-validator");

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"), false);
    }
  },
});

const FACE_CROP_TRANSFORMATION = [
  {
    width: 450,
    height: 450,
    crop: "thumb",
    gravity: "auto:face",
    zoom: "1.25",
    quality: "auto",
    fetch_format: "auto",
    background: "auto",
  },
];

// Upload image and remove background
router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file provided" });
    }

    // Convert buffer to base64
    const base64Image = `data:${
      req.file.mimetype
    };base64,${req.file.buffer.toString("base64")}`;

    // Upload to Cloudinary with background removal
    const uploadResult = await cloudinary.uploader.upload(base64Image, {
      folder: "background-remover",
      resource_type: "image",
      transformation: [
        {
          effect: "background_removal",
          quality: "auto",
          fetch_format: "auto",
        },
      ],
    });

    // Save original image info
    const originalUpload = await cloudinary.uploader.upload(base64Image, {
      folder: "background-remover/originals",
      resource_type: "image",
    });

    // Save to database
    const image = new Image({
      originalUrl: originalUpload.secure_url,
      processedUrl: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      cloudinaryId: uploadResult.asset_id,
      filename: req.file.originalname,
      type: "background_removal",
    });

    await image.save();

    res.json({
      success: true,
      image: {
        id: image._id,
        originalUrl: image.originalUrl,
        processedUrl: image.processedUrl,
        createdAt: image.createdAt,
      },
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({
      error: "Failed to process image",
      message: error.message,
    });
  }
});

// Upload image and crop around detected faces
router.post("/face-crop", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file provided" });
    }

    // Convert file buffer → base64 string
    const base64Image = `data:${
      req.file.mimetype
    };base64,${req.file.buffer.toString("base64")}`;

    // Upload + crop around detected faces
    const croppedResult = await cloudinary.uploader.upload(base64Image, {
      folder: "background-remover/face-crop",
      resource_type: "image",
      transformation: FACE_CROP_TRANSFORMATION,
    });

    // Upload original also
    const originalUpload = await cloudinary.uploader.upload(base64Image, {
      folder: "background-remover/originals",
      resource_type: "image",
    });

    const image = new Image({
      originalUrl: originalUpload.secure_url,
      processedUrl: croppedResult.secure_url,
      publicId: croppedResult.public_id,
      cloudinaryId: croppedResult.asset_id,
      filename: req.file.originalname,
      type: "face_crop",
    });

    await image.save();

    res.json({
      success: true,
      image: {
        id: image._id,
        originalUrl: image.originalUrl,
        processedUrl: image.processedUrl,
        type: image.type,
        createdAt: image.createdAt,
      },
    });
  } catch (error) {
    console.error("Face crop error:", error);
    res.status(500).json({
      error: "Failed to crop face",
      message: error.message,
    });
  }
});

// Get all images
router.get("/", async (req, res) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    res.json({ success: true, images });
  } catch (error) {
    console.error("Error fetching images:", error);
    res.status(500).json({ error: "Failed to fetch images" });
  }
});

// Get single image
router.get("/:id", async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) {
      return res.status(404).json({ error: "Image not found" });
    }
    res.json({ success: true, image });
  } catch (error) {
    console.error("Error fetching image:", error);
    res.status(500).json({ error: "Failed to fetch image" });
  }
});

// Delete image
router.delete("/:id", async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) {
      return res.status(404).json({ error: "Image not found" });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(image.publicId);
    await cloudinary.uploader.destroy(
      `background-remover/originals/${image.publicId.split("/").pop()}`
    );

    // Delete from database
    await Image.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Image deleted successfully" });
  } catch (error) {
    console.error("Error deleting image:", error);
    res.status(500).json({ error: "Failed to delete image" });
  }
});

module.exports = router;
