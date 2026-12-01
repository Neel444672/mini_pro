
import Footer from "../components/Footer.jsx";
import "./Home.css";

function Home() {
    return (
        <>
            <div className="home-container">
                <div className="hero-section">
                    <h1>Welcome to Student Management System</h1>

                    <p>
                        Manage student records easily, quickly and efficiently.
                        Add, View, Update and Delete student information in one place.
                    </p>

                    <a href="/all" className="home-btn">
                        View Students
                    </a>
                </div>

                <div className="home-cards">
                    <div className="home-card">
                        <h2>➕</h2>
                        <h3>Add Student</h3>
                        <p>Add new student details easily.</p>
                    </div>

                    <div className="home-card">
                        <h2>👨‍🎓</h2>
                        <h3>View Students</h3>
                        <p>View all student information.</p>
                    </div>

                    <div className="home-card">
                        <h2>✏️</h2>
                        <h3>Update Student</h3>
                        <p>Update student records anytime.</p>
                    </div>

                    <div className="home-card">
                        <h2>🗑️</h2>
                        <h3>Delete Student</h3>
                        <p>Remove student records easily.</p>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Home;
