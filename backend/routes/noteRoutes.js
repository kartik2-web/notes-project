const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const Note = require("../models/Note");

function auth(req, res, next) {
const token = req.headers.authorization;
if (!token) return res.status(403).json({ message: "No token" });

try {
const decoded = jwt.verify(token, "secret123");
req.userId = decoded.userId;

next();
} catch {
res.status(403).json({ message: "Auth expired" });
}
}

router.get("/", auth, async (req, res) => {
const notes = await Note.find({ user: req.userId });
res.json(notes);
});

router.post("/", auth, async (req, res) => {
const note = new Note({
title: req.body.title,
content: req.body.content,
user: req.userId,
});

await note.save();
res.json(note);
});

router.delete("/:id", auth, async (req, res) => {
await Note.findOneAndDelete({ _id: req.params.id, user: req.userId });
res.json({ message: "Deleted" });
});


module.exports = router;
