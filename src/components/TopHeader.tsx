import { Bell, Settings, Menu } from "lucide-react";

interface TopHeaderProps {
  onMenuClick?: () => void;
}

export default function TopHeader({ onMenuClick }: TopHeaderProps) {
  return (
    <header className="h-20 px-4 sm:px-8 flex items-center justify-between sticky top-0 bg-surface/80 backdrop-blur-md z-10 border-b border-surface-highest/10">
      <button 
        onClick={onMenuClick}
        className="lg:hidden p-2 text-on-surface-variant hover:bg-surface-low rounded-lg transition-colors"
      >
        <Menu size={24} />
      </button>

      <div className="flex items-center gap-2 sm:gap-5 ml-auto">
        <button className="p-2 text-on-surface-variant hover:bg-surface-low rounded-full transition-colors relative group">
          <Bell size={20} className="sm:size-[22px]" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-surface animate-pulse"></span>
        </button>
        
        <button className="hidden sm:block p-2 text-on-surface-variant hover:bg-surface-low rounded-full transition-colors">
          <Settings size={22} />
        </button>
        
        <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-surface-highest/10">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-on-surface leading-none">Admin Coach</p>
            <p className="text-[10px] font-medium text-on-surface-variant uppercase tracking-wider mt-1">Super Administrador</p>
          </div>
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 border-primary/20 p-0.5 overflow-hidden cursor-pointer hover:border-primary hover:scale-105 transition-all">
            <img 
              src="https://ui-avatars.com/api/?name=Admin+Coach&background=006b15&color=fff" 
              alt="Avatar" 
              className="w-full h-full rounded-full" 
            />
          </div>
        </div>
      </div>
    </header>
  );
}
