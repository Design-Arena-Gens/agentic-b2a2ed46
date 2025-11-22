const highlights = [
  {
    title: "Cobertura local estratégica",
    description:
      "Llegamos a Zaragoza, Puebla y a los municipios cercanos como Huehuetlán, Tenampulco, Ayotoxco y más. Somos vecinos que conocen cada calle.",
    icon: "🗺️"
  },
  {
    title: "Pedidos sin límites",
    description:
      "Compramos en fondas, tiendas, farmacias, ferreterías, mercados, taquerías o donde tú necesites. Tú eliges, nosotros lo llevamos.",
    icon: "🛒"
  },
  {
    title: "Pagos a tu manera",
    description:
      "Aceptamos pagos en efectivo y transferencias. Transparencia total desde la cotización hasta la entrega.",
    icon: "💳"
  },
  {
    title: "Atención humana 24/7",
    description:
      "Escríbenos por WhatsApp cuando quieras: 233 125 2947. Te atendemos con la calidez de un aliado local.",
    icon: "🤝"
  }
];

export function ServiceHighlights() {
  return (
    <section
      id="servicios"
      className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
    >
      {highlights.map((item) => (
        <article
          key={item.title}
          className="group flex flex-col gap-3 rounded-2xl border border-mayinDark/10 bg-white/70 p-6 backdrop-blur transition hover:-translate-y-1 hover:shadow-brand"
        >
          <span className="text-3xl">{item.icon}</span>
          <h3 className="font-display text-2xl text-mayinDark">{item.title}</h3>
          <p className="text-sm text-mayinDark/70">{item.description}</p>
        </article>
      ))}
    </section>
  );
}
