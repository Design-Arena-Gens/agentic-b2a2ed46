const whatsappUrl = "https://wa.me/522331252947";

export function ContactCard() {
  return (
    <section className="rounded-3xl border border-mayinDark/10 bg-white p-10 shadow-brand">
      <div className="grid gap-6 md:grid-cols-[2fr,1fr] md:items-center">
        <div>
          <h2 className="font-display text-3xl text-mayinDark">
            Listos para tu siguiente entrega
          </h2>
          <p className="mt-3 text-mayinDark/70">
            Somos parte de GRUPO MAYIN: un ecosistema de soluciones locales que
            busca ser tu aliado en cada momento. MAYIN EXPRESS es la rama
            logística que se mantiene despierta 24/7 para resolver tu día.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-mayinDark/70">
            <li>
              <strong className="text-mayinDark">WhatsApp:</strong> 233 125 2947
            </li>
            <li>
              <strong className="text-mayinDark">Pagos:</strong> Efectivo y
              transferencias (CLABE/STP)
            </li>
            <li>
              <strong className="text-mayinDark">Horarios:</strong> Atención y
              entregas 24/7 todos los días
            </li>
          </ul>
        </div>
        <a
          href={whatsappUrl}
          className="flex items-center justify-center rounded-2xl bg-mayinGold px-8 py-6 text-center text-lg font-semibold text-mayinDark shadow-lg shadow-mayinGold/30 transition hover:scale-[1.02] focus:outline-none focus-visible:ring-4 focus-visible:ring-mayinGold/50"
        >
          Pedir pedido ahora
        </a>
      </div>
    </section>
  );
}
