'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: number;
  trendLabel?: string;
  color: 'pink' | 'purple' | 'blue' | 'orange' | 'green';
}

const colorVariants = {
  pink: {
    bg: 'bg-pink-50',
    iconBg: 'bg-pink-500',
    text: 'text-pink-600',
    lightText: 'text-pink-500',
  },
  purple: {
    bg: 'bg-purple-50',
    iconBg: 'bg-purple-500',
    text: 'text-purple-600',
    lightText: 'text-purple-500',
  },
  blue: {
    bg: 'bg-blue-50',
    iconBg: 'bg-blue-500',
    text: 'text-blue-600',
    lightText: 'text-blue-500',
  },
  orange: {
    bg: 'bg-orange-50',
    iconBg: 'bg-orange-500',
    text: 'text-orange-600',
    lightText: 'text-orange-500',
  },
  green: {
    bg: 'bg-green-50',
    iconBg: 'bg-green-500',
    text: 'text-green-600',
    lightText: 'text-green-500',
  },
};

export function StatCard({
  title,
  value,
  icon,
  trend,
  trendLabel,
  color,
}: StatCardProps) {
  const colors = colorVariants[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-500">{title}</p>
              <p className="text-3xl font-bold text-gray-900">{value}</p>
              {trend !== undefined && (
                <div className="flex items-center gap-1">
                  {trend >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span
                    className={cn(
                      'text-sm font-medium',
                      trend >= 0 ? 'text-green-600' : 'text-red-600'
                    )}
                  >
                    {trend >= 0 ? '+' : ''}{trend}%
                  </span>
                  {trendLabel && (
                    <span className="text-xs text-gray-400">{trendLabel}</span>
                  )}
                </div>
              )}
            </div>
            <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center', colors.bg)}>
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', colors.iconBg, 'text-white')}>
                {icon}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
