import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';

const MODES = [
  {
    value: 'background_removal',
    title: 'Background removal',
    description: 'Remove busy backgrounds and export transparent PNGs.',
    icon: '✨',
  },
  {
    value: 'face_crop',
    title: 'Face detection crop',
    description: 'Keep faces centered using Cloudinary’s smart gravity.',
    icon: '🧠',
  },
];

const ImageUploader = ({ onUpload }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [preview, setPreview] = useState(null);
  const [mode, setMode] = useState(MODES[0].value);

  const onDrop = useCallback(
    async (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (!file) return;

      // Create preview
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);

      const endpoint =
        mode === 'face_crop' ? '/api/images/face-crop' : '/api/images/upload';

      // Upload file
      const formData = new FormData();
      formData.append('image', file);

      try {
        setUploading(true);
        setError(null);

        const response = await axios.post(endpoint, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        if (response.data.success) {
          setPreview(null);
          onUpload();
          alert(
            mode === 'face_crop'
              ? 'Face-focused crop created!'
              : 'Background removed successfully!'
          );
        }
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to upload image. Please try again.'
        );
        setPreview(null);
      } finally {
        setUploading(false);
      }
    },
    [mode, onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false,
  });

  return (
    <div className="mb-12 space-y-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/10 shadow-lg">
        <p className="text-white/80 text-sm mb-3 font-medium tracking-wide">
          Processing mode
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {MODES.map((option) => {
            const isActive = mode === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setMode(option.value)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-white text-indigo-600 border-white shadow-lg'
                    : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="text-2xl mb-2">{option.icon}</div>
                <p className="text-lg font-semibold mb-1">{option.title}</p>
                <p className="text-sm opacity-80">{option.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div
        {...getRootProps()}
        className={`
          border-3 border-dashed rounded-3xl p-12 text-center cursor-pointer
          transition-all duration-300 bg-white/10 backdrop-blur-lg
          ${isDragActive ? 'border-green-400 bg-green-400/20' : 'border-white/50'}
          ${uploading ? 'cursor-not-allowed opacity-70' : 'hover:border-white/80 hover:bg-white/15 hover:-translate-y-0.5'}
        `}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
            <p className="text-white text-lg">Processing image and removing background...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="text-6xl mb-2">📤</div>
            <p className="text-white text-xl font-medium">
              {isDragActive
                ? 'Drop the image here'
                : 'Drag & drop an image here, or click to select'}
            </p>
            <p className="text-white/70 text-sm">
              Supports: JPEG, PNG, GIF, WebP (Max 10MB)
            </p>
          </div>
        )}
      </div>

      {preview && (
        <div className="mt-8 p-6 bg-white/10 backdrop-blur-lg rounded-2xl">
          <h3 className="text-white mb-4 text-lg font-semibold">Preview:</h3>
          <img
            src={preview}
            alt="Preview"
            className="max-w-full max-h-72 rounded-xl shadow-lg"
          />
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-white flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;

