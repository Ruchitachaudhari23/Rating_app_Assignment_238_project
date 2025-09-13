import express from "express";
import pool from "../config/db.js"; // correct relative path
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const router = express.Router();

// Signup
router.post("/signup", async (req, res) => {
    const { name, email, password, address, role } = req.body;
    try {
        const hashed = await bcrypt.hash(password, 10);
        await db.query("INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)", 
        [name, email, hashed, address, role]);
        res.json({ message: "User registered successfully" });
    } catch (err) {
        res.status(500).json({ message: "Signup failed", error: err.message });
    }
});

// Login
router.post("/login", async (req, res) => {
    const { email, password, role } = req.body;
    try {
        const [rows] = await db.query("SELECT * FROM users WHERE email=? AND role=?", [email, role]);
        if (!rows.length) return res.status(400).json({ message: "User not found" });
        const user = rows[0];
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: "Wrong password" });

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
        res.json({ token, role: user.role, name: user.name });
    } catch (err) {
        res.status(500).json({ message: "Login failed", error: err.message });
    }
});

export default router;





