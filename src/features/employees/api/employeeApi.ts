import { apiClient } from "../../../services/apiClient";

export interface Employee {
  id?: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  password?: string; // Nuevo campo para registro
  roleId: number;
  nss: string;
  salary: number;
  shift: string;
  hireDate: string;
}

export const getEmployees = async () => {
  const response = await apiClient.get<Employee[]>('/users/employees');
  return response.data;
};

export const registerEmployee = async (employee: Employee) => {
  const response = await apiClient.post('/users/employee/register', employee);
  return response.data;
};

export const updateEmployee = async (id: string, employee: Partial<Employee>) => {
  const response = await apiClient.put(`/users/employee/${id}`, employee);
  return response.data;
};

export const deleteEmployee = async (id: string) => {
  const response = await apiClient.delete(`/users/employee/${id}`);
  return response.data;
};
