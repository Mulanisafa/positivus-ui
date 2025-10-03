import React, { useState } from 'react';

// Define Positivus brand colors for consistency
const POSITIVUS_LIME = '#B9FF66';
const POSITIVUS_DARK = '#101010';

const TestimonialCard = ({ quote, name, title }) => (
    // Styled to match the dark background and black border of the design
    <div 
        className="p-6 sm:p-8 mx-2 rounded-xl border border-black bg-gray-900 shadow-xl flex-shrink-0 w-[calc(100vw-3rem)] sm:w-80 md:w-96 snap-center"
        style={{ backgroundColor: POSITIVUS_DARK, borderColor: POSITIVUS_DARK }}
    >
        <p className="text-lg text-gray-300 italic mb-6">
            "{quote}"
        </p>
        <p className="text-white font-bold">{name}</p>
        {/* Using POSITIVUS_LIME for the title */}
        <p className="text-sm" style={{ color: POSITIVUS_LIME }}>{title}</p>
    </div>
);

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            quote: "We've been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly recommend Positivus to any company looking to grow their online presence.",
            name: "Sarah Chen",
            title: "Marketing Director at XYZ Corp"
        },
        {
            quote: "Positivus helped us restructure our PPC campaigns, leading to a 30% reduction in CPA. Their team is knowledgeable and responsive.",
            name: "Jane Smith",
            title: "CEO at TechSolutions"
        },
        {
            quote: "The strategic planning provided by Positivus gave us clear direction. They are true partners in digital growth.",
            name: "Mike Johnson",
            title: "Founder of CreativeCo"
        },
    ];

    const totalSlides = testimonials.length;

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
    };

    const handlePrev = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
    };
    
    return (
        // The background is white, and the Testimonial content box is dark
        <section id="testimonials" className="py-20 sm:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Testimonials Header - Styled with lime background box */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12">
                    <div className="flex items-center space-x-4 mb-4 md:mb-0">
                        {/* Title Box with POSITIVUS_LIME background */}
                        <div className="p-1 sm:p-2" style={{ backgroundColor: POSITIVUS_LIME }}>
                            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: POSITIVUS_DARK }}>
                                Testimonials
                            </h2>
                        </div>
                        {/* Descriptive Text to the right of the header */}
                        <p className="text-lg text-gray-700 max-w-lg hidden sm:block">
                            Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services.
                        </p>
                    </div>
                </div>

                {/* Testimonial Slider/Container */}
                <div className="relative">
                    {/* Ensures horizontal scroll and snap effect */}
                    <div 
                        className="flex overflow-x-scroll snap-x snap-mandatory pb-4 space-x-4"
                        style={{ scrollSnapType: 'x mandatory' }} // Ensures snap works reliably
                    >
                        {testimonials.map((t, index) => (
                            <TestimonialCard key={index} {...t} />
                        ))}
                    </div>

                    {/* Slider Controls (Dots and Arrows) */}
                    <div className="flex justify-between items-center mt-6">
                        {/* Dots */}
                        <div className="flex space-x-2">
                            {testimonials.map((_, i) => (
                                <span 
                                    key={i} 
                                    // Use POSITIVUS_LIME for the active dot
                                    style={{ backgroundColor: i === currentIndex ? POSITIVUS_LIME : POSITIVUS_DARK }}
                                    className={`h-2 w-2 rounded-full cursor-pointer transition`}
                                    onClick={() => setCurrentIndex(i)}
                                ></span>
                            ))}
                        </div>
                        
                        {/* Arrows */}
                        <div className="flex space-x-4">
                            <button 
                                onClick={handlePrev}
                                className="text-4xl hover:opacity-100 transition"
                                style={{ color: POSITIVUS_DARK, opacity: currentIndex === 0 ? 0.3 : 1 }}
                            >
                                &larr;
                            </button>
                            <button 
                                onClick={handleNext}
                                className="text-4xl hover:opacity-100 transition"
                                style={{ color: POSITIVUS_DARK, opacity: currentIndex === totalSlides - 1 ? 0.3 : 1 }}
                            >
                                &rarr;
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
