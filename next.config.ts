import type { NextConfig } from 'next';

// Este servicio solo sirve comprobantes públicos. No hay sesión, ni panel, ni nada del sistema:
// el dominio se entrega a clientes por QR/WhatsApp, así que no debe delatar la app interna.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Un comprobante puede cambiar (una entrada abierta se cierra): nunca se cachea.
          { key: 'Cache-Control', value: 'no-store' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          // Al abrir un enlace desde el comprobante no viaja el token en el Referer.
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
    ];
  },
};

export default nextConfig;
