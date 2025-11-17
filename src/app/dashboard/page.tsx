'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '@/services/api';

interface DashboardMetrics {
  totalOrders: number;
  totalProducts: number;
  lowStockCount: number;
  totalEmployees: number;
}

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalOrders: 0,
    totalProducts: 0,
    lowStockCount: 0,
    totalEmployees: 0,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const token = localStorage.getItem('token') || '';

    Promise.all([
      // Orders
      axios.get(`${API_URL}/api/v1/orders`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { page: 1, pagesize: 1 },
      }),
      // Products
      axios.get(`${API_URL}/api/v1/products`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { page: 1, pagesize: 1 },
      }),
      // Low-stock products - KHÔNG TRUYỀN PARAMS
      axios.get(`${API_URL}/api/v1/products/low-stock`, {
        headers: { Authorization: `Bearer ${token}` },
      }),
      // Employees
      axios.get(`${API_URL}/api/v1/employees`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { page: 1, pagesize: 1 },
      }),
    ])
      .then(([ordersRes, productsRes, lowStockRes, employeesRes]) => {
        setMetrics({
          totalOrders: ordersRes.data.total || 0,
          totalProducts: productsRes.data.total || 0,
          lowStockCount: Array.isArray(lowStockRes.data)
            ? lowStockRes.data.length
            : 0,
          totalEmployees: employeesRes.data.total || 0,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error('Dashboard error:', err);
        setError('Không tải được dữ liệu dashboard!');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-8 text-center">Đang tải dashboard...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  return (
    <section>
      <h1 className="text-2xl font-bold mb-6">Tổng quan hệ thống ERP</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white shadow rounded p-6">
          <h2 className="font-bold text-lg mb-2">Tổng số đơn hàng</h2>
          <p className="text-3xl font-bold text-green-600">
            {metrics.totalOrders}
          </p>
        </div>
        <div className="bg-white shadow rounded p-6">
          <h2 className="font-bold text-lg mb-2">Tổng sản phẩm</h2>
          <p className="text-3xl font-bold text-blue-600">
            {metrics.totalProducts}
          </p>
        </div>
        <div className="bg-white shadow rounded p-6">
          <h2 className="font-bold text-lg mb-2">Sản phẩm sắp hết</h2>
          <p className="text-3xl font-bold text-red-600">
            {metrics.lowStockCount}
          </p>
        </div>
        <div className="bg-white shadow rounded p-6">
          <h2 className="font-bold text-lg mb-2">Tổng nhân viên</h2>
          <p className="text-3xl font-bold text-purple-600">
            {metrics.totalEmployees}
          </p>
        </div>
      </div>
    </section>
  );
}
