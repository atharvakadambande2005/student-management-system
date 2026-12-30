
import { useState } from 'react'

function App() {

  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')
  const [students, setStudents] = useState([])

  const addStudent = () => {

    const newStudent = {
      name: name,
      email: email,
      course: course
    }

    setStudents([...students, newStudent])

    setName('')
    setEmail('')
    setCourse('')
    setShowForm(false)
  }

  const clearForm = () => {
    setName('')
    setEmail('')
    setCourse('')
  }

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        Student Management System
      </h2>

      <button
        className="btn btn-primary"
        onClick={() => setShowForm(true)}
      >
        Add Student
      </button>

      {showForm && (
        <div className="card p-4 mt-4">

          <h4>Add New Student</h4>

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />

          <div className="d-flex gap-2">

            <button
              className="btn btn-dark"
              onClick={addStudent}
            >
              Save Student
            </button>

            <button
              className="btn btn-secondary"
              onClick={clearForm}
            >
              Clear Form
            </button>

          </div>

        </div>
      )}

      <h3 className="mt-5 mb-3">Student List</h3>

      <table className="table table-bordered table-striped">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}

export default App
