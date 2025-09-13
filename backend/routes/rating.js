// backend/routes/rating.js
import express from "express";
import pool from "../config/db.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

// Submit rating
router.post("/", authenticate, async (req, res) => {
    try {
        const { store_id, rating, comment } = req.body;
        if (!store_id || !rating) return res.status(400).json({ message: "Store ID and rating required" });

        await pool.query(
            "INSERT INTO ratings (user_id, store_id, rating, comment) VALUES (?, ?, ?, ?)",
            [req.user.id, store_id, rating, comment || ""]
        );

        res.json({ message: "Rating submitted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to submit rating" });
    }
});

// Get ratings for a store
router.get("/:store_id", async (req, res) => {
    try {
        const { store_id } = req.params;
        const [ratings] = await pool.query("SELECT r.*, u.name FROM ratings r JOIN users u ON r.user_id = u.id WHERE r.store_id = ?", [store_id]);
        res.json(ratings);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to fetch ratings" });
    }
});

export default router;


