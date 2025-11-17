// src/services/orders.ts
import axios from 'axios';
import { API_URL } from './api';

// Response cho từng đơn hàng (Order)
export interface Order {
  id: number;
  customerid: number;
  ordernumber: string;
  ordertype: string;
  status: string;
  subtotal: number;
  discountamount: number;
  taxamount: number;
  shippingfee: number;
  totalamount: number;
  paymentstatus: string;
  paidamount: number;
  createdby: number;
  createdat: string;
  updatedat?: string;
  confirmedat?: string;
  shippedat?: string;
  deliveredat?: string;
  // Các trường khác nếu có (ví dụ items, etc.)
}

// Kiểu dữ liệu danh sách đơn hàng có phân trang
export interface PaginatedOrderResponse {
  items: Order[];
  total: number;
  page: number;
  pagesize: number;
  totalpages: number;
}

export async function getOrders(
  page: number = 1,
  pagesize: number = 10,
  token: string,
): Promise<PaginatedOrderResponse> {
  const response = await axios.get(`${API_URL}/api/v1/orders`, {
    params: { page, pagesize },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data as PaginatedOrderResponse;
}
