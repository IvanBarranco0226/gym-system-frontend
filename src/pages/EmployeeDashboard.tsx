import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import TopHeader from "../components/TopHeader";
import { getEmployees, type Employee, deleteEmployee } from "../features/employees/api/employeeApi";
import { 
  Search, 
  Filter,
  AlertCircle,
  Plus,
  DollarSign,
  Calendar,
  CreditCard,
  Phone,
  Edit2,
  Trash2
} from "lucide-react";
import EmployeeModal from "../features/employees/components/EmployeeModal";
import { formatLocalDate } from "../utils/dateUtils";

export default function EmployeeDashboard() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const fetchEmployees = async () => {
    // ... (logic remains same)
    try {
      setLoading(true);
      const data = await getEmployees();
      setEmployees(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching employees:", err);
      setError("Error al conectar con el servidor de empleados.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleEdit = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este empleado?")) {
      try {
        await deleteEmployee(id);
        fetchEmployees();
      } catch (err) {
        console.error("Error al eliminar:", err);
        alert("No se pudo eliminar el empleado.");
      }
    }
  };

  const handleAddClick = () => {
    setSelectedEmployee(null);
    setIsModalOpen(true);
  };

  const roleMap: Record<number, string> = {
    1: "Administrador",
    2: "Instructor",
    3: "Recepcionista"
  };

  const getRoleLabel = (roleId: number) => roleMap[roleId] || "Staff";

  return (
    <div className="flex h-screen bg-surface font-inter overflow-hidden relative">
      <Sidebar 
        addButtonLabel="Agregar Empleado" 
        onAddClick={handleAddClick} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col overflow-y-auto">
        <TopHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="p-4 sm:p-8 space-y-6 sm:space-y-10 animate-in fade-in slide-in-from-bottom duration-1000">
          <div>
            <h2 className="font-manrope text-2xl sm:text-3xl font-extrabold text-on-surface">Ecosistema de Personal</h2>
            <p className="text-on-surface-variant text-[11px] sm:text-sm mt-1">Supervisión en tiempo real del talento y rendimiento operativo.</p>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-medium">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <div className="bg-surface-low/30 rounded-[1.5rem] sm:rounded-[2rem] border border-surface-highest/20 p-4 sm:p-8 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6 sm:mb-10">
              <div>
                <h4 className="font-manrope text-2xl font-bold text-on-surface">Nómina de Personal</h4>
                <p className="text-on-surface-variant text-xs mt-1">Administra a los miembros de tu equipo y sus roles.</p>
              </div>
              
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative group min-w-[300px]">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={18} />
                   <input 
                     type="text" 
                     placeholder="Buscar por nombre, correo o NSS..." 
                     className="w-full bg-surface-lowest border border-surface-highest/20 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                   />
                </div>
                
                <button className="bg-surface-highest/20 p-3 rounded-xl text-on-surface-variant hover:bg-surface-highest/40 transition-colors">
                  <Filter size={20} />
                </button>

                <button 
                  onClick={handleAddClick}
                  className="bg-primary-container text-on-surface font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:brightness-105 active:scale-95 transition-all shadow-lg shadow-primary-container/20 order-first lg:order-last"
                >
                  <Plus size={18} />
                  <span>Agregar Empleado</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
               {loading ? (
                 [1, 2, 3].map((i) => (
                   <div key={i} className="h-24 bg-surface-low/50 animate-pulse rounded-2xl border border-surface-highest/10"></div>
                 ))
               ) : (
                 employees.map((emp) => (
                   <div key={emp.id} className="bg-surface-lowest p-5 rounded-2xl border border-surface-highest/10 shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-4 group hover:border-primary/20 hover:shadow-md transition-all">
                     
                     <div className="flex items-center justify-between xl:justify-start gap-5 w-full xl:w-auto">
                       <div className="flex items-center gap-4">
                         <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-surface-highest/20 bg-surface-low shrink-0">
                           <img 
                             src={`https://i.pravatar.cc/150?u=${emp.email}`} 
                             alt={emp.email} 
                             className="w-full h-full object-cover"
                           />
                         </div>
                         <div>
                           <h5 className="font-bold text-on-surface text-base sm:text-lg leading-tight">
                             {emp.firstName} {emp.lastName}
                           </h5>
                           <div className="flex flex-wrap items-center gap-1 sm:gap-2 mt-1">
                             <p className="text-[10px] sm:text-xs text-on-surface-variant font-medium bg-surface-low px-2 py-0.5 rounded-md">{getRoleLabel(emp.roleId)}</p>
                             <p className="text-[10px] text-on-surface-variant font-bold flex items-center gap-1">
                               <Phone size={10} /> {emp.phone}
                             </p>
                           </div>
                         </div>
                       </div>
                       
                       {/* Mobile Actions (visible only on small screens) */}
                       <div className="flex items-center gap-2 xl:hidden shrink-0">
                          <button 
                            onClick={() => handleEdit(emp)}
                            className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => emp.id && handleDelete(emp.id)}
                            className="p-2 text-on-surface-variant hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                       </div>
                     </div>

                     <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-4 gap-4 px-0 xl:px-6 border-t xl:border-t-0 xl:border-l xl:border-r border-surface-highest/10 pt-4 xl:pt-0">
                         <div className="flex flex-col">
                           <span className="text-[9px] sm:text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-1.5 mb-1">
                             <CreditCard size={10} className="text-primary/60 sm:size-[12px]" /> NSS
                           </span>
                           <span className="text-xs sm:text-sm font-semibold text-on-surface tracking-tight truncate">{emp.nss}</span>
                         </div>
 
                         <div className="flex flex-col">
                           <span className="text-[9px] sm:text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-1.5 mb-1">
                             <DollarSign size={10} className="text-primary/60 sm:size-[12px]" /> Salario
                           </span>
                           <span className="text-xs sm:text-sm font-bold text-primary truncate">
                             ${(emp.salary ?? 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                           </span>
                         </div>
 
                         <div className="flex flex-col">
                           <span className="text-[9px] sm:text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-1.5 mb-1">
                             <Calendar size={10} className="text-primary/60 sm:size-[12px]" /> Ingreso
                           </span>
                           <span className="text-xs sm:text-sm font-medium text-on-surface truncate">
                             {formatLocalDate(emp.hireDate)}
                           </span>
                         </div>
 
                         <div className="flex flex-col">
                           <span className="text-[9px] sm:text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-1.5 mb-1">
                             Turno
                           </span>
                           <span className="text-xs sm:text-sm font-bold text-on-surface flex items-center gap-2 truncate">
                             <span className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0 ${emp.shift === 'Matutino' ? 'bg-amber-400' : 'bg-indigo-400'}`}></span>
                             {emp.shift}
                           </span>
                         </div>
                      </div>

                     <div className="hidden xl:flex items-center gap-3 w-auto shrink-0 justify-end">
                        <div className="flex items-center gap-2 bg-primary/5 px-3 py-1.5 rounded-full border border-primary/10">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse shrink-0"></span>
                          <span className="text-[10px] font-bold text-primary uppercase">Activo</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button 
                            onClick={() => handleEdit(emp)}
                            className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => emp.id && handleDelete(emp.id)}
                            className="p-2 text-on-surface-variant hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                     </div>
                   </div>
                 ))
               )}
            </div>

            <button className="w-full mt-10 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest hover:text-on-surface hover:bg-surface-low rounded-2xl transition-all border border-transparent hover:border-surface-highest/20">
              Load More Personnel
            </button>
          </div>
        </main>
      </div>

      <EmployeeModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setSelectedEmployee(null);
        }} 
        onSuccess={fetchEmployees}
        employeeToEdit={selectedEmployee}
      />
    </div>
  );
}
