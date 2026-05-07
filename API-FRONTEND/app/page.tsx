'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  ArrowRight,
  Shield,
  Zap,
  BarChart3,
  Key,
  Code,
  Users,
  Gauge,
} from 'lucide-react';
import { ApiTest } from '@/components/api-test';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="border-b border-border/40 bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center text-white font-bold">
              M
            </div>
            <span className="font-bold text-lg">MeterFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button className="bg-gradient-to-r from-primary to-accent text-white">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center space-y-8">
        <div className="space-y-4 inline-block">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Introducing MeterFlow
            </span>
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
          API Platform Built for Developers
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Generate, manage, and test API keys with production-ready analytics. Built with modern design principles and developer experience in mind.
        </p>

        <div className="flex items-center justify-center gap-4 flex-col sm:flex-row">
          <Link href="/register">
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-white font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 gap-2">
              Start Free <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="border-border/50">
              View Documentation
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-foreground">Everything you need</h2>
          <p className="text-muted-foreground text-lg">
            Professional tools for managing your API platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <Key className="h-6 w-6" />,
              title: 'API Key Management',
              description:
                'Generate, revoke, and manage API keys with fine-grained control over permissions and rate limits.',
            },
            {
              icon: <Zap className="h-6 w-6" />,
              title: 'Gateway Tester',
              description:
                'Test your API endpoints directly in the browser with real-time request and response inspection.',
            },
            {
              icon: <BarChart3 className="h-6 w-6" />,
              title: 'Advanced Analytics',
              description:
                'Track request volume, response times, errors, and usage patterns with detailed insights.',
            },
            {
              icon: <Shield className="h-6 w-6" />,
              title: 'Enterprise Security',
              description:
                'Bank-grade security with encryption, HTTPS, and compliance certifications.',
            },
            {
              icon: <Code className="h-6 w-6" />,
              title: 'Developer Friendly',
              description:
                'Clear documentation, SDKs, and code examples in your favorite programming language.',
            },
            {
              icon: <Gauge className="h-6 w-6" />,
              title: 'Real-time Monitoring',
              description:
                'Monitor API performance with live dashboards and instant alerts.',
            },
          ].map((feature, i) => (
            <Card
              key={i}
              className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group"
            >
              <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors w-fit mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            { number: '1M+', label: 'API Requests' },
            { number: '10K+', label: 'Active Users' },
            { number: '99.99%', label: 'Uptime' },
            { number: '24/7', label: 'Support' },
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-4xl font-bold text-primary">{stat.number}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-foreground">Simple, transparent pricing</h2>
          <p className="text-muted-foreground text-lg">
            Choose the plan that fits your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Free',
              price: '0',
              description: 'Perfect for getting started',
              features: [
                '1,000 requests/minute',
                '1 API key',
                'Basic analytics',
                'Community support',
              ],
            },
            {
              name: 'Premium',
              price: '99',
              description: 'For growing projects',
              features: [
                '10,000 requests/minute',
                'Unlimited API keys',
                'Advanced analytics',
                'Priority support',
                'Custom rate limits',
              ],
              highlighted: true,
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              description: 'For large scale',
              features: [
                'Unlimited requests',
                'Unlimited API keys',
                'Real-time monitoring',
                'Dedicated support',
                'SLA guarantee',
              ],
            },
          ].map((plan, i) => (
            <Card
              key={i}
              className={`p-8 border-border/40 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border-primary/30 scale-105 transform'
                  : 'bg-gradient-to-br from-card to-card/50'
              } transition-all duration-300`}
            >
              <h3 className="text-2xl font-bold text-foreground mb-2">
                {plan.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {plan.description}
              </p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">
                  ${plan.price}
                </span>
                {plan.price !== 'Custom' && (
                  <span className="text-muted-foreground text-sm">/month</span>
                )}
              </div>
              <Button
                className={`w-full ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-primary to-accent text-white'
                    : ''
                }`}
              >
                Get Started
              </Button>
              <ul className="space-y-3 mt-6">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <span className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <Card className="p-12 border-border/40 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border-primary/20">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to get started?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join thousands of developers using MeterFlow for their API management
          </p>
          <Link href="/register">
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-white font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 gap-2">
              Create Free Account <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/40 pt-8 flex items-center justify-between text-sm text-muted-foreground">
            <p>&copy; 2024 MeterFlow. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-primary transition-colors">Status</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      {/* API Connection Test Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">API Connection Test</h2>
          <p className="text-muted-foreground">Test the connection between frontend and backend</p>
        </div>
        <ApiTest />
      </section>

      </footer>
    </div>
  );
}
