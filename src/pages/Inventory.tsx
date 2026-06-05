import React, { useState } from 'react';
import { useInventoryStore } from '../stores/inventoryStore';

function InventoryPage() {
  const { items, lowStockItems, fetchItems, fetchLowStockItems, updateQuantity } =
    useInventoryStore();
  const [activeTab, setActiveTab] = useState<'all' | 'low-stock'>('all');

  React.useEffect(() => {
    fetchItems();
    fetchLowStockItems();
  }, []);

  const handleAddStock = async (itemId: string, quantity: number) => {
    try {
      await updateQuantity(itemId, quantity, 'add');
      alert('تم إضافة المخزون بنجاح');
    } catch (error) {
      alert('حدث خطأ في تحديث المخزون');
    }
  };

  const displayItems = activeTab === 'low-stock' ? lowStockItems : items;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">إدارة المخزون</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          + إضافة صنف
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 border-b-2 ${
            activeTab === 'all'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          جميع الأصناف ({items.length})
        </button>
        <button
          onClick={() => setActiveTab('low-stock')}
          className={`px-4 py-2 border-b-2 ${
            activeTab === 'low-stock'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          أصناف منخفضة ({lowStockItems.length})
        </button>
      </div>

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayItems.map((item: any) => (
          <div key={item.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-600">{item.unit}</p>
              </div>
              {item.quantity <= item.minThreshold && (
                <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">
                  ⚠️ منخفض
                </span>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">الكمية الحالية:</span>
                <span className="font-semibold text-gray-900">{item.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">الحد الأدنى:</span>
                <span className="font-semibold text-gray-900">{item.minThreshold}</span>
              </div>

              {/* Progress Bar */}
              <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    item.quantity <= item.minThreshold ? 'bg-red-500' : 'bg-green-500'
                  }`}
                  style={{
                    width: `${Math.min(
                      (item.quantity / item.minThreshold) * 100,
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>

            <button
              onClick={() => handleAddStock(item.id, 50)}
              className="w-full mt-4 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
            >
              إضافة مخزون
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default InventoryPage;
