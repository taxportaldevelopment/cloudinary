# Background Remover - Cloudinary MERN Stack Project

A full-stack web application for removing backgrounds from images using Cloudinary's AI-powered background removal feature, built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- 🎨 **AI-Powered Background Removal** - Uses Cloudinary's background removal API
- 📤 **Drag & Drop Upload** - Easy image upload with drag and drop support
- 🖼️ **Face-Aware Outputs** - Optional API that crops around detected faces
- 📸 **Image Gallery** - View all processed images with before/after comparison
- 💾 **MongoDB Storage** - Stores image metadata and URLs
- 🎯 **Modern UI** - Beautiful, responsive design with glassmorphism effects
- 🗑️ **Delete Functionality** - Remove images from both database and Cloudinary

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Cloudinary account (free tier available)

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd cloudinary-mern
```

### 2. Install Dependencies

Install both server and client dependencies:

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

Or use the convenience script:

```bash
npm run install-all
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/background-remover

# Cloudinary (Get these from https://cloudinary.com/console)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Server
PORT=5000
```

### 4. Get Cloudinary Credentials

1. Sign up for a free account at [Cloudinary](https://cloudinary.com/)
2. Go to your [Dashboard](https://cloudinary.com/console)
3. Copy your `Cloud Name`, `API Key`, and `API Secret`
4. Add them to your `.env` file

### 5. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows
mongod

# macOS (if installed via Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

Or use MongoDB Atlas (cloud) and update the `MONGODB_URI` in `.env`.

### 6. Run the Application

#### Development Mode (runs both server and client):

```bash
npm run dev
```

#### Or run separately:

**Terminal 1 - Server:**
```bash
npm run server
```

**Terminal 2 - Client:**
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
cloudinary-mern/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Header.jsx
│   │   │   ├── ImageUploader.jsx
│   │   │   └── ImageGallery.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx       # Vite entry point
│   │   └── index.css      # Tailwind CSS
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── server/                # Express backend
│   ├── config/
│   │   └── cloudinary.js  # Cloudinary configuration
│   ├── models/
│   │   └── Image.js       # MongoDB schema
│   ├── routes/
│   │   └── imageRoutes.js # API routes
│   └── index.js           # Server entry point
├── .env                   # Environment variables (create this)
├── .gitignore
└── package.json
```

## API Endpoints

### POST `/api/images/upload`
Upload an image and remove its background.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: `image` (file)

**Response:**
```json
{
  "success": true,
  "image": {
    "id": "...",
    "originalUrl": "...",
    "processedUrl": "...",
    "createdAt": "..."
  }
}
```

### GET `/api/images`
Get all processed images.

**Response:**
```json
{
  "success": true,
  "images": [...]
}
```

### GET `/api/images/:id`
Get a specific image by ID.

### POST `/api/images/face-crop`
Upload an image and retrieve a face-focused crop using Cloudinary's
face-detection gravity.

**Response:**
```json
{
  "success": true,
  "image": {
    "id": "...",
    "originalUrl": "...",
    "processedUrl": "...",
    "type": "face_crop",
    "createdAt": "..."
  }
}
```

### DELETE `/api/images/:id`
Delete an image from both database and Cloudinary.

## Technologies Used

- **Frontend:**
  - React 18
  - Vite (Build tool)
  - Tailwind CSS (Styling)
  - Axios
  - React Dropzone

- **Backend:**
  - Node.js
  - Express.js
  - MongoDB (Mongoose)
  - Cloudinary SDK
  - Multer (file upload)

## Notes

- Cloudinary's background removal feature requires a paid plan for production use. The free tier has limited features.
- Maximum file size is set to 10MB.
- Supported image formats: JPEG, PNG, GIF, WebP

## License

ISC

## Contributing

Feel free to submit issues and enhancement requests!

