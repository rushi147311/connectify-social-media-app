const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Get User Profile
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// Update Profile
router.put("/update/:id", async (req, res) => {
  try {
    const { fullName, bio, profilePic } = req.body;

    const user = await User.findByIdAndUpdate(
  req.params.id,
  {
    fullName,
    bio,
    profilePic,
  },
  { returnDocument: "after" }
);

    res.status(200).json({
      message: "Profile updated ✅",
      user,
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});
// Follow / Unfollow user
router.put("/follow/:id", async (req, res) => {
  try {
    const currentUserId = req.body.userId;
    const targetUserId = req.params.id;

    if (currentUserId === targetUserId) {
      return res.status(400).json({
        message: "You can't follow yourself",
      });
    }

    const currentUser = await User.findById(currentUserId);
    const targetUser = await User.findById(targetUserId);

    const isFollowing = currentUser.following.includes(targetUserId);

    if (isFollowing) {
      // 🔴 Unfollow
      currentUser.following.pull(targetUserId);
      targetUser.followers.pull(currentUserId);

      await currentUser.save();
      await targetUser.save();

      return res.json({ message: "Unfollowed ❌" });
    } else {
      // 🟢 Follow
      currentUser.following.push(targetUserId);
      targetUser.followers.push(currentUserId);

      await currentUser.save();
      await targetUser.save();

      return res.json({ message: "Followed ✅" });
    }

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});
// 🔍 Search users
router.get("/search/:key", async (req, res) => {
  try {
    const users = await User.find({
      username: { $regex: req.params.key, $options: "i" },
    });

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;