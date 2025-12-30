
export enum View {
  DASHBOARD = 'DASHBOARD',
  CLIENTS = 'CLIENTS',
  PENDING = 'PENDING',
  HISTORY = 'HISTORY',
  CLIENT_FORM = 'CLIENT_FORM',
  REGISTER_PAYMENT = 'REGISTER_PAYMENT'
}

export enum ClientStatus {
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  IN_DEBT = 'IN_DEBT'
}

export enum PlanType {
  FIBER = 'FIBER',
  WIRELESS = 'WIRELESS',
  DEDICATED = 'DEDICATED'
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  ip: string;
  plan: string;
  planType: PlanType;
  monthlyCost: number;
  status: ClientStatus;
  avatarUrl?: string;
}

export interface Payment {
  id: string;
  clientId: string;
  clientName: string;
  amount: number;
  date: string;
  period: string;
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  planName: string;
}

export interface DashboardStats {
  totalRevenue: number;
  revenueGrowth: number;
  totalClients: number;
  pendingAmount: number;
  debtorCount: number;
  newInstallations: number;
}
