import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlertCircle, CheckCircle, Loader } from 'lucide-react';

export default function AdminAgentTest() {
  const [agentId, setAgentId] = useState('69b326c6cd95d947e9419b59');
  const [apiKey, setApiKey] = useState('e1be1de9da4e4f68a10ce1d65a73a5c8');
  const [baseUrl, setBaseUrl] = useState('https://app.base44.com/api/agents');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [conversationId, setConversationId] = useState('');
  const [messageText, setMessageText] = useState('');
  const [debugInfo, setDebugInfo] = useState({});
  const [connectionTested, setConnectionTested] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const debug = {
      timestamp: new Date().toISOString(),
      currentPath: location.pathname,
      currentUrl: window.location.href,
      pageTitle: document.title,
      pageLoaded: true,
      componentName: 'AdminAgentTest'
    };
    
    console.log('[AdminAgentTest] Component mounted:', debug);
    setDebugInfo(debug);
  }, [location]);

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
    onSuccess: (data) => {
      console.log('[AdminAgentTest] User loaded:', data);
      setDebugInfo(prev => ({ ...prev, userEmail: data?.email, userRole: data?.role }));
    },
    onError: (err) => {
      console.log('[AdminAgentTest] User load error:', err);
      setDebugInfo(prev => ({ ...prev, userLoadError: err.message }));
    }
  });

  if (userLoading) {
    return (
      <div className="flex items-center justify-center p-6">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-12">
            <AlertCircle className="w-10 h-10 text-red-600 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-red-900 mb-2">Access Denied</h1>
            <p className="text-red-700">Only admins can access this page.</p>
          </div>
        </div>
      </div>
    );
  }

  const callAPI = async (method, endpoint, body = null) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const url = `${baseUrl}${endpoint}`;
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
          'api_key': apiKey
        }
      };
      
      if (body) {
        options.body = JSON.stringify(body);
      }

      console.log(`[AdminAgentTest] API Request: ${method} ${url}`, options);
      
      const res = await fetch(url, options);
      const data = await res.json();

      console.log(`[AdminAgentTest] API Response (${res.status}):`, data);

      if (!res.ok) {
        console.error(`[AdminAgentTest] API Error (${res.status}):`, data);
        setError({ ...data, status: res.status, url, method });
      } else {
        setResponse(data);
      }
    } catch (err) {
      console.error('[AdminAgentTest] Fetch Error:', err);
      setError({ message: err.message, stack: err.stack });
    } finally {
      setLoading(false);
    }
  };

  const testConnection = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const url = `${baseUrl}/${agentId}/conversations`;
      const options = {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'api_key': apiKey
        }
      };

      console.log('[AdminAgentTest] Testing connection:', url);
      
      const res = await fetch(url, options);
      const data = await res.json();

      if (!res.ok) {
        setError({ message: 'Connection failed', status: res.status, details: data });
      } else {
        setResponse({ message: 'Connection successful!', status: res.status, data });
        setConnectionTested(true);
      }
    } catch (err) {
      console.error('[AdminAgentTest] Connection test error:', err);
      setError({ message: err.message, type: 'connection_error' });
    } finally {
      setLoading(false);
    }
  };

  const testCreateConversation = () => callAPI('POST', `/${agentId}/conversations`, { metadata: {} });
  const testListConversations = () => callAPI('GET', `/${agentId}/conversations`);
  const testGetConversation = () => {
    if (!conversationId) {
      setError({ message: 'Please enter a conversation ID' });
      return;
    }
    callAPI('GET', `/${agentId}/conversations/${conversationId}`);
  };
  const testAddMessage = () => {
    if (!conversationId || !messageText) {
      setError({ message: 'Please enter conversation ID and message text' });
      return;
    }
    callAPI('POST', `/${agentId}/conversations/${conversationId}/messages`, {
      role: 'user',
      content: messageText,
      file_urls: []
    });
  };
  const testGetMemory = () => callAPI('GET', `/${agentId}/memory`);

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">SuperAgent API Test</h1>

        <Card className="bg-white border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">API Configuration</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Base URL</label>
              <input
                type="text"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://app.base44.com/api/agents"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Agent ID</label>
              <input
                type="text"
                value={agentId}
                onChange={(e) => setAgentId(e.target.value)}
                placeholder="Your agent ID"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">API Key</label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Your API key"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button
              onClick={testConnection}
              disabled={loading || !agentId || !apiKey || !baseUrl}
              className="w-full bg-green-600 hover:bg-green-700 text-white"
            >
              {loading ? <Loader className="w-4 h-4 mr-2 animate-spin" /> : null}
              Test Connection
            </Button>
            {connectionTested && !error && (
              <div className="bg-green-50 border border-green-200 rounded-md p-3">
                <p className="text-sm text-green-800 font-medium">✓ Connection successful!</p>
              </div>
            )}
          </div>
        </Card>

        <Card className="bg-white border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Conversation Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button
              onClick={testCreateConversation}
              disabled={loading}
              variant="outline"
              className="w-full"
            >
              {loading ? <Loader className="w-4 h-4 mr-2 animate-spin" /> : null}
              Create Conversation
            </Button>
            <Button
              onClick={testListConversations}
              disabled={loading}
              variant="outline"
              className="w-full"
            >
              {loading ? <Loader className="w-4 h-4 mr-2 animate-spin" /> : null}
              List Conversations
            </Button>
          </div>
        </Card>

        <Card className="bg-white border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Specific Conversation Operations</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Conversation ID</label>
              <input
                type="text"
                value={conversationId}
                onChange={(e) => setConversationId(e.target.value)}
                placeholder="Paste conversation ID here"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button
              onClick={testGetConversation}
              disabled={loading || !conversationId}
              variant="outline"
              className="w-full"
            >
              {loading ? <Loader className="w-4 h-4 mr-2 animate-spin" /> : null}
              Get Conversation
            </Button>
          </div>
        </Card>

        <Card className="bg-white border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Message Operations</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message Text</label>
              <textarea
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Enter your message here"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
              />
            </div>
            <Button
              onClick={testAddMessage}
              disabled={loading || !conversationId || !messageText}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              {loading ? <Loader className="w-4 h-4 mr-2 animate-spin" /> : null}
              Add Message
            </Button>
          </div>
        </Card>

        <Card className="bg-white border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Memory Operations</h2>
          <Button
            onClick={testGetMemory}
            disabled={loading}
            variant="outline"
            className="w-full"
          >
            {loading ? <Loader className="w-4 h-4 mr-2 animate-spin" /> : null}
            Get Memory
          </Button>
        </Card>

        <Card className="bg-slate-100 border-slate-300 p-6 mb-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Debug Information</h2>
          <pre className="bg-white rounded p-3 overflow-auto text-xs text-slate-700 border border-slate-200">
            {JSON.stringify(debugInfo, null, 2)}
          </pre>
        </Card>

        {error && (
          <Card className="bg-red-50 border-red-200 p-6 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-red-900 mb-2">Error</h3>
                <pre className="bg-white rounded p-3 overflow-auto text-xs text-gray-700 border border-red-200">
                  {JSON.stringify(error, null, 2)}
                </pre>
              </div>
            </div>
          </Card>
        )}

        {response && (
          <Card className="bg-green-50 border-green-200 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-green-900 mb-2">Success</h3>
                <pre className="bg-white rounded p-3 overflow-auto text-xs text-gray-700 border border-green-200 max-h-96">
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