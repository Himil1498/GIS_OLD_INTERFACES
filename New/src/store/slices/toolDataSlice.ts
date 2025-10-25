  import { createSlice, PayloadAction } from "@reduxjs/toolkit";

  // Tool data types
  export interface ToolDataItem {
    id: string;
    name: string;
    type: "distance" | "polygon" | "radius" | "elevation";
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    data: any; // Specific to each tool type
    metadata?: {
      description?: string;
      tags?: string[];
      color?: string;
    };
  }

  export interface DistanceData {
    points: google.maps.LatLngLiteral[];
    totalDistance: number;
    unit: "km" | "m" | "mi";
    pathOptions?: {
      strokeColor: string;
      strokeWeight: number;
    };
  }

  export interface PolygonData {
    paths: google.maps.LatLngLiteral[][];
    area: number;
    perimeter: number;
    unit: "km²" | "m²" | "mi²";
    fillColor: string;
    strokeColor: string;
  }

  export interface RadiusData {
    center: google.maps.LatLngLiteral;
    radius: number; // in meters
    unit: "km" | "m" | "mi";
    fillColor: string;
    strokeColor: string;
    area: number;
  }

  export interface ElevationData {
    points: google.maps.LatLngLiteral[];
    elevations: number[];
    maxElevation: number;
    minElevation: number;
    elevationGain: number;
    elevationLoss: number;
  }

  interface ToolDataState {
    items: ToolDataItem[];
    selectedItem: ToolDataItem | null;
    loading: boolean;
    error: string | null;
    filters: {
      type?: ToolDataItem["type"];
      searchTerm?: string;
    };
  }

  const STORAGE_KEY = "opticonnect_tool_data";

  const loadFromStorage = (): ToolDataItem[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Failed to load tool data from localStorage:", error);
      return [];
    }
  };

  const saveToStorage = (items: ToolDataItem[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Failed to save tool data to localStorage:", error);
    }
  };

  const initialState: ToolDataState = {
    items: loadFromStorage(),
    selectedItem: null,
    loading: false,
    error: null,
    filters: {},
  };

  const toolDataSlice = createSlice({
    name: "toolData",
    initialState,
    reducers: {
      // Add new tool data
      addToolData: (state, action: PayloadAction<ToolDataItem>) => {
        state.items.push(action.payload);
        saveToStorage(state.items);
      },

      // Update existing tool data
      updateToolData: (state, action: PayloadAction<ToolDataItem>) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = {
            ...action.payload,
            updatedAt: new Date().toISOString(),
          };
          saveToStorage(state.items);
        }
      },

      // Delete tool data
      deleteToolData: (state, action: PayloadAction<string>) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
        if (state.selectedItem?.id === action.payload) {
          state.selectedItem = null;
        }
        saveToStorage(state.items);
      },

      // Set selected item
      setSelectedItem: (state, action: PayloadAction<ToolDataItem | null>) => {
        state.selectedItem = action.payload;
      },

      // Set filters
      setFilters: (state, action: PayloadAction<typeof initialState.filters>) => {
        state.filters = action.payload;
      },

      // Clear all filters
      clearFilters: (state) => {
        state.filters = {};
      },

      // Set loading
      setLoading: (state, action: PayloadAction<boolean>) => {
        state.loading = action.payload;
      },

      // Set error
      setError: (state, action: PayloadAction<string | null>) => {
        state.error = action.payload;
      },

      // Clear all tool data
      clearAllToolData: (state) => {
        state.items = [];
        state.selectedItem = null;
        saveToStorage([]);
      },

      // Bulk delete
      bulkDeleteToolData: (state, action: PayloadAction<string[]>) => {
        state.items = state.items.filter((item) => !action.payload.includes(item.id));
        if (state.selectedItem && action.payload.includes(state.selectedItem.id)) {
          state.selectedItem = null;
        }
        saveToStorage(state.items);
      },
    },
  });

  export const {
    addToolData,
    updateToolData,
    deleteToolData,
    setSelectedItem,
    setFilters,
    clearFilters,
    setLoading,
    setError,
    clearAllToolData,
    bulkDeleteToolData,
  } = toolDataSlice.actions;

  export default toolDataSlice.reducer;