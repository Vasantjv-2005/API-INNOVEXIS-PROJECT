'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ActivityItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  timestamp: string;
  status?: 'success' | 'error' | 'pending';
}

export function ActivityItem({
  icon,
  title,
  description,
  timestamp,
  status = 'success',
}: ActivityItemProps) {
  const statusColors = {
    success: 'bg-green-500/10 text-green-500',
    error: 'bg-red-500/10 text-red-500',
    pending: 'bg-yellow-500/10 text-yellow-500',
  };

  return (
    <div className="flex gap-4 pb-4 last:pb-0">
      {/* Icon */}
      <div className={`p-2.5 rounded-lg flex-shrink-0 ${statusColors[status]}`}>
        {icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <p className="font-medium text-foreground">{title}</p>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
          <Badge variant="secondary" className="text-xs whitespace-nowrap">
            {timestamp}
          </Badge>
        </div>
      </div>
    </div>
  );
}
