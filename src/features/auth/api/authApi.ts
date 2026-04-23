import { apiClient } from '../../../services/apiClient';

// 1. Definimos lo que enviamos a Spring Boot
export interface LoginCredentials {
  email: string;
  password: string;
}

// 2. Definimos lo que Spring Boot nos responde
export interface AuthResponse {
  token: string;
  email: string;
  roleId: number;
  firstName?: string;
  lastName?: string;
  needsPasswordChange: boolean;
}

export interface UpdatePasswordRequest {
  newPassword: string;
  confirmPassword: string;
}

// 3. Tipamos la función para que reciba las credenciales y prometa una respuesta
export const loginUser = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  // Le decimos a axios qué tipo de dato va a recibir: <AuthResponse>
  const response = await apiClient.post<AuthResponse>('/users/login', credentials);
  
  const { token } = response.data; 
  localStorage.setItem('gym_token', token);
  
  return response.data; 
};

export const updatePassword = async (data: UpdatePasswordRequest): Promise<void> => {
  await apiClient.put('/users/update-password', data);
};

export const logoutUser = (): void => {
  localStorage.removeItem('gym_token');
};