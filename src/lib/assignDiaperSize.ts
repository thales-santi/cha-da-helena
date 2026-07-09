import type { DiaperSize, Prisma } from "@/generated/prisma/client";
import { DIAPER_GOALS, DIAPER_ORDER } from "@/lib/config";

export async function pickNextDiaperSize(tx: Prisma.TransactionClient): Promise<DiaperSize> {
  const counts = await tx.guest.groupBy({
    by: ["diaperSize"],
    where: { status: "GOING", diaperSize: { not: null } },
    _count: { diaperSize: true },
  });

  const countBySize: Record<string, number> = {};
  for (const row of counts) {
    if (row.diaperSize) countBySize[row.diaperSize] = row._count.diaperSize;
  }

  let bestSize: DiaperSize = "GG";
  let bestRatio = Infinity;

  for (const size of DIAPER_ORDER) {
    const goal = DIAPER_GOALS[size];
    if (goal === null) continue; // GG is the fallback, never picked by ratio
    const current = countBySize[size] ?? 0;
    const ratio = current / goal;
    if (ratio < 1 && ratio < bestRatio) {
      bestRatio = ratio;
      bestSize = size;
    }
  }

  return bestSize;
}
