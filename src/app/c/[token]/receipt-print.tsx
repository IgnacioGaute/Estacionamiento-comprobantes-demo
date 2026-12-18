'use client';
import { useCallback, useEffect, useRef } from 'react';

// Lo que imprime de verdad la térmica: el cabezal de un rollo de 57/58 mm cubre 48 mm (384 puntos a
// 203 ppp) y el de 80 mm, 72 mm (576 puntos). Un comprobante del ancho del papel salía cortado a la
// derecha. Va pegado al borde izquierdo de la hoja, que es donde la térmica empieza a imprimir.
const IMPRIMIBLE = { 58: 48, 80: 72 } as const;
const MM = 25.4 / 96;

export function ReceiptPrint({ width, autoPrint = true }: { width: 58 | 80; autoPrint?: boolean }) {
  const started = useRef(false);
  const pagina = useRef<HTMLStyleElement>(null);
  const angosto = width === 58;

  // La hoja mide lo que el papel: el ancho del rollo y el alto del comprobante. Con el tamaño
  // explícito el navegador no ofrece A4 ni Carta, y la térmica no avanza papel en blanco hasta
  // completar una hoja. El alto se mide con el comprobante armado como se imprime (la clase
  // `midiendo-termica` aplica las mismas reglas en pantalla, solo mientras se mide).
  const ajustarPagina = useCallback(() => {
    const recibo = document.getElementById('public-receipt');
    if (!recibo || !pagina.current) return;
    document.documentElement.classList.add('midiendo-termica');
    const alto = Math.ceil(recibo.getBoundingClientRect().height * MM) + 3;
    document.documentElement.classList.remove('midiendo-termica');
    pagina.current.textContent = `@media print { @page { size: ${width}mm ${alto}mm; margin: 0; } }`;
  }, [width]);

  useEffect(() => {
    // También con Ctrl+P o el menú del navegador, no solo con el botón.
    window.addEventListener('beforeprint', ajustarPagina);
    document.fonts.ready.then(ajustarPagina);
    return () => window.removeEventListener('beforeprint', ajustarPagina);
  }, [ajustarPagina]);

  useEffect(() => {
    if (!autoPrint || started.current) return;
    started.current = true;
    document.fonts.ready.then(() => { ajustarPagina(); window.print(); });
  }, [autoPrint, ajustarPagina]);

  // Las medidas del comprobante en el papel: en la impresión y mientras se mide su alto.
  const enPapel = (r: string) => `
    ${r} { position: absolute; top: 0; left: 0; width: ${IMPRIMIBLE[width]}mm; max-width: ${IMPRIMIBLE[width]}mm; padding: 2mm ${angosto ? 1.5 : 3}mm 5mm; margin: 0; border: 0; border-radius: 0; box-sizing: border-box; box-shadow: none; }
    ${r} .receipt-print-controls { display: none; }
    /* ${IMPRIMIBLE[width]} mm de ancho no da para los tamaños de pantalla. */
    ${r} .receipt-title { font-size: ${angosto ? 14 : 16}px; }
    ${r} .receipt-plate { font-size: ${angosto ? 17 : 20}px; border-width: 1px; padding: 1.5mm 2mm; }
    ${r} .receipt-total { font-size: ${angosto ? 15 : 17}px; }
    ${r} .receipt-amounts { padding: 2mm; }
    ${angosto ? `${r} dl > div { gap: 2mm; } ${r} dt { font-size: 10px; } ${r} dd { font-size: 12px; }` : ''}`;

  return <>
    <style>{`@media print {
      html, body { background: white !important; color: black !important; margin: 0 !important; padding: 0 !important; min-height: 0 !important; }
      body * { visibility: hidden; }
      #public-receipt, #public-receipt * { visibility: visible; }
      ${enPapel('#public-receipt')}
      /* La térmica imprime en un solo tono: los grises de pantalla salen lavados o sucios. */
      #public-receipt, #public-receipt * { color: #000 !important; border-color: #000 !important; }
    }
    ${enPapel('html.midiendo-termica #public-receipt')}`}</style>
    {/* El tamaño de la hoja: lo escribe ajustarPagina justo antes de imprimir. */}
    <style ref={pagina}>{`@media print { @page { size: ${width}mm 120mm; margin: 0; } }`}</style>
    <div className="receipt-print-controls mt-2 space-y-2">
      <button type="button" className="block w-full rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold transition-colors hover:bg-neutral-50" onClick={() => { ajustarPagina(); window.print(); }}>Imprimir comprobante</button>
      <p className="text-center text-xs text-neutral-600">Elegí tu térmica: la hoja ya tiene el ancho del rollo de {width} mm.</p>
    </div>
  </>;
}
