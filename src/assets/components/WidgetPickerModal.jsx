
import React, { useState, useEffect } from 'react';
import Modal from "./Modal";
import { X } from "lucide-react";

export default function WidgetPickerModal({
  open,
  onClose,
  categories,
  allWidgetsLibrary,
  widgetTargetCategory,
  setWidgetTargetCategory,
  selectedWidgets,
  onSelectWidget,
  onAddWidgetsSubmit
}) {
  const [activeTab, setActiveTab] = useState(widgetTargetCategory);

  useEffect(() => {
    if(widgetTargetCategory) {
      setActiveTab(widgetTargetCategory);
    }
  }, [widgetTargetCategory]);
  
  const widgetsForActiveTab = activeTab ? allWidgetsLibrary[activeTab.replace('c_', '')] || [] : [];
  
  return (
    <Modal
      open={open}
      title="Add Widgets"
      onClose={onClose}
    >
      <form onSubmit={onAddWidgetsSubmit} className="space-y-6">
        <h3 className="text-sm font-medium text-gray-700">Personalise your dashboard by adding the following widget</h3>
        
        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200">
          {categories.map(c => (
            <button
              key={c.id}
              type="button"
              className={`px-4 py-2 font-semibold text-sm transition-colors ${activeTab === c.id ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => {
                setActiveTab(c.id);
                setWidgetTargetCategory(c.id);
              }}
            >
              {c.categoryName.toUpperCase().replace(' DASHBOARD', '').replace(':', '')}
            </button>
          ))}
        </div>
        
        {/* Widget List */}
        <div className="border border-gray-200 rounded-lg max-h-60 overflow-y-auto">
          {widgetsForActiveTab.length > 0 ? (
            widgetsForActiveTab.map(widget => (
              <label
                key={widget.id}
                className="flex items-center space-x-4 py-3 px-4 border-b border-gray-100 last:border-b-0 transition-colors hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={!!selectedWidgets[widget.id]}
                  onChange={(e) => onSelectWidget(widget.id, e.target.checked)}
                  className="form-checkbox h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="flex-1 text-gray-800">{widget.name}</span>
              </label>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">No widgets available for this category.</p>
          )}
        </div>
        
        {/* Modal Actions */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Confirm
          </button>
        </div>
      </form>
    </Modal>
  );
}