'use client';
import { useEffect, useRef } from 'react';

export function ReceiptPrint({ width, autoPrint = true }: { width: 58 | 80; autoPrint?: boolean }) {
  const started = useRef(false);
  useEffect(() => {
    if (!autoPrint || started.current) return;
    started.current = true;
    document.fonts.ready.then(() => window.print());
  }, [autoPrint]);
  return <>
    <style>{`@media print {
      @page { size: auto; margin: 0; }
      html, body { background: white !important; color: black !important; margin: 0 !important; padding: 0 !important; min-height: 0 !important; }
      body * { visibility: hidden; }
      #public-receipt, #public-receipt * { visibility: visible; }
      #public-receipt { position: absolute; top: 0; left: 0; width: ${width}mm; max-width: ${width}mm; padding: 3mm; margin: 0; border: 0; border-radius: 0; box-sizing: border-box; box-shadow: none; }
      #public-receipt .receipt-print-controls { display: none; }
      /* La térmica imprime en un solo tono: los grises de pantalla salen lavados o sucios. */
      #public-receipt, #public-receipt * { color: #000 !important; border-color: #000 !important; }
      /* ${width} mm de ancho no da para los tamaños de pantalla. */
      #public-receipt .receipt-title { font-size: ${width === 58 ? 14 : 16}px; }
      #public-receipt .receipt-plate { font-size: ${width === 58 ? 17 : 20}px; border-width: 1px; padding: 1.5mm 2mm; }
      #public-receipt .receipt-total { font-size: ${width === 58 ? 15 : 17}px; }
      #public-receipt .receipt-amounts { padding: 2mm; }
    }`}</style>
    <div className="receipt-print-controls mt-2 space-y-2">
      <button type="button" className="block w-full rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold transition-colors hover:bg-neutral-50" onClick={() => window.print()}>Imprimir comprobante</button>
      <p className="text-center text-xs text-neutral-600">Seleccioná tu térmica USB y papel de {width} mm. Desactivá encabezados y pies de página.</p>
    </div>
  </>;
}
