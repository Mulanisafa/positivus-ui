import React from 'react';
// Ensure this path correctly points to your graphic file
import MegaphoneGraphic from '../assets/Frame 29.svg'; 

const Hero = () => {
  return (
    // The previous multi-line comment has been cleaned up and moved above the return, 
    // but the following comment structure is correct for inside the return statement:
    /* py-16 gives the vertical padding. We'll add dynamic vertical padding 
       for larger screens (lg:py-24) to create more vertical space. */
    <section className="py-16 lg:py-24 px-6 md:px-12 bg-white max-w-7xl mx-auto">
      
      {/* Ensure items are stretched to fill the vertical space and center content */}
      <div className="flex flex-col lg:flex-row items-center justify-between lg:h-full">
        
        {/* Left Content: Text and Button */}
        <div className="lg:w-1/2 mb-12 lg:mb-0">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight">
            Navigating the digital landscape for success
          </h1>
          <p className="mt-6 text-base md:text-lg text-gray-600 max-w-lg">
            Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
          </p>
          {/* Enhanced button with shadow for a professional touch */}
          <button className="mt-8 bg-black text-white px-8 py-3 rounded-lg text-base font-medium shadow-lg hover:bg-gray-800 transition duration-150">
            Book a consultation
          </button>
        </div>

        {/* Right Graphic */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end">
          <img 
            src={MegaphoneGraphic} 
            alt="Digital marketing graphic with a megaphone" 
            className="w-full max-w-sm md:max-w-md lg:max-w-lg h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;