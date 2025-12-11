import React from 'react';

const Header = () => {
  return (
    <header className="bg-white/10 backdrop-blur-lg py-8 text-center shadow-lg mb-8">
      <div>
        <h1 className="text-white text-4xl md:text-5xl font-bold mb-2 drop-shadow-lg">
          🎨 Background Remover
        </h1>
        <p className="text-white/90 text-lg md:text-xl">
          Powered by Cloudinary & MERN Stack
        </p>
      </div>
    </header>
  );
};

export default Header;

