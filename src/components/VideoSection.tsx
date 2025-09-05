import React, { useState, useRef, forwardRef } from 'react';

const VideoSection = forwardRef<HTMLElement>((props, ref) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleMouseEnter = () => {
    setShowControls(true);
  };

  const handleMouseLeave = () => {
    setShowControls(false);
  };

  return (
    <>
      <h2>Demo Video</h2>
      <div 
        className="video-container"
        onClick={handleVideoClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ cursor: 'pointer' }}
      >
        <video 
          ref={videoRef}
          controls={showControls}
          poster=""
          style={{
            filter: isPlaying ? 'none' : 'brightness(0.8)',
            transition: 'filter 0.3s ease'
          }}
        >
          <source src="/demo.mp4" type="video/mp4" />
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '300px',
            backgroundColor: 'rgba(0,0,0,0.8)',
            color: '#ffd700',
            fontSize: '1.2rem',
            textAlign: 'center',
            padding: '20px'
          }}>
            Video demo will be available soon!<br />
            <small style={{ fontSize: '0.9rem', color: '#ff6b6b' }}>
              (Original file too large for deployment)
            </small>
          </div>
        </video>
        {!isPlaying && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: '4rem',
            color: '#ffd700',
            textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
            pointerEvents: 'none'
          }}>
            ▶️
          </div>
        )}
      </div>
      <div className="video-caption">
      </div>
    </>
  );
});

VideoSection.displayName = 'VideoSection';

export default VideoSection;
