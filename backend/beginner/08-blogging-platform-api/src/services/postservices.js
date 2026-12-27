import pool from "../db/pool.js";

export async function getposts(req, res) {
  const term = req.query.term?.trim();
  try {
    let result;
    if (term) {
      result = await pool.query(
        "SELECT * FROM posts WHERE title ILIKE $1 OR content ILIKE $1 OR category ILIKE $1 ORDER BY id",
        [`%${term}%`],
      );
    } else {
      result = await pool.query("SELECT * FROM posts ORDER BY id");
    }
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

export async function updateapost(req, res) {
  try {
    const { id } = req.params;
    const { title, content, category, tags } = req.body;

    if (!title || !content || !category || !tags) {
      return res.status(400).json({
        error: "Title and content are required",
      });
    }

    const result = await pool.query(
      `UPDATE posts
       SET title = $1, content = $2, category = $3 ,tags = $4
       WHERE id = $5
       RETURNING *`,
      [title, content, category, tags, id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "post not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to update post",
    });
  }
}

export async function createpost(req, res) {
  try {
    const { title, content, category, tags } = req.body;

    if (!title || !content || !category || !tags) {
      return res.status(400).json({
        error: "Title and content are required",
      });
    }
    const result = await pool.query(
      `INSERT INTO posts (title, content, category,tags)
       VALUES ($1, $2,$3,$4)
       RETURNING *`,
      [title, content, category, tags],
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to create article",
    });
  }
}
