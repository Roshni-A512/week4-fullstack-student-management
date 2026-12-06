
const express = require("express");
const router = express.Router();
const db = require("../db");

// 1. Add a new student
router.post("/", (req, res) => {
    const { name, email, phone, course, year } = req.body;

    if (!name || !email || !phone || !course || !year) {
        return res.status(400).json({
            message: "Please provide all student details"
        });
    }

    const sql = `
        INSERT INTO students (name, email, phone, course, year)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [name, email, phone, course, year], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Student added successfully!",
            studentId: result.insertId
        });
    });
});

// 2. Get all students
router.get("/", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});

// 3. Update a student
router.put("/:id", (req, res) => {
    const { name, email, phone, course, year } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE students
        SET name = ?, email = ?, phone = ?, course = ?, year = ?
        WHERE id = ?
    `;

    db.query(sql, [name, email, phone, course, year, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student updated successfully!" });
    });
});

// 4. Delete a student
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM students WHERE id = ?", [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student deleted successfully!" });
    });
});

module.exports = router;
