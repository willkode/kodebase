import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { ArrowLeft, Plus, Pencil, Trash2, Calendar, Clock, MapPin, Bell, Upload, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from 'date-fns';
import NoIndex from '@/components/seo/NoIndex';

export default function AdminEvents() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    date: '',
    time: '1:00 PM CST',
    location: 'YouTube Live',
    type: 'Live Build',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop',
    featured_image: '',
    stream_url: '',
    status: 'upcoming'
  });

  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadingFeatured, setUploadingFeatured] = useState(false);

  const queryClient = useQueryClient();

  const handleImageUpload = async (file, field) => {
    if (!file) return;
    const setUploading = field === 'image' ? setUploadingThumb : setUploadingFeatured;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setFormData((prev) => ({ ...prev, [field]: file_url }));
    } catch (err) {
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['events'],
    queryFn: () => base44.entities.Event.list('date'),
  });

  const { data: reminders = [] } = useQuery({
    queryKey: ['event-reminders'],
    queryFn: () => base44.entities.EventReminder.list(),
  });

  // Count reminders per event
  const getReminderCount = (eventId) => {
    return reminders.filter(r => r.event_id === eventId).length;
  };

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Event.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['nextUpcomingEvent'] });
      closeModal();
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Event.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['nextUpcomingEvent'] });
      closeModal();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Event.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['nextUpcomingEvent'] });
    }
  });

  const openModal = (event = null) => {
    if (event) {
      setEditingEvent(event);
      setFormData({
        title: event.title,
        subtitle: event.subtitle || '',
        date: event.date,
        time: event.time,
        location: event.location || 'YouTube Live',
        type: event.type || 'Live Build',
        image: event.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop',
        featured_image: event.featured_image || '',
        stream_url: event.stream_url || '',
        status: event.status || 'upcoming'
      });
    } else {
      setEditingEvent(null);
      setFormData({
        title: '',
        subtitle: '',
        date: '',
        time: '1:00 PM CST',
        location: 'YouTube Live',
        type: 'Live Build',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop',
        featured_image: '',
        stream_url: '',
        status: 'upcoming'
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingEvent(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEvent) {
      updateMutation.mutate({ id: editingEvent.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this event?')) {
      deleteMutation.mutate(id);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-500/20 text-blue-400';
      case 'live': return 'bg-red-500/20 text-red-400';
      case 'completed': return 'bg-green-500/20 text-green-400';
      case 'cancelled': return 'bg-gray-500/20 text-gray-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <NoIndex />
      <div className="container mx-auto px-6">
        <Link to={createPageUrl('Admin')} className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Admin
        </Link>

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">Manage Events</h1>
          <Button onClick={() => openModal()} className="bg-red-600 hover:bg-red-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </Button>
        </div>

        <div className="bg-[#1a2332] border border-gray-800 rounded-xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-gray-800 hover:bg-transparent">
                <TableHead className="text-gray-400">Title</TableHead>
                <TableHead className="text-gray-400">Date</TableHead>
                <TableHead className="text-gray-400">Time</TableHead>
                <TableHead className="text-gray-400">Type</TableHead>
                <TableHead className="text-gray-400">Status</TableHead>
                <TableHead className="text-gray-400">Reminders</TableHead>
                <TableHead className="text-gray-400 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-500 py-8">Loading...</TableCell>
                </TableRow>
              ) : events.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-500 py-8">No events yet. Add your first event!</TableCell>
                </TableRow>
              ) : (
                events.map((event) => (
                  <TableRow key={event.id} className="border-gray-800">
                    <TableCell className="text-white font-medium">{event.title}</TableCell>
                    <TableCell className="text-gray-300">
                      {event.date ? format(new Date(event.date + 'T00:00:00'), 'MMM d, yyyy') : '-'}
                    </TableCell>
                    <TableCell className="text-gray-300">{event.time}</TableCell>
                    <TableCell>
                      <span className="text-xs px-2 py-1 rounded bg-red-500/20 text-red-400">
                        {event.type}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={`text-xs px-2 py-1 rounded ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <Bell className="w-4 h-4 text-yellow-400" />
                        <span className="text-white font-medium">{getReminderCount(event.id)}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => openModal(event)} className="text-gray-400 hover:text-white">
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(event.id)} className="text-gray-400 hover:text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="bg-[#1a2332] border-gray-800 text-white max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingEvent ? 'Edit Event' : 'Add New Event'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Live Build: Project Name"
                  className="bg-[#0f1923] border-gray-700 text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Subtitle</label>
                <Input
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="Lesson #1 — 30-Day Vibe Coding Challenge"
                  className="bg-[#0f1923] border-gray-700 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Date</label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="bg-[#0f1923] border-gray-700 text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Time</label>
                  <Input
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    placeholder="1:00 PM CST"
                    className="bg-[#0f1923] border-gray-700 text-white"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Type</label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger className="bg-[#0f1923] border-gray-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a2332] border-gray-700">
                      <SelectItem value="Live Build">Live Build</SelectItem>
                      <SelectItem value="Q&A">Q&A</SelectItem>
                      <SelectItem value="Workshop">Workshop</SelectItem>
                      <SelectItem value="Tutorial">Tutorial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Status</label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                    <SelectTrigger className="bg-[#0f1923] border-gray-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a2332] border-gray-700">
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                      <SelectItem value="live">Live</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Location</label>
                <Input
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="YouTube Live"
                  className="bg-[#0f1923] border-gray-700 text-white"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Stream URL</label>
                <Input
                  type="url"
                  value={formData.stream_url}
                  onChange={(e) => setFormData({ ...formData, stream_url: e.target.value })}
                  placeholder="https://youtube.com/watch?v=..."
                  className="bg-[#0f1923] border-gray-700 text-white"
                />
                <p className="text-xs text-gray-500 mt-1">Where viewers will access the live event.</p>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Thumbnail Image</label>
                <div className="flex gap-2">
                  <Input
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://... or upload"
                    className="bg-[#0f1923] border-gray-700 text-white flex-1"
                  />
                  <label className="inline-flex items-center gap-2 px-3 rounded-md bg-[#0f1923] border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 cursor-pointer text-sm whitespace-nowrap">
                    {uploadingThumb ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    {uploadingThumb ? 'Uploading...' : 'Upload'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingThumb}
                      onChange={(e) => handleImageUpload(e.target.files?.[0], 'image')}
                    />
                  </label>
                </div>
                {formData.image && (
                  <img src={formData.image} alt="Thumbnail preview" className="mt-2 rounded-lg max-h-24 object-cover" />
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Featured Image</label>
                <div className="flex gap-2">
                  <Input
                    value={formData.featured_image}
                    onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
                    placeholder="https://... or upload"
                    className="bg-[#0f1923] border-gray-700 text-white flex-1"
                  />
                  <label className="inline-flex items-center gap-2 px-3 rounded-md bg-[#0f1923] border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 cursor-pointer text-sm whitespace-nowrap">
                    {uploadingFeatured ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    {uploadingFeatured ? 'Uploading...' : 'Upload'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingFeatured}
                      onChange={(e) => handleImageUpload(e.target.files?.[0], 'featured_image')}
                    />
                  </label>
                </div>
                {formData.featured_image && (
                  <img src={formData.featured_image} alt="Preview" className="mt-2 rounded-lg max-h-32 object-cover" />
                )}
              </div>

              <div className="flex justify-end gap-3 pt-4">
                {/* No white background buttons - use dark styling */}
                <Button type="button" variant="outline" onClick={closeModal} className="border-gray-700 text-white hover:bg-gray-700 bg-transparent">
                  Cancel
                </Button>
                <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white">
                  {editingEvent ? 'Update Event' : 'Create Event'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}