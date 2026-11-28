package com.angular.demo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer> {
	@Query(value = "SELECT nvl(MAX(id)+1,0) FROM emp_data", nativeQuery = true)
    Long findMaxId();
	
	@Query(value = "SELECT count(*) FROM emp_data where name =:name and department=:dept", nativeQuery = true)
    int alredyExist(String name, String dept);
}
