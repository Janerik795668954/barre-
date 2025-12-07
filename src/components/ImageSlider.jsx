import React, { useState } from 'react';
import utbildningsbevis1 from '../assets/Skärmbild 2025-12-06 213119.png';
import utbildningsbevis2 from '../assets/elias bild.png';

const ImageSlider = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = [utbildningsbevis2, utbildningsbevis1];

  const handleDotClick = (index) => {
    setCurrentImage(index);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto my-12 px-4">
      <div className="relative flex items-center justify-center w-full bg-white p-6 rounded-xl">
        <img
          src={images[currentImage]}
          alt={`Utbildningsbevis ${currentImage + 1}`}
          className="w-full max-w-2xl h-auto object-contain rounded-lg shadow-2xl transition-all duration-500 hover:scale-[1.02]"
        />
      </div>
      
      {/* Pagination dots */}
      <div className="flex justify-center space-x-3 mt-6">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 transform hover:scale-110 ${
              currentImage === index 
                ? 'bg-[#e65e9e] shadow-md scale-110' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`View image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;