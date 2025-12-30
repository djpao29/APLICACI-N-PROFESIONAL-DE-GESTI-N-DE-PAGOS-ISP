
import React from 'react';
import { Icon } from '../components/Icon';
import { Payment } from '../types';

interface PaymentHistoryProps {
  payments: Payment[];
}

export const PaymentHistory: React.FC<PaymentHistoryProps> = ({ payments }) => {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="px-2">
        <h2 className="text-2xl font-bold tracking-tight">Historial de Pagos</h2>
        <p className="text-gray-500 text-sm mt-1">Registro global de transacciones</p>
      </div>

      {/* Summary Card */}
      <div className="px-2">
        <div className="relative overflow-hidden bg-surface-light dark:bg-surface-dark rounded-2xl p-6 border border-border-light dark:border-border-dark shadow-sm">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex flex-col items-center gap-1 text-center">
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Total Anual</p>
            <h3 className="text-4xl font-bold tracking-tight">$12,450.00</h3>
            <div className="mt-4 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800/50 flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-green-700 dark:text-green-400 text-xs font-semibold">Cierre de mes estable</span>
            </div>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="flex flex-col gap-8 pb-10">
        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest px-4">Octubre 2023</h3>
          <div className="flex flex-col gap-3 px-2">
            {payments.map(payment => (
              <div 
                key={payment.id}
                className="flex items-center justify-between p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark hover:border-primary/30 transition-all shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className={`size-12 rounded-full flex items-center justify-center shrink-0 ${payment.status === 'SUCCESS' ? 'bg-green-500/10 text-primary' : 'bg-yellow-500/10 text-yellow-500'}`}>
                    <Icon name={payment.status === 'SUCCESS' ? 'wifi' : 'pending'} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm lg:text-base">{payment.planName}</span>
                    <span className="text-xs text-gray-500">{payment.clientName} • {payment.id}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`font-bold text-sm lg:text-base ${payment.status === 'SUCCESS' ? 'text-primary' : ''}`}>
                    ${payment.amount.toFixed(2)}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${payment.status === 'SUCCESS' ? 'bg-primary/10 text-primary' : 'bg-yellow-500/10 text-yellow-500'}`}>
                    {payment.status === 'SUCCESS' ? 'Exitoso' : 'Pendiente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
