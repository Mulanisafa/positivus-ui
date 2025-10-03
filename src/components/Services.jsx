import React from 'react';

// Updated imports to use 'Illustration' with a capital 'I'
// NOTE: These local paths assume the illustrations exist in a parent directory.
import seoIllustration from '../assets/Illustration.svg'; 
import ppcIllustration from '../assets/Illustration (1).svg'; 

const POSITIVUS_LIME = '#B9FF66';
const POSITIVUS_DARK = '#101010'; // Dark color (used for text)

// Dummy data for services - Reduced to two items
const servicesData = [
    { 
        title: "Search Engine Optimization", 
        description: "Grow your online presence and organic visibility.",
        // Changed background to White for first card
        bgColor: '#FFFFFF',
        textColor: 'text-black', // Black text on white background
        // Using the imported SEO illustration
        illustrationUrl: seoIllustration, 
        alt: "SEO Illustration"
    },
    { 
        title: "Pay-Per-Click Advertising", 
        description: "Instantly reach potential customers with targeted ads.",
        // Changed background to POSITIVUS_LIME (green) for second card
        bgColor: POSITIVUS_LIME,
        textColor: 'text-black', // Black text on green background
        // Using the imported PPC illustration
        illustrationUrl: ppcIllustration, 
        alt: "PPC Illustration"
    },
];

const ServiceCard = ({ title, description, illustrationUrl, alt, bgColor, textColor = 'text-black' }) => {
    // Custom styling for cards based on background color
    const cardStyle = { 
        backgroundColor: bgColor, 
        color: textColor === 'text-white' ? 'white' : POSITIVUS_DARK 
    };

    // Ensure link/button color contrasts with the card background.
    // If the background is dark (not the case here), use lime; otherwise, use dark text.
    const linkColor = bgColor === POSITIVUS_DARK ? POSITIVUS_LIME : POSITIVUS_DARK;
    const arrowColor = linkColor; // Use the calculated contrasting color for the arrow

    return (
        <div 
            className={`flex flex-col md:flex-row p-8 rounded-xl shadow-lg transition duration-300 hover:shadow-2xl h-full`}
            style={cardStyle}
        >
            <div className="flex-1 space-y-4 pr-4">
                <h3 className="text-2xl font-extrabold">{title}</h3>
                <p className="text-base font-medium">{description}</p>
                
                {/* Learn More Button (using a button for accessibility) */}
                <button
                    type="button"
                    className={`flex items-center space-x-2 font-bold mt-4 focus:outline-none`}
                    style={{ color: linkColor }}
                >
                    <span>Learn More</span>
                    {/* Replaced ChevronRight with an inline SVG */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={arrowColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </button>
            </div>
            
            {/* Illustration/Image */}
            <div className="flex-shrink-0 pt-4 md:pt-0 md:pl-4 flex items-center justify-center">
                 <img 
                    src={illustrationUrl} 
                    alt={alt} 
                    className="w-[120px] h-[120px] object-contain rounded-lg" 
                    // The onError handler ensures a fallback if the asset path is broken
                    onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/120x120/B9FF66/101010?text=Image+Error"; }}
                />
            </div>
        </div>
    );
};


const Services = () => {
    return (
        <section id="services" className="py-16 sm:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section - MODIFIED TO MATCH THE GREEN BOX/SIDE TEXT LAYOUT */}
                <div className="flex flex-col md:flex-row md:items-start justify-start mb-12">
                    
                    {/* Left Side Group (Title Box + Text) */}
                    <div className="flex items-center space-x-4 mb-4 md:mb-0">
                        
                        {/* Title Container (The Green Box) */}
                        <div className="p-1 sm:p-2" style={{ backgroundColor: POSITIVUS_LIME }}>
                            <h2 className="text-2xl sm:text-3xl font-bold whitespace-nowrap" style={{ color: POSITIVUS_DARK }}>
                                Services
                            </h2>
                        </div>
                        
                        {/* Descriptive Text (Aligned to the right of the title box, shifted up slightly) */}
                        <p className="text-lg text-gray-700 max-w-md -translate-y-2 hidden sm:block">
                            At our digital marketing agency, we offer a range of services to help businesses grow and succeed online.
                        </p>
                    </div>
                </div>

                {/* Services Grid (2 columns for desktop, 1 for mobile) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {servicesData.map((service, index) => (
                        <ServiceCard 
                            key={index}
                            title={service.title}
                            description={service.description}
                            illustrationUrl={service.illustrationUrl}
                            alt={service.alt}
                            bgColor={service.bgColor}
                            textColor={service.textColor}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
