import { useState, useEffect } from "react";
import { X, User, Mail, Phone, Hash, DollarSign, Calendar, Clock, Briefcase, Loader2, CheckCircle2, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { type Employee, registerEmployee, updateEmployee } from "../api/employeeApi";
import { useEmployeeForm } from "../hooks/useEmployeeForm";
import { getLocalToday } from "../../../utils/dateUtils";

interface EmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  employeeToEdit?: Employee | null;
}

export default function EmployeeModal({ isOpen, onClose, onSuccess, employeeToEdit }: EmployeeModalProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEditing = !!employeeToEdit;

  const initialFormState = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    nss: "",
    salary: 0,
    roleId: 2,
    shift: "Matutino",
    hireDate: getLocalToday()
  };

  const { formData, setFormData, errors, touched, handleChange, validateAll, resetForm, isValid } = useEmployeeForm(initialFormState, isEditing);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (employeeToEdit) {
        const editData = {
          firstName: employeeToEdit.firstName,
          lastName: employeeToEdit.lastName,
          email: employeeToEdit.email,
          phone: employeeToEdit.phone,
          password: "", 
          nss: employeeToEdit.nss,
          salary: employeeToEdit.salary,
          roleId: employeeToEdit.roleId,
          shift: employeeToEdit.shift,
          hireDate: employeeToEdit.hireDate // String YYYY-MM-DD matches input[type="date"]
        };
        resetForm(editData);
      } else {
        resetForm(initialFormState);
      }
      setError(null);
    }
  }, [isOpen, employeeToEdit, resetForm]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateAll()) {
      setError("Por favor, corrige los errores en el formulario.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (isEditing && employeeToEdit?.id) {
        await updateEmployee(employeeToEdit.id, formData);
      } else {
        await registerEmployee(formData as Employee);
      }
      
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onSuccess();
        onClose();
        resetForm(initialFormState);
      }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || `Error al ${isEditing ? 'actualizar' : 'registrar'} el empleado. Intente de nuevo.`);
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-surface-highest/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[95vh] bg-surface rounded-[1.5rem] sm:rounded-[2.5rem] border border-surface-highest/20 shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500">
        
        {/* Success Overlay */}
        {success && (
          <div className="absolute inset-0 z-50 bg-surface/90 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 sm:p-8 animate-in fade-in duration-300">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
              <CheckCircle2 size={32} className="text-primary animate-bounce sm:size-[40px]" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-on-surface mb-2">
              {isEditing ? 'Actualización Exitosa' : 'Registro Exitoso'}
            </h3>
            <p className="text-sm sm:text-base text-on-surface-variant">
              {isEditing ? 'Los datos han sido actualizados.' : 'El empleado ha sido agregado correctamente al sistema.'}
            </p>
          </div>
        )}

        <header className="px-6 sm:px-10 pt-6 sm:pt-10 pb-4 sm:pb-6 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface font-manrope">
              {isEditing ? 'Editar Empleado' : 'Registrar Empleado'}
            </h2>
            <p className="text-on-surface-variant text-[11px] sm:text-sm mt-1">
              {isEditing ? 'Modifica los campos necesarios.' : 'Completa la información para crear un nuevo perfil profesional.'}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 sm:p-3 hover:bg-surface-low rounded-xl sm:rounded-2xl transition-colors text-on-surface-variant"
          >
            <X size={20} className="sm:size-[24px]" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="px-6 sm:px-10 pb-6 sm:pb-10 space-y-6 sm:space-y-8 overflow-y-auto">
          {error && (
            <div className="p-3 sm:p-4 bg-red-500/10 border border-red-500/20 rounded-xl sm:rounded-2xl text-red-500 text-xs sm:text-sm font-bold flex items-center gap-2 sm:gap-3 animate-shake">
              <AlertCircle size={16} className="sm:size-[18px]" />
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information Section */}
            <div className="md:col-span-2">
              <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Información Personal</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <div className="relative">
                    <User className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.firstName && touched.firstName ? 'text-red-500' : 'text-on-surface-variant'}`} size={18} />
                    <input 
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Nombre"
                      className={`w-full bg-surface-low/50 border rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 transition-all font-medium ${errors.firstName && touched.firstName ? 'border-red-500/50 focus:ring-red-500/10' : 'border-surface-highest/10 focus:ring-primary/20'}`}
                    />
                  </div>
                  {errors.firstName && touched.firstName && (
                    <span className="text-[10px] text-red-500 font-bold ml-4 animate-in fade-in slide-in-from-top-1">
                      {errors.firstName}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <div className="relative">
                    <User className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.lastName && touched.lastName ? 'text-red-500' : 'text-on-surface-variant'}`} size={18} />
                    <input 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Apellido"
                      className={`w-full bg-surface-low/50 border rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 transition-all font-medium ${errors.lastName && touched.lastName ? 'border-red-500/50 focus:ring-red-500/10' : 'border-surface-highest/10 focus:ring-primary/20'}`}
                    />
                  </div>
                  {errors.lastName && touched.lastName && (
                    <span className="text-[10px] text-red-500 font-bold ml-4 animate-in fade-in slide-in-from-top-1">
                      {errors.lastName}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <div className="relative">
                    <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.email && touched.email ? 'text-red-500' : 'text-on-surface-variant'}`} size={18} />
                    <input 
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Correo Electrónico"
                      className={`w-full bg-surface-low/50 border rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 transition-all font-medium ${errors.email && touched.email ? 'border-red-500/50 focus:ring-red-500/10' : 'border-surface-highest/10 focus:ring-primary/20'}`}
                    />
                  </div>
                  {errors.email && touched.email && (
                    <span className="text-[10px] text-red-500 font-bold ml-4 animate-in fade-in slide-in-from-top-1">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <div className="relative">
                    <Phone className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.phone && touched.phone ? 'text-red-500' : 'text-on-surface-variant'}`} size={18} />
                    <input 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Número de Teléfono"
                      className={`w-full bg-surface-low/50 border rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 transition-all font-medium ${errors.phone && touched.phone ? 'border-red-500/50 focus:ring-red-500/10' : 'border-surface-highest/10 focus:ring-primary/20'}`}
                    />
                  </div>
                  {errors.phone && touched.phone && (
                    <span className="text-[10px] text-red-500 font-bold ml-4 animate-in fade-in slide-in-from-top-1">
                      {errors.phone}
                    </span>
                  )}
                </div>

                {!isEditing && (
                  <div className="flex flex-col gap-1 md:col-span-2">
                    <div className="relative">
                      <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.password && touched.password ? 'text-red-500' : 'text-on-surface-variant'}`} size={18} />
                      <input 
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Contraseña de Acceso"
                        className={`w-full bg-surface-low/50 border rounded-xl py-3.5 pl-12 pr-12 text-sm focus:outline-none focus:ring-2 transition-all font-medium ${errors.password && touched.password ? 'border-red-500/50 focus:ring-red-500/10' : 'border-surface-highest/10 focus:ring-primary/20'}`}
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password && touched.password && (
                      <span className="text-[10px] text-red-500 font-bold ml-4 animate-in fade-in slide-in-from-top-1">
                        {errors.password}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Employment Section */}
            <div className="md:col-span-2">
              <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Detalles del Empleo</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <div className="relative">
                    <Hash className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.nss && touched.nss ? 'text-red-500' : 'text-on-surface-variant'}`} size={18} />
                    <input 
                      name="nss"
                      value={formData.nss}
                      onChange={handleChange}
                      placeholder="NSS"
                      className={`w-full bg-surface-low/50 border rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 transition-all font-medium ${errors.nss && touched.nss ? 'border-red-500/50 focus:ring-red-500/10' : 'border-surface-highest/10 focus:ring-primary/20'}`}
                    />
                  </div>
                  {errors.nss && touched.nss && (
                    <span className="text-[10px] text-red-500 font-bold ml-4 animate-in fade-in slide-in-from-top-1">
                      {errors.nss}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <div className="relative">
                    <DollarSign className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.salary && touched.salary ? 'text-red-500' : 'text-on-surface-variant'}`} size={18} />
                    <input 
                      type="number"
                      name="salary"
                      value={formData.salary === 0 ? '' : formData.salary}
                      onChange={handleChange}
                      placeholder="Sueldo Mensual"
                      className={`w-full bg-surface-low/50 border rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 transition-all font-medium ${errors.salary && touched.salary ? 'border-red-500/50 focus:ring-red-500/10' : 'border-surface-highest/10 focus:ring-primary/20'}`}
                    />
                  </div>
                  {errors.salary && touched.salary && (
                    <span className="text-[10px] text-red-500 font-bold ml-4 animate-in fade-in slide-in-from-top-1">
                      {errors.salary}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                  <select 
                    name="roleId"
                    value={formData.roleId}
                    onChange={handleChange}
                    className="w-full bg-surface-low/50 border border-surface-highest/10 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium appearance-none"
                  >
                    <option value={1}>Administrador</option>
                    <option value={2}>Instructor</option>
                    <option value={3}>Recepcionista</option>
                  </select>
                </div>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                  <select 
                    name="shift"
                    value={formData.shift}
                    onChange={handleChange}
                    className="w-full bg-surface-low/50 border border-surface-highest/10 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium appearance-none"
                  >
                    <option value="Matutino">Matutino</option>
                    <option value="Vespertino">Vespertino</option>
                    <option value="Nocturno">Nocturno</option>
                  </select>
                </div>
                {!isEditing && (
                  <div className="relative md:col-span-2">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                    <input 
                      required
                      type="date"
                      name="hireDate"
                      value={formData.hireDate}
                      onChange={handleChange}
                      className="w-full bg-surface-low/50 border border-surface-highest/10 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-on-surface-variant uppercase">Fecha de Inicio</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4 flex gap-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 px-6 rounded-2xl border border-surface-highest/20 text-on-surface font-bold hover:bg-surface-low transition-all active:scale-95"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex-[2] py-4 px-6 rounded-2xl bg-primary text-on-primary font-bold shadow-lg shadow-primary/20 hover:brightness-110 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : (isEditing ? "Guardar Cambios" : "Completar Registro")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
