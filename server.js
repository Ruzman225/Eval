const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// 1. Middleware Setup
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public'))); // Serve HTML files

// 2. MongoDB Atlas Connection
// CRITICAL: Replace 'YOUR_PASSWORD_HERE' with your actual MongoDB password for user 'ruzman'
const uri = "mongodb+srv://ruzman:CCcollegeProject2025@cluster0.e9rjhhh.mongodb.net/studentDB?appName=Cluster0";

mongoose.connect(uri)
    .then(() => console.log("Connected to MongoDB Atlas!"))
    .catch(err => console.error("Error connecting to Atlas:", err));

// 3. Create Student Schema
const studentSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true } 
});

const Student = mongoose.model('Student', studentSchema);

// 4. Routes

// Serve the HTML form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Sign-up Logic
app.post('/signup', async (req, res) => {
    try {
        const newStudent = new Student({
            username: req.body.username,
            password: req.body.password
        });
        await newStudent.save();
        res.send('<h3>Sign-up Successful! <a href="/">Go back to Login</a></h3>');
    } catch (err) {
        res.send('<h3>Username already exists or error occurred.</h3>');
    }
});

// Login Logic
app.post('/login', async (req, res) => {
    try {
        const foundStudent = await Student.findOne({ 
            username: req.body.username, 
            password: req.body.password 
        });

        if (foundStudent) {
            res.send(`<h1>Welcome ${foundStudent.username}!</h1>`);
        } else {
            res.send('<h3>Invalid Username or Password. <a href="/">Try again</a></h3>');
        }
    } catch (err) {
        res.status(500).send("Internal Server Error");
    }
});

// NEW CODE FOR RENDER
const PORT = process.env.PORT || 3000; // Use Render's port or 3000 locally
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});