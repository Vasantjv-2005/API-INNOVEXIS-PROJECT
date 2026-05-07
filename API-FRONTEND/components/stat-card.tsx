'use client';

import { ArrowUp, ArrowDown } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  change?: number;
  trend?: 'up' | 'down';
  subtitle?: string;
  gradient?: boolean;
}

export function StatCard({
  title,
  value,
  icon,
  change,
  trend = 'up',
  subtitle,
  gradient = true,
}: StatCardProps) {
  return (
    <Card
      className={`relative overflow-hidden p-6 border-border/40 ${
        gradient
          ? 'bg-gradient-to-br from-card to-card/50 hover:border-primary/50'
          : 'bg-card'
      } transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:border-primary/50 group`}
    >
      {/* Gradient background effect */}
      {gradient && (
        <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-primary/10 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-3xl"></div>
      )}

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
          </div>
          {icon && (
            <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
              {icon}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="text-3xl font-bold text-foreground">{value}</h3>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>

        {change !== undefined && (
          <div className="flex items-center gap-1 mt-4">
            {trend === 'up' ? (
              <ArrowUp className="h-4 w-4 text-green-500" />
            ) : (
              <ArrowDown className="h-4 w-4 text-red-500" />
            )}
            <span
              className={
                trend === 'up'
                  ? 'text-xs font-semibold text-green-500'
                  : 'text-xs font-semibold text-red-500'
              }
            >
              {change > 0 ? '+' : ''}{change}%
            </span>
            <span className="text-xs text-muted-foreground">vs last month</span>
          </div>
        )}
      </div>
    </Card>
  );
}
