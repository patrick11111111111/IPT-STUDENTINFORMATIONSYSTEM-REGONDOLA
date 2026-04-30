const express = require("express");
const cors = require("cors");
const fs = require("fs");
const app = express();
app.use(express.json());

app.use(cors());
app.use(express.json());

// Add a new user
app.post("/add-user", (req, res) => {
    const newUser = req.body;

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) {
            // If file doesn't exist, start with empty array
            if (err.code === "ENOENT") data = "[]";
            else return res.status(500).send("Error Reading File");
        }

        let users;
        try {
            users = JSON.parse(data);
        } catch {
            users = [];
        }

        users.push(newUser);

        fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
            if (err) return res.status(500).send("Error Writing File");
            res.send("User added successfully!");
        });
    });
});

// Add a new student
app.post("/add-student", (req, res) => {
    console.log("Incoming data:", req.body);
    const newStudent = req.body;
    const studentsFile = "students.json";

    fs.readFile("students.json", "utf8", (err, data) => {
        if (err) {
            if (err.code === "ENOENT") data = "[]"; 
            else return res.status(500).send("Error Reading File");
        }

        let students;
        try {
            students = JSON.parse(data || "[]");
        } catch {
            students = [];
        }

        students.push(newStudent);

        fs.writeFile(studentsFile, JSON.stringify(students, null, 2), (err) => {
            if (err) return res.status(500).send("Error Writing File");
            res.send("Student added successfully!");
        });
    });
});

app.get("/users", (req, res) => {
    fs.readFile("students.json", "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error Reading File");
        }

        const users = JSON.parse(data);
        res.json(users);
    });
});


// Routes
app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/user/:name", (req, res) => {
    const name = req.params.name;
    res.send(`Welcome, ${name}!`);
});

app.get("/calculate/:num1/:num2", (req, res) => {
    const num1 = parseInt(req.params.num1);
    const num2 = parseInt(req.params.num2);
    const sum = num1 + num2;
    res.send(`The sum of ${num1} and ${num2} is ${sum}`);
});

app.get("/search", (req, res) => {
    const query = req.query.q;
    if (!query) {
        return res.send("Please provide a search query using ?q=your_query");
    }
    res.send(`You searched for: ${query}`);
});

// Start server
const port = 1337;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
