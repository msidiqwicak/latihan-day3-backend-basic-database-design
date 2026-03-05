import type { Request, Response } from "express";
import { pool } from "../config/database.js";

export const getAllTodos = async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM todos ORDER BY id ASC");
    res.status(200).json(result.rows);
  } catch (error) {
    console.error("[GetAll Error]:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getTodoById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM todos WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("[GetById Error]:", error);
    res.status(500).json({ message: "Invalid ID format or Database error" });
  }
};

export const createTodo = async (req: Request, res: Response) => {
  try {
    const { title } = req.body;
    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "Title is required" });
    }

    const query = "INSERT INTO todos (title) VALUES ($1) RETURNING *";
    const result = await pool.query(query, [title.trim()]);

    res.status(201).json({
      message: "Todo created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("[Create Error]:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateTodo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    const check = await pool.query("SELECT * FROM todos WHERE id = $1", [id]);
    if (check.rows.length === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }

    const updatedTitle =
      title !== undefined ? title.trim() : check.rows[0].title;
    const updatedStatus =
      completed !== undefined ? completed : check.rows[0].completed;

    const query =
      "UPDATE todos SET title = $1, completed = $2 WHERE id = $3 RETURNING *";
    const result = await pool.query(query, [updatedTitle, updatedStatus, id]);

    res.status(200).json({
      message: "Todo updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("[Update Error]:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteTodo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM todos WHERE id = $1 RETURNING *",
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    console.error("[Delete Error]:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
