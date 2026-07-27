const express = require("express");
const router = express.Router();
const Comment = require("../models/Comment");

// Create Comment
router.post("/create", async (req, res) => {
  try {
    const { postId, userId, fullName, comment } = req.body;

    if (!postId || !userId || !fullName || !comment) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }

    const newComment = await Comment.create({
      postId,
      userId,
      fullName,
      comment,
    });

    res.status(201).json({
      message: "Comment added successfully 💬",
      comment: newComment,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Get Comments of a Post
router.get("/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({
      postId: req.params.postId,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json(comments);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Delete Comment
router.delete("/:id", async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    await Comment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Comment deleted successfully 🗑️",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;