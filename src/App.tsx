import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import MerolaStory from './sections/MerolaStory';
import ProductShowcase from './sections/ProductShowcase';
import Formula from './sections/Formula';
import WhyChoose from './sections/WhyChoose';
import Testimonials from './sections/Testimonials';
import StoryBanner from './sections/StoryBanner';
import CTA from './sections/CTA';

const App = () => (
  <div className="min-h-screen overflow-hidden bg-cream text-darkgreen">
    <Navbar />
    <main className="space-y-16">
      <Hero />
      <About />
      <MerolaStory />
      <ProductShowcase />
      <Formula />
      <WhyChoose />
      <Testimonials />
      <StoryBanner />
      <CTA />
    </main>
    <Footer />
  </div>
);

export default App;
