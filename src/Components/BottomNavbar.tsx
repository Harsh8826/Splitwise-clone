// src/components/BottomNav.jsx
import React from 'react';
import {
  IconUsersGroup,
  IconListCheck,
  IconChartPie,
  IconSettings,
} from '@tabler/icons-react';
import useAppStore from '../store/useAppStore';

const BottomNavbar = () => {
  const selectedNav = useAppStore((state) => state.selectedNav);
  const setSelectedNav = useAppStore((state) => state.setSelectedNav);

  const navItems = [
    { icon: <IconUsersGroup size={22} />, id: 0 },
    { icon: <IconListCheck size={22} />, id: 1 },
    { icon: <IconChartPie size={22} />, id: 2 },
    { icon: <IconSettings size={22} />, id: 3 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-10 flex justify-around items-center h-14 bg-white border-t md:hidden">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setSelectedNav(item.id)}
          className={`flex flex-col items-center text-sm ${
            selectedNav === item.id ? 'text-blue-600' : 'text-gray-500'
          }`}
        >
          {item.icon}
        </button>
      ))}
    </nav>
  );
};

export default BottomNavbar;