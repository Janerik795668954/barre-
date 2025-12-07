import React from 'react';
import adobeExpress1 from '../assets/adobeExpress1.png';
import adobeExpress2 from '../assets/adobeExpress2.png';

export const Footer = () => {
  return (
    <footer className="relative w-full h-32 bg-white mt-auto">
      <div className="absolute bottom-4 left-4">
        <img 
          src={adobeExpress1} 
          alt="Adobe Express Logo 1" 
          className="h-7 w-auto object-contain opacity-75"
        />
      </div>
      <div className="absolute bottom-2 right-4"> {/* Changed bottom-4 to bottom-2 */}
        <img 
          src={adobeExpress2} 
          alt="Adobe Express Logo 2" 
          className="h-10 w-auto object-contain opacity-75"
        />
      </div>
    </footer>
  );
};

export default Footer;