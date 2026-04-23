import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Zap, ArrowRight, Activity, ShieldCheck, Loader2, AlertCircle } from "lucide-react";
import { loginUser } from "../features/auth/api/authApi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const authData = await loginUser({ email, password });
      
      if (authData.needsPasswordChange) {
        navigate("/update-password");
      } else {
        // Redirect to protected dashboard on success
        navigate("/dashboard");
      }
    } catch (err: any) {
      console.error("Login failed:", err);
      setError(
        err.response?.data?.message || 
        "Access Denied. Please verify your credentials and infrastructure access."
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
          <Zap className="text-white w-6 h-6 fill-current" />
        </div>
        <h1 className="font-manrope text-4xl font-bold text-on-surface tracking-tight mb-2">
          Kinetic Precision
        </h1>
        <p className="font-inter text-sm font-semibold text-on-surface-variant tracking-widest uppercase">
          Acceso al Motor de Rendimiento
        </p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md bg-surface-lowest rounded-xl p-8 sm:p-10 transition-colors shadow-[0_4px_40px_-4px_rgba(47,46,47,0.05)] border border-surface-highest/20 animate-in zoom-in-95 duration-700">
        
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
          {/* Email Input */}
          <div>
            <label className="block font-inter text-sm font-medium text-on-surface-variant mb-2">
              Correo Electrónico
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-on-surface-variant/50 group-focus-within:text-primary transition-colors" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="w-full pl-10 pr-3 py-3 rounded-lg bg-surface-highest text-on-surface font-inter text-sm outline-none transition-all duration-200 focus:bg-surface-lowest focus:ring-1 focus:ring-primary focus:border-primary placeholder-on-surface-variant/50 border border-transparent disabled:opacity-50"
                placeholder="coach@kinetic.com"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block font-inter text-sm font-medium text-on-surface-variant">
                Contraseña
              </label>
              <a
                href="#"
                className="font-inter text-xs font-semibold text-primary hover:text-primary-container transition-colors"
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-on-surface-variant/50 group-focus-within:text-primary transition-colors" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="w-full pl-10 pr-3 py-3 rounded-lg bg-surface-highest text-on-surface font-inter text-md outline-none transition-all duration-200 focus:bg-surface-lowest focus:ring-1 focus:ring-primary focus:border-primary placeholder-outline-variant tracking-widest border border-transparent disabled:opacity-50"
                placeholder="••••••••••••"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 px-4 rounded-lg bg-gradient-to-br from-primary to-[#00ae21] hover:to-primary-container text-on-primary font-inter font-semibold text-sm flex items-center justify-center group transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                <span>Autorizando...</span>
              </>
            ) : (
              <>
                <span>Iniciar Sesión</span>
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        {/* Footer Admin Link */}
        <div className="mt-8 text-center border-t border-surface-highest/20 pt-6">
          <p className="font-inter text-sm text-on-surface-variant">
            ¿Necesitas acceso a la infraestructura? {" "}
            <a href="#" className="font-semibold text-on-surface transition-colors hover:text-primary">
              Contacta al Administrador
            </a>
          </p>
        </div>
      </div>

      {/* System Status Badges */}
      <div className="mt-12 flex gap-4 uppercase font-inter text-[10px] font-bold tracking-widest text-outline-variant">
        <div className="flex items-center justify-center bg-surface-low px-4 py-2 rounded-full shadow-sm">
           <Activity className="w-3 h-3 mr-2 text-outline-variant" />
           Sistema Activo
        </div>
        <div className="flex items-center justify-center bg-surface-low px-4 py-2 rounded-full shadow-sm">
           <ShieldCheck className="w-3 h-3 mr-2 text-outline-variant" />
           Nodo Encriptado
        </div>
      </div>

      <div className="mt-8 font-inter text-[10px] tracking-widest text-outline-variant/60 uppercase">
        © 2024 Kinetic Precision Engine V4.2.0
      </div>
    </div>
  );
}
