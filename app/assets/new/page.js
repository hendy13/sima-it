'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddAsset() {
  const [name, setName] = useState("");
  const [assetCode, setAssetCode] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !assetCode || !category || !location) {
      alert("Semua field wajib diisi.");
      return;
    }

    try {
      const res = await fetch("/api/assets", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({ name, assetCode, category, location }),
      });

      if (res.ok) {
        router.push("/");
        router.refresh(); // To see the new data
      } else {
        throw new Error("Failed to create an asset");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        onChange={(e) => setAssetCode(e.target.value)} value={assetCode}
        className="border border-slate-500 px-8 py-2" type="text" placeholder="Kode Aset"
      />
      <input
        onChange={(e) => setName(e.target.value)} value={name}
        className="border border-slate-500 px-8 py-2" type="text" placeholder="Nama Aset"
      />
      <input
        onChange={(e) => setCategory(e.target.value)} value={category}
        className="border border-slate-500 px-8 py-2" type="text" placeholder="Kategori"
      />
       <input
        onChange={(e) => setLocation(e.target.value)} value={location}
        className="border border-slate-500 px-8 py-2" type="text" placeholder="Lokasi"
      />
      <button type="submit" className="bg-green-600 font-bold text-white py-3 px-6 w-fit">
        Tambah Aset
      </button>
    </form>
  );
}