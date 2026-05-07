'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { api, ApiError } from '@/lib/api';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

export function ApiTest() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (log: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${log}`]);
  };

  const testConnection = async () => {
    setStatus('loading');
    setMessage('');
    setLogs([]);
    addLog('Starting API connection test...');

    try {
      // Test basic backend connection
      addLog('Testing backend health...');
      const response = await fetch('http://localhost:5000');
      if (response.ok) {
        addLog('✅ Backend server is running');
      } else {
        throw new Error('Backend server not responding');
      }

      // Test API endpoint through proxy
      addLog('Testing API proxy connection...');
      const apiResponse = await api.get('/dashboard/stats');
      addLog('✅ API proxy connection successful');

      setStatus('success');
      setMessage('All tests passed! Frontend is successfully connected to backend.');
      addLog('🎉 All tests completed successfully!');

    } catch (error) {
      setStatus('error');
      if (error instanceof ApiError) {
        setMessage(`API Error: ${error.message}`);
        addLog(`❌ API Error: ${error.message}`);
      } else {
        setMessage(`Connection Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        addLog(`❌ Connection Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <Card className="p-6 max-w-2xl mx-auto">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">API Connection Test</h2>
          <Badge variant={status === 'success' ? 'default' : status === 'error' ? 'destructive' : 'secondary'}>
            {status === 'idle' && 'Idle'}
            {status === 'loading' && 'Testing...'}
            {status === 'success' && 'Connected'}
            {status === 'error' && 'Error'}
          </Badge>
        </div>

        <div className="flex gap-2">
          <Button 
            onClick={testConnection} 
            disabled={status === 'loading'}
            className="flex items-center gap-2"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Testing...
              </>
            ) : (
              <>
                {status === 'success' ? <CheckCircle className="h-4 w-4" /> : status === 'error' ? <XCircle className="h-4 w-4" /> : null}
                Test Connection
              </>
            )}
          </Button>
          <Button variant="outline" onClick={clearLogs}>Clear Logs</Button>
        </div>

        {message && (
          <div className={`p-3 rounded-lg ${
            status === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 
            'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message}
          </div>
        )}

        {logs.length > 0 && (
          <div className="bg-gray-50 rounded-lg p-3">
            <h3 className="font-medium mb-2">Test Logs:</h3>
            <div className="space-y-1 font-mono text-sm">
              {logs.map((log, index) => (
                <div key={index} className="text-gray-700">{log}</div>
              ))}
            </div>
          </div>
        )}

        <div className="text-sm text-gray-600">
          <p><strong>Frontend URL:</strong> http://localhost:3000</p>
          <p><strong>Backend URL:</strong> http://localhost:5000</p>
          <p><strong>API Proxy:</strong> /api/* → http://localhost:5000/api/*</p>
        </div>
      </div>
    </Card>
  );
}
