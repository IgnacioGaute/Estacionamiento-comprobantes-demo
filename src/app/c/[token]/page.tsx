import { notFound } from 'next/navigation';
import type { ParkingReceiptSnapshot } from '@/types/parking-receipt.type';
import { ParkingReceiptView } from '@/components/parking-receipt-view';
import { ReceiptPrint } from './receipt-print';
import { ReceiptDownloads } from './receipt-downloads';

// El comprobante se pide al backend desde el servidor y con `API_URL` (no `NEXT_PUBLIC_`): así el
// navegador del cliente recibe solo el HTML del comprobante y nunca la dirección de la API.
export const dynamic = 'force-dynamic';

export default async function PublicReceiptPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ print?: string }>;
}) {
  const { token } = await params;
  // Un token siempre son 64 hex: cualquier otra cosa ni llega al backend.
  if (!/^[a-f0-9]{64}$/.test(token)) notFound();

  const api = process.env.API_URL?.replace(/\/+$/, '');
  if (!api) throw new Error('Falta configurar API_URL.');

  let response: Response;
  try {
    response = await fetch(`${api}/public/parking-receipts/${token}`, { cache: 'no-store' });
  } catch {
    return <ReceiptError />;
  }
  if (response.status === 404) notFound();
  if (!response.ok) return <ReceiptError />;

  const receipt: ParkingReceiptSnapshot = await response.json();
  const { print } = await searchParams;
  const width = print === '58' ? 58 : 80;

  return (
    <div className="min-h-dvh px-4 py-6 sm:py-10">
      <main
        id="public-receipt"
        className="mx-auto max-w-[400px] rounded-2xl bg-white p-6 text-black shadow-[0_1px_3px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.10)] ring-1 ring-black/5"
      >
        <ParkingReceiptView receipt={receipt} />
        <ReceiptDownloads receipt={receipt} />
        <ReceiptPrint width={width} autoPrint={print === '58' || print === '80'} />
      </main>
    </div>
  );
}

function ReceiptError() {
  return (
    <main className="mx-auto my-16 max-w-sm rounded-lg bg-white p-6 text-center text-black">
      <h1 className="text-lg font-bold">No se pudo cargar el comprobante</h1>
      <p className="mt-3 text-sm">Volvé a intentarlo en un momento.</p>
    </main>
  );
}
