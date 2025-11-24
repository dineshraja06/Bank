import React, { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/Button';

function Dash() {
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setName(storedName);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear(); // remove stored user data
    navigate('/');   // go back to login page
  };

  const navItems = [
    { path: 'deposit', label: 'Deposit', icon: '💰' },
    { path: 'withdraw', label: 'Withdraw', icon: '💸' },
    { path: 'transfer', label: 'Transfer', icon: '↔️' },
    { path: 'balance', label: 'Balance', icon: '⚖️' },
    { path: 'detail', label: 'Details', icon: '📝' },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-primary">BankApp</h2>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                    ? 'bg-blue-50 text-accent font-medium'
                    : 'text-secondary hover:bg-slate-50'
                  }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-lg font-bold text-secondary">
              {name ? name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <p className="text-sm font-medium text-primary">{name || 'User'}</p>
              <p className="text-xs text-secondary">Online</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full justify-start text-red-500 hover:bg-red-50 hover:text-red-600" onClick={handleLogout}>
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white border-b border-slate-200 p-4 flex justify-between items-center z-10">
        <h2 className="text-xl font-bold text-primary">BankApp</h2>
        <Button variant="ghost" onClick={handleLogout}>Sign Out</Button>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto mt-16 md:mt-0">
        <div className="max-w-4xl mx-auto">
          <div className="md:hidden mb-6 flex flex-wrap gap-2">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button variant="outline" className="text-sm py-1 px-3">
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Dash;
