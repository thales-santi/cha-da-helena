import { EVENT } from "@/lib/config";
import { Reveal } from "@/components/Reveal";
import { Bunting } from "@/components/Bunting";

export function Footer() {
  return (
    <footer className="gingham-bg px-6 pb-12 pt-6 text-center">
      <Bunting count={7} className="mb-8" />
      <Reveal>
        <a
          href={EVENT.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full border border-rose-deep bg-white px-5 py-2 font-display text-sm font-semibold text-rose-deep shadow-sm transition hover:bg-rose-deep hover:text-white active:scale-[0.98]"
        >
          Ver localização no mapa
        </a>
        <p className="mt-6 font-display text-lg font-bold text-brown-dark">
          Com carinho, esperando por você.
        </p>
      </Reveal>
    </footer>
  );
}
