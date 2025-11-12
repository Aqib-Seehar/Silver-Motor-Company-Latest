"use client";
// components/OverviewChart.jsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { overviewChartData } from '@/data/dashboard-data';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

// Custom tick formatter for Y-axis (20000 -> 20K)
const formatYAxis = (tick) => {
  if (tick === 0) return '';
  return `${(tick / 1000).toFixed(0)}K`;
};

export function OverviewChart() {
  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <CardTitle className="text-lg font-semibold">Overview</CardTitle>
        <Select defaultValue="this-year">
          <SelectTrigger className="w-[120px] text-sm h-8">
            <SelectValue placeholder="Select Year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="this-year">This Year</SelectItem>
            <SelectItem value="last-year">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="h-[350px] p-4 pt-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart 
            data={overviewChartData} 
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }} // Adjusted for Y-axis space
          >
            <defs>
              <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="name" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              padding={{ left: 10, right: 10 }}
            />
            <YAxis 
              tickFormatter={formatYAxis} 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
            />
            <Tooltip 
              contentStyle={{ background: '#fff', border: '1px solid #ccc', borderRadius: '4px' }}
              labelStyle={{ fontWeight: 'bold' }}
              formatter={(value) => [value.toLocaleString(), 'Value']}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#3b82f6" // blue-500
              fillOpacity={1} 
              fill="url(#colorUv)" 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}