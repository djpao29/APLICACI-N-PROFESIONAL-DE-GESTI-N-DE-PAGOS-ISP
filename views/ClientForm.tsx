
import React from 'react';
import { Icon } from '../components/Icon';
import { PlanType, ClientStatus } from '../types';

interface ClientFormProps {
  onCancel: () => void;
  onSave: () => void;
}

export const ClientForm: React.FC<ClientFormProps> = ({ onCancel, onSave }) => {
  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-right duration-300">
      <div className="flex items-center justify-between px-2">
        <button onClick={onCancel} className="text-red-500 font-medium">Cancelar</button>
        <h2 className="text-lg font-bold">Nuevo Cliente</h2>
        <div className="w-16"></div>
      </div>

      <div className="flex flex-col gap-4">
        <section className="flex flex-col gap-3">
          <h3 className="text-lg font-bold px-2">Datos Personales</h3>
          <FormInput icon="person" placeholder="Nombre Completo" />
          <FormInput icon="call" placeholder="Teléfono móvil" type="tel" />
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="text-lg font-bold px-2">Servicio e Instalación</h3>
          <div className="relative">
            <textarea 
              placeholder="Dirección de instalación"
              className="w-full bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark rounded-2xl py-4 px-5 pr-12 focus:ring-primary focus:border-primary resize-none h-32"
            />
            <Icon name="location_on" className="absolute right-4 top-4 text-gray-400" />
          </div>
          
          <div className="h-32 rounded-2xl overflow-hidden relative border border-border-light dark:border-border-dark">
            <img src="https://picsum.photos/seed/map/400/200" className="w-full h-full object-cover grayscale opacity-50" alt="Map mockup" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-black/40 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2 border border-white/20">
                <Icon name="map" className="text-[16px]" />
                Ver en mapa
              </span>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider px-2">Plan de Internet</p>
          <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
            <PlanOption label="50 MB" sub="Residencial" icon="wifi" active />
            <PlanOption label="100 MB" sub="Fibra" icon="speed" />
            <PlanOption label="200 MB" sub="Pro Gamer" icon="rocket_launch" />
          </div>
        </section>
      </div>

      <div className="sticky bottom-4 left-0 right-0 pt-10">
        <button 
          onClick={onSave}
          className="w-full h-14 bg-primary text-black font-bold text-lg rounded-full shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:bg-green-400 active:scale-95 transition-all"
        >
          Guardar Cliente
          <Icon name="arrow_forward" />
        </button>
      </div>
    </div>
  );
};

const FormInput: React.FC<{ icon: string, placeholder: string, type?: string }> = ({ icon, placeholder, type = 'text' }) => (
  <div className="relative">
    <input 
      type={type}
      placeholder={placeholder}
      className="w-full bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark rounded-2xl py-4 px-5 pr-12 focus:ring-primary focus:border-primary transition-all"
    />
    <Icon name={icon} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
  </div>
);

const PlanOption: React.FC<{ label: string, sub: string, icon: string, active?: boolean }> = ({ label, sub, icon, active }) => (
  <button 
    className={`flex-none w-32 h-28 p-4 rounded-2xl border-2 flex flex-col justify-between transition-all ${active ? 'bg-primary border-primary shadow-lg shadow-primary/20' : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark'}`}
  >
    <div className="flex justify-between items-start">
      <Icon name={icon} className={active ? 'text-black' : 'text-gray-400'} />
      {active && <Icon name="check_circle" className="text-black text-[16px]" filled />}
    </div>
    <div className="text-left">
      <p className={`font-extrabold text-lg leading-none ${active ? 'text-black' : ''}`}>{label}</p>
      <p className={`text-[10px] font-bold mt-1 ${active ? 'text-black/60' : 'text-gray-500'}`}>{sub}</p>
    </div>
  </button>
);
