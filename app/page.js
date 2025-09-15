'use client'; // This directive makes it a client component
import { useSession } from 'next-auth/react';
import Link from "next/link";
import { useEffect, useState } from "react";
import RemoveBtn from "@/components/RemoveBtn"; // Make sure to have this component

export default function AssetList() {
  const { data: session } = useSession();
  const [assets, setAssets] = useState([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const getAssets = async () => {
      try {
        const res = await fetch(`/api/assets?query=${query}&status=${status}`, { cache: "no-store" });
        if (!res.ok) {
          throw new Error("Failed to fetch assets");
        }
        const data = await res.json();
        setAssets(data.assets);
      } catch (error) {
        console.log("Error loading assets: ", error);
      }
    };

    getAssets();
  }, [query, status]); // Re-fetch when query or status changes

  return (
    <>
      {/* Search and Filter Inputs */}
      <div className="flex gap-4 mb-4">
        <input 
          type="text" 
          placeholder="Cari aset..." 
          value={query} 
          onChange={e => setQuery(e.target.value)} 
          className="border p-2 flex-grow" 
        />
        <select 
          value={status} 
          onChange={e => setStatus(e.target.value)} 
          className="border p-2"
        >
          <option value="">Semua Status</option>
          <option value="Tersedia">Tersedia</option>
          <option value="Digunakan">Digunakan</option>
          <option value="Perbaikan">Perbaikan</option>
          <option value="Dalam_Pembuangan">Dalam Pembuangan</option>
          <option value="Tidak_Tersedia">Tidak Tersedia</option>
          {/* Tambahkan opsi status lainnya sesuai kebutuhan */}
        </select>
      </div>

      {/* Asset List */}
      {assets.map((asset) => (
        <div
          key={asset._id}
          className="p-4 border border-slate-300 my-3 flex justify-between gap-5 items-center rounded"
        >
          <div>
            <h2 className="font-bold text-2xl">{asset.name}</h2>
            <div>Kode Aset: {asset.assetCode}</div>
            <div>Status: <span className="font-semibold">{asset.status}</span></div>
            <div>Lokasi: {asset.location}</div>
          </div>
          <div className="flex gap-2">
            <Link href={`/assets/${asset._id}`}>
              <button className="bg-blue-500 text-white px-4 py-2 rounded">Detail</button>
            </Link>
            {session?.user?.role === 'Admin' && (
              <>
                <Link href={`/assets/edit/${asset._id}`}>
                  <button className="bg-yellow-500 text-white px-4 py-2 rounded">Edit</button>
                </Link>
                <RemoveBtn id={asset._id} />
              </>
            )}
          </div>
        </div>
      ))}
    </>
  );
}