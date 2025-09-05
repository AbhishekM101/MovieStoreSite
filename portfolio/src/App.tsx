import React, { useEffect, useRef } from 'react';
import './styles/App.css';
import AnimatedHeader from './components/AnimatedHeader';
import AboutSection from './components/AboutSection';
import QuestionSection from './components/QuestionSection';
import VideoSection from './components/VideoSection';
import Decorations from './components/Decorations';
import AnimatedSection from './components/AnimatedSection';

function App() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const currentRefs = sectionRefs.current;
    currentRefs.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      currentRefs.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const addToRefs = (el: HTMLElement | null) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  return (
    <div className="App">
      <Decorations />
      <div className="container">
        <AnimatedHeader />
        
        <AnimatedSection ref={addToRefs} className="section photo-section">
          <AboutSection />
        </AnimatedSection>
        
        <AnimatedSection ref={addToRefs} className="section">
          <QuestionSection 
            questionNumber={1}
                      title="GT Movie Store Description"
          answer="My site is a simple Django app where you can browse a catalog of movies with posters, descriptions, and prices, and you can quickly search by title. You can create an account or log in to leave your own reviews on a movie, and you can edit or delete those reviews later. When you want to buy something, you add movies to your cart, choose quantities, and the total updates while you keep exploring. During checkout the cart is saved as an order with individual line items, and you get a clear confirmation with the order number. You can open the Orders page anytime to see your purchase history with dates, totals, and links back to each movie. The site keeps you signed in using sessions, uses secure forms, and I manage content through Django's admin."
          />
        </AnimatedSection>
        
        <AnimatedSection ref={addToRefs} className="section">
          <QuestionSection 
            questionNumber={2}
                      title="Process Description"
          answer="I started by reading each chapter of the textbook and typing out the sample code as I went. When I hit parts I didn't understand, I watched videos and used online resources to figure out how to add those pieces because some sections of the book were confusing. If I still got stuck, I checked the project's GitHub to compare files, but it had some errors so it wasn't very helpful. Most of the time I just followed the book closely and copied the code into my project step by step. The textbook's code was usually correct, but I had to reread parts a few times before everything really clicked."
          />
        </AnimatedSection>
        
        <AnimatedSection ref={addToRefs} className="section video-section">
          <VideoSection />
        </AnimatedSection>
      </div>
    </div>
  );
}

export default App;