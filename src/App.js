import { useEffect, useRef, useState } from 'react';
import $ from 'jquery';
import 'jquery.ripples';
import './App.css';
import relax from './DSC_6670.jpg'
import cafe from './DSC_6539.jpg'
import food from './DSC_6764.jpg'
import MenuComponent from './MenuComponent';
import cafeLeaf from './cafe-blue-leaf.png';

function App() {
  const heroRef = useRef(null);
  const logoRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    // Simulate loading completion after 2 seconds
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
      // Remove loading screen from DOM after animations complete (1.4s total)
      setTimeout(() => {
        setShowLoading(false);
      }, 1400);
    }, 2000);

    if (heroRef.current) {
      try {
        $(heroRef.current).ripples({
          resolution: 512,
          imageUrl: './DSC_6603.jpeg',
          dropRadius: 10,
          perturbance: 0.005,
        });
      } catch (e) {
        console.error('Ripples effect not supported:', e);
      }
    }

    const handleScroll = () => {
      if (!logoRef.current || !heroRef.current) return;

      const scrollY = window.scrollY;
      const heroHeight = heroRef.current.offsetHeight;

      // Logo should smoothly move from center to top as user scrolls
      const scrollProgress = Math.min(scrollY / heroHeight, 1);

      // Smoothly interpolate translateY from 45vh to 0vh
      const translateY = 45 * (1 - scrollProgress);
      const scale = 2 - scrollProgress;

      // Apply transforms with GPU acceleration
      // Original 3D: translate3d(-50%, ${translateY}vh, 0) scale3d(${scale}, ${scale}, 1) with transformStyle: 'preserve-3d'
      logoRef.current.style.transform = `translate(-50%, ${translateY}vh) scale(${scale})`;
      logoRef.current.style.willChange = 'transform';

      // Apply color transition to logo text
      // White to black transition
      const r = Math.round(255 - (255 - 0) * scrollProgress);
      const g = Math.round(255 - (255 - 0) * scrollProgress);
      const b = Math.round(255 - (255 - 0) * scrollProgress);
      logoRef.current.style.color = `rgb(${r}, ${g}, ${b})`;

      // Apply color transition to navbar links (white to dark brown)
      const navLinks = document.querySelectorAll('.nav a');
      navLinks.forEach(link => {
        link.style.color = `rgb(${r}, ${g}, ${b})`;
      });

      setIsScrolled(scrollProgress >= 1);
    };

    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe all description sections
    const descriptions = document.querySelectorAll('.description');
    descriptions.forEach(desc => observer.observe(desc));

    // Observe all images
    const images = document.querySelectorAll('.images img');
    images.forEach(img => observer.observe(img));

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => {
      clearTimeout(loadingTimer);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      const currentHeroRef = heroRef.current;
      if (currentHeroRef) {
        try {
          $(currentHeroRef).ripples('destroy');
        } catch (e) {
          console.error('Error destroying ripples:', e);
        }
      }
    };
  }, []);

  return (
    <div className="App">
      {showLoading && (
        <div className={`loading-screen ${!isLoading ? 'fade-out' : ''}`}>
          <img src={cafeLeaf} alt="Cafe Blue Leaf" className="loading-leaf" />
          <div className="loading-bar-container">
            <div className="loading-bar"></div>
          </div>
        </div>
      )}

      <div className="nav">
        <ul>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
        <ul>
          <li><a href="/blue-window">Stay at Blue Window</a></li>
          <li><a href="https://instagram.com">Instagram</a></li>
        </ul>
      </div>

      <h1 ref={logoRef} className={`hero-logo ${isScrolled ? 'scrolled' : ''}`}>café blue</h1>

      <div ref={heroRef} className="hero-section">
        <p className="bottom">Boutique Hotel in Junquillal, Costa Rica</p>
      </div>
      <div className='description'>
        <br></br><br></br>
        <h1>Join us for comida típica & a cup of coffee.</h1>
        <p>
        <br></br><br></br>
        Cafe Blue is the cafe attached to the boutique villas "Blue Window". Cafe Blue and Blue Window are located minutes from the beach in Junquillal, Costa Rica. 

        
        </p>
      </div>
      <div className='images'>
        {/* <img src={relax} alt="Relaxing at Cafe Blue" /> */}
        <img src={cafe} alt="Cafe Blue interior" />
        <img src={food} alt="Traditional Costa Rican food" />
      </div>
      <div className='description'>
        <h4>
        Our traditional or “tipico” breakfast comes with eggs, pinto, avocado, cheese, fruit, and a cup of regular coffee. Our pancake breakfast comes with pancakes or a crepe, syrup or nutella, fruit, and a cup of regular coffee. And of course, we serve black coffee, cappuccinos, and lattes.
        </h4>
      </div>
      <div className='menu'>
        <MenuComponent/>
      </div>

    </div>
  );
}

export default App;
