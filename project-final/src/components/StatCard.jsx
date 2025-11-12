"use client";
// components/StatCard.jsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

// Transform simple array data for Recharts
const formatChartData = (data) => 
  data.map((value, index) => ({ name: `Day ${index + 1}`, value }));

export function StatCard({ title, value, percentage, description, chartData }) {
  const data = formatChartData(chartData);
  
  // Simple check to determine color for percentage
  const isPositive = percentage.includes('+');

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4">
        <CardTitle className="text-sm font-medium text-gray-500">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        {/* Main Value and Percentage */}
        <div className="flex items-center space-x-2 mb-2">
          <div className="text-3xl font-bold">{value}</div>
          <div className={`text-xs font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {percentage}
          </div>
        </div>
        
        {/* Sparkline Chart */}
        <div className="h-10 w-full mb-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#3b82f6" // blue-500
                strokeWidth={2} 
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Description */}
        <p className="text-xs text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}