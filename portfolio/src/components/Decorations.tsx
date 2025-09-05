import React, { useState, useEffect } from 'react';

const Decorations: React.FC = () => {
  const [popcornCount, setPopcornCount] = useState(0);
  const [showMarquee, setShowMarquee] = useState(true);

  const handlePopcornClick = () => {
    setPopcornCount(prev => prev + 1);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setShowMarquee(prev => !prev);
    }, 15000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Film Strips */}
      <div className="film-strip"></div>
      <div className="film-strip bottom"></div>
      
      {/* Popcorn Decoration */}
      <div 
        className="popcorn-decoration"
        onClick={handlePopcornClick}
        title={`Clicked ${popcornCount} times!`}
      >
        🍿
      </div>
      
      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        ↓
      </div>
      
      {/* Marquee Effect */}
      {showMarquee && <div className="marquee"></div>}
      
      {/* Floating Movie Icons */}
      <div style={{
        position: 'fixed',
        top: '10%',
        left: '5%',
        fontSize: '1.5rem',
        animation: 'float 4s ease-in-out infinite',
        zIndex: -1
      }}>
        🎬
      </div>
      
      <div style={{
        position: 'fixed',
        top: '70%',
        right: '10%',
        fontSize: '1.5rem',
        animation: 'float 3s ease-in-out infinite reverse',
        zIndex: -1
      }}>
        ⭐
      </div>
      
      <div style={{
        position: 'fixed',
        top: '30%',
        left: '10%',
        fontSize: '1.5rem',
        animation: 'float 5s ease-in-out infinite',
        zIndex: -1
      }}>
        🎭
      </div>
    </>
  );
};

export default Decorations;
