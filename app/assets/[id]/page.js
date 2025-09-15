'use client';
import { QRCode } from "qrcode.react";
import { useEffect, useState } from 'react';

export default function AssetDetail({ params }) {
    const { id } = params;
    const [asset, setAsset] = useState(null);

    useEffect(() => {
        const getAssetById = async () => {
            const res = await fetch(`/api/assets/${id}`, { cache: 'no-store' });
            if (!res.ok) {
                throw new Error("Failed to fetch asset");
            }
            const data = await res.json();
            setAsset(data.asset);
        };
        getAssetById();
    }, [id]);

    if (!asset) {
        return <div>Loading...</div>;
    }

    // The URL or data you want the QR code to represent
    const qrCodeValue = `https://sima-it-kamu.vercel.app/assets/${asset._id}`;
    // OR simply just the asset._id
    // const qrCodeValue = asset._id;

    return (
        <div className="p-4 border border-slate-300 my-3 rounded">
            <h1 className="font-bold text-3xl mb-4">{asset.name}</h1>
            <div className="flex flex-col md:flex-row gap-8">
                {/* Asset Details */}
                <div className="flex-grow">
                    <p><strong>Kode Aset:</strong> {asset.assetCode}</p>
                    <p><strong>Kategori:</strong> {asset.category}</p>
                    <p><strong>Status:</strong> <span className="font-bold text-blue-600">{asset.status}</span></p>
                    <p><strong>Lokasi:</strong> {asset.location}</p>
                    <p><strong>Penanggung Jawab:</strong> {asset.assignedTo || '-'}</p>
                </div>

                {/* QR Code Section */}
                <div className="text-center">
                    <QRCode value={qrCodeValue} size={150} />

                    <p className="mt-2 text-sm text-gray-600">Scan untuk detail</p>
                    <button onClick={() => window.print()} className="mt-2 bg-gray-600 text-white px-4 py-2 rounded">
                        Cetak Label
                    </button>
                </div>
            </div>

            {/* History Section */}
            <div className="mt-8">
                <h2 className="font-bold text-xl mb-2">Riwayat Aset</h2>
                <ul className="list-disc pl-5">
                    {asset.history.map((entry, index) => (
                        <li key={index} className="mb-1">
                            {new Date(entry.date).toLocaleDateString("id-ID")}: <strong>{entry.status}</strong> - {entry.notes}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}