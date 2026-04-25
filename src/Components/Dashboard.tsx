import React,{useState} from 'react'
import { Plus, Users } from 'lucide-react';

export default function Dashboard() {
  const [showAddExpense,setShowAddExpense] = useState(false);
  const [showAddGroup,setShowAddGroup] = useState(false);
  return (
    <div className="p-4 w-full">
      <div className=" w-end flex justify-end items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mr-6">Dashboard</h2>
        <div className="flex gap-3">
          <button
            onClick={() => setShowAddExpense(true)}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Expense
          </button>
          <button
            onClick={() => setShowAddGroup(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Users className="w-4 h-4" />
            New Group
          </button>
        </div>
      </div>
      </div>
  )
}

