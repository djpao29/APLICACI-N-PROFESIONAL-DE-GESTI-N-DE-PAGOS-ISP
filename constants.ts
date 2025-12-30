
import { Client, ClientStatus, PlanType, Payment } from './types';

export const INITIAL_CLIENTS: Client[] = [
  {
    id: '4021',
    name: 'Juan Pérez',
    email: 'juan.perez@email.com',
    phone: '+55 1234 5678',
    address: 'Av. Siempre Viva 123, Depto 4',
    ip: '192.168.1.45',
    plan: 'Fibra 300MB',
    planType: PlanType.FIBER,
    monthlyCost: 25.0,
    status: ClientStatus.ACTIVE,
    avatarUrl: 'https://picsum.photos/seed/juan/200'
  },
  {
    id: '3005',
    name: 'Maria Garcia',
    email: 'm.garcia@email.com',
    phone: '+55 8765 4321',
    address: 'Calle Mayor 45',
    ip: '10.20.5.12',
    plan: 'Wireless 20MB',
    planType: PlanType.WIRELESS,
    monthlyCost: 15.0,
    status: ClientStatus.ACTIVE,
    avatarUrl: 'https://picsum.photos/seed/maria/200'
  },
  {
    id: '4102',
    name: 'Carlos Ruiz',
    email: 'carlos.r@email.com',
    phone: '+55 5555 4444',
    address: 'Barrio Centro, Torre B',
    ip: '192.168.1.88',
    plan: 'Fibra 50MB',
    planType: PlanType.FIBER,
    monthlyCost: 10.0,
    status: ClientStatus.SUSPENDED,
    avatarUrl: 'https://picsum.photos/seed/carlos/200'
  },
  {
    id: '1022',
    name: 'Empresa Tech S.A.',
    email: 'contacto@techsa.com',
    phone: '+55 9999 8888',
    address: 'Parque Industrial 12',
    ip: 'Static 200.4.5.1',
    plan: 'Dedicado 1GB',
    planType: PlanType.DEDICATED,
    monthlyCost: 150.0,
    status: ClientStatus.IN_DEBT,
    avatarUrl: 'https://picsum.photos/seed/tech/200'
  }
];

export const INITIAL_PAYMENTS: Payment[] = [
  {
    id: 'TX-9921',
    clientId: '4021',
    clientName: 'Juan Pérez',
    amount: 25.0,
    date: '2023-10-28',
    period: 'Octubre 2023',
    status: 'SUCCESS',
    planName: 'Fibra 300MB'
  },
  {
    id: 'TX-9922',
    clientId: '4021',
    clientName: 'Juan Pérez',
    amount: 15.0,
    date: '2023-10-28',
    period: 'Octubre 2023',
    status: 'PENDING',
    planName: 'Renta de Equipo'
  },
  {
    id: 'TX-8840',
    clientId: '3005',
    clientName: 'Maria Garcia',
    amount: 15.0,
    date: '2023-09-28',
    period: 'Septiembre 2023',
    status: 'SUCCESS',
    planName: 'Wireless 20MB'
  }
];
