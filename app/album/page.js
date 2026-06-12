'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import GalleryClient from './GalleryClient';

function AlbumContent() {
  const searchParams = useSearchParams();
  const rawName = searchParams.get('name');
  const albumName = rawName ? decodeURIComponent(rawName) : '';
  
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!albumName || !window.electronAPI) return;
      setLoading(true);
      try {
        const fetchedPhotos = await window.electronAPI.getPhotosInAlbum(albumName);
        setPhotos(fetchedPhotos);
      } catch (error) {
        console.error("Error fetching photos:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [albumName]);

  if (!albumName) return <p>Nenhum álbum selecionado.</p>;

  return (
    <div className="fade-in">
      <h1>{albumName}</h1>
      <p className="subtitle">{loading ? 'Carregando fotos do sistema...' : `${photos.length} foto(s) neste álbum.`}</p>
      
      {!loading && (
        photos.length > 0 ? (
          <GalleryClient photos={photos} />
        ) : (
          <p>Nenhuma foto suportada encontrada neste álbum.</p>
        )
      )}
    </div>
  );
}

export default function AlbumPage() {
  return (
    <Suspense fallback={<p>Carregando...</p>}>
      <AlbumContent />
    </Suspense>
  );
}
