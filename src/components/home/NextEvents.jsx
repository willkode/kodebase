import React, { useState } from 'react';
import { MapPin, Clock, Users, ExternalLink, Video, Bell, X, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';

export default function NextEvents() {
  const [reminderModal, setReminderModal] = useState(null);
  const [detailModal, setDetailModal] = useState(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const { data: events = [] } = useQuery({
    queryKey: ['upcomingEvents'],
    queryFn: async () => {
      const allEvents = await base44.entities.Event.filter({ status: 'upcoming' }, 'date', 6);
      return allEvents;
    },
    staleTime: 5 * 60 * 1000
  });

  const formatEventDate = (dateStr) => {
    if (!dateStr) return '';
    return format(new Date(dateStr + 'T00:00:00'), 'MMM d');
  };

  const handleSetReminder = (event) => {
    setReminderModal(event);
    setEmail('');
    setSubmitted(false);
  };

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await base44.functions.invoke('streamReminder', {
        email,
        event: {
          id: reminderModal.id,
          title: reminderModal.title,
          date: reminderModal.date,
          time: reminderModal.time,
          type: reminderModal.type,
          location: reminderModal.location
        }
      });
      setSubmitted(true);
      setTimeout(() => {
        setReminderModal(null);
        setSubmitted(false);
      }, 3000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return null;








































































































































































































































}