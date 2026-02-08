import { useEffect, useState } from "react";
import axios from "axios";
function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editingId, setEditingId] = useState(null);
  const fetchStudents = async () => {
    try {
      const res = await axios.get("https://textc3.onrender.com/students");
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };
  // Load students
  useEffect(() => {
    fetchStudents();
  }, []);
  // Input handlers (simple, one per input)
  const handleNameChange = (e) => {
    setForm({ ...form, name: e.target.value });
  };
  const handleEmailChange = (e) => {
    setForm({ ...form, email: e.target.value });
  };
  // Add or Update student
  const handleSubmit = async () => {
    try {
      if (editingId) {
        const res = await axios.put(`https://textc3.onrender.com/students/${editingId}`, form);
        setStudents(students.map((s) => (s._id === editingId ? res.data : s)));
        setEditingId(null);
      } else {
        const res = await axios.post("https://textc3.onrender.com/students", form);
        setStudents([...students, res.data]);
      }
      setForm({ name: "", email: "" }); // reset form
    } catch (err) {
      console.error(err);
    }
  };
  // Edit student
  const editStudent = (student) => {
    setForm({ name: student.name, email: student.email });
    setEditingId(student._id);
  };
  // Delete student
  const deleteStudent = async (id) => {
    try {
      await axios.delete(`https://textc3.onrender.com/students/${id}`);
      fetchStudents()
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div style={{ margin: "50px" }}>
      <h2>Student Manager</h2>
      <input
        placeholder="Name"
        value={form.name}
        onChange={handleNameChange}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={handleEmailChange}
      />
      <button onClick={handleSubmit}>
        {editingId ? "Update" : "Add"}
      </button>
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            {s.name} ({s.email})
            <button onClick={() => editStudent(s)}>Edit</button>
            <button onClick={() => deleteStudent(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
