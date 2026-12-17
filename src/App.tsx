import React from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AppProvider, useApp } from './context/AppContext';
import { AccountPage } from './pages/AccountPage';
import { AdsPage } from './pages/AdsPage';
import { HomePage } from './pages/HomePage';
import { StorePage } from './pages/StorePage';

function AppShell() {
  const { activePage } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[var(--ink)]">
      <Navbar />
      <div className="flex-1">
        {activePage === 'home' && <HomePage />}
        {activePage === 'store' && <StorePage />}
        {activePage === 'ads' && <AdsPage />}
        {activePage === 'account' && <AccountPage />}
      </div>
      <Footer />
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
