import mongoose, { Schema } from 'mongoose';

const assetSchema = new Schema(
  {
    assetCode: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    status: {
      type: String,
      required: true,
      enum: ['Tersedia', 'Digunakan', 'Dalam Perbaikan', 'Rusak'],
      default: 'Tersedia',
    },
    location: { type: String, required: true },
    purchaseDate: { type: Date },
    price: { type: Number },
    assignedTo: { type: String, default: '' },
    history: [
        {
            date: { type: Date, default: Date.now },
            status: String,
            notes: String,
        }
    ]
  },
  { timestamps: true }
);

const Asset = mongoose.models.Asset || mongoose.model('Asset', assetSchema);

export default Asset;