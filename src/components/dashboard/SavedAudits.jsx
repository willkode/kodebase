import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ShieldAlert, ShieldCheck, Shield, ChevronRight, Trash2, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function SavedAudits() {
  const queryClient = useQueryClient();

  const { data: audits = [], isLoading } = useQuery({
    queryKey: ['savedAudits'],
    queryFn: () => base44.entities.RLSAuditResult.list('-created_date', 10),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.RLSAuditResult.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['savedAudits'] }),
  });

  if (isLoading) {
    return (
      <Card className="bg-[#161b22] border-gray-800">
        <CardContent className="p-6 text-center">
          <Loader2 className="w-5 h-5 text-gray-500 animate-spin mx-auto" />
        </CardContent>
      </Card>
    );
  }

  if (audits.length === 0) {
    return (
      <Card className="bg-[#161b22] border-gray-800 border-dashed">
        <CardContent className="p-8 text-center">
          <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-red-500/20 flex items-center justify-center">
            <Shield className="w-6 h-6 text-red-400" />
          </div>
          <h3 className="text-white font-semibold mb-1">No Audits Yet</h3>
          <p className="text-gray-500 text-sm mb-4">Run your first RLS security scan</p>
          <Link to="/kodeaudit/tool">
            <Button className="bg-red-600 hover:bg-red-700 text-white text-sm">
              <ShieldAlert className="w-4 h-4 mr-1" /> Run Audit
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {audits.map((audit) => {
        const isUnsafe = audit.total_high > 0;
        const hasWarnings = audit.total_med > 0;
        return (
          <Card key={audit.id} className="bg-[#161b22] border-gray-800 hover:border-gray-700 transition-colors group">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <Link
                  to={`/kodeaudit/tool?load=${audit.id}`}
                  className="flex items-center gap-3 flex-1 min-w-0"
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isUnsafe ? 'bg-red-500/20' : hasWarnings ? 'bg-yellow-500/20' : 'bg-green-500/20'
                  }`}>
                    {isUnsafe ? (
                      <ShieldAlert className="w-5 h-5 text-red-400" />
                    ) : hasWarnings ? (
                      <Shield className="w-5 h-5 text-yellow-400" />
                    ) : (
                      <ShieldCheck className="w-5 h-5 text-green-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white font-medium text-sm truncate">
                        {audit.app_label || audit.app_id}
                      </span>
                      <span className="text-gray-600 text-xs">
                        {audit.total_entities} entities
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      {audit.total_high > 0 && (
                        <span className="text-[10px] font-bold bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded">{audit.total_high} HIGH</span>
                      )}
                      {audit.total_med > 0 && (
                        <span className="text-[10px] font-bold bg-yellow-500/20 text-yellow-300 px-1.5 py-0.5 rounded">{audit.total_med} MED</span>
                      )}
                      {audit.total_code_issues > 0 && (
                        <span className="text-[10px] font-bold bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded">{audit.total_code_issues} CODE</span>
                      )}
                      {audit.total_high === 0 && audit.total_med === 0 && !audit.total_code_issues && (
                        <span className="text-[10px] font-bold bg-green-500/20 text-green-300 px-1.5 py-0.5 rounded">CLEAN</span>
                      )}
                      <span className="text-gray-600 text-[10px]">
                        {new Date(audit.created_date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Link to={`/kodeaudit/tool?rescan=${audit.id}`}>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-white">
                      <RefreshCw className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteMutation.mutate(audit.id)}
                    className="h-8 w-8 text-gray-600 hover:text-red-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
      <Link to="/kodeaudit/tool" className="block">
        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white w-full">
          Run New Audit <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </Link>
    </div>
  );
}