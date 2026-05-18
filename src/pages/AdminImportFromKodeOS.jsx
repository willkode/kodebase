import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, CheckCircle2, AlertCircle, Database } from 'lucide-react';

const TARGET_ENTITIES = [
  { name: 'Prompt', expected: 1122 },
  { name: 'AgentKit', expected: 1704 },
  { name: 'AIAgentKit', expected: 1704 },
  { name: 'MCPServer', expected: 747 },
];

export default function AdminImportFromKodeOS() {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [batchSize, setBatchSize] = useState(100);
  const [running, setRunning] = useState({});
  const [results, setResults] = useState({});

  useEffect(() => {
    base44.auth.me()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoadingUser(false));
  }, []);

  const handleMigrate = async (entity) => {
    setRunning((prev) => ({ ...prev, [entity]: true }));
    setResults((prev) => ({ ...prev, [entity]: null }));

    try {
      const res = await base44.functions.invoke('importFromKodeOS', {
        entity,
        batchSize: Number(batchSize) || 100,
      });
      setResults((prev) => ({ ...prev, [entity]: { ok: true, data: res.data } }));
    } catch (err) {
      const msg = err?.response?.data?.error || err?.message || 'Unknown error';
      const data = err?.response?.data;
      setResults((prev) => ({ ...prev, [entity]: { ok: false, error: msg, data } }));
    } finally {
      setRunning((prev) => ({ ...prev, [entity]: false }));
    }
  };

  if (loadingUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0e17] text-white">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0e17] text-white">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
          <h1 className="text-xl font-bold mb-2">Admin Access Required</h1>
          <p className="text-gray-400 text-sm">You must be signed in as an admin to use this tool.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white py-12">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="flex items-center gap-3 mb-2">
          <Database className="w-7 h-7 text-red-500" />
          <h1 className="text-3xl font-bold">Import from KodeOS</h1>
        </div>
        <p className="text-gray-400 mb-8 text-sm">
          Migrate entity data from KodeOS into KodeBase. Records are appended; system fields are stripped.
        </p>

        <div className="bg-[#111827] border border-gray-700/80 rounded-xl p-5 mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">Batch Size</label>
          <Input
            type="number"
            value={batchSize}
            onChange={(e) => setBatchSize(e.target.value)}
            min={1}
            max={500}
            className="bg-[#0a0e17] border-gray-700 text-white max-w-[180px]"
          />
          <p className="text-xs text-gray-500 mt-2">Records fetched per page (default 100).</p>
        </div>

        <div className="space-y-3">
          {TARGET_ENTITIES.map(({ name, expected }) => {
            const isRunning = running[name];
            const result = results[name];
            return (
              <div
                key={name}
                className="bg-[#111827] border border-gray-700/80 rounded-xl p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="font-semibold text-white">{name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      Source: ~{expected.toLocaleString()} records
                    </div>
                  </div>
                  <Button
                    onClick={() => handleMigrate(name)}
                    disabled={isRunning}
                    className="bg-red-600 hover:bg-red-700 text-white min-w-[140px]"
                  >
                    {isRunning ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Migrating...
                      </>
                    ) : (
                      'Migrate'
                    )}
                  </Button>
                </div>

                {result && (
                  <div
                    className={`mt-4 p-3 rounded-lg text-sm border ${
                      result.ok
                        ? 'bg-green-500/10 border-green-500/30 text-green-300'
                        : 'bg-red-500/10 border-red-500/30 text-red-300'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {result.ok ? (
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      )}
                      <div className="flex-1">
                        {result.ok ? (
                          <>
                            <div className="font-medium">
                              Migrated {result.data.total_migrated?.toLocaleString() || 0} records
                            </div>
                            {result.data.pages != null && (
                              <div className="text-xs opacity-80 mt-0.5">
                                Pages fetched: {result.data.pages}
                              </div>
                            )}
                          </>
                        ) : (
                          <>
                            <div className="font-medium">Error: {result.error}</div>
                            {result.data?.total_migrated != null && (
                              <div className="text-xs opacity-80 mt-0.5">
                                Migrated before failure: {result.data.total_migrated}
                              </div>
                            )}
                            {result.data?.details && (
                              <pre className="text-xs opacity-70 mt-2 whitespace-pre-wrap break-all">
                                {typeof result.data.details === 'string'
                                  ? result.data.details.slice(0, 500)
                                  : JSON.stringify(result.data.details).slice(0, 500)}
                              </pre>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-lg text-sm text-yellow-200/80">
          <strong className="text-yellow-300">Note:</strong> Prompt and AIAgentKit entities must exist locally before migration can succeed. Send their schemas if they haven't been created yet.
        </div>
      </div>
    </div>
  );
}