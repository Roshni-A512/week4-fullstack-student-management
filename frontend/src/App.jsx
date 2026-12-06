
import React, { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    year: ""
  });
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await API.get("/");
      setStudents(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load students. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await API.put(`/${editId}`, form);
        alert("Student updated successfully!");
      } else {
        await API.post("/", form);
        alert("Student added successfully!");
      }

      setForm({
        name: "",
        email: "",
        phone: "",
        course: "",
        year: ""
      });
      setEditId(null);
      fetchStudents();
    } catch (err) {
      alert(err.response?.data?.error || "Unable to save student details.");
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.course,
      year: student.year
    });
    setEditId(student.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      await API.delete(`/${id}`);
      alert("Student deleted successfully!");
      fetchStudents();
    } catch (err) {
      alert("Unable to delete student.");
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      course: "",
      year: ""
    });
  };

  const filteredStudents = students.filter((student) =>
    [student.name, student.email, student.course]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Full Stack Application | React + Node.js + MySQL</p>
      </header>

      <main className="container">
        <section className="form-card">
          <h2>{editId ? "Edit Student" : "Register New Student"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Student Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <input
              name="course"
              placeholder="Course"
              value={form.course}
              onChange={handleChange}
              required
            />

            <input
              name="year"
              placeholder="Year (e.g. 2nd Year)"
              value={form.year}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editId ? "Update Student" : "Add Student"}
            </button>

            {editId && (
              <button type="button" className="cancel" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </form>
        </section>

        <section className="list-card">
          <h2>Student Records</h2>

          <input
            className="search"
            placeholder="Search by name, email or course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          {loading ? (
            <p>Loading students...</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Course</th>
                    <th>Year</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                      <tr key={student.id}>
                        <td>{student.id}</td>
                        <td>{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.phone}</td>
                        <td>{student.course}</td>
                        <td>{student.year}</td>
                        <td>
                          <button
                            className="edit"
                            onClick={() => handleEdit(student)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete"
                            onClick={() => handleDelete(student.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7">No student records found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          <p className="total">
            Total Students: {filteredStudents.length}
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
