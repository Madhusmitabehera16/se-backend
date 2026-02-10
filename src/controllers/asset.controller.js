import Asset from "../models/asset.model.js";

/**
 * Create new asset (ADMIN only)
 */
export const createAsset = async (req, res) => {
  try {
    const asset = await Asset.create(req.body);
    res.status(201).json(asset);
  } catch (error) {
    res.status(500).json({ message: "Asset creation failed", error });
  }
};

/**
 * Get all assets (Any authenticated user)
 */
export const getAssets = async (req, res) => {
  try {
    const assets = await Asset.find().sort({ createdAt: -1 });
    res.status(200).json(assets);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch assets" });
  }
};

/**
 * Get asset by ID
 */
export const getAssetById = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }
    res.status(200).json(asset);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch asset" });
  }
};

/**
 * Update asset (ADMIN only)
 */
export const updateAsset = async (req, res) => {
  try {
    const asset = await Asset.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }

    res.status(200).json(asset);
  } catch (error) {
    res.status(500).json({ message: "Asset update failed" });
  }
};

/**
 * Delete asset (ADMIN only)
 */
export const deleteAsset = async (req, res) => {
  try {
    const asset = await Asset.findByIdAndDelete(req.params.id);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }
    res.status(200).json({ message: "Asset deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Asset deletion failed" });
  }
};
