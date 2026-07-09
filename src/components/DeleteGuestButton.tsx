"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function DeleteGuestButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm(`Excluir "${name}" da lista? Isso também remove a fralda contabilizada para essa pessoa.`)) {
      return;
    }
    setLoading(true);
    try {
      await fetch(`/api/admin/guests/${id}`, { method: "DELETE" });
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="text-xs font-semibold text-red-600 underline transition hover:text-red-700 disabled:opacity-50"
    >
      {loading ? "Excluindo..." : "Excluir"}
    </button>
  );
}
