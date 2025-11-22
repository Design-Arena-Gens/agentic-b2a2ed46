export function Footer() {
  return (
    <footer className="mt-16 border-t border-mayinDark/10 bg-white/70 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-sm text-mayinDark/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} GRUPO MAYIN. Todos los derechos reservados.
        </p>
        <p className="text-xs">
          Operado por MAYIN EXPRESS · Servicio de entregas 24/7 en Zaragoza,
          Puebla.
        </p>
      </div>
    </footer>
  );
}
