import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Logos from './Logos';
import Services from './Services';
import WorkingProcess from './WorkingProcess';
import Testimonials from './Testimonials';
import Footer from './Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <main className="pt-20"> {/* Adjusted for fixed navbar */}
        <Hero />
        <Logos />
        <Services />
        <WorkingProcess />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;