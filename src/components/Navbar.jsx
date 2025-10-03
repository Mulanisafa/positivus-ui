import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ['About us', 'Services', 'Use Cases', 'Pricing', 'Blog'];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      {/* Increased vertical padding (py-5) for a taller, more professional header */}
      <nav className="flex justify-between items-center max-w-7xl mx-auto py-5 px-6 lg:px-12">
        {/* Logo */}
        <div className="flex items-center space-x-2 text-xl font-bold text-gray-900">
          <span className="text-green-600 font-extrabold">✦</span>
          Positivus
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
              className="text-gray-700 hover:text-green-600 transition duration-150 text-base font-medium"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Request a Quote Button (Desktop) */}
        <button className="hidden lg:block border border-green-700 text-green-700 px-6 py-2 rounded-lg hover:bg-green-50 transition duration-150 text-sm font-medium">
          Request a quote
        </button>

        {/* Mobile Menu Button */}
        <button className="lg:hidden text-2xl" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white px-6 pb-4 shadow-inner">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
              className="block py-2 text-gray-700 hover:text-green-600 text-base font-medium"
              onClick={() => setIsOpen(false)} // Close menu on click
            >
              {item}
            </a>
          ))}
          <button className="mt-4 w-full border border-green-700 text-green-700 px-6 py-2 rounded-lg text-sm font-medium" onClick={() => setIsOpen(false)}>
            Request a quote
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
