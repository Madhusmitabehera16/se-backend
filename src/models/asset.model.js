import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    condition: {
      type: String,
      enum: ["GOOD", "NEEDS_REPAIR", "DAMAGED"],
      default: "GOOD"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Asset", assetSchema);
