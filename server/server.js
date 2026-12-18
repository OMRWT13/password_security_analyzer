import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/authRoutes.js";
import analysisRoutes from "./routes/analysisRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "50kb" }));
app.use(express.urlencoded({ extended: false, limit: "50kb" }));

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false });
app.use("/api/auth", authLimiter);

app.get("/api/health", (req,res)=>res.json({ok:true,service:"password-security-analyzer"}));
app.use("/api/auth", authRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/users", userRoutes);

app.use((req,res)=>res.status(404).json({message:"Route not found"}));
app.use((err,req,res,next)=>{
  console.error(err.message);
  res.status(err.status || 500).json({message: err.status ? err.message : "Internal server error"});
});

mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/password_security_analyzer")
  .then(()=>app.listen(PORT,()=>console.log(`Server running on http://localhost:${PORT}`)))
  .catch(err=>{console.error("MongoDB connection failed:",err.message);process.exit(1);});
