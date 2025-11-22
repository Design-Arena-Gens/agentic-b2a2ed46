"use client";

import { ContactCard } from "@/components/ContactCard";
import { CoverageMap } from "@/components/CoverageMap";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Navigation } from "@/components/Navigation";
import { ServiceHighlights } from "@/components/ServiceHighlights";
import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1
      }
    );

    const animatedItems = document.querySelectorAll("[data-animate]");
    animatedItems.forEach((item) => {
      item.classList.add("opacity-0", "translate-y-6", "transition-all");
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navigation />
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-16 sm:px-8">
        <div data-animate>
          <Hero />
        </div>
        <section
          data-animate
          className="rounded-3xl border border-mayinDark/10 bg-white/80 p-10 shadow-sm backdrop-blur"
        >
          <div className="grid gap-10 lg:grid-cols-[2fr,1fr]">
            <div className="flow">
              <h2 className="font-display text-3xl text-mayinDark">
                ¿Qué es GRUPO MAYIN?
              </h2>
              <p className="text-mayinDark/70">
                GRUPO MAYIN es la familia de negocios y servicios que nace en
                Zaragoza, Puebla para acompañar la vida diaria de nuestra gente.
                Integramos soluciones modernas, cercanas y confiables que
                responden a lo que necesitas sin salir de la región. MAYIN
                EXPRESS es nuestra línea de logística inmediata, diseñada para
                conectar comercios locales con las personas que los buscan.
              </p>
              <p className="text-mayinDark/70">
                Nuestra promesa es simple: ser el mejor aliado de quienes viven
                aquí. Por eso trabajamos con atención humana, conocimiento real
                de la zona y herramientas digitales que simplifican cada pedido.
              </p>
            </div>
            <div className="rounded-2xl border border-mayinGold/40 bg-mayinGold/10 p-6 text-sm text-mayinDark/80">
              <h3 className="font-display text-xl text-mayinDark">
                MAYIN EXPRESS en números
              </h3>
              <ul className="mt-3 space-y-3">
                <li>
                  <strong className="text-mayinDark">24/7</strong> · Equipo listo
                  para pedidos nocturnos o urgentes
                </li>
                <li>
                  <strong className="text-mayinDark">+30</strong> comercios locales
                  aliados y en crecimiento
                </li>
                <li>
                  <strong className="text-mayinDark">Cobertura</strong> en 6
                  municipios y ampliándose según la demanda
                </li>
              </ul>
            </div>
          </div>
        </section>
        <div data-animate>
          <ServiceHighlights />
        </div>
        <section id="como-funciona" data-animate>
          <HowItWorks />
        </section>
        <section id="cobertura" data-animate>
          <CoverageMap />
        </section>
        <div data-animate>
          <ContactCard />
        </div>
      </main>
      <Footer />
    </>
  );
}
