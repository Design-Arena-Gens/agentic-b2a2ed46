import Link from "next/link";

const whatsappUrl = "https://wa.me/522331252947";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-mayinDark px-8 py-16 text-white shadow-brand sm:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.25),_transparent_60%)]" />
      <div className="relative z-10 max-w-3xl space-y-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm uppercase tracking-[0.2em] text-mayinGold">
          ⚜️ Grupo Mayin
        </span>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">
          MAYIN EXPRESS: tu aliado 24/7 para comprar y recibir lo que necesitas
        </h1>
        <p className="text-lg text-white/70 sm:text-xl">
          Servicio de entregas a domicilio en Zaragoza, Puebla y municipios
          cercanos. Pedidos personalizados por WhatsApp, pagos en efectivo o por
          transferencia y la confianza de un equipo local que conoce tu ritmo de
          vida.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href={whatsappUrl}
            className="inline-flex items-center justify-center rounded-full bg-mayinGold px-6 py-3 font-semibold text-mayinDark transition hover:scale-[1.02] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-mayinGold focus-visible:ring-offset-2 focus-visible:ring-offset-mayinDark"
          >
            Pedir por WhatsApp
          </Link>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:border-white hover:text-mayinGold focus:outline-none focus-visible:ring-2 focus-visible:ring-mayinGold focus-visible:ring-offset-2 focus-visible:ring-offset-mayinDark"
          >
            Ver servicios
          </a>
        </div>
      </div>
    </section>
  );
}
