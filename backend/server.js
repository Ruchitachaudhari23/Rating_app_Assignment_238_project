import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import userRoutes from "./routes/auth.js";

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json()); // Parse JSON body
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use("/api/users", userRoutes);

// Start server
const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));









