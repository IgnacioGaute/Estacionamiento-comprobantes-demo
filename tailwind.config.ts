import type { Config } from 'tailwindcss';

// Tema por defecto a propósito: el comprobante se imprime en térmica y se guarda como imagen,
// así que va en blanco y negro y no comparte la identidad visual del sistema.
export default {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: {} },
  plugins: [],
} satisfies Config;
