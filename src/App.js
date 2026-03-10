import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import * as XLSX from "xlsx";

function App() {

  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Loading simulation
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  // Add student
  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  // Delete student
  const deleteStudent = (index) => {
    if (window.confirm("Delete student?")) {
      setStudents(students.filter((_, i) => i !== index));
    }
  };

  // Edit student
  const editStudent = (student) => {
    setEditingStudent(student);
  };

  // Update student
  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((s) =>
        s.email === editingStudent.email ? updatedStudent : s
      )
    );
    setEditingStudent(null);
  };

  // Excel download
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "students.xlsx");
  };

  // Loading screen
  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Students Table</h1>

      <button onClick={downloadExcel}>
        Download Excel
      </button>

      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editingStudent={editingStudent}
      />

      <StudentTable
        students={students}
        deleteStudent={deleteStudent}
        editStudent={editStudent}
      />
    </div>
  );
}

export default App;