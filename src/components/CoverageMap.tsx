const zones = [
  {
    name: "Zaragoza, Puebla",
    description:
      "Cobertura completa en la cabecera municipal, colonias y fraccionamientos."
  },
  {
    name: "Huehuetlán el Chico y Huehuetlán el Grande",
    description:
      "Entregas para comercios y domicilios, incluyendo comunidades cercanas."
  },
  {
    name: "Tenampulco y Ayotoxco",
    description:
      "Ideal para surtir tiendas, restaurantes y hogares con servicio nocturno."
  },
  {
    name: "Municipios vecinos",
    description:
      "Pregunta por tu comunidad. Si llegamos, coordinamos entrega con gusto."
  }
];

export function CoverageMap() {
  return (
    <section className="rounded-3xl bg-mayinDark px-10 py-12 text-white shadow-brand">
      <h2 className="font-display text-3xl">Cobertura activa</h2>
      <p className="mt-3 max-w-3xl text-white/70">
        Nuestra base es Zaragoza, Puebla, pero gracias a la red de negocios de
        GRUPO MAYIN atendemos la región con logística propia. Si necesitas un
        envío especial, lo coordinamos contigo.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {zones.map((zone) => (
          <article
            key={zone.name}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <h3 className="text-xl font-semibold text-mayinGold">
              {zone.name}
            </h3>
            <p className="mt-2 text-sm text-white/80">{zone.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
