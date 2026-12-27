package com.atharva.managment.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.atharva.managment.entity.Student;
public interface StudentRepository extends JpaRepository<Student,Long> {

	
}
