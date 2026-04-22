import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TypographyHero from './components/TypographyHero';
import InfiniteGallery from './components/InfiniteGallery';
import LogoShowcase from './components/LogoShowcase';
import Testimonials from './components/Testimonials';
import AboutStats from './components/AboutStats';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <TypographyHero />
        <InfiniteGallery />
        <LogoShowcase />
        <Testimonials />
        <AboutStats />
      </main>
      <Footer />
    </div>
  );
}

export default App;
