'use client';

import { useState, useEffect } from 'react';
import { Plus, Copy, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ApiKeyCard } from '@/components/api-key-card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useNotifications } from '@/contexts/notification-context';

interface ApiKey {
  _id: string;
  key: string;
  name: string;
  plan: 'free' | 'premium';
  rateLimit: number;
  createdAt: string;
  lastUsed?: string;
}

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [newKeyPlan, setNewKeyPlan] = useState('free');
  const [loading, setLoading] = useState(false);

  // Fetch API keys on component mount
  useEffect(() => {
    fetchApiKeys();
  }, []);

  const fetchApiKeys = async () => {
    try {
      console.log('🔑 Fetching API keys...');
      const response = await api.getApiKeys();
      console.log('📋 API keys response:', response);
      
      if (response.success && response.data) {
        console.log('✅ Found API keys:', response.data);
        setKeys(response.data);
      } else {
        console.log('❌ No API keys found or error:', response.message);
        toast.error(response.message || 'No API keys found');
      }
    } catch (error: any) {
      console.error('💥 Error fetching API keys:', error);
      toast.error(error.message || 'Failed to fetch API keys');
    }
  };

  const handleDeleteKey = async (id: string) => {
    try {
      await api.deleteApiKey(id);
      setKeys(keys.filter((key) => key._id !== id));
      toast.success('API key deleted successfully');
      
      // Add notification
      const { addNotification } = useNotifications();
      addNotification({
        title: 'API Key Deleted',
        message: 'An API key has been successfully deleted',
        type: 'warning'
      });
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete API key');
    }
  };

  const handleGenerateKey = async () => {
    setLoading(true);
    try {
      const response = await api.createApiKey({ 
        name: `${newKeyPlan} key`, 
        plan: newKeyPlan 
      });
      
      if (response.success && response.data) {
        setKeys([response.data, ...keys]);
        toast.success(`New ${newKeyPlan} API key generated!`);
        
        // Add notification
        const { addNotification } = useNotifications();
        addNotification({
          title: 'API Key Created',
          message: `Your ${newKeyPlan} API key has been successfully created`,
          type: 'success'
        });
      } else {
        toast.error(response.message || 'Failed to generate API key');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to generate API key');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between flex-col sm:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">API Keys</h1>
          <p className="text-muted-foreground mt-1">
            Manage and generate API keys for your applications
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-primary to-accent text-white font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 gap-2">
              <Plus className="h-4 w-4" />
              Generate Key
            </Button>
          </DialogTrigger>
          <DialogContent className="border-border/40 bg-gradient-to-br from-card to-card/50">
            <DialogHeader>
              <DialogTitle className="text-foreground">Generate New API Key</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Create a new API key for your application
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="plan" className="text-foreground">
                  Plan Type
                </Label>
                <Select value={newKeyPlan} onValueChange={setNewKeyPlan}>
                  <SelectTrigger className="bg-secondary/50 border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">Free (1,000 req/min)</SelectItem>
                    <SelectItem value="premium">Premium (10,000 req/min)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleGenerateKey}
                className="w-full bg-gradient-to-r from-primary to-accent text-white font-semibold"
              >
                Generate API Key
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4 border-border/40 bg-gradient-to-br from-card/50 to-card/30">
          <p className="text-sm text-muted-foreground">Total Keys</p>
          <p className="text-2xl font-bold text-foreground mt-1">{keys.length}</p>
        </Card>
        <Card className="p-4 border-border/40 bg-gradient-to-br from-card/50 to-card/30">
          <p className="text-sm text-muted-foreground">Premium Keys</p>
          <p className="text-2xl font-bold text-foreground mt-1">
            {keys.filter((k) => k.plan === 'premium').length}
          </p>
        </Card>
      </div>

      {/* Keys List */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Your API Keys</h2>
        {keys.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {keys.map((apiKey) => (
              <ApiKeyCard
                key={apiKey._id}
                id={apiKey._id}
                keyValue={apiKey.key}
                plan={apiKey.plan}
                rateLimit={apiKey.rateLimit}
                createdAt={apiKey.createdAt}
                lastUsed={apiKey.lastUsed}
                onDelete={handleDeleteKey}
              />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center border-border/40 bg-gradient-to-br from-card to-card/50">
            <p className="text-muted-foreground">No API keys yet. Create one to get started!</p>
          </Card>
        )}
      </div>

      {/* Security Warning */}
      <Card className="p-6 border-border/40 bg-accent/5 border-accent/20">
        <h3 className="font-semibold text-foreground mb-2">🔒 Security Reminder</h3>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Never share your API keys publicly</li>
          <li>• Rotate keys regularly for security</li>
          <li>• Use different keys for different environments</li>
          <li>• Monitor key usage in the analytics dashboard</li>
        </ul>
      </Card>
    </div>
  );
}
