
import React, { useState, useMemo, useEffect, useRef } from "react";
import { useDashboardStore } from "./assets/components/store";
import Modal from "./assets/components/Modal";
import Navbar from "./assets/components/navbar";
import DashboardHeader from "./assets/components/DashboardHeader";
import WidgetPickerModal from "./assets/components/WidgetPickerModal";

function uid(prefix = "") {
  return prefix + Math.floor(Date.now() * Math.random()).toString(36);
}

export default function App() {
  const { data, allWidgets, addWidget, removeWidget, addCategory, removeCategory, resetToSample } =
    useDashboardStore();
  const categories = data.categories || [];

  const [selectedCategoryId, setSelectedCategoryId] = useState(
    categories?.[0]?.id || null
  );
  const [search, setSearch] = useState("");

  // modals
  const [openAddCat, setOpenAddCat] = useState(false);
  const [openAddWidgetPicker, setOpenAddWidgetPicker] = useState(false);
  const [widgetTargetCategory, setWidgetTargetCategory] = useState(null);
  const [selectedWidgets, setSelectedWidgets] = useState({});

  // form state for adding categories
  const [newCategoryName, setNewCategoryName] = useState("");
  const categoryInputRef = useRef(null);

  useEffect(() => {
    if (!categories.find((c) => c.id === selectedCategoryId)) {
      setSelectedCategoryId(categories?.[0]?.id || null);
    }
  }, [categories, selectedCategoryId]);

  useEffect(() => {
    if (openAddCat && categoryInputRef.current) {
      categoryInputRef.current.focus();
    }
  }, [openAddCat]);

  const allDashboardWidgets = useMemo(
    () =>
      categories.flatMap((c) =>
        (c.widgets || []).map((w) => ({
          ...w,
          categoryId: c.id,
          categoryName: c.categoryName,
        }))
      ),
    [categories]
  );

  const searchFiltered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return allDashboardWidgets;
    return allDashboardWidgets.filter((w) =>
      `${w.name} ${w.text} ${w.categoryName}`.toLowerCase().includes(q)
    );
  }, [allDashboardWidgets, search]);

  // handlers
  const onOpenAddWidgetPicker = (categoryId) => {
    setWidgetTargetCategory(categoryId);
    const currentCategory = categories.find(c => c.id === categoryId);
    if (currentCategory) {
        const currentWidgetIds = new Set(currentCategory.widgets.map(w => w.id));
        const initialSelection = Object.keys(allWidgets).flatMap(key => allWidgets[key])
            .reduce((acc, widget) => {
                acc[widget.id] = currentWidgetIds.has(widget.id);
                return acc;
            }, {});
        setSelectedWidgets(initialSelection);
    }
    setOpenAddWidgetPicker(true);
  };
  
  const onSelectWidget = (widgetId, isSelected) => {
      setSelectedWidgets(prev => ({
          ...prev,
          [widgetId]: isSelected
      }));
  };

  const onAddWidgetsSubmit = (e) => {
      e.preventDefault();
      const newWidgetsToAdd = Object.keys(selectedWidgets).filter(id => selectedWidgets[id]);
      const currentCategory = categories.find(c => c.id === widgetTargetCategory);

      if (currentCategory) {
        currentCategory.widgets = [];
        
        newWidgetsToAdd.forEach(widgetId => {
            const widgetData = Object.values(allWidgets).flat().find(w => w.id === widgetId);
            if (widgetData) {
                addWidget(currentCategory.id, { ...widgetData });
            }
        });
      }
      setOpenAddWidgetPicker(false);
  };
  
  const onAddCategorySubmit = (e) => {
    e.preventDefault();
    if (!newCategoryName) return;
    const id = `c_${newCategoryName.toLowerCase().replace(/\s/g, '_')}`;
    addCategory({ id, categoryName: newCategoryName, widgets: [] });
    setNewCategoryName("");
    setOpenAddCat(false);
    setSelectedCategoryId(id);
  };

  const onAddWidgetFromHeader = () => {
    if (categories.length > 0) {
      onOpenAddWidgetPicker(categories[0].id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <Navbar search={search} setSearch={setSearch} />
        <DashboardHeader onAddWidget={onAddWidgetFromHeader} onAddCategory={() => setOpenAddCat(true)} />

        <main className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* sidebar */}
          <aside className="md:col-span-1 bg-white p-4 rounded-xl shadow-lg">
            <h2 className="text-lg font-semibold mb-3">Categories</h2>
            <ul className="space-y-2">
              {categories.map((c) => (
                <li
                  key={c.id}
                  className={`p-3 rounded-lg cursor-pointer flex justify-between items-center transition-all ${
                    selectedCategoryId === c.id
                      ? "bg-blue-50 text-blue-800 border-l-4 border-blue-600"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <div
                    onClick={() => setSelectedCategoryId(c.id)}
                    className="flex-1"
                  >
                    <div className="font-medium">{c.categoryName}</div>
                    <div className="text-xs text-gray-500">
                      {(c.widgets || []).length} widgets
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <button
                      onClick={() => onOpenAddWidgetPicker(c.id)}
                      className="px-3 py-1 border rounded-lg text-sm bg-gray-50 hover:bg-white"
                      title="Add Widget"
                    >
                      +W
                    </button>
                    <button
                      onClick={() => removeCategory(c.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                      title="Remove Category"
                    >
                      🗑
                    </button>
                  </div>
                </li>
              ))}
              {categories.length === 0 && (
                <li className="text-sm text-gray-500 p-3">No categories yet</li>
              )}
            </ul>
            <button
              onClick={() => setOpenAddCat(true)}
              className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              + Add Category
            </button>
            <button
              onClick={() => resetToSample()}
              className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Reset Sample
            </button>
          </aside>

          {/* main content */}
          <section className="md:col-span-3">
            {search ? (
              <div>
                <div className="mb-4">
                  <h3 className="font-semibold text-lg">
                    Search results ({searchFiltered.length})
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {searchFiltered.map((w) => (
                    <WidgetCard
                      key={w.id + "-" + w.categoryId}
                      widget={w}
                      onRemove={() => removeWidget(w.categoryId, w.id)}
                    />
                  ))}
                  {searchFiltered.length === 0 && (
                    <div className="p-4 bg-white rounded-lg shadow-sm text-gray-500">No results found</div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {categories.map((c) => (
                  <div key={c.id} className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-semibold text-xl">{c.categoryName}</h3>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onOpenAddWidgetPicker(c.id)}
                          className="px-4 py-2 border rounded-lg text-gray-700 bg-gray-50 hover:bg-white transition-colors"
                        >
                          + Add Widget
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {(c.widgets || []).map((w) => (
                        <WidgetCard
                          key={w.id}
                          widget={{
                            ...w,
                            categoryId: c.id,
                            categoryName: c.categoryName,
                          }}
                          onRemove={() => removeWidget(c.id, w.id)}
                        />
                      ))}
                      {(c.widgets || []).length === 0 && (
                        <div className="p-4 text-gray-500 text-center rounded-lg border border-dashed">
                          No widgets yet — add one
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Add Category Modal */}
      <Modal
        open={openAddCat}
        title="Add Category"
        onClose={() => setOpenAddCat(false)}
      >
        <form onSubmit={onAddCategorySubmit} className="space-y-4">
          <input
            ref={categoryInputRef}
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Category name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpenAddCat(false)}
              className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Add
            </button>
          </div>
        </form>
      </Modal>

      {/* Widget Picker Modal */}
      <WidgetPickerModal
        open={openAddWidgetPicker}
        onClose={() => setOpenAddWidgetPicker(false)}
        categories={categories}
        allWidgetsLibrary={allWidgets}
        widgetTargetCategory={widgetTargetCategory}
        setWidgetTargetCategory={setWidgetTargetCategory}
        selectedWidgets={selectedWidgets}
        onSelectWidget={onSelectWidget}
        onAddWidgetsSubmit={onAddWidgetsSubmit}
      />
    </div>
  );
}

function WidgetCard({ widget, onRemove }) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg bg-white shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <div className="font-semibold text-lg">{widget.name}</div>
          <div className="text-xs text-gray-500">{widget.categoryName || ""}</div>
        </div>
        <button
          onClick={onRemove}
          title="Remove"
          className="text-red-500 hover:text-red-700 p-1"
        >
          ✕
        </button>
      </div>
      <div className="mt-3 text-sm text-gray-700">{widget.text}</div>
    </div>
  );
}