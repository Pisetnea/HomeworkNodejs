// import express from 'express';

// const app = express();  
// app.use(express.json());

// let users = []

// // Get all users
// app.get("/users", (req, res) => {
//     res.json(users);
// });

// // Create a new user
// app.post("/users", (req, res) => {
//     const user = {
//         id: Date.now(), // simple unique id based on timestamp(generate a unique id for each user)
//         name: req.body.name,
//     }
//     users.push(user);
//     res.status(201).json(user);
// });

// // Update a user
// app.put("/users/:id", (req, res) => {
//     const userId = parseInt(req.params.id);
//     const user = users.find(u => u.id === userId);
//     if (user) {
//         user.name = req.body.name;
//         res.json(user);
//     } else {
//         res.status(404).json({ message: "User not found" });
//     }
// });

// // Delete a user
// app.delete("/users/:id", (req, res) => {
//     const userId = parseInt(req.params.id);
//     const userIndex = users.findIndex(u => u.id === userId);
//     if (userIndex !== -1) {
//         users.splice(userIndex, 1);
//         res.json({ message: "User deleted" });
//     } else {
//         res.status(404).json({ message: "User not found" });
//     }
// });



// app.listen(3000, () => {
//     console.log("server running on port: http://localhost:3000");
// });

import express from 'express';
import db from './db.js';

const app = express();
app.use(express.json());

let users = [];

// Get all users
app.get("/users", (req, res) => {
    const query = "SELECT * FROM users";
    db.query(query, (err, results) => {
        if (err) {
            console.error("Error fetching users:", err);
            res.status(500).json({ message: "Error fetching users" });
            return;
        }
        res.status(200).json(results);
    });
});

// Create a new user
app.post("/users", (req, res) => {
    const user = {
        id: Date.now(),
        name: req.body.name
    };
    const query = "INSERT INTO users (id, name) VALUES (?, ?)";
    db.query(query, [user.id, user.name], (err, results) => {
        if (err) {
            console.error("Error creating user:", err);
            res.status(500).json({ message: "Error creating user" });
            return;
        }
        res.status(201).json({ message: "User created", user });
    });
});

// Update a user
app.put("/users/:id", (req, res) => {
    const userId = parseInt(req.params.id);
    const query = "UPDATE users SET name = ? WHERE id = ?";
    db.query(query, [req.body.name, userId], (err, results) => {
        if (err) {
            console.error("Error updating user:", err);
            res.status(500).json({ message: "Error updating user" });
            return;
        }
        if (results.affectedRows === 0) {
            res.status(404).json({ message: "User not found" });
        } else {
            res.status(200).json({ message: "User updated" });
        }
    });
});

// Delete a user
app.delete("/users/:id", (req, res) => {
    const userId = parseInt(req.params.id);
    const query = "DELETE FROM users WHERE id = ?";
    db.query(query, [userId], (err, results) => {
        if (err) {
            console.error("Error deleting user:", err);
            res.status(500).json({ message: "Error deleting user" });
            return;
        }
        if (results.affectedRows === 0) {
            res.status(404).json({ message: "User not found" });
        } else {
            res.status(200).json({ message: "User deleted" });
        }
    });
});


app.listen(5000, () => {
    console.log("http://localhost:5000");
})