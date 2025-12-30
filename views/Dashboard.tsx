
import React, { useState, useEffect } from 'react';
import { Icon } from '../components/Icon';
import { DashboardStats, Client, View } from '../types';
import { getBusinessInsights } from '../services/geminiService';

interface DashboardProps {
  stats: DashboardStats;
  clients: Client[];
  onNavigate: (view: View) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, clients, onNavigate }) => {
  const [aiInsight, setAiInsight] = useState<string>("Cargando análisis de IA...");

  useEffect(() => {
    const fetchInsight = async () => {
      const insight = await getBusinessInsights(stats, clients);
      setAiInsight(insight);
    };
    fetchInsight();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="px-2">
        <h2 className="text-2xl font-bold tracking-tight">Resumen General</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </div>

      {/* Hero Revenue Card */}
      <div className="relative overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark p-6 shadow-sm border border-border-light dark:border-border-dark">
        <div className="flex justify-between items-start mb-4">
          <div className="flex flex-col gap-1">
            <span className="text-gray-500 dark:text-gray-400 text-sm font-medium flex items-center gap-2">
              <Icon name="attach_money" className="text-primary" />
              Total Recaudado
            </span>
            <h3 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">${stats.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
          </div>
          <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full">
            <Icon name="trending_up" className="text-primary text-[16px] font-bold" />
            <span className="text-primary text-sm font-bold">+{stats.revenueGrowth}%</span>
          </div>
        </div>
        
        {/* Mini Chart Mockup */}
        <div className="h-16 w-full mt-2">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 300 60">
            <path d="M0 45 C 40 45, 40 20, 80 20 C 120 20, 120 50, 160 50 C 200 50, 200 10, 240 10 C 280 10, 280 30, 300 30" fill="none" stroke="#38e07b" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <defs>
              <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#38e07b" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#38e07b" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 45 C 40 45, 40 20, 80 20 C 120 20, 120 50, 160 50 C 200 50, 200 10, 240 10 C 280 10, 280 30, 300 30 V 60 H 0 Z" fill="url(#gradient)" />
          </svg>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard icon="group" color="blue" label="Clientes" value={stats.totalClients.toString()} />
        <StatCard icon="pending_actions" color="yellow" label="Pendiente" value={`$${stats.pendingAmount}`} />
        <StatCard icon="warning" color="red" label="Morosos" value={stats.debtorCount.toString()} onClick={() => onNavigate(View.PENDING)} />
        <StatCard icon="router" color="purple" label="Instalaciones" value={stats.newInstallations.toString()} />
      </div>

      {/* AI Insights Card */}
      <div className="rounded-2xl bg-primary/5 border border-primary/20 p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
          <Icon name="auto_awesome" className="text-[20px]" />
          Gemini Insights
        </div>
        <p className="text-gray-700 dark:text-[#9eb7a8] text-sm leading-relaxed italic">
          "{aiInsight}"
        </p>
      </div>

      {/* Action FAB */}
      <div className="fixed bottom-24 lg:bottom-12 right-6 z-50">
        <div className="flex items-center gap-3 p-2 pl-3 pr-3 bg-[#111] dark:bg-surface-dark border border-gray-800 shadow-2xl rounded-full backdrop-blur-xl bg-opacity-90">
          <button 
            onClick={() => onNavigate(View.REGISTER_PAYMENT)}
            className="flex items-center gap-2 px-5 py-3 bg-primary hover:bg-green-400 text-black font-bold rounded-full transition-all shadow-[0_0_15px_rgba(56,224,123,0.3)] active:scale-95"
          >
            <Icon name="add" className="font-bold text-[20px]" />
            <span>Registrar</span>
          </button>
          <div className="w-px h-6 bg-gray-700 mx-1"></div>
          <button className="flex items-center justify-center size-10 text-white hover:text-primary transition-colors rounded-full">
            <Icon name="search" />
          </button>
          <button className="flex items-center justify-center size-10 text-white hover:text-primary transition-colors rounded-full">
            <Icon name="qr_code_scanner" />
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: string, color: string, label: string, value: string, onClick?: () => void }> = ({ icon, color, label, value, onClick }) => {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500/10 text-blue-500',
    yellow: 'bg-yellow-500/10 text-yellow-500',
    red: 'bg-red-500/10 text-red-500',
    purple: 'bg-purple-500/10 text-purple-500'
  };

  return (
    <div 
      onClick={onClick}
      className={`flex flex-col gap-3 rounded-2xl p-5 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm transition-transform active:scale-95 ${onClick ? 'cursor-pointer hover:border-primary/30' : ''}`}
    >
      <div className={`size-10 rounded-full flex items-center justify-center ${colorMap[color]}`}>
        <Icon name={icon} />
      </div>
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
    </div>
  );
};
