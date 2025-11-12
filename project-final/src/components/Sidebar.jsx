// components/Sidebar.jsx
import { LayoutGrid, CheckCircle, Car, User, Calendar, DollarSign } from 'lucide-react';
import Link from 'next/link';

const navItems = [
  { name: "Dashboard", href: "/Dashboard", icon: LayoutGrid },
  { name: "Purchase Management", href: "/DashboardPurchase", icon: Car },
  { name: "Document Verification", href: "#", icon: CheckCircle },
  { name: "Profile Completion", href: "#", icon: User },
  { name: "My Appointments", href: "#", icon: Calendar },
  { name: "My Payments", href: "#", icon: DollarSign },
];

export function Sidebar({ activePage = "Dashboard" }) {
  return (
    <div className="flex flex-col w-64 border-r h-full fixed top-0 left-0 bg-white">
      {/* Logo/Title Area */}
      <div className="p-6 text-lg font-bold text-gray-800">
        SILVER RIVER
        <div className="text-xs font-normal text-gray-500">
          MOTOR COMPANY
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col p-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center space-x-3 p-2 rounded-lg text-sm transition-colors
              ${item.name === activePage
                ? "bg-blue-50 text-blue-700 font-semibold"
                : "text-gray-600 hover:bg-gray-50"
              }`}
          >
            <item.icon className="h-4 w-4" />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}