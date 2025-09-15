import connectDB from "@/lib/mongodb";
import Asset from "@/models/Asset";
import { NextResponse } from "next/server";

// Create a new asset
export async function POST(request) {
  const { assetCode, name, category, location, purchaseDate, price } = await request.json();
  await connectDB();
  const newAsset = await Asset.create({
    assetCode,
    name,
    category,
    location,
    purchaseDate,
    price,
    // Add an initial history entry
    history: [{ status: 'Tersedia', notes: 'Aset baru ditambahkan' }]
  });
  return NextResponse.json({ message: "Asset Created", asset: newAsset }, { status: 201 });
}

// Get all assets with optional search and filter
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query') || '';
  const status = searchParams.get('status') || '';

  const filter = {};
  if (query) {
    filter.$or = [
      { name: { $regex: query, $options: 'i' } },
      { assetCode: { $regex: query, $options: 'i' } },
      { location: { $regex: query, $options: 'i' } }
    ];
  }
  if (status) {
    filter.status = status;
  }

  await connectDB();
  const assets = await Asset.find(filter);
  return NextResponse.json({ assets });
}