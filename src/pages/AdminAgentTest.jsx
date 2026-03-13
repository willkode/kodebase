import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlertCircle, CheckCircle, Loader } from 'lucide-react';

export default function AdminAgentTest() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false
  });

  // Check if user is admin
  if (userLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <div className="bg-[#1a2332] border border-red-500/30 rounded-2xl p-12">
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
            <p className="text-gray-400">Only admins can access this page.</p>
          </div>
        </div>
      </div>
    );
  }

  const testAPI = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch('https://app.base44.com/api/apps/69a756e9f5df095cfa4d8633/agents/conversations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api_key': 'e1be1de9da4e4f68a10ce1d65a73a5c8'
        },
        body: JSON.stringify({
          agent_name: 'default',
          metadata: {}
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data);
      } else {
        setResponse(data);
      }
    } catch (err) {
      setError({ message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] pt-20 p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">SuperAgent API Test</h1>

        <Card className="bg-[#1a2332] border-gray-700 p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">Test Configuration</h2>
          <div className="space-y-3 text-sm text-gray-400 mb-6">
            <p><span className="text-gray-300 font-mono">POST</span> https://app.base44.com/api/apps/.../agents/conversations</p>
            <p><span className="text-gray-300 font-mono">agent_name:</span> default</p>
            <p><span className="text-gray-300 font-mono">metadata:</span> {'{}'}</p>
          </div>
          
          <Button
            onClick={testAPI}
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 text-white w-full"
          >
            {loading ? (
              <>
                <Loader className="w-4 h-4 mr-2 animate-spin" />
                Testing...
              </>
            ) : (
              'Test API Call'
            )}
          </Button>
        </Card>

        {error && (
          <Card className="bg-[#1a2332] border-red-500/30 p-6 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-red-400 mb-2">Error</h3>
                <pre className="bg-[#0a0e17] rounded p-3 overflow-auto text-xs text-gray-300">
                  {JSON.stringify(error, null, 2)}
                </pre>
              </div>
            </div>
          </Card>
        )}

        {response && (
          <Card className="bg-[#1a2332] border-green-500/30 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 shrink-0" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-green-400 mb-2">Success</h3>
                <pre className="bg-[#0a0e17] rounded p-3 overflow-auto text-xs text-gray-300">
                  {JSON.stringify(response, null, 2)}
                </pre>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}