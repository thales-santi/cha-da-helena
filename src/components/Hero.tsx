import Image from "next/image";
import { EVENT } from "@/lib/config";
import { Bunting } from "@/components/Bunting";
import { FlameIcon, CornIcon, BowIcon } from "@/components/icons";

function TicketCorner({ className = "" }: { className?: string }) {
  return <span className={`absolute h-3 w-3 rounded-full bg-white shadow-sm ${className}`} />;
}

export function Hero() {
  return (
    <section className="gingham-bg relative overflow-hidden px-6 pb-16 pt-8 sm:pb-20 sm:pt-10">
      <Bunting className="relative z-10" />

      {/* Corner accents — small, own-drawn, kept well clear of the text column */}
      <FlameIcon className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 text-terracotta/70 sm:h-9 sm:w-9" />
      <CornIcon className="pointer-events-none absolute bottom-4 left-4 h-7 w-7 text-mustard/80 sm:h-9 sm:w-9" />
      <BowIcon className="pointer-events-none absolute right-5 top-6 h-5 w-5 text-rose-deep/60 sm:h-6 sm:w-6" />

      {/* Soft blurred glow spanning the full height of the content column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 left-1/2 w-[300px] -translate-x-1/2 rounded-full bg-white/70 blur-3xl sm:inset-y-8 sm:w-[480px]"
      />

      <div className="relative mx-auto flex max-w-xl flex-col items-center pt-10 text-center sm:pt-12">
        <Image
          src="/assets/logo.svg"
          alt={`Charraiá da ${EVENT.babyName}`}
          width={756}
          height={350}
          priority
          className="animate-enter h-auto w-full max-w-md drop-shadow-sm"
        />

        <p
          className="animate-enter mt-5 rounded-full border-2 border-dashed border-rose-deep/50 bg-rose-deep px-5 py-2 font-display text-sm font-semibold text-white shadow-sm sm:text-base"
          style={{ animationDelay: "80ms" }}
        >
          Ainda nem cheguei e já quero festa!
        </p>

        <p className="animate-enter mt-6 text-lg text-brown sm:text-xl" style={{ animationDelay: "140ms" }}>
          E ocê tá convidado para o meu
        </p>
        <p
          className="animate-enter font-display text-2xl font-bold text-brown-dark sm:text-3xl"
          style={{ animationDelay: "180ms" }}
        >
          Charraiá de fraldas!
        </p>

        <p
          className="animate-enter mt-4 max-w-sm text-base text-brown sm:text-lg"
          style={{ animationDelay: "220ms" }}
        >
          Prepara seu traje caipira e venha comemorar comigo!
        </p>

        {/* Ticket-stub style date/time badge — tilted, dashed border, corner pins */}
        <div
          className="animate-enter relative mt-9 -rotate-2 sm:mt-10"
          style={{ animationDelay: "280ms" }}
        >
          <div className="absolute -inset-3 -z-10 rounded-[28px] bg-white/50 blur-xl" />
          <div className="relative flex items-stretch overflow-visible rounded-2xl border-2 border-dashed border-terracotta/45 bg-paper px-1 shadow-md">
            <TicketCorner className="-left-1.5 -top-1.5" />
            <TicketCorner className="-right-1.5 -top-1.5" />
            <TicketCorner className="-bottom-1.5 -left-1.5" />
            <TicketCorner className="-bottom-1.5 -right-1.5" />

            <div className="px-5 py-3 text-center">
              <p className="font-display text-3xl font-bold leading-none text-terracotta sm:text-4xl">18</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-brown">Julho</p>
            </div>
            <div className="my-2 border-l-2 border-dashed border-brown/25" />
            <div className="flex flex-col justify-center px-5 py-3 text-left">
              <p className="text-xs font-semibold uppercase tracking-wide text-brown-muted">A partir das</p>
              <p className="font-display text-xl font-bold text-brown-dark">16h</p>
            </div>
          </div>
        </div>

        <div className="animate-enter mt-9 space-y-1 text-brown-dark sm:mt-10" style={{ animationDelay: "320ms" }}>
          <p className="font-semibold">{EVENT.venue}</p>
          <p className="font-semibold text-rose-deep">{EVENT.address}</p>
        </div>

        <p
          className="animate-enter mt-8 font-display text-xl font-bold text-rose-deep sm:text-2xl"
          style={{ animationDelay: "360ms" }}
        >
          Espero por você!
        </p>
        <p className="animate-enter mt-1 text-brown" style={{ animationDelay: "380ms" }}>
          Favor confirmar presença!
        </p>

        <a
          href="#confirmar"
          className="animate-enter mt-6 rounded-full bg-rose-deep px-8 py-3 font-display text-sm font-semibold text-white shadow-sm transition hover:bg-rose-deep-hover active:scale-[0.98] sm:text-base"
          style={{ animationDelay: "420ms" }}
        >
          Confirmar presença
        </a>
      </div>
    </section>
  );
}
