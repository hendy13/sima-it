import connectDB from "@/lib/mongodb";
import Asset from "@/models/Asset";
import { NextResponse } from "next/server";

// Get a single asset by ID
export async function GET(request, { params }) {
    const { id } = params;
    await connectDB();
    const asset = await Asset.findOne({ _id: id });
    return NextResponse.json({ asset }, { status: 200 });
}

// Update an asset
export async function PUT(request, { params }) {
    const { id } = params;
    const { newName, newCategory, newStatus, newLocation, newAssignedTo, notes, ...otherData } = await request.json();
    await connectDB();

    const updateFields = {};

    // Check for specific fields and update them
    if (newName !== undefined) updateFields.name = newName;
    if (newCategory !== undefined) updateFields.category = newCategory;
    if (newStatus !== undefined) {
        updateFields.status = newStatus;
        // Push to history only if the status is being updated
        updateFields.$push = { history: { status: newStatus, notes: notes || `Status diubah ke ${newStatus}` } };
    }
    if (newLocation !== undefined) updateFields.location = newLocation;
    if (newAssignedTo !== undefined) updateFields.assignedTo = newAssignedTo;

    // Merge other dynamic data
    Object.assign(updateFields, otherData);

    const updatedAsset = await Asset.findByIdAndUpdate(
        id,
        updateFields,
        { new: true } // Return the updated document
    );

    return NextResponse.json({ message: "Asset Updated", asset: updatedAsset }, { status: 200 });
}

// Delete an asset
export async function DELETE(request, { params }) {
    const { id } = params;
    await connectDB();
    await Asset.findByIdAndDelete(id);
    return NextResponse.json({ message: "Asset Deleted" }, { status: 200 });
}