
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { View, Client, DashboardStats, Payment } from './types';
import { INITIAL_CLIENTS, INITIAL_PAYMENTS } from './constants';
import { Dashboard } from './views/Dashboard';
import { ClientList } from './views/ClientList';
import { ClientForm } from './views/ClientForm';
import { PaymentRegistration } from './views/PaymentRegistration';
import { PaymentHistory } from './views/PaymentHistory';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS);

  const stats: DashboardStats = {
    totalRevenue: 12450.0,
    revenueGrowth: 15,
    totalClients: clients.length,
    pendingAmount: 3200,
    debtorCount: clients.filter(c => c.status === 'IN_DEBT').length,
    newInstallations: 5
  };

  const navigateTo = (view: View) => setCurrentView(view);

  const renderContent = () => {
    switch(currentView) {
      case View.DASHBOARD:
        return <Dashboard stats={stats} clients={clients} onNavigate={navigateTo} />;
      case View.CLIENTS:
        return <ClientList clients={clients} onNavigate={navigateTo} onAddClient={() => navigateTo(View.CLIENT_FORM)} />;
      case View.PENDING:
        return <ClientList clients={clients.filter(c => c.status === 'IN_DEBT')} onNavigate={navigateTo} onAddClient={() => navigateTo(View.CLIENT_FORM)} />;
      case View.CLIENT_FORM:
        return <ClientForm onCancel={() => navigateTo(View.CLIENTS)} onSave={() => navigateTo(View.CLIENTS)} />;
      case View.REGISTER_PAYMENT:
        return <PaymentRegistration clients={clients} onCancel={() => navigateTo(View.DASHBOARD)} onConfirm={() => navigateTo(View.HISTORY)} />;
      case View.HISTORY:
        return <PaymentHistory payments={payments} />;
      default:
        return <Dashboard stats={stats} clients={clients} onNavigate={navigateTo} />;
    }
  };

  return (
    <Layout activeView={currentView} onNavigate={navigateTo}>
      {renderContent()}
    </Layout>
  );
};

export default App;
