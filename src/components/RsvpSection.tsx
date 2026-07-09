"use client";

import { useState } from "react";
import { GIFT_ITEMS } from "@/lib/config";
import { Reveal } from "@/components/Reveal";

type Tab = "going" | "notgoing";

const PIX_KEY = process.env.NEXT_PUBLIC_PIX_KEY ?? "";

function PixPanel({ amount }: { amount?: number }) {
  const [copied, setCopied] = useState(false);

  async function copyKey() {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard indisponível — o usuário ainda pode selecionar o texto manualmente
    }
  }

  return (
    <div className="mt-6 rounded-2xl border border-brown/15 bg-white p-6 text-left shadow-sm">
      <p className="font-display font-bold text-brown-dark">Contribuir via Pix</p>
      {amount ? (
        <p className="mt-1 text-brown">Valor sugerido: R$ {amount.toFixed(2).replace(".", ",")}</p>
      ) : (
        <p className="mt-1 text-brown">Contribua com o valor que preferir.</p>
      )}

      <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-cream-deep px-4 py-2">
        <span className="text-sm text-brown-dark">Chave Pix (celular): {PIX_KEY}</span>
        <button
          type="button"
          onClick={copyKey}
          className="shrink-0 text-sm font-semibold text-rose-deep underline"
        >
          {copied ? "Copiada!" : "Copiar"}
        </button>
      </div>
    </div>
  );
}

function GoingForm() {
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ diaperSizeLabel: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/rsvp/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Não foi possível confirmar sua presença.");
        return;
      }
      setResult(data);
    } catch {
      setError("Não foi possível confirmar sua presença. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  if (result) {
    return (
      <div className="animate-enter rounded-2xl border border-brown/15 bg-white p-6 text-center shadow-sm">
        <p className="font-display text-lg font-bold text-brown-dark">
          Presença confirmada! 🎉
        </p>
        <p className="mt-3 text-brown">
          Para cobrir todas as fases do primeiro ano da Helena, pedimos que você traga:
        </p>
        <p className="mt-2 font-display text-xl font-bold text-rose-deep">
          Fralda tamanho {result.diaperSizeLabel}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="fullName-going" className="block text-sm font-semibold text-brown-dark">
          Nome completo
        </label>
        <input
          id="fullName-going"
          type="text"
          required
          minLength={3}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Seu nome completo"
          className="mt-1 w-full rounded-xl border border-brown/15 bg-white px-4 py-3 text-brown-dark outline-none focus:border-rose-deep focus:ring-2 focus:ring-rose-deep/30"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-rose-deep px-4 py-3 font-display text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-60 disabled:active:scale-100"
      >
        {loading ? "Confirmando..." : "Confirmar presença"}
      </button>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <p className="text-center text-sm text-brown">
        Cada pessoa confirma a própria presença, assim conseguimos organizar o
        buffet certinho. Depois de confirmar a gente te diz qual tamanho de
        fralda trazer.
      </p>
    </form>
  );
}

function NotGoingForm() {
  const [fullName, setFullName] = useState("");
  const [contributionType, setContributionType] = useState<"PIX_LIVRE" | "ITEM">("PIX_LIVRE");
  const [contributionItem, setContributionItem] = useState(GIFT_ITEMS[0].id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/rsvp/decline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          contributionType,
          contributionItem: contributionType === "ITEM" ? contributionItem : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Não foi possível registrar sua contribuição.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Não foi possível registrar sua contribuição. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  const selectedItem = GIFT_ITEMS.find((item) => item.id === contributionItem);

  if (submitted) {
    return (
      <div className="animate-enter">
        <p className="rounded-2xl border border-brown/15 bg-white p-6 text-center text-brown-dark shadow-sm">
          Obrigada por lembrar da Helena, {fullName.split(" ")[0]}! 💛
        </p>
        <PixPanel
          amount={contributionType === "ITEM" ? selectedItem?.suggestedValue : undefined}
        />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="fullName-notgoing" className="block text-sm font-semibold text-brown-dark">
          Nome completo
        </label>
        <input
          id="fullName-notgoing"
          type="text"
          required
          minLength={3}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Seu nome completo"
          className="mt-1 w-full rounded-xl border border-brown/15 bg-white px-4 py-3 text-brown-dark outline-none focus:border-rose-deep focus:ring-2 focus:ring-rose-deep/30"
        />
      </div>

      <div>
        <p className="block text-sm font-semibold text-brown-dark">Como prefere contribuir?</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setContributionType("PIX_LIVRE")}
            className={`rounded-xl border px-3 py-2 text-sm font-semibold transition active:scale-[0.98] ${
              contributionType === "PIX_LIVRE"
                ? "border-rose-deep bg-rose-deep text-white"
                : "border-brown/15 bg-white text-brown-dark hover:border-rose-deep/60"
            }`}
          >
            Pix valor livre
          </button>
          <button
            type="button"
            onClick={() => setContributionType("ITEM")}
            className={`rounded-xl border px-3 py-2 text-sm font-semibold transition active:scale-[0.98] ${
              contributionType === "ITEM"
                ? "border-rose-deep bg-rose-deep text-white"
                : "border-brown/15 bg-white text-brown-dark hover:border-rose-deep/60"
            }`}
          >
            Escolher um item
          </button>
        </div>
      </div>

      {contributionType === "ITEM" && (
        <div>
          <label htmlFor="item" className="block text-sm font-semibold text-brown-dark">
            Item do enxoval
          </label>
          <select
            id="item"
            value={contributionItem}
            onChange={(e) => setContributionItem(e.target.value)}
            className="mt-1 w-full rounded-xl border border-brown/15 bg-white px-4 py-3 text-brown-dark outline-none focus:border-rose-deep focus:ring-2 focus:ring-rose-deep/30"
          >
            {GIFT_ITEMS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} — sugestão R$ {item.suggestedValue.toFixed(2).replace(".", ",")}
              </option>
            ))}
          </select>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-rose-deep px-4 py-3 font-display text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-60 disabled:active:scale-100"
      >
        {loading ? "Enviando..." : "Continuar para o Pix"}
      </button>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </form>
  );
}

export function RsvpSection() {
  const [tab, setTab] = useState<Tab>("going");

  return (
    <section id="confirmar" className="bg-cream-deep px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-md">
        <Reveal>
          <h2 className="text-center font-display text-2xl font-bold text-brown-dark sm:text-3xl">
            Confirmar presença
          </h2>

          <div className="mt-6 grid grid-cols-2 rounded-full border border-brown/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setTab("going")}
              className={`rounded-full px-4 py-2 font-display text-sm font-semibold transition active:scale-[0.97] ${
                tab === "going" ? "bg-rose-deep text-white" : "text-brown-dark hover:bg-cream-deep"
              }`}
            >
              Eu vou
            </button>
            <button
              type="button"
              onClick={() => setTab("notgoing")}
              className={`rounded-full px-4 py-2 font-display text-sm font-semibold transition active:scale-[0.97] ${
                tab === "notgoing" ? "bg-rose-deep text-white" : "text-brown-dark hover:bg-cream-deep"
              }`}
            >
              Não poderei ir
            </button>
          </div>
        </Reveal>

        <div key={tab} className="animate-enter mt-6">
          {tab === "going" ? <GoingForm /> : <NotGoingForm />}
        </div>
      </div>
    </section>
  );
}
