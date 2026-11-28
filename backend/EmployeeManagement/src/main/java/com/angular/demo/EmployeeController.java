package com.angular.demo;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.transaction.Transactional;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:4200")
public class EmployeeController {
	String msg;
	
	@Autowired
	EmployeeRepository userRepo;

    @GetMapping
    public List<Employee> getEmployees() {
    	List<Employee> emp = userRepo.findAll();
        System.out.println("getMapping");
		return emp;
    }
    @PostMapping
    @Transactional
    public String saveEmployee(@RequestBody Employee emp) {
    	System.out.println(userRepo.findMaxId() + " | "+emp.getName()+" | " +emp.getDepartment());
    	int count = userRepo.alredyExist(emp.getName(),emp.getDepartment());
    	msg = "Data Save sucessfully";
    	System.out.println("count is :"+ count);
    	if(count == 0) {
    		emp.setId(userRepo.findMaxId());
        	emp.setName(emp.getName());
        	emp.setDepartment(emp.getDepartment());
        	userRepo.save(emp);
        	System.out.println("Saved Sucessfully");
    	}
    	else {
    		System.out.println("not Saved Sucessfully");
    		msg = "Alredy Exist";
    	}
    	
		return msg;
    }
    @DeleteMapping("/{id}")
    public String deleteEmployee(@PathVariable int id) {
    	Employee bool = userRepo.findById(id).orElse(null);
    	System.out.println(bool != null?"true":"false");
    	if(bool != null) {
    		userRepo.deleteById(id);
    		msg = "delete sucessfully";
    	}
    	else {
    		msg = "not there";
    	}
    	System.out.println(msg);
		return msg;
    }
}
