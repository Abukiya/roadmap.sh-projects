import pool from "../config/db.js";

export async function createTodo(req, res) {
  try {
    const { title, description } = req.body;

    // Validate title
    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Todo title is required",
      });
    }

    // Get authenticated user's ID from JWT middleware
    const userId = req.user.id;
    // Insert Todo into database
    const result = await pool.query(
      `INSERT INTO todos (user_id, title, description)

       VALUES ($1, $2, $3)
       RETURNING *`,
      [userId, title.trim(), description || null],
    );

    return res.status(201).json({
      message: "Todo created successfully",
      todo: result.rows[0],
    });
  } catch (error) {
    console.error("Create Todo error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

export async function getTodos(req, res) {
  try {
    const userId = req.user.id;
    const result = await pool.query(
      `SELECT * FROM todos WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId],
    );
    return res.status(200).json({
      todos: result.rows,
    });
  } catch (error) {
    console.error("Get Todos error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}
