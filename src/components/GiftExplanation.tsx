import { Reveal } from "@/components/Reveal";
import { SmileIcon, GiftBoxIcon } from "@/components/icons";

export function GiftExplanation() {
  return (
    <section className="bg-cream px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-brown-dark sm:text-3xl">
            Estamos esperando a chegada da nossa pequena
          </h2>
          <p className="mt-4 text-lg text-brown">
            e adoraríamos contar com você nesse momento tão especial.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="mt-12 font-display text-xl font-bold text-rose-deep">
            Como funciona o presente
          </h3>
        </Reveal>

        <div className="mt-6 grid gap-4 text-left sm:grid-cols-2">
          <Reveal delay={150}>
            <div className="h-full rounded-2xl border border-brown/15 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-deep/10">
                <SmileIcon className="h-6 w-6 text-rose-deep" />
              </span>
              <p className="mt-3 font-display font-bold text-rose-deep">Confirme sua presença</p>
              <p className="mt-2 text-brown">
                Ao confirmar, sugerimos um tamanho de fralda para cobrir todas as fases do
                primeiro ano da Helena.
              </p>
            </div>
          </Reveal>
          <Reveal delay={220}>
            <div className="h-full rounded-2xl border border-brown/15 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest/10">
                <GiftBoxIcon className="h-6 w-6 text-forest" />
              </span>
              <p className="mt-3 font-display font-bold text-brown-dark">Lista de presentes</p>
              <p className="mt-2 text-brown">
                Você pode contribuir com um item específico ou via Pix. Helena agradece o
                carinho!
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
