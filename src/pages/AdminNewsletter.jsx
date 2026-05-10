import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  Mail, Users, Send, Plus, Loader2, ArrowLeft, Trash2, CheckCircle2, AlertTriangle, Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter
} from '@/components/ui/dialog';
import toast from 'react-hot-toast';
import moment from 'moment';
import NoIndex from '@/components/seo/NoIndex';

export default function AdminNewsletter() {
  const queryClient = useQueryClient();
  const [showCompose, setShowCompose] = useState(false);
  const [previewBroadcast, setPreviewBroadcast] = useState(null);
  const [sendingId, setSendingId] = useState(null);

  // Compose form state
  const [subject, setSubject] = useState('');
  const [html, setHtml] = useState('');
  const [fromName, setFromName] = useState('KodeBase');
  const [fromEmail, setFromEmail] = useState('noreply@kodebase.us');
  const [testEmail, setTestEmail] = useState('');
  const [savingDraft, setSavingDraft] = useState(false);
  const [sendingTest, setSendingTest] = useState(false);

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const { data: subscribers = [], isLoading: subsLoading } = useQuery({
    queryKey: ['newsletter-subscribers'],
    queryFn: () => base44.entities.NewsletterSubscriber.list('-created_date', 500),
    enabled: user?.role === 'admin',
  });

  const { data: broadcasts = [], isLoading: bcLoading } = useQuery({
    queryKey: ['newsletter-broadcasts'],
    queryFn: () => base44.entities.NewsletterBroadcast.list('-created_date', 50),
    enabled: user?.role === 'admin',
  });

  if (user && user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center px-6">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Admin Access Required</h2>
          <p className="text-gray-400">You need admin permissions to view this page.</p>
        </div>
      </div>
    );
  }

  const subscribedCount = subscribers.filter(s => s.status === 'subscribed').length;
  const unsubCount = subscribers.filter(s => s.status === 'unsubscribed').length;

  const resetForm = () => {
    setSubject('');
    setHtml('');
    setFromName('KodeBase');
    setFromEmail('noreply@kodebase.us');
    setTestEmail('');
    setShowCompose(false);
  };

  const handleSaveDraft = async () => {
    if (!subject.trim() || !html.trim()) {
      toast.error('Subject and HTML body are required');
      return;
    }
    setSavingDraft(true);
    try {
      await base44.entities.NewsletterBroadcast.create({
        subject: subject.trim(),
        html: html,
        from_name: fromName.trim() || 'KodeBase',
        from_email: fromEmail.trim() || 'noreply@kodebase.us',
        status: 'draft',
      });
      toast.success('Draft saved');
      queryClient.invalidateQueries(['newsletter-broadcasts']);
      resetForm();
    } catch (err) {
      toast.error('Failed to save draft');
    } finally {
      setSavingDraft(false);
    }
  };

  const handleSendTest = async () => {
    if (!subject.trim() || !html.trim()) {
      toast.error('Subject and HTML required first');
      return;
    }
    if (!testEmail.trim()) {
      toast.error('Enter a test email');
      return;
    }
    setSendingTest(true);
    try {
      // Save as draft first to get an ID
      const draft = await base44.entities.NewsletterBroadcast.create({
        subject: subject.trim(),
        html,
        from_name: fromName.trim() || 'KodeBase',
        from_email: fromEmail.trim() || 'noreply@kodebase.us',
        status: 'draft',
      });
      const res = await base44.functions.invoke('sendNewsletterBroadcast', {
        broadcastId: draft.id,
        testEmail: testEmail.trim(),
      });
      if (res.data?.success) {
        toast.success(`Test sent to ${testEmail}`);
      } else {
        toast.error(res.data?.error || 'Test send failed');
      }
      queryClient.invalidateQueries(['newsletter-broadcasts']);
    } catch (err) {
      toast.error('Failed to send test');
    } finally {
      setSendingTest(false);
    }
  };

  const handleSendBroadcast = async (broadcast) => {
    if (!confirm(`Send "${broadcast.subject}" to ${subscribedCount} subscribers? This cannot be undone.`)) return;
    setSendingId(broadcast.id);
    try {
      const res = await base44.functions.invoke('sendNewsletterBroadcast', {
        broadcastId: broadcast.id,
      });
      if (res.data?.success) {
        toast.success(`Sent to ${res.data.sent} subscribers (${res.data.failed} failed)`);
      } else {
        toast.error(res.data?.error || 'Send failed');
      }
      queryClient.invalidateQueries(['newsletter-broadcasts']);
    } catch (err) {
      toast.error('Failed to send broadcast');
    } finally {
      setSendingId(null);
    }
  };

  const handleDeleteBroadcast = async (broadcast) => {
    if (!confirm('Delete this broadcast?')) return;
    await base44.entities.NewsletterBroadcast.delete(broadcast.id);
    toast.success('Deleted');
    queryClient.invalidateQueries(['newsletter-broadcasts']);
  };

  const handleUnsubscribe = async (sub) => {
    if (!confirm(`Unsubscribe ${sub.email}?`)) return;
    await base44.entities.NewsletterSubscriber.update(sub.id, {
      status: 'unsubscribed',
      unsubscribed_at: new Date().toISOString(),
    });
    toast.success('Unsubscribed');
    queryClient.invalidateQueries(['newsletter-subscribers']);
  };

  const handleDeleteSub = async (sub) => {
    if (!confirm(`Delete ${sub.email}?`)) return;
    await base44.entities.NewsletterSubscriber.delete(sub.id);
    toast.success('Deleted');
    queryClient.invalidateQueries(['newsletter-subscribers']);
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] py-10 px-6">
      <NoIndex />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <Link to="/Admin" className="text-gray-400 hover:text-white text-sm flex items-center gap-1 mb-2">
              <ArrowLeft className="w-4 h-4" /> Back to Admin
            </Link>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Mail className="w-7 h-7 text-red-500" /> Newsletter
            </h1>
            <p className="text-gray-400 text-sm mt-1">Manage subscribers and send broadcasts via Resend.</p>
          </div>
          <Button onClick={() => setShowCompose(true)} className="bg-red-600 hover:bg-red-700 text-white gap-2">
            <Plus className="w-4 h-4" /> New Broadcast
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <StatCard label="Active Subscribers" value={subscribedCount} icon={<Users className="w-5 h-5" />} color="text-green-400" />
          <StatCard label="Unsubscribed" value={unsubCount} icon={<Users className="w-5 h-5" />} color="text-gray-400" />
          <StatCard label="Total Broadcasts" value={broadcasts.length} icon={<Send className="w-5 h-5" />} color="text-red-400" />
        </div>

        {/* Broadcasts */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4">Broadcasts</h2>
          {bcLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="w-6 h-6 text-red-500 animate-spin" />
            </div>
          ) : broadcasts.length === 0 ? (
            <div className="bg-[#161b22] border border-gray-800 rounded-xl p-10 text-center">
              <Mail className="w-10 h-10 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No broadcasts yet. Click "New Broadcast" to get started.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {broadcasts.map((b) => (
                <BroadcastRow
                  key={b.id}
                  broadcast={b}
                  sendingId={sendingId}
                  onSend={handleSendBroadcast}
                  onPreview={setPreviewBroadcast}
                  onDelete={handleDeleteBroadcast}
                />
              ))}
            </div>
          )}
        </section>

        {/* Subscribers */}
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Subscribers</h2>
          {subsLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="w-6 h-6 text-red-500 animate-spin" />
            </div>
          ) : subscribers.length === 0 ? (
            <div className="bg-[#161b22] border border-gray-800 rounded-xl p-10 text-center">
              <Users className="w-10 h-10 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No subscribers yet.</p>
            </div>
          ) : (
            <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#0d1117] border-b border-gray-800">
                    <tr>
                      <th className="text-left px-4 py-3 text-gray-400 font-medium">Email</th>
                      <th className="text-left px-4 py-3 text-gray-400 font-medium">First Name</th>
                      <th className="text-left px-4 py-3 text-gray-400 font-medium">Source</th>
                      <th className="text-left px-4 py-3 text-gray-400 font-medium">Status</th>
                      <th className="text-left px-4 py-3 text-gray-400 font-medium">Subscribed</th>
                      <th className="text-right px-4 py-3 text-gray-400 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscribers.map((s) => (
                      <tr key={s.id} className="border-b border-gray-800/50 hover:bg-white/5">
                        <td className="px-4 py-3 text-white break-all">{s.email}</td>
                        <td className="px-4 py-3 text-gray-300">{s.first_name || '—'}</td>
                        <td className="px-4 py-3 text-gray-400 text-xs">{s.source || '—'}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${
                            s.status === 'subscribed'
                              ? 'bg-green-500/20 text-green-400 border-green-500/30'
                              : s.status === 'unsubscribed'
                              ? 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                              : 'bg-red-500/20 text-red-400 border-red-500/30'
                          }`}>
                            {s.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-400 text-xs">
                          {s.subscribed_at ? moment(s.subscribed_at).format('MMM D, YYYY') : moment(s.created_date).format('MMM D, YYYY')}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            {s.status === 'subscribed' && (
                              <Button size="sm" variant="outline" onClick={() => handleUnsubscribe(s)} className="border-gray-700 text-gray-300 bg-transparent hover:bg-white/5 text-xs h-7">
                                Unsubscribe
                              </Button>
                            )}
                            <Button size="sm" variant="outline" onClick={() => handleDeleteSub(s)} className="border-red-800/50 text-red-400 bg-transparent hover:bg-red-500/10 text-xs h-7 px-2">
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Compose Dialog */}
      <Dialog open={showCompose} onOpenChange={(v) => { if (!v) resetForm(); }}>
        <DialogContent className="bg-[#161b22] border-gray-700 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Compose Broadcast</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm text-gray-300 mb-1 block">From Name</Label>
                <Input value={fromName} onChange={(e) => setFromName(e.target.value)} className="bg-[#0d1117] border-gray-700 text-white" />
              </div>
              <div>
                <Label className="text-sm text-gray-300 mb-1 block">From Email</Label>
                <Input value={fromEmail} onChange={(e) => setFromEmail(e.target.value)} className="bg-[#0d1117] border-gray-700 text-white" />
              </div>
            </div>

            <div>
              <Label className="text-sm text-gray-300 mb-1 block">Subject</Label>
              <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Newsletter subject..." className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500" />
            </div>

            <div>
              <Label className="text-sm text-gray-300 mb-1 block">HTML Body</Label>
              <Textarea
                value={html}
                onChange={(e) => setHtml(e.target.value)}
                placeholder="<h1>Hello!</h1><p>Your newsletter content here...</p>"
                rows={12}
                className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 font-mono text-xs resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">Paste HTML. Use inline styles for best email client support.</p>
            </div>

            <div className="bg-[#0d1117] border border-gray-800 rounded-lg p-3">
              <Label className="text-sm text-gray-300 mb-2 block">Send Test Email</Label>
              <div className="flex gap-2">
                <Input
                  type="email"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  placeholder="test@example.com"
                  className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 flex-1"
                />
                <Button onClick={handleSendTest} disabled={sendingTest} variant="outline" className="border-gray-700 text-gray-300 bg-transparent hover:bg-white/5 gap-2">
                  {sendingTest ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  Send Test
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-1">Test sends save the draft so you can send to all subscribers later.</p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={resetForm} className="border-gray-700 text-gray-300 bg-transparent hover:bg-white/5">
              Cancel
            </Button>
            <Button onClick={handleSaveDraft} disabled={savingDraft || !subject.trim() || !html.trim()} className="bg-red-600 hover:bg-red-700 text-white">
              {savingDraft ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Save Draft
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog open={!!previewBroadcast} onOpenChange={(v) => { if (!v) setPreviewBroadcast(null); }}>
        <DialogContent className="bg-[#161b22] border-gray-700 text-white max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{previewBroadcast?.subject}</DialogTitle>
          </DialogHeader>
          <div className="text-xs text-gray-500 mb-2">
            From: {previewBroadcast?.from_name} &lt;{previewBroadcast?.from_email}&gt;
          </div>
          <div className="bg-white text-black rounded-lg p-4 overflow-auto" dangerouslySetInnerHTML={{ __html: previewBroadcast?.html || '' }} />
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatCard({ label, value, icon, color }) {
  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-400 text-sm">{label}</span>
        <span className={color}>{icon}</span>
      </div>
      <div className="text-3xl font-bold text-white">{value}</div>
    </div>
  );
}

function BroadcastRow({ broadcast, sendingId, onSend, onPreview, onDelete }) {
  const isSending = sendingId === broadcast.id;
  const statusColors = {
    draft: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    sending: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    sent: 'bg-green-500/20 text-green-400 border-green-500/30',
    failed: 'bg-red-500/20 text-red-400 border-red-500/30',
  };

  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${statusColors[broadcast.status]}`}>
              {broadcast.status}
            </span>
            {broadcast.status === 'sent' && (
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-green-400" />
                {broadcast.success_count || 0} sent · {broadcast.failed_count || 0} failed
              </span>
            )}
          </div>
          <h3 className="text-white font-semibold truncate">{broadcast.subject}</h3>
          <div className="text-xs text-gray-500 mt-1">
            {broadcast.sent_at
              ? `Sent ${moment(broadcast.sent_at).fromNow()}`
              : `Created ${moment(broadcast.created_date).fromNow()}`}
          </div>
          {broadcast.error_message && (
            <div className="text-xs text-red-400 mt-2 flex items-start gap-1">
              <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />
              <span className="break-all line-clamp-2">{broadcast.error_message}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1 shrink-0">
          <Button size="sm" variant="outline" onClick={() => onPreview(broadcast)} className="border-gray-700 text-gray-300 bg-transparent hover:bg-white/5 text-xs gap-1">
            <Eye className="w-3 h-3" /> Preview
          </Button>
          {broadcast.status === 'draft' && (
            <Button size="sm" onClick={() => onSend(broadcast)} disabled={isSending} className="bg-green-600 hover:bg-green-700 text-white text-xs gap-1">
              {isSending ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
              Send to All
            </Button>
          )}
          {(broadcast.status === 'draft' || broadcast.status === 'failed') && (
            <Button size="sm" variant="outline" onClick={() => onDelete(broadcast)} className="border-red-800/50 text-red-400 bg-transparent hover:bg-red-500/10 text-xs gap-1">
              <Trash2 className="w-3 h-3" /> Delete
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}