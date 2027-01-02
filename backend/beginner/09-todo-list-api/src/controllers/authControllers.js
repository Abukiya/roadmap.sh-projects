import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import { env } from "../config/env.js";

function signToken(userId) {
  return jsonwebtoken.sign({ id: userId }, env.jwtSecret, {
    expiresIn: "1h",
  });
}

export async function registerUser(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      res.status(400).json({
        message: "Name, email and password are required",
      });
      return;
    }
    const normalizedEmail = email.trim().toLowerCase();

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(normalizedEmail)) {
      res.status(400).json({
        message: "Invalid email format",
      });
      return;
    }

    if (password.length < 8) {
      res.status(400).json({
        message: "Password must be at least 8 characters long",
      });
      return;
    }
    if (password.length > 72) {
      res.status(400).json({
        message: "Password must be at most 72 characters long",
      });
      return;
    }
    const userExists = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [normalizedEmail],
    );
    if (userExists.rows.length > 0) {
      res.status(409).json({
        message: "User with this email already exists",
      });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, created_at`,
      [name, normalizedEmail, hashedPassword],
    );
    const user = result.rows[0];
    const token = signToken(user.id);
    res.status(201).json({
      user,
      token,
    });
  } catch (error) {
    if (error.code === "23505") {
      res.status(409).json({
        message: "User with this email already exists",
      });
      return;
    }
    console.error("Register error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
}

export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({
        message: "Email and password are required",
      });
      return;
    }
    const normalizedEmail = email.trim().toLowerCase();
    const user = await pool.query(
      "SELECT id, password FROM users WHERE email = $1",
      [normalizedEmail],
    );
    if (user.rows.length === 0) {
      res.status(401).json({
        message: "Invalid email or password",
      });
      return;
    }
    const isPasswordValid = await bcrypt.compare(
      password,
      user.rows[0].password,
    );
    if (!isPasswordValid) {
      res.status(401).json({
        message: "Invalid email or password",
      });
      return;
    }
    const token = signToken(user.rows[0].id);

    res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
}
