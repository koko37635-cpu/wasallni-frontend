import { create } from 'zustand';
import axios from 'axios';

interface Order {
  id: string;
  status: string;
  totalPrice: number;
  deliveryAddress: string;
  createdAt: string;
}

interface OrderStore {
  orders: Order[];
  loading: boolean;
  fetchOrders: (branchId?: string, status?: string) => Promise<void>;
  createOrder: (orderData: any) => Promise<void>;
  updateOrderStatus: (orderId: string, status: string) => Promise<void>;
}

export const useOrderStore = create<OrderStore>((set) => ({
  orders: [],
  loading: false,

  fetchOrders: async (branchId?: string, status?: string) => {
    set({ loading: true });
    try {
      const response = await axios.get('/api/orders', {
        params: { branchId, status },
      });
      set({ orders: response.data.data, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  createOrder: async (orderData: any) => {
    try {
      await axios.post('/api/orders', orderData);
      set((state) => ({}
      ));
    } catch (error) {
      throw error;
    }
  },

  updateOrderStatus: async (orderId: string, status: string) => {
    try {
      await axios.put(`/api/orders/${orderId}`, { status });
      set((state) => ({
        orders: state.orders.map((o) =>
          o.id === orderId ? { ...o, status } : o
        ),
      }));
    } catch (error) {
      throw error;
    }
  },
}));
