import Link from "next/link";

const whatsappUrl = "https://wa.me/522331252947";

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 border-b border-mayinDark/10 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
          <span className="text-2xl">⚜️</span>
          <span className="font-display text-lg text-mayinDark">
            GRUPO MAYIN
          </span>
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium text-mayinDark/70">
          <a href="#servicios" className="hover:text-mayinDark">
            Servicios
          </a>
          <a href="#como-funciona" className="hover:text-mayinDark">
            Cómo funciona
          </a>
          <a href="#cobertura" className="hover:text-mayinDark">
            Cobertura
          </a>
          <Link
            href={whatsappUrl}
            className="rounded-full bg-mayinDark px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-mayinGold hover:text-mayinDark focus:outline-none focus-visible:ring-2 focus-visible:ring-mayinGold"
          >
            Pedir pedido
          </Link>
        </div>
      </nav>
    </header>
  );
}
