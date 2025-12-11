import React, { useState, useEffect } from 'react';
import ImageUploader from './components/ImageUploader';
import ImageGallery from './components/ImageGallery';
import Header from './components/Header';
import ProcessingStats from './components/ProcessingStats';

function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');

  const fetchImages = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/images');
      const data = await response.json();
      if (data.success) {
        setImages(data.images);
      }
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleImageUploaded = () => {
    fetchImages();
  };

  const handleImageDeleted = () => {
    fetchImages();
  };

  const stats = React.useMemo(() => {
    const background = images.filter((img) => img.type === 'background_removal').length;
    const face = images.filter((img) => img.type === 'face_crop').length;
    const total = images.length;
    const successRate = total ? Math.min(100, Math.round(((total - 0) / total) * 100)) : 0;
    const lastProcessed = images[0] ? new Date(images[0].createdAt) : null;
    const lastProcessedType =
      images[0]?.type === 'face_crop' ? 'Face Crop' : 'Background Removal';

    return {
      total,
      background,
      face,
      successRate,
      lastProcessed,
      lastProcessedType,
    };
  }, [images]);

  const filteredImages = React.useMemo(() => {
    if (filter === 'all') return images;
    return images.filter((image) => image.type === filter);
  }, [filter, images]);

  const filterOptions = [
    { value: 'all', label: 'All results' },
    { value: 'background_removal', label: 'Background removal' },
    { value: 'face_crop', label: 'Face crop' },
  ];

  return (
    <div className="min-h-screen pb-8">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <ImageUploader onUpload={handleImageUploaded} />
          <ProcessingStats stats={stats} />
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-lg">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-white text-2xl font-semibold">Processed Images</h2>
              <p className="text-white/70 text-sm">
                Browse outputs from both background removal and face detection pipelines.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === option.value
                      ? 'bg-white text-indigo-600 shadow-lg'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ImageGallery
          images={filteredImages}
          loading={loading}
          onDelete={handleImageDeleted}
          emptyState={filter === 'all' ? 'No images yet. Upload to get started!' : 'No images for this filter yet.'}
        />
      </div>
    </div>
  );
}

export default App;

