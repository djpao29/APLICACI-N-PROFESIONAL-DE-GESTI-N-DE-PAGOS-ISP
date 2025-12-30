
import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { Client, ClientStatus, View } from '../types';

interface ClientListProps {
  clients: Client[];
  onNavigate: (view: View) => void;
  onAddClient: () => void;
}

export const ClientList: React.FC<ClientListProps> = ({ clients, onNavigate, onAddClient }) => {
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  const filteredClients = clients.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.id.includes(search) || 
                          c.ip.includes(search);
    if (filter === 'all') return matchesSearch;
    if (filter === 'debt') return matchesSearch && c.status === ClientStatus.IN_DEBT;
    return matchesSearch && c.planType.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-2xl font-bold tracking-tight">Clientes Activos</h2>
        <button 
          onClick={onAddClient}
          className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
        >
          <Icon name="add" />
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-2">
        <div className="relative">
          <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text"
            placeholder="Buscar por nombre, ID o IP..."
            className="w-full bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark rounded-full pl-12 pr-4 py-3.5 focus:ring-primary focus:border-primary transition-all text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 px-2 overflow-x-auto no-scrollbar py-2">
        <FilterChip label="Todos" active={filter === 'all'} onClick={() => setFilter('all')} />
        <FilterChip label="Fibra" active={filter === 'fiber'} onClick={() => setFilter('fiber')} />
        <FilterChip label="Wireless" active={filter === 'wireless'} onClick={() => setFilter('wireless')} />
        <FilterChip label="Con Deuda" active={filter === 'debt'} onClick={() => setFilter('debt')} isWarning />
      </div>

      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2">Resultados ({filteredClients.length})</p>

      {/* List */}
      <div className="flex flex-col gap-3 px-2 pb-10">
        {filteredClients.map(client => (
          <div 
            key={client.id}
            className="group relative flex items-center gap-4 rounded-2xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border border-transparent hover:border-primary/30 transition-all cursor-pointer"
          >
            <div className="relative shrink-0">
              <div className="size-14 rounded-full bg-cover bg-center shadow-inner" style={{ backgroundImage: `url(${client.avatarUrl})` }}></div>
              <div className={`absolute bottom-0 right-0 size-4 rounded-full border-2 border-surface-light dark:border-surface-dark ${getStatusColor(client.status)}`}></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <p className="text-base font-bold leading-tight truncate">{client.name}</p>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${getStatusLabelStyle(client.status)}`}>
                  {client.status === ClientStatus.ACTIVE ? 'Activo' : client.status === ClientStatus.SUSPENDED ? 'Suspendido' : 'En Mora'}
                </span>
              </div>
              <div className="flex items-center gap-1 mt-1 text-gray-500 dark:text-gray-400">
                <Icon name={client.planType === 'FIBER' ? 'router' : 'wifi'} className="text-[16px]" />
                <p className="text-sm font-medium truncate">{client.plan}</p>
              </div>
              <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">ID: #{client.id} • IP: {client.ip}</p>
            </div>
            <button className="size-8 rounded-full text-gray-400 hover:text-white hover:bg-white/10 flex items-center justify-center">
              <Icon name="more_vert" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const FilterChip: React.FC<{ label: string, active: boolean, onClick: () => void, isWarning?: boolean }> = ({ label, active, onClick, isWarning }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 h-9 px-5 rounded-full text-sm font-medium transition-all ${active ? 'bg-primary text-black font-bold' : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-gray-600 dark:text-gray-300'}`}
  >
    {isWarning && <div className="size-2 rounded-full bg-red-500"></div>}
    {label}
  </button>
);

const getStatusColor = (status: ClientStatus) => {
  switch(status) {
    case ClientStatus.ACTIVE: return 'bg-primary';
    case ClientStatus.SUSPENDED: return 'bg-red-500';
    case ClientStatus.IN_DEBT: return 'bg-yellow-500';
  }
};

const getStatusLabelStyle = (status: ClientStatus) => {
  switch(status) {
    case ClientStatus.ACTIVE: return 'bg-primary/10 text-primary';
    case ClientStatus.SUSPENDED: return 'bg-red-500/10 text-red-500';
    case ClientStatus.IN_DEBT: return 'bg-yellow-500/10 text-yellow-500';
  }
};
