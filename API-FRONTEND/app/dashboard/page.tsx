'use client';

import { useState, useEffect } from 'react';
import { BarChart3, Key, Zap, TrendingUp, ArrowRight, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatCard } from '@/components/stat-card';
import { ActivityItem } from '@/components/activity-item';
import Link from 'next/link';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

interface DashboardData {
  totalRequests: number;
  apiKeysCount: number;
  avgResponseTime: string;
  successRate: string;
  dailyUsage: any[];
  endpointStats: any[];
  recentActivity: any[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      console.log('🔍 Fetching dashboard data...');
      
      // Fetch real data from backend
      const [analyticsResponse, keysResponse] = await Promise.all([
        api.getAnalytics(),
        api.getApiKeys()
      ]);

      console.log('📊 Analytics response:', analyticsResponse);
      console.log('🔑 Keys response:', keysResponse);

      if (analyticsResponse.success && analyticsResponse.data) {
        const analytics = analyticsResponse.data;
        const keysCount = keysResponse.success ? keysResponse.data?.length || 0 : 0;

        // Calculate real metrics
        const totalRequests = analytics.totalRequests || 0;
        const avgResponseTime = analytics.avgLatency || '0ms';
        const successRate = analytics.uptime || '99.9%';
        
        // Process daily usage for chart
        const dailyUsage = analytics.dailyUsage?.map((day: any) => ({
          date: new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }),
          requests: day.requests || 0
        })) || [];

        // Process endpoint stats
        const endpointStats = analytics.endpointStats?.map((endpoint: any) => ({
          name: endpoint.name || '/api/unknown',
          calls: endpoint.value || 0
        })) || [];

        // Create recent activity based on real data
        const recentActivity = [
          {
            icon: <Zap className="h-4 w-4" />,
            title: 'API Requests Active',
            description: `${totalRequests.toLocaleString()} requests processed`,
            timestamp: 'Just now',
            status: 'success' as const,
          },
          {
            icon: <Key className="h-4 w-4" />,
            title: 'API Keys Available',
            description: `${keysCount} active keys in your account`,
            timestamp: 'Current',
            status: 'success' as const,
          },
        ];

        setData({
          totalRequests,
          apiKeysCount: keysCount,
          avgResponseTime,
          successRate,
          dailyUsage,
          endpointStats,
          recentActivity
        });
      } else {
        toast.error('Failed to fetch dashboard data');
      }
    } catch (error: any) {
      console.error('💥 Dashboard error:', error);
      toast.error(error.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-foreground">Loading dashboard...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">No dashboard data available</div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-foreground">Welcome back!</h1>
        <p className="text-muted-foreground">
          Here&apos;s what&apos;s happening with your API platform today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Requests"
          value={data.totalRequests.toLocaleString()}
          icon={<TrendingUp className="h-5 w-5" />}
          change={12}
          trend="up"
          subtitle="Last 7 days"
          gradient
        />
        <StatCard
          title="API Keys"
          value={data.apiKeysCount.toString()}
          icon={<Key className="h-5 w-5" />}
          change={data.apiKeysCount > 0 ? 1 : 0}
          trend={data.apiKeysCount > 0 ? "up" : "down"}
          subtitle="Active keys"
          gradient
        />
        <StatCard
          title="Avg Response Time"
          value={data.avgResponseTime}
          icon={<Zap className="h-5 w-5" />}
          change={-8}
          trend="down"
          subtitle="Performance"
          gradient
        />
        <StatCard
          title="Success Rate"
          value={data.successRate}
          icon={<BarChart3 className="h-5 w-5" />}
          change={0.2}
          trend="up"
          subtitle="Uptime"
          gradient
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily Requests Chart */}
        <Card className="lg:col-span-2 p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">Daily Requests</h2>
            <p className="text-sm text-muted-foreground">Request volume over the last 7 days</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.dailyUsage}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Line
                type="monotone"
                dataKey="requests"
                stroke="hsl(var(--primary))"
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Trending Box */}
        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <h2 className="text-lg font-semibold text-foreground mb-6">Top Endpoints</h2>
          <div className="space-y-4">
            {data.endpointStats.slice(0, 4).map((endpoint: any, index: number) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {endpoint.name}
                  </p>
                  <div className="mt-1.5 w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min((endpoint.calls / Math.max(...data.endpointStats.map((e: any) => e.calls))) * 100, 100)}%`,
                      }}
                    ></div>
                  </div>
                </div>
                <span className="ml-3 text-sm text-muted-foreground shrink-0">
                  {endpoint.calls}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Endpoints Bar Chart */}
        <Card className="lg:col-span-2 p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">Requests per Endpoint</h2>
            <p className="text-sm text-muted-foreground">Top performing endpoints</p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.endpointStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis stroke="hsl(var(--muted-foreground))" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Bar dataKey="calls" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Activity */}
        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/analytics" className="text-primary text-xs hover:text-accent">
                View all
              </Link>
            </Button>
          </div>
          <div className="space-y-3">
            {data.recentActivity.map((activity: any, index: number) => (
              <ActivityItem key={index} {...activity} />
            ))}
          </div>
        </Card>
      </div>

      {/* CTA Section */}
      <Card className="p-8 border-border/40 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border-primary/20">
        <div className="flex items-center justify-between flex-col sm:flex-row gap-6">
          <div>
            <h3 className="text-2xl font-bold text-foreground">Ready to scale?</h3>
            <p className="text-muted-foreground mt-1">
              Upgrade to premium and unlock unlimited API keys and advanced analytics.
            </p>
          </div>
          <Button className="bg-gradient-to-r from-primary to-accent text-white font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 gap-2 whitespace-nowrap">
            Upgrade Plan <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
