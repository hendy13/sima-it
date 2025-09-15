'use client';
import { useEffect, useState } from "react";
// You might want to install a chart library like recharts: npm install recharts
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

function StatCard({ title, value }) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
            <p className="text-3xl font-semibold text-gray-800">{value}</p>
        </div>
    );
}

export default function Dashboard() {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            const res = await fetch('/api/dashboard/stats');
            const data = await res.json();
            setStats(data);
        };
        fetchStats();
    }, []);

    if (!stats) return <div>Loading dashboard...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <StatCard title="Total Aset" value={stats.totalAssets} />
                {/* You can add more cards here, e.g., total value of assets */}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h2 className="font-semibold mb-2">Aset Berdasarkan Status</h2>
                    <BarChart width={500} height={300} data={stats.assetsByStatus}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="_id" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="count" fill="#8884d8" />
                    </BarChart>
                </div>
                <div>
                    <h2 className="font-semibold mb-2">Aset Berdasarkan Kategori</h2>
                    {/* Another BarChart for assetsByCategory */}
                </div>
            </div>
        </div>
    );
}