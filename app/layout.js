import './globals.css';
import Sidebar from '@/components/Sidebar';

export const metadata = {
  title: 'Galeria de Fotos',
  description: 'Uma elegante Galeria de Fotos nativa',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="app-layout">
          <Sidebar />
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
