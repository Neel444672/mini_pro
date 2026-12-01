
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    course: String
});

const Student = mongoose.model("Student", studentSchema);

// Home Route
app.get("/", (req, res) => {
    res.send("Student Management Server Running");
});

// Add Student
app.post("/add", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.send("Student Added Successfully");
    }
    catch (err) {
        res.status(500).send("Error Adding Student");
    }
});

// View All Students
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    }
    catch (err) {
        res.status(500).send("Error Getting Students");
    }
});

// View Single Student
app.get("/students/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).send("Student Not Found");
        }

        res.json(student);
    }
    catch (err) {
        res.status(400).send("Invalid Student ID");
    }
});

// Get Single Student
app.get("/students/:id", async (req, res) => {
    const student = await Student.findById(req.params.id);
    res.json(student);
});

// Update Student
app.put("/update/:id", async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(student);
});

// Delete Student
app.delete("/delete/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).send("Student Not Found");
        }

        res.send("Student Deleted Successfully");
    }
    catch (err) {
        res.status(400).send("Error Deleting Student");
    }
});

// Server Start
app.listen(process.env.PORT || 5000, () => {
    console.log("Server Running on Port 5000");
});
