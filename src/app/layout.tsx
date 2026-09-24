import './globals.css';
import type { Metadata, Viewport } from 'next';

// Sin nombre de sistema, sin marca y sin enlaces internos: quien recibe el comprobante no
// tiene por qué enterarse de qué aplicación lo emitió ni cómo llegar a ella.
export const metadata: Metadata = {
  title: 'Comprobante de estacionamiento',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

// A diferencia del sistema, acá el zoom queda habilitado: se lee desde el celular del cliente.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
