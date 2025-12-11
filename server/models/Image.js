const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema(
  {
    originalUrl: {
      type: String,
      required: true,
    },
    processedUrl: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
    },
    cloudinaryId: {
      type: String,
      required: true,
    },
    filename: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["background_removal", "face_blur","face_crop"],
      default: "background_removal",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Image", imageSchema);
