package com.atharva.managment.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.atharva.managment.entity.Student;
import com.atharva.managment.service.StudentService;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/students")
public class StudentController {
	private final StudentService studentService;
	// this is constructor dependency injection //
	public StudentController(StudentService studentService) {
		this.studentService=studentService;
	}   
	 
	// Add Students
	
	@PostMapping("/add")
	public List<Student> addStudents(@RequestBody List<Student> students) {
	    return studentService.addStudents(students);
	}
	
	// Getting all the students
	@GetMapping("/all")
	public List<Student>getAllStudents(){
		
		return studentService.getAllStudents();

}
	
	// this means getting student by id 
	
	@GetMapping("/{id}")
	public Student getStudentById(@PathVariable Long id) {
		return studentService .getStudentById(id);
	}
	
	// DeleteStudent
	@DeleteMapping("/{id}") 
	public String deleteStudent(@PathVariable Long id) {
		studentService.deleteStudent(id);
		return "student deleted sucessfully";
	}
	
	// Update Student //
	@PutMapping("/{id}")
	public Student updateStudent(@PathVariable Long id, @RequestBody Student student) {
		return studentService.updateStudent(id, student);
	}
	
	
	
	
}