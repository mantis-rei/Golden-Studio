import BackgroundScrollAnimation from './components/BackgroundScrollAnimation';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery3D from './components/Gallery3D';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-transparent min-h-screen text-white font-sans antialiased overflow-x-hidden relative selection:bg-gold selection:text-dark-bg">
      <BackgroundScrollAnimation />
      
      <div className="relative z-10 flex flex-col">
        {/* Dynamic Navigation Bar */}
      <Navbar />

      {/* Hero Section with canvas-like particle background */}
      <Hero />

      {/* Staggered Story Section */}
      <About />

      {/* Services Grid with 3D Float Cards */}
      <Services />

      {/* The Showstopper: Immersive 3D Rotating Gallery (Linked to Scroll) */}
      <Gallery3D />

      {/* Interactive Booking & Floating Form */}
      <Contact />

      {/* Responsive Footer with Circular Hover States */}
      <Footer />
      </div>
    </div>
  );
}
