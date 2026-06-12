'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [albumsWithCovers, setAlbumsWithCovers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!window.electronAPI) return;
      
      try {
        const albums = await window.electronAPI.getAlbums();
        const withCovers = await Promise.all(
          albums.map(async (album) => {
            const cover = await window.electronAPI.getAlbumCover(album);
            return { name: album, cover };
          })
        );
        setAlbumsWithCovers(withCovers);
      } catch (error) {
        console.error("Error loading albums:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="fade-in">
      <h1>Galeria de Fotos</h1>
      <p className="subtitle">Visualize nossas memórias com estilo.</p>
      
      {loading ? (
        <p>Carregando álbuns do sistema...</p>
      ) : (
        <div className="dashboard-grid">
          {albumsWithCovers.map(album => (
            <Link key={album.name} href={`/album?name=${encodeURIComponent(album.name)}`} className="album-card">
              {album.cover ? (
                <img 
                  src={`local-media://${encodeURIComponent(album.cover)}`} 
                  alt={`Capa do álbum ${album.name}`} 
                  className="album-cover" 
                  loading="lazy"
                />
              ) : (
                <div className="album-cover placeholder-icon">📁</div>
              )}
              <div className="album-info">
                <div className="album-title">{album.name}</div>
                <div className="album-meta">Ver álbum completo</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
