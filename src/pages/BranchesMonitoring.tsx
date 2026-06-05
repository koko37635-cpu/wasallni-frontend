import { useEffect, useState } from 'react';
import axios from 'axios';

function BranchesMonitoring() {
  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/analytics/branch-performance');
      setBranches(response.data.data);
      if (response.data.data.length > 0) {
        setSelectedBranch(response.data.data[0]);
      }
    } catch (error) {
      console.error('Error fetching branches:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center p-8">جاري التحميل...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">مراقبة الفروع</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {branches.map((branch: any) => (
          <button
            key={branch.id}
            onClick={() => setSelectedBranch(branch)}
            className={`p-4 rounded-lg transition ${
              selectedBranch?.id === branch.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-900 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <div className="text-left">
              <h3 className="font-semibold">{branch.name}</h3>
              <p className="text-sm mt-2 opacity-75">{branch.location}</p>
            </div>
          </button>
        ))}
      </div>

      {selectedBranch && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{selectedBranch.name}</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b">
                <span className="text-gray-600">إجمالي المبيعات اليوم</span>
                <span className="text-2xl font-bold text-blue-600">
                  {selectedBranch.total_sales} ر.س
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b">
                <span className="text-gray-600">عدد الطلبات</span>
                <span className="text-2xl font-bold text-green-600">
                  {selectedBranch.orders_count}
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b">
                <span className="text-gray-600">متوسط قيمة الطلب</span>
                <span className="text-2xl font-bold text-purple-600">
                  {selectedBranch.avg_order_value?.toFixed(2)} ر.س
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">التقييم</span>
                <span className="text-2xl font-bold text-yellow-600">
                  ⭐ {selectedBranch.avg_rating?.toFixed(1)}
                </span>
              </div>
            </div>
          </div>

          {/* Real-time metrics */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">المؤشرات الفورية</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-gray-700">حالة التشغيل</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  🟢 نشط
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-gray-700">الموظفون النشطون</span>
                <span className="text-2xl font-bold text-blue-600">8</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-gray-700">الطلبات المعلقة</span>
                <span className="text-2xl font-bold text-yellow-600">3</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-gray-700">متوسط زمن التحضير</span>
                <span className="text-2xl font-bold text-green-600">12 دق</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BranchesMonitoring;
