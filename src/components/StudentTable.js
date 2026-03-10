import React from "react";

function StudentTable({ students, editStudent, deleteStudent }) {

  return (

    <table border="1">

      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>

        {students.map((s, index) => (

          <tr key={index}>

            <td>{s.name}</td>
            <td>{s.email}</td>
            <td>{s.age}</td>

            <td>

              <button onClick={() => editStudent(s)}>
                Edit
              </button>

              <button onClick={() => deleteStudent(index)}>
                Delete
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  );
}

export default StudentTable;