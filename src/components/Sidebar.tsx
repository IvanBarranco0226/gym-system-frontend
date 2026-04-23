import { useNavigate, useLocation } from "react-router-dom";
import { logoutUser } from "../features/auth/api/authApi";
import { 
  LogOut, 
  LayoutDashboard, 
  Users, 
  UserRound, 
  CalendarCheck, 
  CreditCard, 
  Clock, 
  HelpCircle, 
  Plus,
  X
} from "lucide-react";

interface SidebarProps {
  addButtonLabel?: string;
  onAddClick?: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ addButtonLabel = "Add Member", onAddClick, isOpen, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Users, label: "Clientes", path: "/clientes" },
    { icon: UserRound, label: "Empleados", path: "/employees" },
    { icon: CalendarCheck, label: "Attendance", path: "/attendance" },
    { icon: CreditCard, label: "Payments", path: "/payments" },
    { icon: Clock, label: "Schedules", path: "/schedules" },
  ];

  const sidebarContent = (
    <aside className={`w-64 bg-surface-lowest border-r border-surface-highest/20 flex flex-col p-6 h-screen sticky top-0 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} z-[110] lg:z-0`}>
      <div className="flex items-center justify-between mb-10">
        <div className="cursor-pointer" onClick={() => navigate("/dashboard")}>
          <h1 className="font-manrope text-xl font-extrabold text-on-surface leading-tight">
            Performance<br />Engine
          </h1>
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">
            GYM MANAGEMENT
          </p>
        </div>
        <button onClick={onClose} className="lg:hidden p-2 text-on-surface-variant hover:bg-surface-low rounded-lg">
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.label}
              onClick={() => {
                navigate(item.path);
                onClose?.();
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive 
                  ? "bg-primary/5 text-primary font-bold shadow-sm" 
                  : "text-on-surface-variant hover:bg-surface-low hover:text-on-surface"
              }`}
            >
              <item.icon size={20} className={isActive ? "text-primary" : "text-on-surface-variant"} />
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 space-y-4">
        <button 
          onClick={() => {
            onAddClick?.();
            onClose?.();
          }}
          className="w-full bg-primary-container text-on-surface font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:brightness-105 active:scale-95 transition-all shadow-lg shadow-primary-container/20"
        >
          <Plus size={18} />
          <span className="text-sm">{addButtonLabel}</span>
        </button>
        
        <div className="pt-6 border-t border-surface-highest/30 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-on-surface transition-colors">
            <HelpCircle size={20} />
            <span className="text-sm font-medium">Help</span>
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-red-500 transition-colors"
          >
            <LogOut size={20} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-surface-highest/40 backdrop-blur-sm z-[100] lg:hidden animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar logic */}
      <div className={`fixed lg:relative inset-y-0 left-0 z-[110] lg:z-0 lg:block ${isOpen ? 'block' : 'hidden lg:block'}`}>
        {sidebarContent}
      </div>
    </>
  );
}
