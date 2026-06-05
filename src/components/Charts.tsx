import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useEffect, useState } from 'react';
import axios from 'axios';

function ChartComponents() {
  const [salesData, setSalesData] = useState([]);
  const [branchData, setBranchData] = useState([]);

  useEffect(() => {
    fetchChartData();
  }, []);

  const fetchChartData = async () => {
    try {
      const response = await axios.get('/api/analytics/sales-trends?days=7');
      setSalesData(response.data.data);
    } catch (error) {
      console.error('Error fetching chart data:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sales Trend Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">اتجاهات المبيعات (آخر 7 أيام)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="total_sales"
              stroke="#3b82f6"
              name="إجمالي المبيعات"
            />
            <Line
              type="monotone"
              dataKey="orders_count"
              stroke="#10b981"
              name="عدد الطلبات"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Branch Performance Bar Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">مقارنة أداء الفروع</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={branchData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="total_sales" fill="#3b82f6" name="المبيعات" />
            <Bar dataKey="orders_count" fill="#10b981" name="الطلبات" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ChartComponents;
