import React from 'react';
import { useState } from 'react';
import { DollarSign, LayoutDashboard, Users, List, BarChart2, Settings } from 'lucide-react';
import useAppStore from '../store/useAppStore';

const Sidebar = () => {
  const currentPage = useAppStore((state)=>state.currentPage);
  const setCurrentPage = useAppStore((state)=>state.setCurrentPage)

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'groups', label: 'Groups', icon: Users },
    { id: 'expenses', label: 'All Expenses', icon: List },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className= "top-0 w-70 bg-gradient-to-b from-emerald-600 to-emerald-700 text-white h-full shadow-2xl">
      <div className="p-6 border-b border-emerald-500">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <DollarSign className="w-8 h-8" />
          SplitWise
        </h1>
      </div>

      <nav className="mt-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-emerald-500 transition-colors ${
                currentPage === item.id ? 'bg-emerald-500 border-4 border-white' : ''
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;