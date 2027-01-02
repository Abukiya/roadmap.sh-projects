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

function parsePositiveInt(value) {
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    return null;
  }
  const num = Number(value);
  return Number.isSafeInteger(num) && num >= 1 ? num : null;
}

export async function getTodos(req, res) {
  try {
    const userId = req.user.id;

    const page = req.query.page === undefined ? 1 : parsePositiveInt(req.query.page);
    const limit = req.query.limit === undefined ? 10 : parsePositiveInt(req.query.limit);
    if (page === null || limit === null) {
      return res.status(400).json({
        message: "page and limit must be positive integers",
      });
    }
    if (limit > 100) {
      return res.status(400).json({
        message: "limit must be at most 100",
      });
    }

    const offset = (page - 1) * limit;
    const [countResult, result] = await Promise.all([
      pool.query(`SELECT COUNT(*)::int AS total FROM todos WHERE user_id = $1`, [
        userId,
      ]),
      pool.query(
        `SELECT * FROM todos WHERE user_id = $1 ORDER BY created_at DESC, id DESC LIMIT $2 OFFSET $3`,
        [userId, limit, offset],
      ),
    ]);

    return res.status(200).json({
      data: result.rows,
      page,
      limit,
      total: countResult.rows[0].total,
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
    const result = await pool.query(
      `update todos set title = $1, description = $2, updated_at = NOW() where id = $3 and user_id = $4 returning *`,
      [title, description, todoId, userId],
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
    if (!Number.isInteger(todoId) || todoId <= 0) {
      return res.status(400).json({
        message: "Invalid Todo ID",
      });
    }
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
