// app/dashboard/page.jsx
import { Sidebar } from '@/components/Sidebar';
import { StatCard } from '@/components/StatCard';
import { OverviewChart } from '@/components/OverviewChart';
import { statCardData } from '@/data/dashboard-data';
import { Avatar,AvatarFallback,AvatarImage} from '@/components/ui/avatar';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* 1. Sidebar */}
      <Sidebar activePage="Dashboard" />

      {/* 2. Main Content Area */}
      {/* ml-64 pushes content past the fixed 64px width sidebar */}
      <main className="flex-1 ml-64 p-6">
        <div className="flex justify-between items-center mb-6">
          {/* Home Button */}
          <Link href="/" className="text-blue-600 hover:underline">
            Home
          </Link>
          
          {/* Header/User Profile */}
          <header>
            <Avatar className="h-9 w-9 border-2 border-white shadow-lg">
              <AvatarImage src="/placeholder-avatar.jpg" alt="User Profile" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </header>
        </div>

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          {statCardData.map((stat, index) => (
            // This layout places the fourth card (Pending) on the same row, matching the image.
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Overview Chart */}
        <OverviewChart />
      </main>
    </div>
  );
}