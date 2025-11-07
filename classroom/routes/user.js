const express = require("express");
const router = express.Router();



// Index Route
router.get("/" , (req , res) => {
    res.send("get for users");
});

// Show Route
router.get("/:id" , (req , res) => {
    res.send("get for show users");
});

// Post 
router.post("/" , (req , res) => {
    res.send("Post for users");
});

// Delete
router.delete("/:id" , (req , res) => {
    res.send("Delete for users");
});

module.exports = router;