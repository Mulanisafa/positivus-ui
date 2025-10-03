import React from 'react';

// 🚀 NOTE: Paths updated to use URL-safe filenames (lowercase, hyphens)
const clientLogos = [
  // You MUST ensure your files are renamed to these exact names
  { name: 'Amazon', src: '/assets/company-logo-amazon.svg' },
  { name: 'Dribbble', src: '/assets/company-logo-dribbble.svg' },
  { name: 'HubSpot', src: '/assets/company-logo-hubspot.svg' },
  { name: 'Notion', src: '/assets/company-logo-notion.svg' },
  { name: 'Netflix', src: '/assets/company-logo-netflix.svg' },
  { name: 'Zoom', src: '/assets/company-logo-zoom.svg' },
];

/**
 * Renders a responsive grid of client logos using Tailwind CSS.
 */
const Logos = () => {
  return (
    <section className="py-8 md:py-12 border-t border-gray-200">
      <div 
        className="
          max-w-7xl 
          mx-auto 
          px-4 sm:px-6 lg:px-8
        "
      >
        <div 
          className="
            grid 
            grid-cols-2 
            sm:grid-cols-3 
            md:grid-cols-4 
            lg:grid-cols-6 
            gap-x-6 gap-y-8
            justify-items-center
            items-center
          "
        >
          {clientLogos.map((logo) => (
            <a 
              key={logo.name}
              href="#" // Placeholder link
              className="
                flex 
                justify-center 
                items-center 
                h-16 w-full 
                opacity-70 
                hover:opacity-100 
                transition-opacity 
                duration-300
              "
              aria-label={`${logo.name} client logo`}
            >
              <img 
                className="
                  max-h-full 
                  max-w-full 
                  w-auto 
                  h-auto
                  object-contain 
                "
                src={logo.src} 
                alt={`${logo.name} Logo`} 
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Logos;