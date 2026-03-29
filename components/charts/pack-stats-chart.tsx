'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package } from 'lucide-react';

interface PackStat {
  name: string;
  value: number;
  color: string;
  sold: number;
  revenue: number;
}

interface PackStatsProps {
  stats: PackStat[];
}

export function PackStatsChart({ stats }: PackStatsProps) {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Package className="w-5 h-5 text-pink-500" />
          Répartition des Packs
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stats}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {stats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload as PackStat;
                    return (
                      <div className="rounded-lg border bg-white p-4 shadow-sm">
                        <p className="text-sm font-medium text-gray-900">{data.name}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          Vendus: {data.sold}
                        </p>
                        <p className="text-sm font-semibold text-pink-600">
                          {data.revenue.toLocaleString()} FCFA
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-4 mt-4">
          {stats.map((stat) => (
            <div
              key={stat.name}
              className="rounded-xl p-3 text-center"
              style={{ backgroundColor: `${stat.color}15` }}
            >
              <p className="text-xs font-medium" style={{ color: stat.color }}>
                {stat.name}
              </p>
              <p className="text-lg font-bold text-gray-900 mt-1">
                {stat.sold}
              </p>
              <p className="text-xs text-gray-500">
                {stat.revenue.toLocaleString()} FCFA
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
