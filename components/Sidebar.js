'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    if (window.electronAPI) {
      window.electronAPI.getAlbums().then(setAlbums);
    }
  }, []);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        &nbsp;Galeria de Fotos
      </div>
      <nav className="sidebar-nav">
        <Link href="/" className={`nav-item ${pathname === '/' ? 'active' : ''}`}>
          Início
        </Link>
        {albums.map(album => {
          const href = `/album?name=${encodeURIComponent(album)}`;
          const isActive = pathname === '/album' && typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('name') === album;
          return (
            <Link key={album} href={href} className={`nav-item ${isActive ? 'active' : ''}`}>
              {album}
            </Link>
          );
        })}
      </nav>
      <div className="sidebar-footer" style={{ marginTop: 'auto', padding: '16px' }}>
        <button 
          onClick={() => window.electronAPI && window.electronAPI.toggleFullscreen()}
          className="fullscreen-btn"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
          </svg>
          Tela Cheia
        </button>
      </div>
    </aside>
  );
}
