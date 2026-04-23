import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, KeyRound, ShieldAlert, ArrowRight, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { updatePassword } from "../features/auth/api/authApi";
import { validatePasswordStrength, validateConfirmPassword } from "../features/auth/utils/authValidation";

export default function UpdatePassword() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  // Real-time validation states
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | undefined>();

  const navigate = useNavigate();

  // Validate on change
  useEffect(() => {
    if (newPassword) {
      setPasswordError(validatePasswordStrength(newPassword));
    } else {
      setPasswordError(undefined);
    }
  }, [newPassword]);

  useEffect(() => {
    if (confirmPassword) {
      setConfirmPasswordError(validateConfirmPassword(newPassword, confirmPassword));
    } else {
      setConfirmPasswordError(undefined);
    }
  }, [confirmPassword, newPassword]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const pError = validatePasswordStrength(newPassword);
    const cError = validateConfirmPassword(newPassword, confirmPassword);
    
    if (pError || cError) {
      setPasswordError(pError);
      setConfirmPasswordError(cError);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await updatePassword({ newPassword, confirmPassword });
      setSuccess(true);
      // Wait a bit to show success message before redirecting
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (err: any) {
      console.error("Update password failed detail:", err.response?.data);
      
      const serverMessage = err.response?.data?.message || err.response?.data?.error;
      setError(
        serverMessage || 
        "Error al actualizar la contraseña. Por favor, inténtalo de nuevo."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="mb-8 flex flex-col items-center animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-6 shadow-ambient">
          <KeyRound className="text-white w-6 h-6" />
        </div>
        <h1 className="font-manrope text-4xl font-bold text-on-surface tracking-tight mb-2">
          Actualizar Credenciales
        </h1>
        <p className="font-inter text-sm font-semibold text-on-surface-variant tracking-widest uppercase">
          Protocolo de Seguridad Requerido
        </p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md bg-surface-lowest rounded-xl p-8 sm:p-10 transition-colors shadow-[0_4px_40px_-4px_rgba(47,46,47,0.05)] border border-surface-highest/20 animate-in zoom-in-95 duration-700">
        
        {/* Success State */}
        {success ? (
          <div className="text-center py-4 animate-in fade-in zoom-in-95 duration-500">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">¡Contraseña Actualizada!</h3>
            <p className="text-on-surface-variant text-sm">
              Tu acceso ha sido asegurado. Redirigiendo al panel de control...
            </p>
          </div>
        ) : (
          <>
            <div className="mb-8 p-4 bg-amber-50 border-l-4 border-amber-500 rounded-md flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <p className="font-inter text-sm text-amber-800 leading-tight">
                Por seguridad, debes cambiar tu contraseña temporal antes de continuar al sistema.
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-md flex items-start gap-3 animate-in fade-in slide-in-from-left-4 duration-300">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <p className="font-inter text-sm text-red-700 leading-tight">
                  {error}
                </p>
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* New Password Input */}
              <div>
                <label className="block font-inter text-sm font-medium text-on-surface-variant mb-2">
                  Nueva Contraseña
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className={`h-5 w-5 transition-colors ${passwordError ? 'text-red-400' : 'text-on-surface-variant/50 group-focus-within:text-primary'}`} />
                  </div>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={isLoading}
                    className={`w-full pl-10 pr-3 py-3 rounded-lg bg-surface-highest text-on-surface font-inter text-md outline-none transition-all duration-200 focus:bg-surface-lowest focus:ring-1 placeholder-outline-variant tracking-widest border ${passwordError ? 'border-red-300 ring-red-300 focus:ring-red-500 focus:border-red-500' : 'border-transparent focus:ring-primary focus:border-primary'} disabled:opacity-50`}
                    placeholder="••••••••••••"
                  />
                </div>
                {passwordError && (
                  <p className="mt-1.5 text-xs text-red-600 font-medium animate-in fade-in slide-in-from-top-1">
                    {passwordError}
                  </p>
                )}
              </div>

              {/* Confirm Password Input */}
              <div>
                <label className="block font-inter text-sm font-medium text-on-surface-variant mb-2">
                  Confirmar Contraseña
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className={`h-5 w-5 transition-colors ${confirmPasswordError ? 'text-red-400' : 'text-on-surface-variant/50 group-focus-within:text-primary'}`} />
                  </div>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={isLoading}
                    className={`w-full pl-10 pr-3 py-3 rounded-lg bg-surface-highest text-on-surface font-inter text-md outline-none transition-all duration-200 focus:bg-surface-lowest focus:ring-1 placeholder-outline-variant tracking-widest border ${confirmPasswordError ? 'border-red-300 ring-red-300 focus:ring-red-500 focus:border-red-500' : 'border-transparent focus:ring-primary focus:border-primary'} disabled:opacity-50`}
                    placeholder="••••••••••••"
                  />
                </div>
                {confirmPasswordError && (
                  <p className="mt-1.5 text-xs text-red-600 font-medium animate-in fade-in slide-in-from-top-1">
                    {confirmPasswordError}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !!passwordError || !!confirmPasswordError || !newPassword || !confirmPassword}
                className="w-full mt-2 py-3 px-4 rounded-lg bg-gradient-to-br from-primary to-[#00ae21] hover:to-primary-container text-on-primary font-inter font-semibold text-sm flex items-center justify-center group transition-all duration-300 disabled:opacity-70 disabled:grayscale disabled:cursor-not-allowed shadow-md hover:shadow-lg active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                    <span>Actualizando...</span>
                  </>
                ) : (
                  <>
                    <span>Actualizar Acceso</span>
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </>
        )}

        {/* Footer info */}
        <div className="mt-8 text-center border-t border-surface-highest/20 pt-6">
          <p className="font-inter text-[11px] text-on-surface-variant/70 italic uppercase tracking-wider">
            Protocolo AES-256 Activo • Conexión Segura
          </p>
        </div>
      </div>

      <div className="mt-12 font-inter text-[10px] tracking-widest text-outline-variant/60 uppercase">
        © 2024 Kinetic Precision | Security Module
      </div>
    </div>
  );
}
