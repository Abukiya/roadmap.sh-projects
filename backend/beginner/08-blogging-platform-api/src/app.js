import express from "express";
import pool from "./db/pool.js";
const app = express();

app.get("/", (req, res) => {
  res.send("Blog api is running");
});

app.get("/api/posts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM posts ORDER BY id");

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database query failed" });
  }
});

export default app;
