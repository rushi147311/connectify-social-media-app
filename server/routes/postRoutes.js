const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const upload = require("../middleware/upload");


// Create Post
    router.post("/create", upload.single("image"), async (req, res) => {
  try {
    const { userId, fullName, content } = req.body;

    if (!userId || !fullName || !req.file) {
      return res.status(400).json({
        message: "Please select an image",
      });
    }

    const image = req.file.path;

    const post = await Post.create({
      userId,
      fullName,
      content,
      image,
    });

    res.status(201).json({
      message: "Post created successfully 🚀",
      post,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});
// Get posts of a specific user
router.get("/user/:userId", async (req, res) => {
  try {
    const posts = await Post.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json(posts);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// Get All Posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({
      createdAt: -1,
    });

    res.status(200).json(posts);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});
// Like Post
router.patch("/like/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    post.likes += 1;

    await post.save();

    res.status(200).json({
      message: "Post liked ❤️",
      post,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});
module.exports = router;