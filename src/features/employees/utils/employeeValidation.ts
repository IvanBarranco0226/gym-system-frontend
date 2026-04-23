export interface ValidationErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  password?: string;
  newPassword?: string;
  confirmPassword?: string;
  nss?: string;
  salary?: string;
}

export const validateField = (name: string, value: any, isEditing: boolean): string | undefined => {
  switch (name) {
    case 'firstName':
      if (!value) return 'El nombre es obligatorio';
      if (value.length < 2) return 'El nombre debe tener al menos 2 caracteres';
      return undefined;

    case 'lastName':
      if (!value) return 'El apellido es obligatorio';
      if (value.length < 2) return 'El apellido debe tener al menos 2 caracteres';
      return undefined;

    case 'email':
      if (!value) return 'El correo electrónico es obligatorio';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return 'Ingresa un correo electrónico válido';
      return undefined;

    case 'phone':
      if (!value) return 'El número de teléfono es obligatorio';
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(value.replace(/\D/g, ''))) return 'El teléfono debe tener 10 dígitos';
      return undefined;

    case 'password':
      if (isEditing) return undefined;
      if (!value) return 'La contraseña es obligatoria';
      if (value.length < 6) return 'La contraseña debe tener al menos 6 caracteres';
      return undefined;

    case 'newPassword':
      if (!value) return 'La nueva contraseña es obligatoria';
      if (value.length < 8) return 'Debe tener al menos 8 caracteres';
      if (!/[A-Z]/.test(value)) return 'Debe tener una mayúscula';
      if (!/[0-9]/.test(value)) return 'Debe tener un número';
      return undefined;

    case 'confirmPassword':
      // Esta validación requiere el valor de the newPassword. 
      // Dado el diseño actual de validateField, resolveremos esto en el componente 
      // o extendiendo el validador si es necesario.
      if (!value) return 'La confirmación es obligatoria';
      return undefined;

    case 'nss':
      if (!value) return 'El NSS es obligatorio';
      if (value.length !== 11) return 'El NSS debe tener exactamente 11 dígitos';
      return undefined;

    case 'salary':
      if (value === '' || value === undefined) return 'El sueldo es obligatorio';
      if (Number(value) <= 0) return 'El sueldo debe ser mayor a 0';
      return undefined;

    default:
      return undefined;
  }
};
