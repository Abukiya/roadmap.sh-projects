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

export async function getTodoById(req, res) {
  try {
    const todoId = Number(req.params.id);
    const userId = req.user.id;
    if (!Number.isInteger(todoId) || todoId <= 0) {
      return res.status(400).json({
        message: "Invalid Todo ID",
      });
    }
    const result = await pool.query(
      `select * from todos where id = $1 and user_id = $2`,
      [todoId, userId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }
    return res.status(200).json({
      todo: result.rows[0],
    });
  } catch (error) {
    console.error("Get Todo by ID error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
}

export async function updateTodo(req, res) {
  try {
    const todoId = Number(req.params.id);
    const userId = req.user.id;
    if (!Number.isInteger(todoId) || todoId <= 0) {
      return res.status(400).json({
        message: "Invalid Todo ID",
      });
    }
    const { title, description } = req.body;
    const timestamp = new Date().toISOString();
    const result = await pool.query(
      `update todos set title = $1, description = $2, updated_at = $3 where id = $4 and user_id = $5 returning *`,
      [title, description, timestamp, todoId, userId],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Todo not found or you do not have permission to update it",
      });
    }
    return res.status(200).json({
      updatedTodo: result.rows[0],
    });
  } catch (error) {
    console.error("Update Todo error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

export async function deleteTodo(req, res) {
  try {
    const todoId = Number(req.params.id);
    const userId = req.user.id;
    const result = await pool.query(
      `delete from todos where id = $1 and user_id = $2 returning *`,
      [todoId, userId],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Todo not found or you do not have permission to delete it",
      });
    }
    return res.status(200).json({
      deletedTodo: result.rows[0],
    });
  } catch (error) {
    console.error("Delete Todo error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}
