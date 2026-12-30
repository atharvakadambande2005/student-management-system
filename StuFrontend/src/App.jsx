import { useState } from 'react'

function App() {

  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')
  const [students, setStudents] = useState([])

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

          <button className="btn btn-dark">
            Save Student
          </button>

        </div>
      )}

    </div>
  )
}

export default App