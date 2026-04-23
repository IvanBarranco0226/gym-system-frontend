import { useState, useCallback } from "react";
import { type Employee } from "../api/employeeApi";
import { validateField, type ValidationErrors } from "../utils/employeeValidation";

export const useEmployeeForm = (initialState: Omit<Employee, 'id'>, isEditing: boolean) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // Handle numeric fields
    const finalValue = name === 'salary' || name === 'roleId' ? (value === '' ? '' : Number(value)) : value;
    
    setFormData(prev => ({ ...prev, [name]: finalValue }));
    
    // Real-time validation
    const error = validateField(name, finalValue, isEditing);
    setErrors(prev => ({ ...prev, [name]: error }));
    
    if (!touched[name]) {
      setTouched(prev => ({ ...prev, [name]: true }));
    }
  }, [isEditing, touched]);

  const validateAll = useCallback(() => {
    const newErrors: ValidationErrors = {};
    let hasErrors = false;

    Object.keys(formData).forEach(key => {
      const error = validateField(key, (formData as any)[key], isEditing);
      if (error) {
        (newErrors as any)[key] = error;
        hasErrors = true;
      }
    });

    setErrors(newErrors);
    
    // Mark everything as touched to show errors
    const allTouched: Record<string, boolean> = {};
    Object.keys(formData).forEach(key => allTouched[key] = true);
    setTouched(allTouched);

    return !hasErrors;
  }, [formData, isEditing]);

  const resetForm = useCallback((newState: Omit<Employee, 'id'>) => {
    setFormData(newState);
    setErrors({});
    setTouched({});
  }, []);

  return {
    formData,
    setFormData,
    errors,
    touched,
    handleChange,
    validateAll,
    resetForm,
    isValid: Object.values(errors).every(error => !error)
  };
};
