import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import WhyBestSection from'./components/WhyBestSection';
import OurServicesSection from './components/OurServicesSection';
import ModernFurnitureSection from './components/ModernFurnitureSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection/>
      <WhyBestSection/>
      <OurServicesSection/>
      <ModernFurnitureSection/>
      <TestimonialsSection/>
      <Footer/> 
    </main>
  )
}
