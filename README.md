# Comprobantes públicos

Servicio aparte que muestra los comprobantes de entrada y salida que se entregan al cliente por
QR, WhatsApp o impresión térmica. Vive en su propio dominio para que el enlace que recibe el
cliente no exponga el dominio del sistema de gestión.

Es solo lectura: no tiene sesión, ni login, ni panel. Todo lo que hace es pedirle al backend
`GET /public/parking-receipts/:token` y dibujar el resultado.

## Rutas

| Ruta | Qué hace |
| --- | --- |
| `/c/<token>` | Comprobante. El token son 64 caracteres hex (256 bits) que genera el backend. |
| `/c/<token>?print=58` o `?print=80` | Lo mismo, con el layout de papel térmico y abriendo el diálogo de impresión. |
| cualquier otra | 404 neutro — no confirma si un token existe ni menciona el sistema. |

## Desarrollo

```bash
pnpm install
cp .env.example .env      # API_URL apuntando al backend
pnpm dev                  # http://localhost:3001
```

Para probarlo de punta a punta hace falta el backend andando y, en el front del sistema,
`NEXT_PUBLIC_RECEIPTS_URL=http://localhost:3001`: esa variable es la que arma el enlace del QR y
de WhatsApp.

## Deploy en Railway

1. Subí esta carpeta a su propio repo de GitHub.
2. En el proyecto de Railway: **New → GitHub Repo** y elegí ese repo. No hace falta un template:
   Nixpacks detecta Next.js y corre `build` y `start` solo.
3. **Variables:** `API_URL` = la URL pública del backend (la misma que usa el front, sin barra
   final). No agregues nada con prefijo `NEXT_PUBLIC_`: lo que lleve ese prefijo termina en el
   navegador del cliente.
4. **Settings → Networking → Generate Domain.** Ese `*.up.railway.app` es el dominio que van a
   ver los clientes. Copialo.
5. En el servicio del front del sistema, seteá `NEXT_PUBLIC_RECEIPTS_URL` con ese dominio y
   redesplegá. Los comprobantes nuevos ya salen con el enlace nuevo.

`next start` toma el puerto de `PORT`, que Railway inyecta solo. No hay que configurarlo.

## Cambios que hay que replicar

Estos archivos son copias de los del front (`../estacionamiento-front-demo`) y no están
compartidos por código. Si cambia el comprobante allá, hay que traer el cambio acá:

| Acá | Origen |
| --- | --- |
| `src/components/parking-receipt-view.tsx` | `src/components/parking-receipt-view.tsx` (el front lo sigue usando en el diálogo de entrega) |
| `src/types/parking-receipt.type.ts` | el tipo `ParkingReceiptSnapshot` del backend |
| `src/utils/parking-receipt-export.ts` | se movió acá; el front ya no lo usa |
| `src/app/c/[token]/receipt-*.tsx` | se movieron acá desde `src/app/comprobantes/[token]/` |

El test de exportación PNG/PDF vive en el backend
(`../estacionamiento-back-demo/test/parking-receipt-export.test.cjs`) y lee
`src/utils/parking-receipt-export.ts` de este repo.
