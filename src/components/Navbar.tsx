import Link from 'next/link';

const modules = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Đơn hàng', href: '/orders' },
  { name: 'Kho hàng', href: '/inventory' },
  { name: 'Sản phẩm', href: '/products' },
  { name: 'Nhân sự', href: '/hr' },
  { name: 'QC', href: '/qc' },
];

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-4 py-2 flex gap-4 font-semibold">
      {modules.map((module) => (
        <Link key={module.href} href={module.href} className="hover:underline">
          {module.name}
        </Link>
      ))}
    </nav>
  );
}
