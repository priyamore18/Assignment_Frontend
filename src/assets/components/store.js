
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const allWidgetsLibrary = {
  cspm: [
    { id: "w_cloud_accounts", name: "Cloud Accounts", text: "Connected (2) Not Connected (2)" },
    { id: "w_risk_assessment", name: "Cloud Account Risk Assessment", text: "Failed (1089), Warning (68), Not available (38), Passed (7253)" },
    { id: "w_cspm_3", name: "CSPM Widget 3", text: "Some random CSPM text here." },
  ],
  cwpp: [
    { id: "w_namespace_alerts", name: "Top 5 Namespace Specific Alerts", text: "No Graph data available" },
    { id: "w_workload_alerts", name: "Workload Alerts", text: "No Graph data available" },
    { id: "w_cwpp_3", name: "CWPP Widget 3", text: "Some random CWPP text here." },
  ],
  registry: [
    { id: "w_image_risk", name: "Image Risk Assessment", text: "1470 Total Vulnerabilities" },
    { id: "w_image_security", name: "Image Security Issues", text: "2 Total Images, Critical (1), High (2)" },
    { id: "w_registry_3", name: "Registry Widget 3", text: "Some random Registry text here." },
  ],
};

const sampleData = {
  categories: [
    {
      id: "c_cspm",
      categoryName: "CSPM Executive Dashboard",
      widgets: [
        allWidgetsLibrary.cspm[0],
        allWidgetsLibrary.cspm[1],
      ],
    },
    {
      id: "c_cwpp",
      categoryName: "CWPP Dashboard:",
      widgets: [
        allWidgetsLibrary.cwpp[0],
        allWidgetsLibrary.cwpp[1],
      ],
    },
    {
      id: "c_registry",
      categoryName: "Registry Scan",
      widgets: [
        allWidgetsLibrary.registry[0],
        allWidgetsLibrary.registry[1],
      ],
    },
  ],
};

const emptyData = { categories: [] };

export const useDashboardStore = create(
  persist(
    (set) => ({
      // This is the only line you need to change.
      // It initializes the data with the sampleData object instead of emptyData.
      data: sampleData, 
      allWidgets: allWidgetsLibrary,
      addWidget: (categoryId, newWidget) =>
        set((state) => {
          const newData = { ...state.data };
          const category = newData.categories.find((c) => c.id === categoryId);
          if (category) {
            category.widgets.push(newWidget);
          }
          return { data: newData };
        }),
      removeWidget: (categoryId, widgetId) =>
        set((state) => {
          const newData = { ...state.data };
          const category = newData.categories.find((c) => c.id === categoryId);
          if (category) {
            category.widgets = category.widgets.filter((w) => w.id !== widgetId);
          }
          return { data: newData };
        }),
      addCategory: (newCategory) =>
        set((state) => {
          const newData = { ...state.data };
          newData.categories.push(newCategory);
          return { data: newData };
        }),
      removeCategory: (categoryId) =>
        set((state) => ({
          data: {
            ...state.data,
            categories: state.data.categories.filter((c) => c.id !== categoryId),
          },
        })),
      resetToSample: () => set({ data: sampleData }),
    }),
    {
      name: "dashboard-storage",
    }
  )
);