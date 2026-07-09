import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { GIFT_ITEMS } from "@/lib/config";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const fullName = typeof body?.fullName === "string" ? body.fullName.trim() : "";
  const contributionType = body?.contributionType;
  const contributionItem = typeof body?.contributionItem === "string" ? body.contributionItem : null;

  if (fullName.length < 3) {
    return NextResponse.json(
      { error: "Informe o nome completo." },
      { status: 400 }
    );
  }

  if (contributionType !== "PIX_LIVRE" && contributionType !== "ITEM") {
    return NextResponse.json(
      { error: "Escolha uma forma de contribuir." },
      { status: 400 }
    );
  }

  if (contributionType === "ITEM" && !GIFT_ITEMS.some((item) => item.id === contributionItem)) {
    return NextResponse.json(
      { error: "Item inválido." },
      { status: 400 }
    );
  }

  await prisma.guest.create({
    data: {
      fullName,
      status: "NOT_GOING",
      contributionType,
      contributionItem: contributionType === "ITEM" ? contributionItem : null,
    },
  });

  return NextResponse.json({ ok: true });
}
