import { notFound } from 'next/navigation';

// La raíz no es una página: sin un token, este dominio no tiene nada que mostrar.
export default function Home() {
  notFound();
}
