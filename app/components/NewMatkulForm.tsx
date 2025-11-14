"use client";

import React, { useState } from "react";

export default function NewMatkulForm() {
  const [nama, setNama] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [sks, setSks] = useState<number>(1);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("https://pekris-webdev.vercel.app/api/matkul", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer 5vkMh8KFky42i5R1ISvGhcKptTkaNBSq`,
        },
        body: JSON.stringify({ nama, deskripsi, sks }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to create matkul");
      }

      // reload to refresh server-rendered list
      window.location.reload();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      alert(msg || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded-md shadow-sm">
      <div className="mb-2">
        <label className="block text-sm font-medium">Nama</label>
        <input
          className="mt-1 w-full border rounded px-2 py-1"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          required
        />
      </div>
      <div className="mb-2">
        <label className="block text-sm font-medium">Deskripsi</label>
        <textarea
          className="mt-1 w-full border rounded px-2 py-1"
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
          required
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium">SKS</label>
        <input
          type="number"
          min={0}
          className="mt-1 w-24 border rounded px-2 py-1"
          value={sks}
          onChange={(e) => setSks(Number(e.target.value))}
          required
        />
      </div>
      <div>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Creating…" : "Create Mata Kuliah"}
        </button>
      </div>
    </form>
  );
}
