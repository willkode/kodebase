import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Plus, Trash2, Copy, Check, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 12; i++) {
    if (i > 0 && i % 4 === 0) code += '-';
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export default function BypassCodeManager() {
  const queryClient = useQueryClient();
  const [codeType, setCodeType] = useState('one_time');
  const [label, setLabel] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const { data: codes = [], isLoading } = useQuery({
    queryKey: ['bypassCodes'],
    queryFn: () => base44.entities.BypassCode.list('-created_date', 50),
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.BypassCode.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bypassCodes'] });
      setLabel('');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.BypassCode.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bypassCodes'] }),
  });

  const handleGenerate = () => {
    createMutation.mutate({
      code: generateCode(),
      type: codeType,
      used: false,
      label: label.trim() || undefined,
    });
  };

  const handleCopy = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Generate Form */}
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[160px]">
          <label className="block text-xs text-gray-400 mb-1">Label (optional)</label>
          <Input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g. YouTube giveaway"
            className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-600"
          />
        </div>
        <div className="w-40">
          <label className="block text-xs text-gray-400 mb-1">Type</label>
          <Select value={codeType} onValueChange={setCodeType}>
            <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="one_time">One-Time Use</SelectItem>
              <SelectItem value="forever">Unlimited Use</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          onClick={handleGenerate}
          disabled={createMutation.isPending}
          className="bg-purple-600 hover:bg-purple-700 text-white"
        >
          {createMutation.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin mr-1" />
          ) : (
            <Plus className="w-4 h-4 mr-1" />
          )}
          Generate Code
        </Button>
      </div>

      {/* Code List */}
      {isLoading ? (
        <div className="text-center py-6">
          <Loader2 className="w-5 h-5 text-gray-500 animate-spin mx-auto" />
        </div>
      ) : codes.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-6">No bypass codes generated yet.</p>
      ) : (
        <div className="space-y-2 max-h-[400px] overflow-y-auto">
          {codes.map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between bg-[#0d1117] border border-gray-800 rounded-lg px-4 py-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <code className="text-sm font-mono text-purple-300">{c.code}</code>
                <button onClick={() => handleCopy(c.code, c.id)} className="text-gray-500 hover:text-white">
                  {copiedId === c.id ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {c.label && <span className="text-xs text-gray-500 hidden sm:inline">{c.label}</span>}
                <Badge className={c.type === 'forever' ? 'bg-green-500/20 text-green-300 border-green-500/30' : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'}>
                  {c.type === 'forever' ? 'Unlimited' : 'One-Time'}
                </Badge>
                {c.type === 'one_time' && c.used && (
                  <Badge className="bg-red-500/20 text-red-300 border-red-500/30">Used</Badge>
                )}
                {c.used_by && <span className="text-[11px] text-gray-600 hidden md:inline">{c.used_by}</span>}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteMutation.mutate(c.id)}
                  disabled={deleteMutation.isPending}
                  className="h-7 w-7 text-gray-600 hover:text-red-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}