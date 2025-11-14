import NewMatkulForm from "./components/NewMatkulForm";
import MatkulCardClient from "./components/MatkulCardClient";

interface MataKuliah {
  id: string;
  nama: string;
  deskripsi: string;
  sks: number;
  createdAt: string; // serialized as ISO string for transfer to client
  updatedAt: string;
  tugas: Array<Record<string, unknown>>;
  _count: {
    tugas: number;
  };
}

export default async function HomePage() {
  const res = await fetch("https://pekris-webdev.vercel.app/api/matkul", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer 5vkMh8KFky42i5R1ISvGhcKptTkaNBSq`,
    },
  });
  const result: MataKuliah[] = await res.json();

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <section>
        <h1 className="text-2xl font-bold mb-4">Mata Kuliah</h1>
        <div className="mb-6">
          <NewMatkulForm />
        </div>
        <div className="flex flex-col gap-4">
          {result.map((matkul) => (
            <MatkulCardClient key={matkul.id} matkul={matkul} />
          ))}
        </div>
      </section>
    </main>
  );
}
