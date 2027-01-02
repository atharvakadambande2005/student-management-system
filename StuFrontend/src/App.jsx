
import { useState, useEffect } from 'react'

const API_URL = 'http://localhost:8080/students'

function App() {

  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')
  const [students, setStudents] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [errors, setErrors] = useState({})

  const fetchStudents = async () => {
    try {
      const response = await fetch(`${API_URL}/all`)

      if (!response.ok) {
        throw new Error('Failed to fetch students')
      }

      const data = await response.json()
      setStudents(data)

    } catch (error) {
      console.error(error)
      alert('Unable to fetch students. Check your backend.')
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  // Validate form
  const validateForm = () => {

    const newErrors = {}

    if (!name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!course.trim()) {
      newErrors.course = 'Course is required'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  // Add or Update student
  const saveStudent = async () => {

    if (!validateForm()) {
      return
    }

    const newStudent = {
      name: name.trim(),
      email: email.trim(),
      course: course.trim()
    }

    try {
      let response

      if (editingId !== null) {

        response = await fetch(`${API_URL}/${editingId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newStudent)
        })

      } else {

        response = await fetch(`${API_URL}/add`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify([newStudent])
        })

      }

      if (!response.ok) {
        throw new Error('Failed to save student')
      }

      await fetchStudents()

      clearForm()
      setEditingId(null)
      setShowForm(false)

    } catch (error) {
      console.error(error)
      alert('Unable to save student.')
    }
  }

  // Edit student
  const editStudent = (student) => {

    setName(student.name)
    setEmail(student.email)
    setCourse(student.course)

    setEditingId(student.id)
    setErrors({})
    setShowForm(true)
  }

  // Delete student
  const deleteStudent = async (id) => {

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete student')
      }

      await fetchStudents()

    } catch (error) {
      console.error(error)
      alert('Unable to delete student.')
    }
  }

  // Clear form
  const clearForm = () => {
    setName('')
    setEmail('')
    setCourse('')
    setErrors({})
  }

  // Open form for adding student
  const openAddForm = () => {
    clearForm()
    setEditingId(null)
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
            {editingId !== null ? 'Edit Student' : 'Add New Student'}
          </h4>

          <input
            type="text"
            className={`form-control mb-1 ${errors.name ? 'is-invalid' : ''}`}
            placeholder="Enter student name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setErrors({ ...errors, name: '' })
            }}
          />

          {errors.name && (
            <div className="text-danger mb-3">
              {errors.name}
            </div>
          )}

          <input
            type="email"
            className={`form-control mb-1 ${errors.email ? 'is-invalid' : ''}`}
            placeholder="Enter email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setErrors({ ...errors, email: '' })
            }}
          />

          {errors.email && (
            <div className="text-danger mb-3">
              {errors.email}
            </div>
          )}

          <input
            type="text"
            className={`form-control mb-1 ${errors.course ? 'is-invalid' : ''}`}
            placeholder="Enter course"
            value={course}
            onChange={(e) => {
              setCourse(e.target.value)
              setErrors({ ...errors, course: '' })
            }}
          />

          {errors.course && (
            <div className="text-danger mb-3">
              {errors.course}
            </div>
          )}

          <div className="d-flex gap-2 mt-3">

            <button
              className="btn btn-dark"
              onClick={saveStudent}
            >
              {editingId !== null ? 'Update Student' : 'Save Student'}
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
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>

              <td>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteStudent(student.id)}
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
