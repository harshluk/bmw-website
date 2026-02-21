import React, { useEffect, useRef, useState } from 'react';
import './HeroSequence.css';

const HeroSequence = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const frameCount = 80;

  useEffect(() => {
    // Preload images
    const loadImages = async () => {
      const loadedImages = [];
      let loadedCount = 0;
      
      for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        const frameIndex = i.toString().padStart(3, '0');
        img.src = `/images/Sequence/Create_a_3d_1080p_202602211039_${frameIndex}.jpg`;
        
        await new Promise((resolve) => {
          img.onload = () => {
            loadedCount++;
            loadedImages[i] = img;
            resolve();
          };
          img.onerror = () => {
             // Fallback if image not found to avoid blocking
             loadedImages[i] = img;
             resolve();
          };
        });
      }
      setImages(loadedImages);
      setLoaded(true);
    };

    loadImages();
  }, []);

  useEffect(() => {
    if (!loaded || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    const resizeCanvas = () => {
      // Use device pixel ratio for sharp rendering on retina screens
      const ratio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      
      // Initial render
      renderFrame(currentFrame);
    };

    let currentFrame = 0;
    
    const renderFrame = (index) => {
      if (images[index]) {
        const img = images[index];
        // Calculate dimensions to cover the screen (like object-fit: cover)
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        
        let drawWidth, drawHeight, offsetX, offsetY;
        
        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          drawHeight = canvas.height;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    const handleScroll = () => {
      const { top, height } = containerRef.current.getBoundingClientRect();
      const maxScroll = height - window.innerHeight;
      
      // Calculate scroll progress (0 to 1) based on element position
      let scrollProgress = -top / maxScroll;
      
      // Clamp between 0 and 1
      scrollProgress = Math.max(0, Math.min(1, scrollProgress));
      
      const nextFrame = Math.round(scrollProgress * (frameCount - 1));
      
      if (nextFrame !== currentFrame) {
        currentFrame = nextFrame;
        requestAnimationFrame(() => renderFrame(currentFrame));
      }
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    resizeCanvas();
    handleScroll(); // Trigger initial scroll processing

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [loaded, images]);

  return (
    <div className="hero-sequence-container" ref={containerRef}>
      <div className="sticky-canvas-wrapper">
        <canvas ref={canvasRef} className="sequence-canvas" />
        
        {/* Overlay Content */}
        <div className="hero-overlay-content">
          {!loaded && (
             <div className="loader">Initializing Engine...</div>
          )}
          {loaded && (
            <div className="hero-text-content">
              <h1 className="hero-title">THE ULTIMATE<br/>DRIVING MACHINE</h1>
              <p className="hero-subtitle">Experience a new dimension of performance.</p>
              <button className="hero-btn">Discover More</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroSequence;
