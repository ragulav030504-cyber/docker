
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService, Employee } from './employee';

@Component({
  selector: 'app-employees',
  imports: [FormsModule],
  templateUrl: './employees.html',
  styleUrl: './employees.css'
})
export class Employees implements OnInit {

  private employeeService = inject(EmployeeService);

  employeeName = '';
  employeeDepartment = '';

  employees: Employee[] = [];

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
  this.employeeService.getEmployees().subscribe({
    next: (data) => {
      this.employees = data;
      console.log('Employees loaded:', data);
    },
    error: (error) => {
      console.error('Failed to load employees:', error);
    }
  });
}



addEmployee(): void {
  if (
    this.employeeName.trim() === '' ||
    this.employeeDepartment.trim() === ''
  ) {
    this.showPopup(
      'Please enter employee name and department',
      'error'
    );
    return;
  }

  const newEmployee = {
    name: this.employeeName.trim(),
    department: this.employeeDepartment.trim()
  };

  this.employeeService.addEmployee(newEmployee).subscribe({
    next: (response: string) => {
      console.log('Backend response:', response);

      const result = response.trim().toLowerCase();

      if (result === 'data save sucessfully') {
        this.showPopup('Employee saved successfully!', 'success');

        this.employeeName = '';
        this.employeeDepartment = '';

        this.loadEmployees();

      } else if (result === 'alredy exist') {
        this.showPopup(
          'This employee already exists!',
          'error'
        );

      } else {
        this.showPopup(response, 'error');
      }
    },

    error: (error) => {
      console.error('Error saving employee:', error);

      this.showPopup(
        'Failed to save employee. Please try again.',
        'error'
      );
    }
  });
}



  
  editingEmployeeId: number | null = null;

  editEmployee(id: number) {
    const employee = this.employees.find(emp => emp.id === id);

    if (!employee) {
      return;
    }

    this.editingEmployeeId = employee.id;
    this.employeeName = employee.name;
    this.employeeDepartment = employee.department;
  }

  updateEmployee() {
    if (
      this.employeeName.trim() === '' ||
      this.employeeDepartment.trim() === ''
    ) {
      alert('Please enter name and department');
      return;
    }

    const employee = this.employees.find(
      emp => emp.id === this.editingEmployeeId
    );

    if (!employee) {
      return;
    }

    employee.name = this.employeeName.trim();
    employee.department = this.employeeDepartment.trim();

    this.cancelEdit();
  }

  cancelEdit() {
    this.editingEmployeeId = null;
    this.employeeName = '';
    this.employeeDepartment = '';
  }

  showDeletePopup = false;
  employeeToDelete: number | null = null;
  employeeToDeleteName = '';

  confirmDelete(employee: Employee) {
    this.employeeToDelete = employee.id;
    this.employeeToDeleteName = employee.name;
    this.showDeletePopup = true;
  }

  deleteEmployee() {
    if (this.employeeToDelete === null) {
      return;
    }

    this.employees = this.employees.filter(
      emp => emp.id !== this.employeeToDelete
    );

    this.cancelDelete();
  }

  cancelDelete() {
    this.showDeletePopup = false;
    this.employeeToDelete = null;
    this.employeeToDeleteName = '';
  }

  showMessagePopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' = 'success';

  showPopup(
    message: string,
    type: 'success' | 'error' = 'success'
  ): void {
    this.popupMessage = message;
    this.popupType = type;
    this.showMessagePopup = true;
  }

  closeMessagePopup(): void {
    this.showMessagePopup = false;
  }
}
