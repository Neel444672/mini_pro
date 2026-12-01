
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./UpdateStudent.css";

function UpdateStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    course: ""
  });

  // Get Old Student Data
  useEffect(() => {
    async function getStudent() {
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
        alert(error.message);
      }
    }

    getStudent();
  }, [id]);

  // Handle Input Change
  function handleChange(e) {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  }

  // Update Student
  async function updateStudent(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:5000/update/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(student)
        }
      );

      if (!response.ok) {
        throw new Error("Update Failed");
      }

      alert("Student Updated Successfully");
      navigate("/allstudents");

    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="update-container">
      <div className="update-box">
        <h1>Update Student</h1>
        <p className="update-subtitle">
          Edit Student Information
        </p>

        <form onSubmit={updateStudent}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={student.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={student.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Enter Phone"
            value={student.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="course"
            placeholder="Enter Course"
            value={student.course}
            onChange={handleChange}
            required
          />

          <button type="submit" className="update-btn">
            Update Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateStudent;
