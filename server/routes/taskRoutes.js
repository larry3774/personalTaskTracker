import express from "express";
import Task from "../models/Task.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes below require authentication
router.use(protect);

// CREATE TASK
router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required.",
      });
    }

    if (title.trim().length > 120) {
      return res.status(400).json({
        message: "Task title cannot exceed 120 characters.",
      });
    }

    if (
      description !== undefined &&
      (typeof description !== "string" ||
        description.length > 1000)
    ) {
      return res.status(400).json({
        message: "Invalid task description.",
      });
    }

    const task = await Task.create({
      user: req.user._id,
      title: title.trim(),
      description: description?.trim() || "",
    });

    res.status(201).json({
      message: "Task created successfully.",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to create task.",
    });
  }
});

// GET ALL TASKS BELONGING TO LOGGED-IN USER
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Unable to retrieve tasks.",
    });
  }
});

// UPDATE TASK
router.put("/:id", async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const updates = {};

    if (title !== undefined) {
      if (
        typeof title !== "string" ||
        !title.trim() ||
        title.trim().length > 120
      ) {
        return res.status(400).json({
          message: "Please provide a valid task title.",
        });
      }

      updates.title = title.trim();
    }

    if (description !== undefined) {
      if (
        typeof description !== "string" ||
        description.length > 1000
      ) {
        return res.status(400).json({
          message: "Invalid task description.",
        });
      }

      updates.description = description.trim();
    }

    if (status !== undefined) {
      if (
        !["To Do", "In Progress", "Completed"].includes(status)
      ) {
        return res.status(400).json({
          message: "Invalid task status.",
        });
      }

      updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Provide at least one field to update.",
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    res.status(200).json({
      message: "Task updated successfully.",
      task,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    res.status(500).json({
      message: "Unable to update task.",
    });
  }
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully.",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    res.status(500).json({
      message: "Unable to delete task.",
    });
  }
});

export default router;