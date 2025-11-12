// app/DashboardPurchase/page.jsx
'use client';

import { Sidebar } from '@/components/Sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { Search, Calendar, FileText } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

// Mock data for purchase records
const purchaseData = [
  { id: 1, vehicleName: 'Corolla', phone: '+92XXXXXXXXXX', date: '20-Jan-2025', location: 'University Road Scheme-33' },
  { id: 2, vehicleName: 'Alto', phone: '+92XXXXXXXXXX', date: '21-Jan-2025', location: 'Defence Phase 5' },
  { id: 3, vehicleName: 'Aqua', phone: '+92XXXXXXXXXX', date: '22-Jan-2025', location: 'Clifton Block 5' },
  { id: 4, vehicleName: 'Civic', phone: '+92XXXXXXXXXX', date: '23-Jan-2025', location: 'DHA Phase 8' },
  { id: 5, vehicleName: 'Prius', phone: '+92XXXXXXXXXX', date: '24-Jan-2025', location: 'Gulshan-e-Iqbal' },
  { id: 6, vehicleName: 'Vitz', phone: '+92XXXXXXXXXX', date: '25-Jan-2025', location: 'North Nazimabad' },
  { id: 7, vehicleName: 'Wagon R', phone: '+92XXXXXXXXXX', date: '26-Jan-2025', location: 'Malir Cantt' },
  { id: 8, vehicleName: 'Swift', phone: '+92XXXXXXXXXX', date: '27-Jan-2025', location: 'Bahadurabad' },
];

export default function DashboardPurchasePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('23-07-2025');
  const [endDate, setEndDate] = useState('23-08-2025');

  // Filter data based on search term
  const filteredData = purchaseData.filter(item =>
    item.vehicleName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.phone.includes(searchTerm) ||
    item.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar activePage="Purchase Management" />

      {/* Main Content Area */}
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

        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Total Purchase</h1>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-6 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Input
                type="text"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="pl-10 pr-4 py-2 w-32"
                placeholder="Start Date"
              />
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>

            <div className="relative">
              <Input
                type="text"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="pl-10 pr-4 py-2 w-32"
                placeholder="End Date"
              />
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <Button variant="default" className="bg-red-500 hover:bg-red-600">
            <FileText className="h-4 w-4 mr-2" />
            PDF
          </Button>

          <div className="relative flex-1 max-w-md">
            <Input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-[50px]">#</TableHead>
                <TableHead>Vehicle Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Parking Location</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length > 0 ? (
                filteredData.map((item, index) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{String(index + 1).padStart(2, '0')}</TableCell>
                    <TableCell className="font-medium">{item.vehicleName}</TableCell>
                    <TableCell>{item.phone}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>{item.location}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">View</Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                    No purchase records found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}