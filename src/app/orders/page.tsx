// src/app/orders/page.tsx
'use client';
import { useEffect, useState } from 'react';
import { getOrders, PaginatedOrderResponse, Order } from '@/services/orders';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const token = localStorage.getItem('token') || '';
    getOrders(1, 10, token)
      .then((data: PaginatedOrderResponse) => {
        setOrders(data.items);
        setLoading(false);
      })
      .catch(() => {
        setError('Không tải được danh sách đơn hàng!');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-8 text-center">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="container mx-auto py-6">
      <h1 className="text-2xl font-bold mb-4">Danh sách đơn hàng</h1>
      <table className="min-w-full bg-white rounded shadow">
        <thead>
          <tr>
            <th className="p-2 border">Mã Đơn hàng</th>
            <th className="p-2 border">Khách hàng</th>
            <th className="p-2 border">Trạng thái</th>
            <th className="p-2 border">Tổng tiền</th>
            <th className="p-2 border">Ngày tạo</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-4 text-center text-gray-500">
                Không có đơn hàng nào
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order.id}>
                <td className="p-2 border">{order.ordernumber}</td>
                <td className="p-2 border">{order.customerid}</td>
                <td className="p-2 border">{order.status}</td>
                <td className="p-2 border">
                  {order.totalamount?.toLocaleString('vi-VN')}
                </td>
                <td className="p-2 border">{order.createdat?.slice(0, 10)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
