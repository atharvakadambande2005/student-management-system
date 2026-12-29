
package com.atharva.managment.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.atharva.managment.entity.Student;
import com.atharva.managment.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Save student
    public List<Student> addStudents(List<Student> students) {
        return studentRepository.saveAll(students);
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }   

    // Get student by ID
    public Student getStudentById(Long id) {
        return studentRepository.findById(id).orElse(null);
    }

    // Delete student                                                              
    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);             
    }
    
    public Student updateStudent(Long id, Student updatedStudent) {
    	Student existingStudent=studentRepository.findById(id).orElse(null);
    	if(existingStudent!=null) {
    		existingStudent.setName(updatedStudent.getName());
    		existingStudent.setEmail(updatedStudent.getEmail());
    		existingStudent.setCourse(updatedStudent.getCourse());
    		
    		return studentRepository.save(existingStudent);
    	} 
    	
    	return null;
    }
}



/*Ask yourself one question before writing parameters:

"Does my method need some information from outside to perform its task?"
- Yes → Give parameters.
- No → No parameters needed.*/