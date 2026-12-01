
import { useState } from "react";
import "./ViewStudent.css";

function ViewStudent() {

  const [id, setId] = useState("");
  const [student, setStudent] = useState(null);

  async function viewStudent(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:5000/students/${id}`
      );

      if (!response.ok) {
        throw new Error("Student Not Found");
      }

      const data = await response.json();
      setStudent(data);

    } catch (error) {
      setStudent(null);
      alert(error.message);
    }
  }

  return (
    <div className="view-container">

      <div className="view-box">

        <div className="view-icon">
          🔍
        </div>

        <h1>View Student</h1>

        <p className="view-subtitle">
          Search Student Details
        </p>

        <form onSubmit={viewStudent}>

          <div className="view-input-group">
            <label>Student ID</label>

            <input
              placeholder="Enter Student ID"
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="view-btn">
            🔍 Search Student
          </button>

        </form>

        {student && (
          <div className="student-result">

            <h2>🎓 Student Details</h2>

            <div className="student-detail">
              <strong>Name:</strong>
              <span>{student.name}</span>
            </div>

            <div className="student-detail">
              <strong>Email:</strong>
              <span>{student.email}</span>
            </div>

            <div className="student-detail">
              <strong>Phone:</strong>
              <span>{student.phone}</span>
            </div>

            <div className="student-detail">
              <strong>Course:</strong>
              <span>{student.course}</span>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default ViewStudent;
