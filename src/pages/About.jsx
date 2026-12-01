
import "./About.css";

function About() {
    return (
        <div className="about-container">

            <div className="about-box">

                <div className="about-icon">
                    🎓
                </div>

                <h1>About Us</h1>

                <p className="about-subtitle">
                    Student Management System
                </p>

                <div className="about-content">
                    <h2>Welcome to Our Application</h2>

                    <p>
                        Student Management Application is a simple
                        and user-friendly system designed to manage
                        student records easily and efficiently.
                    </p>

                    <p>
                        This application helps users to Add, View,
                        Update and Delete student information in
                        one place.
                    </p>
                </div>

                <div className="about-features">

                    <div className="about-card">
                        <span>➕</span>
                        <h3>Add Student</h3>
                        <p>Add new student details.</p>
                    </div>

                    <div className="about-card">
                        <span>👨‍🎓</span>
                        <h3>View Student</h3>
                        <p>View student records.</p>
                    </div>

                    <div className="about-card">
                        <span>✏️</span>
                        <h3>Update Student</h3>
                        <p>Update student details.</p>
                    </div>

                    <div className="about-card">
                        <span>🗑️</span>
                        <h3>Delete Student</h3>
                        <p>Delete student records.</p>
                    </div>

                </div>

                <h3 className="about-footer">
                    Making Student Management Easy & Simple
                </h3>

            </div>

        </div>
    );
}

export default About;
