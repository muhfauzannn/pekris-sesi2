"use client";

import React, { useState } from "react";

type MataKuliahClient = {
  id: string;
  nama: string;
  deskripsi: string;
  sks: number;
  createdAt?: string;
  updatedAt?: string;
};

export default function MatkulCardClient({
  matkul,
}: {
  matkul: MataKuliahClient;
}) {
  const [editing, setEditing] = useState(false);
  const [nama, setNama] = useState(matkul.nama);
  const [deskripsi, setDeskripsi] = useState(matkul.deskripsi);
  const [sks, setSks] = useState<number>(matkul.sks);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(
        `https://pekris-webdev.vercel.app/api/matkul/${matkul.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer 5vkMh8KFky42i5R1ISvGhcKptTkaNBSq`,
          },
          body: JSON.stringify({ nama, deskripsi, sks }),
        }
      );

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to update");
      }
      window.location.reload();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      alert(msg || "Error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this matkul?")) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://pekris-webdev.vercel.app/api/matkul/${matkul.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer 5vkMh8KFky42i5R1ISvGhcKptTkaNBSq`,
          },
        }
      );
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to delete");
      }
      window.location.reload();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      alert(msg || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border p-4 rounded-lg shadow-md w-full">
      {!editing ? (
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-semibold">{nama}</h2>
              <p className="text-sm text-gray-600">{deskripsi}</p>
              <p className="text-xs text-gray-500">SKS: {sks}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setEditing(true)}
                className="text-sm bg-yellow-400 px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="text-sm bg-red-500 text-white px-2 py-1 rounded disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleUpdate} className="space-y-2">
          <div>
            <input
              className="w-full border rounded px-2 py-1"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
            />
          </div>
          <div>
            <textarea
              className="w-full border rounded px-2 py-1"
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              className="w-24 border rounded px-2 py-1"
              value={sks}
              onChange={(e) => setSks(Number(e.target.value))}
              required
            />
            <div className="ml-auto flex gap-2">
              <button
                type="submit"
                disabled={loading}
                className="bg-green-600 text-white px-3 py-1 rounded disabled:opacity-50"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="px-3 py-1 border rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
