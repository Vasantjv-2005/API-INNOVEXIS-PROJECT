'use client';

import { useState, useEffect } from 'react';
import { Calendar, Download, Filter, TrendingUp, TrendingDown, Activity, Zap, Shield, Clock, RefreshCw, Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatCard } from '@/components/stat-card';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { api } from '@/lib/api';
import { toast } from 'sonner';

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

interface AnalyticsData {
  totalRequests: number;
  avgLatency: string;
  errorRate: string;
  uptime: string;
  apiKeysCount: number;
  activeKeys: any[];
  dailyUsage: any[];
  endpointStats: any[];
  statusDistribution: any[];
  recentErrors: any[];
  latencyMetrics: {
    avg: string;
    p95: string;
    max: string;
  };
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await api.getAnalytics();
      if (response.success && response.data) {
        setData(response.data);
      } else {
        toast.error('Failed to fetch analytics data');
      }
    } catch (error: any) {
      console.error('Analytics error:', error);
      toast.error(error.message || 'Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    try {
      // Get current analytics data from state
      const analyticsData = {
        totalRequests: data?.totalRequests || 0,
        apiKeysCount: data?.apiKeysCount || 0,
        avgResponseTime: data?.avgResponseTime || '0ms',
        successRate: data?.successRate || '99.9%',
        dailyUsage: data?.dailyUsage || [],
        endpointStats: data?.endpointStats || [],
        statusDistribution: data?.statusDistribution || []
      };

      // Create CSV content
      const csvContent = [
        ['Metric', 'Value', 'Description'],
        ['Total Requests', analyticsData.totalRequests.toLocaleString(), 'Total API requests in the last 7 days'],
        ['API Keys', analyticsData.apiKeysCount.toString(), 'Total number of API keys created'],
        ['Avg Response Time', analyticsData.avgResponseTime, 'Average response time for all requests'],
        ['Success Rate', analyticsData.successRate, 'Percentage of successful API responses'],
        ['Date Generated', new Date().toLocaleDateString(), 'Date when this export was generated']
      ];

      // Convert to CSV string
      const csvString = csvContent.map(row => row.join(',')).join('\n');

      // Create and download CSV file
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `analytics-export-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success('Analytics data exported successfully!');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export analytics data');
    }
  };

  if (loading) {
    return (
      <div className="px-6 py-8 space-y-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-foreground">Loading analytics...</div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="px-6 py-8 space-y-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">No analytics data available</div>
        </div>
      </div>
    );
  }
  return (
    <div className="px-6 py-8 space-y-8">
      {/* Advanced Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 border border-border/20 backdrop-blur-sm">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent/20 to-transparent rounded-full blur-2xl"></div>
        
        <div className="relative z-10 p-8">
          <div className="flex items-center justify-between flex-col sm:flex-row gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/20">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                    Analytics Dashboard
                  </h1>
                  <p className="text-muted-foreground text-sm">
                    Real-time API performance and usage insights
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                className="border-border/50 gap-2 bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-all duration-200" 
                onClick={fetchAnalytics}
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
              <Button variant="outline" className="border-border/50 gap-2 bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-all duration-200">
                <Calendar className="h-4 w-4" />
                Last 7 days
              </Button>
              <Button variant="outline" className="border-border/50 gap-2 bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-all duration-200">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button 
                onClick={handleExport} 
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 gap-2 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatCard
          title="Total Requests"
          value={data.totalRequests.toLocaleString()}
          change={12}
          trend="up"
          subtitle="Last 7 days"
          icon={<Activity className="h-4 w-4" />}
          gradient
        />
        <StatCard
          title="Avg Response Time"
          value={data.avgLatency}
          change={-8}
          trend="down"
          subtitle="Improvement"
          icon={<Zap className="h-4 w-4" />}
          gradient
        />
        <StatCard
          title="Error Rate"
          value={data.errorRate}
          change={-2}
          trend="down"
          subtitle="Critical errors"
          icon={<Shield className="h-4 w-4" />}
          gradient
        />
        <StatCard
          title="Uptime"
          value={data.uptime}
          change={0.1}
          trend="up"
          subtitle="This month"
          icon={<Clock className="h-4 w-4" />}
          gradient
        />
        <StatCard
          title="Total API Keys"
          value={data.apiKeysCount.toString()}
          change={data.apiKeysCount > 0 ? 1 : 0}
          trend={data.apiKeysCount > 0 ? "up" : "down"}
          subtitle="Active keys"
          icon={<Key className="h-4 w-4" />}
          gradient
        />
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Requests Over Time */}
        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50 lg:col-span-2">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">Requests Over Time</h2>
            <p className="text-sm text-muted-foreground">Daily request volume with performance metrics</p>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={data.dailyUsage}>
              <defs>
                <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorErrors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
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
              <Legend />
              <Area
                type="monotone"
                dataKey="requests"
                stroke="hsl(var(--primary))"
                fillOpacity={1}
                fill="url(#colorRequests)"
              />
              <Area
                type="monotone"
                dataKey="errors"
                stroke="#ef4444"
                fillOpacity={1}
                fill="url(#colorErrors)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Requests by Status */}
        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground">Requests by Status</h2>
            <p className="text-sm text-muted-foreground">HTTP response distribution</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {data.statusDistribution.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Top Endpoints */}
        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground">Top Endpoints</h2>
            <p className="text-sm text-muted-foreground">Most requested endpoints</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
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
              />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Avg Latency</h3>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-2xl font-bold text-foreground">{data.latencyMetrics.avg}</span>
            <TrendingDown className="h-4 w-4 text-green-500" />
          </div>
          <p className="text-sm text-muted-foreground mt-2">Response time</p>
        </Card>

        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">P95 Latency</h3>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-2xl font-bold text-foreground">{data.latencyMetrics.p95}</span>
            <TrendingUp className="h-4 w-4 text-red-500" />
          </div>
          <p className="text-sm text-muted-foreground mt-2">95th percentile</p>
        </Card>

        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Max Latency</h3>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-2xl font-bold text-foreground">{data.latencyMetrics.max}</span>
            <TrendingDown className="h-4 w-4 text-green-500" />
          </div>
          <p className="text-sm text-muted-foreground mt-2">Peak response time</p>
        </Card>
      </div>

      {/* API Keys Overview */}
      <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Key className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">API Keys Overview</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-foreground">{data.apiKeysCount}</span>
            <span className="text-sm text-muted-foreground">active keys</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.activeKeys.map((key: any, index: number) => (
            <div key={index} className="p-4 rounded-lg bg-secondary/30 border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-primary uppercase">{key.plan}</span>
                <Shield className="h-3 w-3 text-muted-foreground" />
              </div>
              <p className="text-sm font-mono text-muted-foreground truncate">{key.key.substring(0, 20)}...</p>
              <p className="text-xs text-muted-foreground mt-1">Rate limit: {key.rateLimit}/min</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Error Tracking */}
      <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
        <h2 className="text-lg font-semibold text-foreground mb-6">Recent Errors</h2>
        <div className="space-y-3">
          {data.recentErrors.map((error: any, index: number) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-destructive/20 flex items-center justify-center">
                  <span className="text-sm font-semibold text-destructive">{error.code}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{error.message}</p>
                  <p className="text-xs text-muted-foreground">{error.time}</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-foreground">{error.count}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
