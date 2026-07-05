import React, { useEffect, useRef, useState } from 'react';

const CONFIG = {
  totalFrames: 240,
  framePrefix: 'ezgif-frame-',
  frameExtension: '.jpg',
  framesDir: '/Hero_frames/',
  easing: 0.08,
};

export default function BackgroundScrollAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const stateRef = useRef({
    currentFrame: 0,
    targetFrame: 0,
    lastRenderedFrame: -1,
  });

  useEffect(() => {
    let animationFrameId: number;
    const images = imagesRef.current;
    
    // Preload
    const preloadImages = () => {
      let loadedCount = 0;
      
      const checkFinished = () => {
        loadedCount++;
        setLoadingPercent(Math.round((loadedCount / CONFIG.totalFrames) * 100));
        
        if (loadedCount === CONFIG.totalFrames) {
          setTimeout(() => setIsLoaded(true), 400);
        }
      };

      for (let i = 1; i <= CONFIG.totalFrames; i++) {
        const img = new Image();
        const frameNum = String(i).padStart(3, '0');
        
        img.onload = checkFinished;
        img.onerror = () => {
          console.error(`Failed to load frame ${frameNum}`);
          checkFinished();
        };
        
        img.src = `${CONFIG.framesDir}${CONFIG.framePrefix}${frameNum}${CONFIG.frameExtension}`;
        images.push(img);
      }
    };

    const drawFrame = (frameIndex: number) => {
      const state = stateRef.current;
      const canvas = canvasRef.current;
      if (!canvas || frameIndex === state.lastRenderedFrame) return;

      const img = images[frameIndex];
      if (!img || !img.complete) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;

      const canvasRatio = canvasWidth / canvasHeight;
      const imgRatio = imgWidth / imgHeight;

      let drawWidth, drawHeight, drawX, drawY;

      if (canvasRatio > imgRatio) {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imgRatio;
        drawX = 0;
        drawY = (canvasHeight - drawHeight) / 2;
      } else {
        drawWidth = canvasHeight * imgRatio;
        drawHeight = canvasHeight;
        drawX = (canvasWidth - drawWidth) / 2;
        drawY = 0;
      }

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      
      state.lastRenderedFrame = frameIndex;
    };

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const scale = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * scale;
      canvas.height = window.innerHeight * scale;
      
      stateRef.current.lastRenderedFrame = -1;
      drawFrame(Math.round(stateRef.current.currentFrame));
    };

    const updateScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      
      const scrollFraction = window.scrollY / scrollHeight;
      stateRef.current.targetFrame = Math.min(
        CONFIG.totalFrames - 1,
        Math.max(0, Math.floor(scrollFraction * CONFIG.totalFrames))
      );
    };

    const animate = () => {
      const state = stateRef.current;
      const diff = state.targetFrame - state.currentFrame;
      
      if (Math.abs(diff) < 0.005) {
        state.currentFrame = state.targetFrame;
      } else {
        state.currentFrame += diff * CONFIG.easing;
      }

      drawFrame(Math.round(state.currentFrame));
      animationFrameId = requestAnimationFrame(animate);
    };

    preloadImages();
    resizeCanvas();
    animate();

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-screen h-screen object-cover z-0 block pointer-events-none"
      />
      
      {!isLoaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-700 pointer-events-none">
          <div className="flex flex-col items-center gap-4">
            <div className="text-3xl font-light tracking-[0.15em] text-white font-sans tabular-nums opacity-90">
              {String(loadingPercent).padStart(2, '0')}%
            </div>
            <div className="relative w-48 h-[2px] bg-white/10 rounded overflow-hidden">
              <div 
                className="absolute h-full bg-gradient-to-r from-gray-600 to-white shadow-[0_0_8px_rgba(255,255,255,0.4)] transition-all duration-100 ease-out"
                style={{ width: `${loadingPercent}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
