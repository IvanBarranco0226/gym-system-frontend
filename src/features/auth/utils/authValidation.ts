export interface PasswordValidationErrors {
  password?: string;
  confirmPassword?: string;
}

export const validatePasswordStrength = (password: string): string | undefined => {
  if (!password) return 'La contraseña es obligatoria';
  if (password.length < 8) return 'La contraseña debe tener al menos 8 caracteres';
  if (!/[A-Z]/.test(password)) return 'Debe contener al menos una mayúscula';
  if (!/[a-z]/.test(password)) return 'Debe contener al menos una minúscula';
  if (!/[0-9]/.test(password)) return 'Debe contener al menos un número';
  if (!/[!@#$%^&*]/.test(password)) return 'Debe contener al menos un caracter especial';
  return undefined;
};

export const validateConfirmPassword = (password: string, confirmPassword: string): string | undefined => {
  if (!confirmPassword) return 'La confirmación es obligatoria';
  if (password !== confirmPassword) return 'Las contraseñas no coinciden';
  return undefined;
};
