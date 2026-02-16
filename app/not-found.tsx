import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-shell py-16 sm:py-24">
      <div className="surface-card mx-auto max-w-2xl p-8 text-center sm:p-12">
        <p className="text-sm font-semibold text-primary">404</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Página no encontrada</h1>
        <p className="mt-3 text-muted">El contenido que buscas no existe o se ha movido.</p>
        <Link href="/" className="button-primary mt-6">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
