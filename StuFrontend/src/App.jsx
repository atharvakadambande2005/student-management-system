import { useState } from 'react'

function App() {

  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')
  const [students, setStudents] = useState([])
  const [editingIndex, setEditingIndex] = useState(null)

  const saveStudent = () => {

    const newStudent = {
      name: name,
      email: email,
      course: course
    }

    if (editingIndex !== null) {

      const updatedStudents = [...students]
      updatedStudents[editingIndex] = newStudent

      setStudents(updatedStudents)
      setEditingIndex(null)

    } else {

      setStudents([...students, newStudent])

    }

    clearForm()
    setShowForm(false)
  }

  const editStudent = (index) => {

    const student = students[index]

    setName(student.name)
    setEmail(student.email)
    setCourse(student.course)

    setEditingIndex(index)
    setShowForm(true)
  }

  const deleteStudent = (index) => {

    const updatedStudents = students.filter(
      (student, i) => i !== index
    )

    setStudents(updatedStudents)
  }

  const clearForm = () => {
    setName('')
    setEmail('')
    setCourse('')
  }

  const openAddForm = () => {
    clearForm()
    setEditingIndex(null)
    setShowForm(true)
  }

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        Student Management System
      </h2>

      <button
        className="btn btn-primary"
        onClick={openAddForm}
      >
        Add Student
      </button>

      {showForm && (

        <div className="card p-4 mt-4">

          <h4>
            {editingIndex !== null ? 'Edit Student' : 'Add New Student'}
          </h4>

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
              onClick={saveStudent}
            >
              {editingIndex !== null ? 'Update Student' : 'Save Student'}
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
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student, index) => (

            <tr key={index}>

              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>

              <td>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editStudent(index)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteStudent(index)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  )
}

export default App