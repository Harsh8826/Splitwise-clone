import React from 'react';
import { IconBell, IconUserCircle } from '@tabler/icons-react';

const Topbar = () => {
  return (
    <header className="h-16 px-4 flex items-center justify-between border-b bg-white shadow-sm">
      <h2 className="text-lg font-semibold text-gray-700">Dashboard</h2>
      <div className="flex items-center gap-4">
        <button className="relative">
          <IconBell size={22} className="text-gray-600" />
          <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full" />
        </button>
        <IconUserCircle size={28} className="text-gray-700" />
      </div>
    </header>
  );
};

export default Topbar;