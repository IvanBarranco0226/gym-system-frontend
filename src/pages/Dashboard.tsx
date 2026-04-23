import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { apiClient } from "../services/apiClient";
import { 
  Bell, 
  Settings, 
  Search, 
  ArrowUpRight,
  TrendingUp,
  UserPlus,
  ChevronRight,
  Info,
  Users,
  CreditCard,
  Menu,
  X
} from "lucide-react";

interface DashboardStats {
  clientesActivos: number;
  instructores: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get<DashboardStats>('/admin/users/dashboard-stats');
        setStats(response.data);
        setError(null);
      } catch (err) {
        console.error("Error al obtener datos:", err);
        setError("No se pudo conectar con el servidor seguro.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="flex h-screen bg-surface font-inter overflow-hidden relative">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* Top Navbar */}
        <header className="h-20 px-4 sm:px-8 flex items-center justify-between sticky top-0 bg-surface/80 backdrop-blur-md z-20 border-b border-surface-highest/10 lg:border-none">
          <div className="flex items-center gap-4 flex-1 max-w-lg">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-on-surface-variant hover:bg-surface-low rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
            <div className="relative group flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Buscar..." 
                className="w-full bg-surface-lowest border border-surface-highest/30 rounded-full py-2 sm:py-2.5 pl-10 sm:pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-5 ml-4">
            <button className="relative p-2 text-on-surface-variant hover:bg-surface-low rounded-full transition-colors group">
              <Bell size={20} className="sm:size-[22px]" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-surface"></span>
            </button>
            <button className="hidden sm:block p-2 text-on-surface-variant hover:bg-surface-low rounded-full transition-colors">
              <Settings size={22} />
            </button>
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 border-primary/20 p-0.5 overflow-hidden cursor-pointer hover:border-primary transition-all">
              <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                <img src="https://ui-avatars.com/api/?name=Admin+Coach&background=006b15&color=fff" alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-4 sm:p-8 space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom duration-1000">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-manrope text-2xl sm:text-3xl font-extrabold text-on-surface">Panel Kinetic</h2>
              <p className="text-on-surface-variant text-[11px] sm:text-sm mt-0.5 sm:mt-1">Las métricas de rendimiento lucen sólidas hoy.</p>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-medium animate-in fade-in slide-in-from-top duration-300">
              <Info size={18} />
              {error}
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Active Members Card */}
            <div className="lg:col-span-2 bg-surface-lowest rounded-3xl p-8 border border-surface-highest/20 shadow-ambient relative overflow-hidden flex flex-col justify-between min-h-[240px]">
              <div>
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-4">MIEMBROS ACTIVOS</p>
                <div className="flex items-baseline gap-4">
                  <h3 className="text-6xl font-manrope font-extrabold text-on-surface">
                    {loading ? "..." : (stats?.clientesActivos?.toLocaleString() || "0")}
                  </h3>
                  <div className="flex items-center gap-1 bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">
                    <TrendingUp size={12} />
                    <span>12%</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-end justify-between mt-8">
                <p className="text-xs text-on-surface-variant max-w-[280px] leading-relaxed">
                  El crecimiento aumentó en 150 miembros respecto al trimestre anterior. La mayoría son del nivel 'Pro'.
                </p>
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-surface-lowest bg-surface-low overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-surface-lowest bg-primary text-[10px] font-bold text-white flex items-center justify-center">
                    +1.2k
                  </div>
                </div>
              </div>
            </div>

            {/* Monthly Revenue Card */}
            <div className="bg-inverse-surface rounded-3xl p-8 text-white relative flex flex-col justify-between shadow-2xl">
              <div>
                <p className="text-[10px] font-bold text-primary-container uppercase tracking-widest mb-4">INGRESOS MENSUALES</p>
                <h3 className="text-5xl font-manrope font-extrabold">$42.8k</h3>
              </div>
              
              <div className="space-y-4">
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary-container h-full w-[85%] rounded-full shadow-[0_0_12px_rgba(0,252,64,0.4)]"></div>
                </div>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">85% de la meta mensual alcanzada</p>
              </div>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Attendance Chart (Fake) */}
            <div className="xl:col-span-4 bg-tertiary-container/30 rounded-3xl p-6 border border-tertiary-container/20 relative overflow-hidden min-h-[300px] flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-bold text-on-tertiary-container uppercase tracking-widest mb-1">ASISTENCIA HOY</p>
                    <h4 className="text-3xl font-manrope font-extrabold text-on-tertiary-container">142</h4>
                  </div>
                  <Users className="text-on-tertiary-container/40" size={24} />
                </div>
                
                {/* Simple Bar Chart Sketch */}
                <div className="flex items-end gap-1.5 h-32 mt-6">
                  {[40, 60, 45, 90, 100, 70, 50, 40].map((h, i) => (
                    <div 
                      key={i} 
                      className={`flex-1 rounded-t-sm transition-all duration-1000 delay-${i*100}`}
                      style={{ height: `${h}%`, backgroundColor: i === 4 ? 'var(--color-on-tertiary-container)' : 'rgba(0, 81, 89, 0.2)' }}
                    ></div>
                  ))}
                </div>
              </div>
              
              <p className="text-[10px] font-bold text-on-tertiary-container/60 uppercase tracking-tighter mt-4">
                Pico: 6:00 AM - 9:00 AM
              </p>
            </div>

            {/* Quick Actions */}
            <div className="xl:col-span-8 bg-surface-low rounded-3xl p-6 sm:p-8 border border-surface-highest/10">
              <h4 className="font-manrope text-lg font-bold text-on-surface mb-6">Acciones Rápidas</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                {[
                  { icon: UserPlus, label: "Nuevo Socio", color: "bg-surface-lowest text-primary" },
                  { icon: ArrowUpRight, label: "Check-in", color: "bg-surface-lowest text-tertiary-container" },
                  { icon: CreditCard, label: "Nuevo Pago", color: "bg-surface-lowest text-on-surface" },
                ].map((action) => (
                  <button key={action.label} className={`${action.color} group p-4 sm:p-6 rounded-2xl border border-surface-highest/20 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all flex flex-col items-center gap-2 sm:gap-3 text-center`}>
                    <div className="p-2 sm:p-3 rounded-xl bg-surface/10 group-hover:scale-110 transition-transform">
                      <action.icon size={20} className="sm:size-[24px]" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold">{action.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity & Capacity */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Recent Check-ins */}
            <div className="xl:col-span-2 bg-surface-lowest rounded-3xl border border-surface-highest/20 overflow-hidden">
               <div className="p-6 flex items-center justify-between border-b border-surface-highest/10">
                 <h4 className="font-manrope font-bold text-on-surface">Entradas</h4>
                 <button className="text-[10px] font-bold text-primary uppercase hover:underline">Ver Todo</button>
               </div>
               <div className="divide-y divide-surface-highest/10">
                 {[
                   { name: "Sarah Jenkins", tier: "Pro Plus", time: "08:24 AM", img: "https://i.pravatar.cc/150?u=sarah" },
                   { name: "Michael Thorne", tier: "Basic", time: "08:15 AM", img: "https://i.pravatar.cc/150?u=mike" },
                   { name: "Elena Rodriguez", tier: "Pro", time: "07:58 AM", img: "https://i.pravatar.cc/150?u=elena" },
                 ].map((checkin) => (
                   <div key={checkin.name} className="p-4 px-6 flex items-center justify-between hover:bg-surface-low/50 transition-colors">
                     <div className="flex items-center gap-3 sm:gap-4">
                       <img src={checkin.img} className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl object-cover bg-surface-low border border-surface-highest/20" alt="" />
                       <div>
                         <p className="text-xs sm:text-sm font-bold text-on-surface">{checkin.name}</p>
                         <p className="text-[9px] sm:text-[10px] text-on-surface-variant font-medium">{checkin.tier}</p>
                       </div>
                     </div>
                     <div className="text-right">
                       <p className="text-[10px] sm:text-xs font-bold text-on-surface">{checkin.time}</p>
                       <span className="text-[7px] sm:text-[8px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded-sm uppercase">In</span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            {/* Capacity */}
            <div className="bg-surface-low rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[350px]">
              <div>
                <h4 className="font-manrope text-lg font-bold text-on-surface mb-1">Capacidad</h4>
                <p className="text-xs text-on-surface-variant">Ocupación en tiempo real.</p>
              </div>

              <div className="relative flex items-center justify-center py-4">
                <svg className="w-32 h-32 sm:w-40 sm:h-40 transform -rotate-90">
                  <circle cx="64" cy="64" r="56" fill="transparent" stroke="currentColor" strokeWidth="10" className="text-surface-highest/30" />
                  <circle cx="64" cy="64" r="56" fill="transparent" stroke="currentColor" strokeWidth="10" strokeDasharray={351} strokeDashoffset={351 * (1 - 0.72)} className="text-primary" strokeLinecap="round" />
                </svg>
                {/* Adjusted SVG coordinates for smaller circle */}
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl sm:text-3xl font-manrope font-extrabold text-on-surface">72%</span>
                  <span className="text-[8px] sm:text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">FULL</span>
                </div>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between items-center text-[10px] sm:text-xs">
                  <span className="font-medium text-on-surface-variant uppercase">GYM PRINCIPAL</span>
                  <span className="font-bold text-on-surface">85 / 120</span>
                </div>
                <div className="flex justify-between items-center text-[10px] sm:text-xs">
                  <span className="font-medium text-on-surface-variant uppercase">ALBERCA</span>
                  <span className="font-bold text-on-surface">12 / 30</span>
                </div>
              </div>

              <button className="mt-6 sm:mt-8 w-full bg-tertiary-container text-on-tertiary-container py-3 rounded-xl flex items-center justify-center gap-2 text-[10px] sm:text-xs font-bold group">
                <Info size={14} className="sm:size-[16px]" />
                <span>Estudio B Recomendado</span>
                <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform sm:size-[14px]" />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
