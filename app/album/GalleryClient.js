'use client';

import { useState } from 'react';
import Lightbox from '@/components/Lightbox';

export default function GalleryClient({ photos }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <>
      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <div 
            key={photo.name} 
            className="photo-item"
            onClick={() => setSelectedIndex(index)}
          >
            <img 
              src={`local-media://${encodeURIComponent(photo.relativePath)}`} 
              alt={photo.name} 
              loading="lazy"
            />
          </div>
        ))}
      </div>
      
      {selectedIndex !== null && (
        <Lightbox 
          photos={photos} 
          initialIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)} 
        />
      )}
    </>
  );
}
