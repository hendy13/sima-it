import connectDB from "@/lib/mongodb";
import Asset from "@/models/Asset";
import { NextResponse } from "next/server";

export async function GET() {
    await connectDB();
    const totalAssets = await Asset.countDocuments({});

    // Aggregate to count assets by status
    const assetsByStatus = await Asset.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    // Aggregate to count assets by category
    const assetsByCategory = await Asset.aggregate([
        { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);

    return NextResponse.json({
        totalAssets,
        assetsByStatus,
        assetsByCategory
    });
}