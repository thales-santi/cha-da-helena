"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Não foi possível entrar.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-1 items-center justify-center gingham-bg px-6 py-16">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-brown/15 bg-white p-8 shadow-sm"
      >
        <h1 className="text-center font-display text-xl font-bold text-brown-dark">
          Painel dos pais
        </h1>
        <p className="mt-1 text-center text-sm text-brown">
          Acesso restrito para acompanhar as confirmações.
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-semibold text-brown-dark">
              Usuário
            </label>
            <input
              id="username"
              type="text"
              required
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-xl border border-brown/15 px-4 py-3 outline-none focus:border-rose-deep focus:ring-2 focus:ring-rose-deep/30"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-brown-dark">
              Senha
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-brown/15 px-4 py-3 outline-none focus:border-rose-deep focus:ring-2 focus:ring-rose-deep/30"
            />
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-full bg-rose-deep px-4 py-3 font-display text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}
