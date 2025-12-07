import React from 'react';
import { Navbar } from './components/Navbar';
import Herosection from './components/Herosection';
import ImageSlider from './components/ImageSlider';
import { Footer } from './components/Footer';
import { FileText } from 'lucide-react';

export const App = () => {
  return (
    <div className="min-h-screen bg-white overflow-y-auto scroll-smooth flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Herosection />
        <ImageSlider />
        
        <div className="mt-20">
          <div className="text-sm md:text-base lg:text-lg text-gray-600 font-poppins max-w-3xl mx-auto">
            <div className="flex flex-col space-y-6 p-8 mx-3 rounded-xl 
              border border-gray-200/40 
              bg-gradient-to-b from-white to-gray-50/90
              backdrop-blur-sm 
              shadow-[0_8px_30px_rgb(0,0,0,0.12)] 
              hover:shadow-[0_8px_30px_rgb(0,0,0,0.16)] 
              hover:border-gray-300/40
              hover:bg-gradient-to-b hover:from-white hover:to-gray-50/95
              transition-all duration-300 ease-in-out">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4 
                drop-shadow-sm 
                bg-clip-text hover:text-transparent hover:bg-gradient-to-r hover:from-gray-800 hover:to-gray-600
                transition-all duration-300">
                <span className="font-bold">Ilyaas Barre</span> - Utbildningsbevis
              </h2>
              <p className="text-gray-700 drop-shadow-sm">
                Utfärdat av Cady Training Academy
              </p>
              <p className="text-gray-600 leading-relaxed">
                Cady Training Academy strävar efter att utbilda engagerade och kompetenta individer som är redo att möta dagens och framtidens samhällsutmaningar. Genom en inspirerande och reflekterande lärandemiljö kombinerar vi teoretisk kunskap med praktiska färdigheter, vilket möjliggör utveckling av innovativa lösningar och personlig tillväxt.
              </p>
              <p className="text-gray-600 leading-relaxed">
              Ilyaas Barre har framgångsrikt genomfört utbildningen och visat prov på ett starkt engagemang, kreativt tänkande och förmåga att leda och inspirera andra. Din insats och hängivenhet har varit en viktig del av utbildningens framgång.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Vi är stolta över att kunna bekräfta dina kunskaper och färdigheter, och vi ser fram emot att se hur du använder ditt lärande för att skapa positiv förändring i samhället.
              </p>
            </div>
          </div>
        </div>
        
        {/* Print section with FileText icon */}
        <div className="max-w-3xl mx-auto my-8">
          <div className="mx-3">
            <div className="flex items-center justify-center gap-2 px-6 py-4 bg-white rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-200">
              <FileText className="w-5 h-5 text-gray-600" />
              <p className="text-gray-700 text-lg font-poppins">
                Skriv ut <span className="underline decoration-2 underline-offset-4 hover:text-gray-900 transition-colors duration-200">dokumentet</span>
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default App;