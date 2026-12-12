import TopBar           from './components/TopBar';
import Navbar            from './components/Navbar';
import Hero              from './components/Hero';
import SpecialsCarousel  from './components/SpecialsCarousel';
import AboutHoursRow     from './components/AboutHoursRow';
import ValuesStrip       from './components/ValuesStrip';
import InstagramGallery  from './components/InstagramGallery';
import Footer            from './components/Footer';

export default function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Hero />
      <SpecialsCarousel />
      <AboutHoursRow />
      <ValuesStrip />
      <InstagramGallery />
      <Footer />
    </>
  );
}
