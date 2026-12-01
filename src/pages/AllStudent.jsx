
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AllStudent.css";

function AllStudent() {
  const [students, setStudents] = useState([]);

  // Get All Students
  async function getStudents() {
    try {
      const response = await fetch("http://localhost:5000/students");

      if (!response.ok) {
        throw new Error("Error Loading Students");
      }

      const data = await response.json();
      setStudents(data);

    } catch (error) {
      alert(error.message);
    }
  }

  // Delete Student
  async function deleteStudent(id) {
    if (!window.confirm("Delete this student?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/delete/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Delete Failed");
      }

      alert("Student Deleted Successfully");

      getStudents();

    } catch (error) {
      alert(error.message);
    }
  }

  // Load Students When Page Opens
  useEffect(() => {
    getStudents();
  }, []);

  return (
    <div className="all-container">

      <div className="all-box">

        <h1>All Students</h1>

        <p className="all-subtitle">
          Manage Student Records
        </p>

        <div className="table-wrapper">

          <table className="student-table">

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Course</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {students.map((s) => (

                <tr key={s._id}>

                  <td>{s.name}</td>

                  <td>{s.email}</td>

                  <td>{s.phone}</td>

                  <td>{s.course}</td>

                  <td>
                    <div className="action-buttons">

                      <Link
                        className="edit-btn"
                        to={`/update/${s._id}`}
                      >
                        Edit
                      </Link>

                      <button
                        className="delete-btn"
                        onClick={() => deleteStudent(s._id)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>

              ))}

              {students.length === 0 && (

                <tr>
                  <td colSpan="5" className="no-data">
                    No Students Found
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default AllStudent;
