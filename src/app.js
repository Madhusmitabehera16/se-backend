import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import assetRoutes from "./routes/asset.routes.js";



const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/assets", assetRoutes);

app.get("/", (req, res) => {
  res.send("Maintenance Management API running");
});

export default app;
