
import React from 'react';
import { Icon } from './Icon';
import { View } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: View;
  onNavigate: (view: View) => void;
  title?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeView, onNavigate, title }) => {
  return (
    <div className="relative flex flex-col min-h-screen w-full max-w-md mx-auto overflow-x-hidden bg-background-light dark:bg-background-dark pb-24 lg:max-w-4xl lg:pb-0 lg:flex-row">
      
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark p-6 gap-8">
        <div className="flex items-center gap-3">
          <div className="bg-primary size-10 rounded-xl flex items-center justify-center">
            <Icon name="router" className="text-black font-bold" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">ISP Manager</h1>
        </div>
        
        <nav className="flex flex-col gap-2">
          <NavItem 
            view={View.DASHBOARD} 
            active={activeView === View.DASHBOARD} 
            icon="grid_view" 
            label="Dashboard" 
            onClick={() => onNavigate(View.DASHBOARD)} 
          />
          <NavItem 
            view={View.CLIENTS} 
            active={activeView === View.CLIENTS} 
            icon="group" 
            label="Clientes" 
            onClick={() => onNavigate(View.CLIENTS)} 
          />
          <NavItem 
            view={View.PENDING} 
            active={activeView === View.PENDING} 
            icon="priority_high" 
            label="Morosos" 
            onClick={() => onNavigate(View.PENDING)} 
          />
          <NavItem 
            view={View.HISTORY} 
            active={activeView === View.HISTORY} 
            icon="history" 
            label="Historial" 
            onClick={() => onNavigate(View.HISTORY)} 
          />
        </nav>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md lg:bg-transparent">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="size-10 rounded-full ring-2 ring-primary/20 bg-cover bg-center" style={{ backgroundImage: 'url("https://picsum.photos/seed/admin/200")' }}></div>
              <div className="absolute bottom-0 right-0 size-3 bg-primary rounded-full border-2 border-background-light dark:border-background-dark"></div>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Bienvenido,</p>
              <h1 className="text-sm font-bold">Admin Pro</h1>
            </div>
          </div>
          <button className="size-10 rounded-full bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark flex items-center justify-center">
            <Icon name="notifications" className="text-[24px]" />
          </button>
        </header>

        {/* View Content */}
        <div className="flex-1 px-4 lg:px-8 py-2">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-surface-light/95 dark:bg-[#15231b]/95 backdrop-blur-lg border-t border-border-light dark:border-border-dark pb-8 pt-3 px-8 flex justify-between lg:hidden max-w-md mx-auto">
        <MobileNavItem active={activeView === View.DASHBOARD} icon="grid_view" label="Inicio" onClick={() => onNavigate(View.DASHBOARD)} />
        <MobileNavItem active={activeView === View.CLIENTS} icon="group" label="Clientes" onClick={() => onNavigate(View.CLIENTS)} />
        <MobileNavItem active={activeView === View.PENDING} icon="priority_high" label="Cobranza" onClick={() => onNavigate(View.PENDING)} />
        <MobileNavItem active={activeView === View.HISTORY} icon="history" label="Historial" onClick={() => onNavigate(View.HISTORY)} />
      </nav>
    </div>
  );
};

const NavItem: React.FC<{ view: View, active: boolean, icon: string, label: string, onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-primary text-black font-bold' : 'text-gray-500 hover:bg-white/5 dark:hover:bg-white/5'}`}
  >
    <Icon name={icon} filled={active} className="text-[20px]" />
    <span className="text-sm">{label}</span>
  </button>
);

const MobileNavItem: React.FC<{ active: boolean, icon: string, label: string, onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 ${active ? 'text-primary' : 'text-gray-400'}`}>
    <Icon name={icon} filled={active} className="text-[26px]" />
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);
