
import React from 'react';
import { Icon } from '../components/Icon';
import { Client } from '../types';

interface PaymentRegistrationProps {
  onCancel: () => void;
  onConfirm: () => void;
  clients: Client[];
}

export const PaymentRegistration: React.FC<PaymentRegistrationProps> = ({ onCancel, onConfirm, clients }) => {
  const selectedClient = clients[0]; // For demo purposes

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom duration-400">
      <header className="flex items-center justify-between px-2">
        <button onClick={onCancel} className="size-10 flex items-center justify-center rounded-full hover:bg-white/10">
          <Icon name="close" />
        </button>
        <h2 className="text-lg font-bold">Registrar Pago</h2>
        <div className="size-10"></div>
      </header>

      <div className="flex flex-col gap-4 rounded-xl bg-surface-light dark:bg-surface-dark p-4 border border-border-light dark:border-border-dark">
        <div className="flex items-center gap-4">
          <div className="size-14 rounded-full bg-cover bg-center border-2 border-primary/20" style={{ backgroundImage: `url(${selectedClient.avatarUrl})` }}></div>
          <div className="flex-1">
            <h3 className="font-bold text-lg leading-tight">{selectedClient.name}</h3>
            <p className="text-gray-500 text-sm">ID: #{selectedClient.id}</p>
          </div>
          <Icon name="chevron_right" className="text-gray-400" />
        </div>
        <div className="h-px bg-border-light dark:bg-border-dark w-full"></div>
        <div className="flex justify-between">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Plan</p>
            <p className="font-semibold text-sm">{selectedClient.plan}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Mensualidad</p>
            <p className="font-bold text-primary text-lg">${selectedClient.monthlyCost.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center py-6">
        <label className="text-sm font-medium text-gray-500 mb-2">Monto a Pagar</label>
        <div className="relative w-full max-w-[280px]">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-3xl font-bold text-gray-400">$</span>
          <input 
            type="number" 
            defaultValue={selectedClient.monthlyCost}
            className="w-full bg-transparent border-0 border-b-2 border-border-light dark:border-border-dark focus:ring-0 focus:border-primary text-center text-5xl font-bold py-4"
          />
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <h3 className="font-bold">Detalles de la Transacción</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Fecha</label>
            <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl px-4 py-3 flex items-center gap-2">
              <Icon name="calendar_today" className="text-[20px] text-gray-400" />
              <span className="text-sm font-medium">Hoy</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Periodo</label>
            <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl px-4 py-3 flex items-center gap-2">
              <Icon name="date_range" className="text-[20px] text-gray-400" />
              <span className="text-sm font-medium">Oct 2023</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Notas (Opcional)</label>
          <textarea 
            placeholder="Escribe detalles adicionales..."
            className="w-full bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark rounded-xl p-4 text-sm focus:ring-primary h-24 resize-none"
          />
        </div>
      </div>

      <div className="sticky bottom-4 pt-10">
        <button 
          onClick={onConfirm}
          className="w-full h-14 bg-primary text-black font-bold text-lg rounded-full flex items-center justify-center gap-2 hover:bg-green-400 shadow-lg shadow-primary/20 transition-all active:scale-95"
        >
          <Icon name="check_circle" />
          Confirmar Pago
        </button>
      </div>
    </div>
  );
};
