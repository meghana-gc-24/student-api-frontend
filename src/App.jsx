import { useState } from "react";
import {
    loginUser,
    getAllStudents,
    createStudent,
    updateStudent,
    deleteStudent
} from "./api/studentService";
import "./App.css";

function App() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [token, setToken] = useState("");
    const [students, setStudents] = useState([]);

    const [name, setName] = useState("");
    const [rollNumber, setRollNumber] = useState("");
    const [studentEmail, setStudentEmail] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [status, setStatus] = useState("");

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const loadStudents = async (searchValue = search, pageValue = 1) => {
        try {
            const data = await getAllStudents(token, searchValue, pageValue);
            setStudents(data.data || []);
            setPage(data.page || pageValue);
            setTotalPages(data.totalPages || 1);
            setStatus("Students loaded successfully!");
        } catch (error) {
            setStatus(error.message);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const data = await loginUser({ email, password });
            setToken(data.token || data.accessToken);
            setStatus("Login successful!");
        } catch (error) {
            setStatus(error.message);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const studentData = { name, rollNumber, email: studentEmail };

        try {
            if (editingId) {
                await updateStudent(editingId, studentData, token);
                setStatus("Student updated successfully!");
                setEditingId(null);
            } else {
                await createStudent(studentData, token);
                setStatus("Student added successfully!");
            }

            setName("");
            setRollNumber("");
            setStudentEmail("");
            await loadStudents();
        } catch (error) {
            setStatus(error.message);
        }
    };

    const handleEdit = (student) => {
        setEditingId(student._id);
        setName(student.name);
        setRollNumber(student.rollNumber);
        setStudentEmail(student.email);
        setStatus("Edit student details and click Save Changes.");
    };

    const handleCancel = () => {
        setEditingId(null);
        setName("");
        setRollNumber("");
        setStudentEmail("");
        setStatus("Editing cancelled.");
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {
            await deleteStudent(id, token);
            setStatus("Student deleted successfully!");
            await loadStudents();
        } catch (error) {
            setStatus(error.message);
        }
    };

    return (
        <div className="container">
            <h1>Student Management System</h1>
            <p>Manage student records using your REST API.</p>

            {!token ? (
                <form onSubmit={handleLogin}>
                    <h2>Login</h2>
                    <input
                        type="email"
                        placeholder="Login Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Login</button>
                </form>
            ) : (
                <>
                    <h2>{editingId ? "Edit Student" : "Add Student"}</h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            placeholder="Student Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <input
                            placeholder="Roll Number"
                            value={rollNumber}
                            onChange={(e) => setRollNumber(e.target.value)}
                            required
                        />
                        <input
                            type="email"
                            placeholder="Student Email"
                            value={studentEmail}
                            onChange={(e) => setStudentEmail(e.target.value)}
                            required
                        />
                        <button type="submit">
                            {editingId ? "Save Changes" : "Add Student"}
                        </button>

                        {editingId && (
                            <button type="button" onClick={handleCancel}>
                                Cancel
                            </button>
                        )}
                    </form>

                    <h2>Search Students</h2>
                    <input
                        placeholder="Search by student name"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button onClick={() => loadStudents(search, 1)}>
                        Search
                    </button>
                    <button
                        onClick={() => {
                            setSearch("");
                            loadStudents("", 1);
                        }}
                    >
                        Clear Search
                    </button>

                    <button onClick={() => loadStudents("", 1)}>
                        View All Students
                    </button>

                    <h2>Student Records</h2>

                    {students.map((student) => (
                        <div className="student" key={student._id}>
                            <p>Name: {student.name}</p>
                            <p>Roll Number: {student.rollNumber}</p>
                            <p>Email: {student.email}</p>

                            <button onClick={() => handleEdit(student)}>
                                Edit
                            </button>

                            <button onClick={() => handleDelete(student._id)}>
                                Delete
                            </button>
                        </div>
                    ))}

                    <div>
                        <button
                            disabled={page <= 1}
                            onClick={() => loadStudents(search, page - 1)}
                        >
                            Previous
                        </button>

                        <span> Page {page} of {totalPages} </span>

                        <button
                            disabled={page >= totalPages}
                            onClick={() => loadStudents(search, page + 1)}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}

            {status && <p>{status}</p>}
        </div>
    );
}

export default App;