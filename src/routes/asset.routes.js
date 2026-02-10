import express from "express";
import {
  createAsset,
  getAssets,
  getAssetById,
  updateAsset,
  deleteAsset
} from "../controllers/asset.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// Anyone logged in can view assets
router.get("/", protect, getAssets);
router.get("/:id", protect, getAssetById);

// Only ADMIN can modify assets
router.post("/", protect, allowRoles("ADMIN"), createAsset);
router.put("/:id", protect, allowRoles("ADMIN"), updateAsset);
router.delete("/:id", protect, allowRoles("ADMIN"), deleteAsset);

export default router;
