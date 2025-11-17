'use client';
import { useState, FormEvent } from 'react';
import { login } from '@/services/auth';

// Định nghĩa kiểu chính xác cho state
export default function LoginPage() {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  // Định nghĩa rõ kiểu cho sự kiện (FormEvent)
  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Truyền payload đúng kiểu interface LoginPayload
      const data = await login({ username, password });
      localStorage.setItem('token', data.access_token);
      window.location.href = '/dashboard';
    } catch (err) {
      setError('Thông tin đăng nhập sai hoặc server lỗi.');
    }
    setLoading(false);
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <form onSubmit={handleLogin} className="bg-white p-6 shadow rounded w-96">
        <h2 className="font-bold text-2xl mb-4 text-center">
          Đăng nhập hệ thống
        </h2>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="p-2 mb-2 border w-full rounded"
          placeholder="Tên đăng nhập"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 mb-2 border w-full rounded"
          placeholder="Mật khẩu"
          required
        />
        <button
          type="submit"
          className={`w-full py-2 rounded font-bold ${loading ? 'bg-gray-400' : 'bg-blue-600 text-white'}`}
          disabled={loading}
        >
          {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </button>
        {error && <p className="text-red-500 text-center mt-2">{error}</p>}
      </form>
    </div>
  );
}
