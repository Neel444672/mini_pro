
import { useState } from "react";
import "./AddStudent.css";

function AddStudent() {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    course: ""
  });

  function handleChange(e) {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  }

  async function addStudent(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
      });

      if (!response.ok) {
        throw new Error("Failed to add student");
      }

      alert("Student Added Successfully");

      setStudent({
        name: "",
        email: "",
        phone: "",
        course: ""
      });

    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="add-container">

      <div className="add-box">

        <div className="add-icon">
          🎓
        </div>

        <h1>Add Student</h1>

        <p className="add-subtitle">
          Enter Student Details
        </p>

        <form onSubmit={addStudent}>

          <div className="add-input-group">
            <label>Student Name</label>
            <input
              name="name"
              placeholder="Enter student name"
              value={student.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="add-input-group">
            <label>Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="Enter email address"
              value={student.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="add-input-group">
            <label>Phone Number</label>
            <input
              name="phone"
              type="tel"
              placeholder="Enter phone number"
              value={student.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="add-input-group">
            <label>Course</label>
            <input
              name="course"
              placeholder="Enter course name"
              value={student.course}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="add-btn">
            ➕ Add Student
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddStudent;
