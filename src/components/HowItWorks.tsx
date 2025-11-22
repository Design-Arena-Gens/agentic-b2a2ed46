const steps = [
  {
    title: "Pide por WhatsApp",
    detail:
      "Envíanos lo que necesitas al 233 125 2947. Puede ser una lista corta, una compra grande o incluso un antojo nocturno."
  },
  {
    title: "Cotizamos en minutos",
    detail:
      "Validamos disponibilidad, calculamos el costo y te confirmamos tiempo estimado de entrega según tu ubicación."
  },
  {
    title: "Entrega segura y puntual",
    detail:
      "Recolectamos tus productos, confirmamos todo y llegamos a la puerta de tu casa sin importar la hora."
  }
];

export function HowItWorks() {
  return (
    <section className="rounded-3xl border border-mayinDark/10 bg-white/80 p-10 shadow-sm backdrop-blur">
      <h2 className="font-display text-3xl text-mayinDark">
        Así funciona MAYIN EXPRESS
      </h2>
      <p className="mt-3 max-w-2xl text-mayinDark/70">
        Somos un servicio flexible, pensado para resolver tu día a día con la
        rapidez y la confianza de un socio local.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-2xl bg-mayinLight p-6 ring-1 ring-mayinGold/20 transition hover:ring-mayinGold/60"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mayinGold/20 font-display text-xl text-mayinDark">
              {index + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-mayinDark">
              {step.title}
            </h3>
            <p className="mt-2 text-sm text-mayinDark/70">{step.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
