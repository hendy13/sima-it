'use client';
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";

// Component untuk form edit
function EditAssetForm({ id, initialData }) {
  const [name, setName] = useState(initialData.name);
  const [assetCode, setAssetCode] = useState(initialData.assetCode);
  const [category, setCategory] = useState(initialData.category);
  const [location, setLocation] = useState(initialData.location);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !assetCode || !category || !location) {
      alert("Semua field wajib diisi.");
      return;
    }

    try {
      const res = await fetch(`/api/assets/${id}`, {
        method: "PUT",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({ newName: name, newAssetCode: assetCode, newCategory: category, newLocation: location }),
      });

      if (res.ok) {
        router.push("/");
        router.refresh(); // Refresh to show the updated data
      } else {
        throw new Error("Failed to update asset");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        onChange={(e) => setAssetCode(e.target.value)}
        value={assetCode}
        className="border border-slate-500 px-8 py-2"
        type="text"
        placeholder="Kode Aset"
      />
      <input
        onChange={(e) => setName(e.target.value)}
        value={name}
        className="border border-slate-500 px-8 py-2"
        type="text"
        placeholder="Nama Aset"
      />
      <input
        onChange={(e) => setCategory(e.target.value)}
        value={category}
        className="border border-slate-500 px-8 py-2"
        type="text"
        placeholder="Kategori"
      />
      <input
        onChange={(e) => setLocation(e.target.value)}
        value={location}
        className="border border-slate-500 px-8 py-2"
        type="text"
        placeholder="Lokasi"
      />
      <button type="submit" className="bg-blue-600 font-bold text-white py-3 px-6 w-fit">
        Simpan Perubahan
      </button>
    </form>
  );
}

// Halaman utama untuk mengambil data dan menampilkan form
export default function EditAssetPage() {
  const { id } = useParams();
  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        const res = await fetch(`/api/assets/${id}`, { cache: "no-store" });
        if (!res.ok) {
          throw new Error("Failed to fetch asset data");
        }
        const data = await res.json();
        setAsset(data.asset);
      } catch (error) {
        console.log("Error fetching asset:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchAsset();
    }
  }, [id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!asset) {
    return <div>Aset tidak ditemukan.</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold my-4">Edit Aset</h1>
      <EditAssetForm id={id} initialData={asset} />
    </div>
  );
}