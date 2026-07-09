import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pickNextDiaperSize } from "@/lib/assignDiaperSize";
import { DIAPER_LABELS } from "@/lib/config";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const fullName = typeof body?.fullName === "string" ? body.fullName.trim() : "";

  if (fullName.length < 3) {
    return NextResponse.json(
      { error: "Informe o nome completo." },
      { status: 400 }
    );
  }

  const diaperSize = await prisma.$transaction(async (tx) => {
    const size = await pickNextDiaperSize(tx);
    await tx.guest.create({
      data: {
        fullName,
        status: "GOING",
        diaperSize: size,
      },
    });
    return size;
  });

  return NextResponse.json({
    diaperSize,
    diaperSizeLabel: DIAPER_LABELS[diaperSize],
  });
}
