import { useState } from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SignatureDrinks from './components/SignatureDrinks';
import About from './components/About';
import Highlights from './components/Highlights';
import BestsellersAndReviews from './components/BestsellersAndReviews';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((c) => c + 1);
  };

  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navbar cartCount={cartCount} />
      <main>
        <Hero onAddToCart={handleAddToCart} />
        <SignatureDrinks onAddToCart={handleAddToCart} />
        <About />
        <Highlights />
        <BestsellersAndReviews onAddToCart={handleAddToCart} />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
