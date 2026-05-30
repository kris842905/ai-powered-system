import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import InterviewEngine from './views/InterviewEngine';
import ResumeIntel from './views/ResumeIntel';
import CodingModule from './views/CodingModule';
import LearningEngine from './views/LearningEngine';
import Community from './views/Community';
import AdminPanel from './views/AdminPanel';
import CompanyPrep from './views/CompanyPrep';
import './App.css';

import { 
  LayoutDashboard, 
  Sparkles, 
  FileText, 
  Code, 
  GraduationCap, 
  Users, 
  ShieldCheck, 
  Building2, 
  LogOut, 
  Sun, 
  Moon,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

const AppShell = () => {
  const { user, logout, theme, toggleTheme } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  if (!user) {
    return <Login />;
  }

  // Determine navigation options based on User Role (Role Based Access Control)
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['student', 'mentor', 'admin'] },
    { id: 'interview', label: 'AI Mock Interview', icon: Sparkles, roles: ['student', 'mentor'] },
    { id: 'resume', label: 'Resume Intelligence', icon: FileText, roles: ['student'] },
    { id: 'coding', label: 'Coding Arena', icon: Code, roles: ['student'] },
    { id: 'companies', label: 'Target Companies', icon: Building2, roles: ['student'] },
    { id: 'learning', label: 'Learning Engine', icon: GraduationCap, roles: ['student'] },
    { id: 'community', label: 'Peer Arena', icon: Users, roles: ['student', 'mentor'] },
    { id: 'admin', label: 'Admin Panel', icon: ShieldCheck, roles: ['admin'] },
  ];

  const visibleNav = navItems.filter(item => item.roles.includes(user.role));

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'interview':
        return <InterviewEngine />;
      case 'resume':
        return <ResumeIntel setActiveTab={setActiveTab} />;
      case 'coding':
        return <CodingModule />;
      case 'companies':
        return <CompanyPrep />;
      case 'learning':
        return <LearningEngine />;
      case 'community':
        return <Community />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside 
        style={{
          width: 'var(--sidebar-w)',
          background: 'var(--card-bg)',
          borderRight: '1px solid var(--card-border)',
          backdropFilter: 'blur(var(--glass-blur))',
          position: 'fixed',
          top: 0,
          bottom: 0,
          left: 0,
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '1.5rem 1rem',
          transition: 'transform var(--transition-normal)',
          transform: sidebarOpen ? 'translateX(0)' : 'none'
        }}
        className={sidebarOpen ? 'sidebar-visible' : ''}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Platform Branding */}
          <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                color: 'white',
                padding: '0.4rem',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sparkles size={20} />
              </div>
              <span style={{ fontWeight: '800', fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
                Prep<span className="gradient-text">AI</span>
              </span>
            </div>
            
            {/* Small screen close button */}
            <button 
              onClick={() => setSidebarOpen(false)} 
              className="btn btn-ghost"
              style={{ display: 'none', padding: '4px', marginLeft: 'auto' }}
              id="sidebar-close-btn"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {visibleNav.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.8rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontWeight: isActive ? '700' : '500',
                    fontSize: '0.925rem',
                    background: isActive ? 'linear-gradient(135deg, var(--primary-glow) 0%, rgba(139, 92, 246, 0.05) 100%)' : 'transparent',
                    color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                    transition: 'all var(--transition-fast)',
                    borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent'
                  }}
                >
                  <Icon size={18} style={{ color: isActive ? 'var(--primary)' : 'var(--text-tertiary)' }} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer controls & Profile details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Quick theme trigger */}
          <button 
            onClick={toggleTheme}
            className="btn btn-secondary" 
            style={{ 
              justifyContent: 'flex-start', 
              padding: '0.6rem 1rem',
              fontSize: '0.85rem',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--card-border)'
            }}
          >
            {theme === 'dark' ? <Sun size={16} style={{ color: 'var(--warning)' }} /> : <Moon size={16} />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          {/* User profile section */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 0.5rem',
            borderTop: '1px solid var(--card-border)',
            position: 'relative'
          }}>
            <img 
              src={user.profilePic} 
              alt={user.name} 
              style={{ width: '38px', height: '38px', borderRadius: '50%', border: '2px solid var(--primary)' }} 
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.875rem', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.name}
              </div>
              <span className="badge badge-primary" style={{ fontSize: '0.55rem', padding: '1px 6px' }}>
                {user.role} role
              </span>
            </div>
            
            <button 
              onClick={logout}
              style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-tertiary)' }}
              title="Logout Profile"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Panel Shell */}
      <main className="main-content">
        {/* Top Header navbar */}
        <header style={{
          display: 'none',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.5rem',
          height: 'var(--header-h)'
        }} id="header-navbar">
          <button 
            onClick={() => setSidebarOpen(true)} 
            className="btn btn-ghost"
            style={{ padding: '8px' }}
          >
            <Menu size={24} />
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontWeight: '800', fontSize: '1.1rem' }}>
              Prep<span className="gradient-text">AI</span>
            </span>
          </div>
        </header>

        {/* Dynamic page container */}
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {renderActiveTab()}
        </div>
      </main>

      {/* Custom layout styles for mobile responsiveness */}
      <style>{`
        @media (max-width: 1024px) {
          aside {
            transform: translateX(-100%);
          }
          aside.sidebar-visible {
            transform: translateX(0);
          }
          #header-navbar {
            display: flex !important;
          }
          #sidebar-close-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
};

export default App;
