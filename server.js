
const express = require("express");
const path = require("path");
const User = require("./models/User");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

/* ROUTES */

// Home
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/index.html"));
});

// Signup Page
app.get("/signup", (req, res) => {
    res.sendFile(path.join(__dirname, "public/signup.html"));
});

// Login Page
app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "public/login.html"));
});


// 🔹 REGISTER USER
app.post("/register", async (req, res) => {
    const { username, email, password } = req.body;

    // check if user exists
    const existingUser = await User.findOne({ email: email });

    if (existingUser) {
        return res.send("User already exists");
    }

    // create new user
    const newUser = new User({ username, email, password });

    await newUser.save();

    res.send("Registered Successfully");
});


// 🔹 LOGIN USER (VALIDATION)
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });

    if (!user) {
        return res.send("User not found");
    }

    if (user.password !== password) {
        return res.send("Invalid password");
    }

    // success
    res.sendFile(path.join(__dirname, "public/welcome.html"));
});


// SERVER START
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});