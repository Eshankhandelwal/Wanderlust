const express = require("express");
const router = express.Router();

// Posts routes

// Index Route users
router.get("/" , (req , res) => {
    res.send("get for posts");
});

// Show Route users
router.get("/:id" , (req , res) => {
    res.send("get for show posts");
});

// Post users
router.post("/" , (req , res) => {
    res.send("Post for posts");
});

// Delete users
router.delete("/:id" , (req , res) => {
    res.send("Delete for posts");
});

module.exports = router;
