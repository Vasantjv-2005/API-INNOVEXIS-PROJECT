'use client';

import { useState } from 'react';
import { Send, Copy, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

interface RequestResponse {
  status: number;
  statusText: string;
  time: number;
  data: any;
  headers: Record<string, string>;
}

export default function GatewayTesterPage() {
  const [method, setMethod] = useState('GET');
  const [endpoint, setEndpoint] = useState('/api/gateway/test');
  const [apiKey, setApiKey] = useState('sk_live_');
  const [requestBody, setRequestBody] = useState('{}');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<RequestResponse | null>(null);
  const [responseTime, setResponseTime] = useState(0);

  const handleSendRequest = async () => {
    if (!endpoint) {
      toast.error('Please enter an endpoint URL');
      return;
    }

    if (!apiKey) {
      toast.error('Please enter an API key');
      return;
    }

    setLoading(true);
    const startTime = Date.now();

    try {
      // Prepare fetch options
      const fetchOptions: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
        },
      };

      // Add body for POST/PUT/PATCH requests
      if (['POST', 'PUT', 'PATCH'].includes(method) && requestBody) {
        fetchOptions.body = requestBody;
      }

      const response = await fetch(endpoint, fetchOptions);
      const responseTime = Date.now() - startTime;
      
      // Get response headers
      const headers: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        headers[key] = value;
      });

      // Parse response data
      const data = response.status !== 204 ? await response.json() : null;

      setResponse({
        status: response.status,
        statusText: response.statusText,
        time: responseTime,
        data: data,
        headers: headers,
      });

      if (response.ok) {
        toast.success('Request sent successfully!');
      } else {
        toast.error(`Request failed: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      toast.error('Failed to send request');
      console.error('API Request Error:', error);
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyResponse = () => {
    if (response?.data) {
      navigator.clipboard.writeText(JSON.stringify(response.data, null, 2));
      toast.success('Response copied to clipboard!');
    }
  };

  return (
    <div className="px-6 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">API Gateway Tester</h1>
        <p className="text-muted-foreground mt-1">
          Test your API endpoints directly in your browser
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Request Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Method & Endpoint */}
          <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
            <div className="space-y-4">
              <div>
                <Label className="text-foreground mb-2 block">HTTP Method</Label>
                <div className="flex gap-2">
                  {['GET', 'POST', 'PUT', 'DELETE', 'PATCH'].map((m) => (
                    <Button
                      key={m}
                      variant={method === m ? 'default' : 'outline'}
                      className={method === m ? 'bg-primary' : 'border-border/50'}
                      onClick={() => setMethod(m)}
                    >
                      {m}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="endpoint" className="text-foreground">
                  Endpoint URL
                </Label>
                <Input
                  id="endpoint"
                  value={endpoint}
                  onChange={(e) => setEndpoint(e.target.value)}
                  placeholder="https://api.example.com/endpoint"
                  className="bg-secondary/50 border-border/50 text-foreground placeholder:text-muted-foreground h-11 mt-2"
                />
              </div>

              <div>
                <Label htmlFor="apiKey" className="text-foreground">
                  API Key
                </Label>
                <Input
                  id="apiKey"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk_live_..."
                  className="bg-secondary/50 border-border/50 text-foreground placeholder:text-muted-foreground h-11 mt-2"
                  type="password"
                />
              </div>
            </div>
          </Card>

          {/* Request Body */}
          {['POST', 'PUT', 'PATCH'].includes(method) && (
            <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
              <div>
                <Label htmlFor="body" className="text-foreground mb-2 block">
                  Request Body (JSON)
                </Label>
                <Textarea
                  id="body"
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  placeholder='{"key": "value"}'
                  className="bg-secondary/50 border-border/50 text-foreground placeholder:text-muted-foreground font-mono text-sm h-40"
                />
              </div>
            </Card>
          )}

          {/* Send Button */}
          <Button
            onClick={handleSendRequest}
            disabled={loading}
            className="w-full h-11 bg-gradient-to-r from-primary to-accent text-white font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 gap-2"
          >
            {loading ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Sending Request...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Request
              </>
            )}
          </Button>
        </div>

        {/* Response Section */}
        <div>
          {response ? (
            <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50 h-full">
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`px-2 py-1 rounded text-sm font-semibold ${
                        response.status < 300
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {response.status} {response.statusText}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {response.time}ms
                    </span>
                  </div>
                </div>

                <div className="border-t border-border/40 pt-4">
                  <p className="text-xs text-muted-foreground mb-2">Headers</p>
                  <div className="space-y-1 text-xs">
                    {Object.entries(response.headers).map(([key, value]) => (
                      <div key={key} className="text-muted-foreground">
                        <span className="font-mono text-primary">{key}:</span>{' '}
                        <span className="font-mono">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border/40 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs text-muted-foreground">Response</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCopyResponse}
                      className="h-6 px-2"
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                  <pre className="bg-secondary/50 p-3 rounded text-xs overflow-auto max-h-48 text-foreground font-mono">
                    {JSON.stringify(response.data, null, 2)}
                  </pre>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-6 border-border/40 bg-gradient-to-br from-card/30 to-card/50 h-full flex items-center justify-center">
              <div className="text-center">
                <p className="text-muted-foreground text-sm">
                  No response yet
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Send a request to see the response
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Examples */}
      <Card className="p-6 border-border/40 bg-gradient-to-br from-card to-card/50">
        <h3 className="font-semibold text-foreground mb-4">Example Endpoints</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { method: 'GET', path: '/api/users' },
            { method: 'POST', path: '/api/users' },
            { method: 'GET', path: '/api/data/stats' },
            { method: 'DELETE', path: '/api/users/:id' },
            { method: 'GET', path: '/gateway/test' },
          ].map((example) => (
            <button
              key={`${example.method}${example.path}`}
              onClick={() => setEndpoint(`/api${example.path}`)}
              className="p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-left group"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-primary">
                  {example.method}
                </span>
                <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                  {example.path}
                </span>
              </div>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
