import { useEffect, useState } from 'react';
import axios from 'axios';

interface DailyReport {
  date: string;
  ordersCount: number;
  totalSales: number;
  avgOrderValue: number;
  insights: string[];
}

function AnalyticsPage() {
  const [report, setReport] = useState<DailyReport | null>(null);
  const [branchPerformance, setBranchPerformance] = useState([]);
  const [salesTrends, setSalesTrends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const [reportRes, branchRes, trendsRes] = await Promise.all([
        axios.get('/api/analytics/daily-report'),
        axios.get('/api/analytics/branch-performance'),
        axios.get('/api/analytics/sales-trends'),
      ]);

      setReport(reportRes.data.data);
      setBranchPerformance(branchRes.data.data);
      setSalesTrends(trendsRes.data.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center p-8">جاري التحميل...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">التحليلات والتقارير</h1>

      {/* Daily Report */}
      {report && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">التقرير اليومي</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-gray-600 text-sm">إجمالي المبيعات</div>
              <div className="text-3xl font-bold text-blue-600">
                {report.totalSales} ر.س
              </div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-gray-600 text-sm">عدد الطلبات</div>
              <div className="text-3xl font-bold text-green-600">
                {report.ordersCount}
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-gray-600 text-sm">متوسط الطلب</div>
              <div className="text-3xl font-bold text-purple-600">
                {report.avgOrderValue.toFixed(2)} ر.س
              </div>
            </div>
          </div>

          {/* Insights */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">الرؤى والملاحظات</h3>
            <ul className="space-y-2">
              {report.insights.map((insight, idx) => (
                <li key={idx} className="text-gray-700 text-sm">
                  • {insight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Branch Performance */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">أداء الفروع</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                  الفرع
                </th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                  المبيعات
                </th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                  عدد الطلبات
                </th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                  متوسط التقييم
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {branchPerformance.map((branch: any) => (
                <tr key={branch.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{branch.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {branch.total_sales} ر.س
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {branch.orders_count}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className="inline-flex items-center px-2 py-1 rounded-full bg-yellow-100">
                      ⭐ {branch.avg_rating.toFixed(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
