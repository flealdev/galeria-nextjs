'use client';

import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';

export default function Lightbox({ photos, initialIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(false);
  const [intervalSeconds, setIntervalSeconds] = useState(3);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  // Prevent scrolling when lightbox is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  // Keyboard navigation & Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying(p => !p);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, handleNext, handlePrev]);

  // Slideshow interval
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        handleNext();
      }, intervalSeconds * 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, handleNext, intervalSeconds]);

  if (currentIndex === null || !photos || !photos[currentIndex]) return null;

  const currentPhoto = photos[currentIndex];

  const lightboxContent = (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <div className="lightbox-controls-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button 
              className="icon-button" 
              onClick={() => setIsPlaying(!isPlaying)} 
              title={isPlaying ? "Pausar Slideshow" : "Iniciar Slideshow"}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <input 
                type="number" 
                min="1" 
                max="60" 
                value={intervalSeconds} 
                onChange={(e) => setIntervalSeconds(Number(e.target.value) || 1)}
                onClick={(e) => e.stopPropagation()}
                title="Segundos por foto"
                style={{ 
                  width: '50px', 
                  background: 'rgba(255,255,255,0.1)', 
                  border: '1px solid var(--glass-border)', 
                  color: 'white', 
                  borderRadius: '6px', 
                  padding: '4px 8px',
                  outline: 'none',
                  fontFamily: 'inherit'
                }} 
              />
              <span>segundos</span>
            </div>
          </div>
          <div className="slideshow-counter">
            {currentIndex + 1} / {photos.length}
          </div>
          <button className="icon-button close" onClick={onClose} title="Fechar">&times;</button>
        </div>
        
        {photos.length > 1 && (
          <button className="lightbox-nav prev" onClick={handlePrev}>&#10094;</button>
        )}
        
        <img 
          key={currentPhoto.relativePath} // Key ensures React remounts the img tag and re-triggers animations if wanted
          src={`local-media://${encodeURIComponent(currentPhoto.relativePath)}`} 
          alt={currentPhoto.name} 
          className="lightbox-image fade-in" 
        />
        
        {photos.length > 1 && (
          <button className="lightbox-nav next" onClick={handleNext}>&#10095;</button>
        )}
      </div>
    </div>
  );

  return createPortal(lightboxContent, document.body);
}
