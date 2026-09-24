// Misma respuesta para un enlace vencido, uno mal copiado y la raíz del dominio: no confirma
// si un token existe ni menciona el sistema que lo emitió.
export default function NotFound() {
  return (
    <main className="mx-auto my-16 max-w-sm rounded-lg bg-white p-6 text-center text-black">
      <h1 className="text-lg font-bold">Comprobante no disponible</h1>
      <p className="mt-3 text-sm">
        El enlace no es válido o ya no está disponible. Pedí el comprobante nuevamente en la playa.
      </p>
    </main>
  );
}
