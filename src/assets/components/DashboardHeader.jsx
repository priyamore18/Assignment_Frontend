import React from 'react';
import { Plus, Sliders, Calendar } from 'lucide-react';

export default function DashboardHeader({ onAddWidget, onReset, onAddCategory }) {
  return (
    <div className="flex items-center justify-between pb-5 px-6 py-4">
      <h2 className="text-xl font-bold">CNAPP Dashboard</h2>
      <div className="flex items-center gap-3">
        <button
          onClick={onAddWidget}
          className="flex items-center px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100 transition-colors"
        >
          Add Widget
          <Plus size={16} className="ml-2" />
        </button>
        <button className="flex items-center justify-center w-9 h-9 text-gray-600 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100 transition-colors">
          <Sliders size={18} />
        </button>
        <div className="flex items-center px-3 py-2 text-sm font-medium text-blue-800 bg-blue-100 border border-blue-200 rounded-lg">
          <Calendar size={16} className="mr-2" /> Last 2 days
        </div>
      </div>
    </div>
  );
}