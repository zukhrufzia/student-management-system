
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/students";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch students
  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load students");
      }

      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student
  const addStudent = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: name.trim() })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setStudents((previous) => [data.student, ...previous]);
      setName("");
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this student?");

    if (!confirmed) return;

    try {
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setStudents((previous) =>
        previous.filter((student) => student._id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Edit student
  const editStudent = async (id, oldName) => {
    const newName = window.prompt("Enter new student name:", oldName);

    if (newName === null || !newName.trim()) return;

    try {
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: newName.trim() })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setStudents((previous) =>
        previous.map((student) =>
          student._id === id ? data.student : student
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="logo">SMS</div>
          <h1>Student Management System</h1>
          <p>Manage your student records easily</p>
        </header>

        <section className="form-card">
          <h2>Add New Student</h2>

          <form onSubmit={addStudent}>
            <input
              type="text"
              placeholder="Enter student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <button type="submit">Add Student</button>
          </form>

          {error && <p className="error">{error}</p>}
        </section>

        <section className="students-card">
          <div className="section-heading">
            <h2>Students List</h2>
            <span className="count">{students.length} Students</span>
          </div>

          {loading ? (
            <p className="empty">Loading students...</p>
          ) : students.length === 0 ? (
            <p className="empty">No students added yet.</p>
          ) : (
            <div className="student-list">
              {students.map((student, index) => (
                <div className="student-item" key={student._id}>
                  <div className="student-info">
                    <span className="number">{index + 1}</span>
                    <span className="student-name">{student.name}</span>
                  </div>

                  <div className="actions">
                    <button
                      className="edit-btn"
                      onClick={() => editStudent(student._id, student.name)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteStudent(student._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer>
          <p>Student Management System | MERN Stack Project</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
