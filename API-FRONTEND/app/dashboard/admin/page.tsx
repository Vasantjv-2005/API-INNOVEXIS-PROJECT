'use client';

import { Users, Key, TrendingUp, DollarSign, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { StatCard } from '@/components/stat-card';
import { Badge } from '@/components/ui/badge';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 4000, users: 240 },
  { month: 'Feb', revenue: 3000, users: 221 },
  { month: 'Mar', revenue: 2000, users: 229 },
  { month: 'Apr', revenue: 2780, users: 200 },
  { month: 'May', revenue: 1890, users: 229 },
  { month: 'Jun', revenue: 2390, users: 200 },
];

const planDistribution = [
  { name: 'Free', value: 650, color: '#6366f1' },
  { name: 'Premium', value: 285, color: '#8b5cf6' },
  { name: 'Enterprise', value: 65, color: '#d946ef' },
];

const topUsers = [
  { id: 1, name: 'Acme Corp', plan: 'Enterprise', requests: 45230, status: 'Active' },
  { id: 2, name: 'TechStartup Inc', plan: 'Premium', requests: 32100, status: 'Active' },
  { id: 3, name: 'Data Analytics', plan: 'Premium', requests: 28900, status: 'Active' },
  { id: 4, name: 'Web Services', plan: 'Free', requests: 12300, status: 'Active' },
  { id: 5, name: 'Mobile App Dev', plan: 'Premium', requests: 18700, status: 'Paused' },
];

export default function AdminDashboardPage() {
  return (
    <div className="px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <AlertCircle className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Platform metrics and user management
          </p>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value="1,000"
          icon={<Users className="h-5 w-5" />}
          change={15}
          trend="up"
          subtitle="Active users"
          gradient
        />
        <StatCard
          title="Total API Keys"
          value="3.2K"
          icon={<Key className="h-5 w-5" />}
          change={8}
          trend="up"
          subtitle="Generated keys"
          gradient
        />
        <StatCard
          title="Total Requests"
          value="2.4M"
          icon={<TrendingUp className="h-5 w-5" />}
          change={22}
          trend="up"
          subtitle="This month"
          gradient
        />
        <StatCard
          title="Monthly Revenue"
          value="$42.5K"
          icon={<DollarSign className="h-5 w-5" />}
          change={18}
          trend="up"
          subtitle="MRR growth"
          gradient
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">Revenue Trend</h2>
            <p className="text-sm text-muted-foreground">Monthly recurring revenue and user growth</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="users"
                stroke="hsl(var(--accent))"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Plan Distribution */}
        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">User Distribution by Plan</h2>
            <p className="text-sm text-muted-foreground">Active subscriptions breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={planDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {planDistribution.map((entry, index) => (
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

        {/* Request Volume */}
        <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50 lg:col-span-2">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">API Request Volume</h2>
            <p className="text-sm text-muted-foreground">Monthly request metrics</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Top Users Table */}
      <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
        <h2 className="text-lg font-semibold text-foreground mb-6">Top Users by Requests</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/40">
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  User
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Plan
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Requests
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {topUsers.map((user) => (
                <tr key={user.id} className="border-b border-border/30 hover:bg-secondary/30 transition-colors">
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">ID: {user.id}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Badge
                      variant={
                        user.plan === 'Enterprise'
                          ? 'default'
                          : user.plan === 'Premium'
                            ? 'secondary'
                            : 'outline'
                      }
                    >
                      {user.plan}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-semibold text-foreground">
                      {user.requests.toLocaleString()}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <Badge
                      variant={user.status === 'Active' ? 'default' : 'secondary'}
                      className={
                        user.status === 'Active'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }
                    >
                      {user.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* System Health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { metric: 'API Uptime', value: '99.98%', status: 'healthy' },
          { metric: 'Avg Response Time', value: '156ms', status: 'healthy' },
          { metric: 'Error Rate', value: '0.02%', status: 'healthy' },
        ].map((item) => (
          <Card key={item.metric} className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
            <p className="text-sm text-muted-foreground">{item.metric}</p>
            <div className="flex items-center gap-3 mt-4">
              <div className={`h-3 w-3 rounded-full ${item.status === 'healthy' ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <h3 className="text-2xl font-bold text-foreground">{item.value}</h3>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
