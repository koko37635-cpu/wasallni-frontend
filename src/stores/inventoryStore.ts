import { create } from 'zustand';
import axios from 'axios';

interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  minThreshold: number;
}

interface InventoryStore {
  items: InventoryItem[];
  lowStockItems: InventoryItem[];
  loading: boolean;
  fetchItems: (branchId?: string) => Promise<void>;
  fetchLowStockItems: (branchId?: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number, type: 'add' | 'deduct') => Promise<void>;
}

export const useInventoryStore = create<InventoryStore>((set) => ({
  items: [],
  lowStockItems: [],
  loading: false,

  fetchItems: async (branchId?: string) => {
    set({ loading: true });
    try {
      const response = await axios.get('/api/inventory', { params: { branchId } });
      set({ items: response.data.data, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  fetchLowStockItems: async (branchId?: string) => {
    try {
      const response = await axios.get('/api/inventory/low-stock', {
        params: { branchId },
      });
      set({ lowStockItems: response.data.data });
    } catch (error) {
      throw error;
    }
  },

  updateQuantity: async (itemId: string, quantity: number, type: 'add' | 'deduct') => {
    try {
      const response = await axios.put(`/api/inventory/${itemId}`, { quantity, type });
      set((state) => ({
        items: state.items.map((item) =>
          item.id === itemId
            ? { ...item, quantity: response.data.data.quantity }
            : item
        ),
      }));
    } catch (error) {
      throw error;
    }
  },
}));
