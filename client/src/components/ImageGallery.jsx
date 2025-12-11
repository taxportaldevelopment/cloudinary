import React, { useState } from "react";
import axios from "axios";

const typeStyles = {
  background_removal: {
    label: "Background Removal",
    badge: "bg-purple-500/80",
  },
  face_crop: {
    label: "Face Crop",
    badge: "bg-blue-500/80",
  },
};

const ImageGallery = ({
  images,
  loading,
  onDelete,
  emptyState = "No images yet. Upload your first image to get started!",
}) => {
  const [deleting, setDeleting] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) {
      return;
    }

    try {
      setDeleting(id);
      await axios.delete(`/api/images/${id}`);
      onDelete();
    } catch (error) {
      console.error("Error deleting image:", error);
      alert("Failed to delete image. Please try again.");
    } finally {
      setDeleting(null);
    }
  };

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-white">
        <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-lg">Loading images...</p>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="text-center py-12 text-white/80">
        <p className="text-xl">{emptyState}</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {images.map((image) => (
          <div
            key={image._id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-white/10"
          >
            <div className="relative w-full pt-[100%] overflow-hidden rounded-xl bg-white/10">
              <img
                src={image.processedUrl}
                alt={image.filename}
                onClick={() => openModal(image)}
                className="absolute top-0 left-0 w-full h-full object-cover cursor-pointer transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-4 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-xl">
                <button
                  className="px-6 py-3 bg-green-500 text-white rounded-lg font-medium transition-all duration-300 hover:bg-green-600 hover:scale-105"
                  onClick={() => openModal(image)}
                >
                  👁️ View
                </button>
                <button
                  className="px-6 py-3 bg-red-500 text-white rounded-lg font-medium transition-all duration-300 hover:bg-red-600 hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed"
                  onClick={() => handleDelete(image._id)}
                  disabled={deleting === image._id}
                >
                  {deleting === image._id ? "⏳" : "🗑️"}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 gap-2">
              <p className="text-white font-medium truncate">
                {image.filename}
              </p>
              <span
                className={`text-white text-xs font-semibold px-3 py-1 rounded-full ${
                  typeStyles[image.type || "background_removal" || "face_blur"]?.badge
                }`}
              >
                {typeStyles[image.type || "background_removal" || "face_blur"]?.label}
              </span>
            </div>
            <p className="text-white/70 text-sm mt-1">
              {new Date(image.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 sm:p-8"
          onClick={closeModal}
        >
          <div
            className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 max-w-6xl w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 bg-red-500/80 hover:bg-red-500 text-white w-10 h-10 rounded-full text-xl transition-all duration-300 hover:scale-110"
              onClick={closeModal}
            >
              ✕
            </button>
            <h3 className="text-white text-3xl mb-8 text-center font-bold">
              Original vs Processed
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="text-center">
                <h4 className="text-white text-xl mb-4 font-semibold">
                  Original
                </h4>
                <img
                  src={selectedImage.originalUrl}
                  alt="Original"
                  className="w-full max-h-[500px] object-contain rounded-xl bg-white/10 p-4"
                />
              </div>
              <div className="text-center">
                <h4 className="text-white text-xl mb-4 font-semibold">
                  {selectedImage.type === "face_crop"
                    ? "Face Focused"
                    : "Background Removed"}
                </h4>
                <img
                  src={selectedImage.processedUrl}
                  alt="Processed"
                  className="w-full max-h-[500px] object-contain rounded-xl bg-white/10 p-4"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageGallery;
