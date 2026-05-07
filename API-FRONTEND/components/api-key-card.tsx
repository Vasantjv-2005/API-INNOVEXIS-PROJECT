'use client';

import { useState } from 'react';
import { Copy, Eye, EyeOff, Trash2, Calendar } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface ApiKeyCardProps {
  id: string;
  keyValue: string;
  plan: 'free' | 'premium';
  rateLimit: number;
  createdAt: string;
  lastUsed?: string;
  onDelete?: (id: string) => void;
}

export function ApiKeyCard({
  id,
  keyValue,
  plan,
  rateLimit,
  createdAt,
  lastUsed,
  onDelete,
}: ApiKeyCardProps) {
  const [showKey, setShowKey] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(keyValue);
    toast.success('API key copied to clipboard!');
  };

  const maskedKey = showKey ? keyValue : keyValue.slice(0, 8) + '*'.repeat(keyValue.length - 16) + keyValue.slice(-8);

  return (
    <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground">
                {keyValue.slice(0, 12)}...
              </h3>
              <Badge
                variant={plan === 'premium' ? 'default' : 'secondary'}
                className="capitalize"
              >
                {plan}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Rate Limit: {rateLimit} req/min
            </p>
          </div>
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(id)}
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Key Display */}
        <div className="bg-secondary/50 rounded-lg p-3 font-mono text-sm flex items-center justify-between group/key">
          <span className="text-foreground break-all">{maskedKey}</span>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowKey(!showKey)}
              className="opacity-0 group-hover/key:opacity-100 transition-opacity"
            >
              {showKey ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className="opacity-0 group-hover/key:opacity-100 transition-opacity"
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Dates */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            Created {createdAt}
          </div>
          {lastUsed && (
            <span>Last used: {lastUsed}</span>
          )}
        </div>
      </div>
    </Card>
  );
}
