import { prisma } from "@/lib/prisma";
import { DIAPER_GOALS, DIAPER_ORDER, DIAPER_LABELS, GIFT_ITEMS } from "@/lib/config";
import { LogoutButton } from "@/components/LogoutButton";
import { DeleteGuestButton } from "@/components/DeleteGuestButton";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [going, notGoing] = await Promise.all([
    prisma.guest.findMany({
      where: { status: "GOING" },
      orderBy: { createdAt: "desc" },
    }),
    prisma.guest.findMany({
      where: { status: "NOT_GOING" },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const countsBySize: Record<string, number> = {};
  for (const guest of going) {
    if (guest.diaperSize) {
      countsBySize[guest.diaperSize] = (countsBySize[guest.diaperSize] ?? 0) + 1;
    }
  }

  return (
    <main className="flex-1 bg-cream-deep px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-brown-dark">Painel dos pais</h1>
            <p className="text-brown">
              {going.length} confirmados · {notGoing.length} não vão poder ir
            </p>
          </div>
          <LogoutButton />
        </div>

        <section className="mt-8 rounded-2xl border border-brown/15 bg-white p-6 shadow-sm">
          <h2 className="font-display font-bold text-brown-dark">Meta de fraldas</h2>
          <div className="mt-4 space-y-3">
            {DIAPER_ORDER.map((size) => {
              const goal = DIAPER_GOALS[size];
              const current = countsBySize[size] ?? 0;
              const pct = goal ? Math.min(100, Math.round((current / goal) * 100)) : null;
              return (
                <div key={size}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-brown-dark">{DIAPER_LABELS[size]}</span>
                    <span className="text-brown">
                      {current}
                      {goal ? ` / ${goal}` : " (sem meta)"}
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-cream-deep">
                    <div
                      className="h-full rounded-full bg-rose-deep transition-all"
                      style={{ width: `${pct ?? (current > 0 ? 100 : 0)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-brown/15 bg-white p-6 shadow-sm">
          <h2 className="font-display font-bold text-brown-dark">
            Confirmados ({going.length})
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="border-b border-brown/15 text-brown">
                  <th className="py-2 pr-4">Nome</th>
                  <th className="py-2 pr-4">Fralda</th>
                  <th className="py-2"></th>
                </tr>
              </thead>
              <tbody>
                {going.map((guest) => (
                  <tr key={guest.id} className="border-b border-cream-deep last:border-0">
                    <td className="py-2 pr-4 text-brown-dark">{guest.fullName}</td>
                    <td className="py-2 pr-4 font-semibold text-rose-deep">
                      {guest.diaperSize ? DIAPER_LABELS[guest.diaperSize] : "—"}
                    </td>
                    <td className="py-2 text-right">
                      <DeleteGuestButton id={guest.id} name={guest.fullName} />
                    </td>
                  </tr>
                ))}
                {going.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-4 text-center text-brown">
                      Ninguém confirmou ainda.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-brown/15 bg-white p-6 shadow-sm">
          <h2 className="font-display font-bold text-brown-dark">
            Não vão poder ir ({notGoing.length})
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="border-b border-brown/15 text-brown">
                  <th className="py-2 pr-4">Nome</th>
                  <th className="py-2 pr-4">Contribuição</th>
                  <th className="py-2"></th>
                </tr>
              </thead>
              <tbody>
                {notGoing.map((guest) => {
                  const item = GIFT_ITEMS.find((i) => i.id === guest.contributionItem);
                  return (
                    <tr key={guest.id} className="border-b border-cream-deep last:border-0">
                      <td className="py-2 pr-4 text-brown-dark">{guest.fullName}</td>
                      <td className="py-2 pr-4 text-brown">
                        {guest.contributionType === "ITEM" ? item?.label ?? "Item" : "Pix valor livre"}
                      </td>
                      <td className="py-2 text-right">
                        <DeleteGuestButton id={guest.id} name={guest.fullName} />
                      </td>
                    </tr>
                  );
                })}
                {notGoing.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-4 text-center text-brown">
                      Ninguém avisou que não vai poder ir.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
