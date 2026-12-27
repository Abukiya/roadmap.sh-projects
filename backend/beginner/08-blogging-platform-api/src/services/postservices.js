import pool from "../db/pool.js";

export async function getposts(req, res) {
  try {
    const result = await pool.query("SELECT * FROM posts ORDER BY id");

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database query failed" });
  }
}

export async function getpostbyid(req, res) {
  try {
    const { id } = req.params;

    const result = await pool.query(`SELECT * FROM posts WHERE id = $1`, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "post not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      error: "Failed to get the post",
    });
  }
}

export async function deletebyid(req, res) {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM posts WHERE id = $1 RETURNING *",
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "posts not found",
      });
    }

    res.status(200).json({
      message: "posts deleted successfully",
      article: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Database query failed",
    });
  }
}
