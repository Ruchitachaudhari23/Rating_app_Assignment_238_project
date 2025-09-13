import express from "express";
import { db } from "../config/db.js";
const router = express.Router();

// Get all stores
router.get("/", async (req, res) => {
  const [stores] = await db.query("SELECT * FROM stores");
  res.json({ stores });
});

// Add store (Admin)
router.post("/", async (req, res) => {
  const { name, email, address, rating } = req.body;
  await db.query("INSERT INTO stores (name, email, address, rating) VALUES (?, ?, ?, ?)", [name, email, address, rating || 0]);
  res.json({ message: "Store added successfully" });
});

export default router;



