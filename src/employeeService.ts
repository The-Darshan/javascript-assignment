import { Employee } from './types';

export class EmployeeService {
    private employees: Employee[];

    constructor() {
        this.employees = [
            {
                id: 1,
                name: "John Doe",
                position: "Software Engineer",
                department: "Engineering",
                email: "john.doe@company.com",
                phone: "(555) 123-4567",
                location: "New York",
                imageUrl: "https://randomuser.me/api/portraits/men/1.jpg",
                startDate: "2020-01-15"
            },
            {
                id: 2,
                name: "Jane Smith",
                position: "Product Manager",
                department: "Product",
                email: "jane.smith@company.com",
                phone: "(555) 234-5678",
                location: "San Francisco",
                imageUrl: "https://randomuser.me/api/portraits/women/1.jpg",
                startDate: "2019-08-22"
            },
            {
                id: 3,
                name: "Mike Johnson",
                position: "UI Designer",
                department: "Design",
                email: "mike.johnson@company.com",
                phone: "(555) 345-6789",
                location: "Los Angeles",
                imageUrl: "https://randomuser.me/api/portraits/men/2.jpg",
                startDate: "2021-03-10"
            },
            {
                id: 4,
                name: "Sarah Wilson",
                position: "Data Scientist",
                department: "Analytics",
                email: "sarah.wilson@company.com",
                phone: "(555) 456-7890",
                location: "Boston",
                imageUrl: "https://randomuser.me/api/portraits/women/2.jpg",
                startDate: "2021-06-01"
            },
            {
                id: 5,
                name: "David Brown",
                position: "DevOps Engineer",
                department: "Engineering",
                email: "david.brown@company.com",
                phone: "(555) 567-8901",
                location: "Seattle",
                imageUrl: "https://randomuser.me/api/portraits/men/3.jpg",
                startDate: "2020-11-15"
            }
        ];
    }

    async getEmployees(): Promise<Employee[]> {
        return this.employees;
    }

    async searchEmployees(query: string): Promise<Employee[]> {
        const lowercaseQuery = query.toLowerCase().trim();
        if (!lowercaseQuery) {
            return this.getEmployees();
        }
        
        return this.employees.filter(employee => 
            employee.name.toLowerCase().includes(lowercaseQuery) ||
            employee.position.toLowerCase().includes(lowercaseQuery) ||
            employee.department.toLowerCase().includes(lowercaseQuery) ||
            employee.location.toLowerCase().includes(lowercaseQuery)
        );
    }

    async getEmployeeById(id: number): Promise<Employee | undefined> {
        return this.employees.find(emp => emp.id === id);
    }
}