import React from 'react';
import dinBild from '../assets/din_bild.png';  // Updated import
import { UserRoundPen } from 'lucide-react';

const Herosection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20">
      <h1 className="text-3xl md:text-5xl lg:text-7xl text-center tracking-wide text-gray-800 font-poppins font-semibold relative">
        <span className="relative">
          Utbildningsbevis för <br />
          Ilyaas Barre
        </span>
      </h1>

      {/* Styled Image Container */}
      <div className="mt-16 md:mt-24">
        <img
          src={dinBild}
          alt="Utbildningsbevis"
          className="h-18 md:h-18 w-auto object-contain rounded-full shadow-xl transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Existing content */}
      <div className="flex flex-col items-center mt-20">
        <div className="bg-white p-3 rounded-full shadow-lg mb-4">
          <UserRoundPen className="w-20 h-20 text-gray-500" />
        </div>
        <div className="text-sm md:text-base lg:text-lg text-gray-600 text-center font-poppins max-w-2xl">
          <div className="flex flex-col items-center justify-center space-y-2 p-4 mx-3 rounded-lg border border-gray-300 shadow-lg bg-white">
            <div className="flex items-center justify-start w-full pl-4">
              <p>Skickat till <span className="font-bold">Ilyaas Barre</span> 10 juli 2024</p>
            </div>
            <div className="flex items-center justify-start w-full pl-4">
              <p>Ett äkta <span className="underline decoration-1 underline-offset-2">TruDex dokument</span> säkrat i blockkedjan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Herosection;