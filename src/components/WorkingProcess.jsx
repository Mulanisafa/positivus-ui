import React, { useState } from 'react';

// Define Positivus brand colors for consistency
const POSITIVUS_LIME = '#B9FF66';
const POSITIVUS_DARK = '#101010';

// --- Working Process Components ---

/**
 * Renders an individual accordion item for the working process.
 */
const ProcessItem = ({ step, title, content, isOpen, onClick }) => {
    // The open step uses the lime background. Closed steps use white with a border.
    const bgColor = isOpen ? POSITIVUS_LIME : '#FFFFFF';
    const borderColor = isOpen ? 'border-none' : 'border border-black';
    const contentId = `process-content-${step}`;

    return (
        <div 
            // Apply border and shadow classes
            className={`mb-4 rounded-xl overflow-hidden transition-all duration-300 ${borderColor} shadow-md`}
            style={{ backgroundColor: bgColor }}
        >
            <div 
                className={`flex justify-between items-center p-6 cursor-pointer`} 
                onClick={onClick}
            >
                <div className="flex items-center space-x-6">
                    {/* Step Number Styling (Subdued/Faded black) */}
                    <span 
                        className={`text-4xl font-extrabold`}
                        style={{ color: POSITIVUS_DARK, opacity: 0.5 }}
                    >
                        {`0${step}`}
                    </span>
                    {/* Title */}
                    <h3 className="text-xl font-bold" style={{ color: POSITIVUS_DARK }}>
                        {title}
                    </h3>
                </div>
                
                {/* Toggle Icon */}
                <span className="text-3xl font-light" style={{ color: POSITIVUS_DARK }}>
                    {isOpen ? '−' : '+'}
                </span>
            </div>

            {/* Collapsible Content Area */}
            <div 
                id={contentId}
                // Tailwind classes for smooth transition
                className={`transition-all duration-500 ease-in-out overflow-hidden`}
                style={{ 
                    // Use max-height/opacity for smooth open/close effect
                    maxHeight: isOpen ? '200px' : '0', 
                    opacity: isOpen ? 1 : 0, 
                    // Apply padding only when open
                    padding: isOpen ? '0 1.5rem 1.5rem 1.5rem' : '0' 
                }}
            >
                <p className="text-gray-700 text-base" style={{ color: POSITIVUS_DARK }}>
                    {content}
                </p>
            </div>
        </div>
    );
};

/**
 * Main component for the Working Process section with an interactive accordion.
 */
export const WorkingProcess = () => {
    // State to manage the currently open accordion step (default to 1)
    const [openStep, setOpenStep] = useState(1); 

    const processData = [
        { step: 1, title: "Consultation", content: "During the initial consultation, we'll discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to meet your requirements." },
        { step: 2, title: "Research and Strategy Development", content: "We conduct thorough market research and competitive analysis to develop a customized digital marketing strategy tailored to your business. This includes identifying key opportunities and outlining actionable steps." },
        { step: 3, title: "Implementation and Monitoring", content: "The strategy is put into action, and performance is continuously monitored. We use data to make necessary adjustments to ensure optimal results." },
    ];

    const handleToggle = (step) => {
        // Toggle the step: if already open, close it (set to null); otherwise, open the new step
        setOpenStep(openStep === step ? null : step);
    };

    return (
        <section id="process" className="py-16 sm:py-24 bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header Structure: Title box on the left, descriptive text slightly elevated on the right of the title. */}
            <div className="flex flex-col md:flex-row md:items-start justify-start mb-12">
                
                {/* Left Side Group (Title Box + Text) */}
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                    
                    {/* Title Container (The Green Box) */}
                    <div className="p-1 sm:p-2" style={{ backgroundColor: POSITIVUS_LIME }}>
                        <h2 className="text-2xl sm:text-3xl font-bold whitespace-nowrap" style={{ color: POSITIVUS_DARK }}>
                            Our Working Process
                        </h2>
                    </div>
                    
                    {/* Descriptive Text (Aligned to the right of the title box, shifted up slightly) 
                        --- FONT SIZE UPDATED FROM 'text-sm' to 'text-base' ---
                    */}
                    <p className="text-lg text-gray-700 max-w-lg -translate-y-2 hidden sm:block">
                        Step-by-Step Guide to Achieving Your Business Goals
                    </p>
                </div>
            </div>

            {/* Accordion Items */}
            <div className="mt-8">
                {processData.map((item) => (
                    <ProcessItem
                        key={item.step}
                        step={item.step}
                        title={item.title}
                        content={item.content}
                        isOpen={openStep === item.step}
                        onClick={() => handleToggle(item.step)}
                    />
                ))}
            </div>
        </section>
    );
};

export default WorkingProcess;
