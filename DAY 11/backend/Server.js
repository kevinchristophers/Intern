import express from "express";

const app = express();

app.use(express.json());

let students = [];

app.get("/api/students", (req, res) => {
    res.status(200).json(students);
});

app.post("/api/students", (req, res) => {
    const student = {
        id: students.length + 1,
        name: req.body.name,
        email: req.body.email
    };

    students.push(student);

    res.status(201).json({ student });
});

export default app;

// Start server only when running directly
if (process.argv[1]?.endsWith("server.js")) {
    app.listen(5000, () => {
        console.log("Server running on port 5000");
    });
}