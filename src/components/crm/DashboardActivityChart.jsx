import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import moment from 'moment';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1a2332] border border-gray-700 rounded-lg px-3 py-2 text-sm">
      <p className="text-gray-400 text-xs">{label}</p>
      <p className="text-white font-medium">{payload[0].value} interaction{payload[0].value !== 1 ? 's' : ''}</p>
    </div>
  );
};

export default function DashboardActivityChart({ interactions }) {
  // Build data for last 30 days
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const day = moment().subtract(i, 'days');
    const dayStr = day.format('YYYY-MM-DD');
    const count = interactions.filter(int => moment(int.created_date).format('YYYY-MM-DD') === dayStr).length;
    days.push({
      date: day.format('MMM D'),
      count,
    });
  }

  const totalThisMonth = interactions.filter(i => moment(i.created_date).isAfter(moment().subtract(30, 'days'))).length;

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Activity (30 days)</h3>
        <span className="text-purple-400 text-sm font-bold">{totalThisMonth} interactions</span>
      </div>
      {totalThisMonth === 0 ? (
        <p className="text-gray-600 text-sm py-8 text-center">No activity in the last 30 days.</p>
      ) : (
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={days} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} interval={6} />
            <YAxis tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="count" stroke="#A855F7" strokeWidth={2} fill="url(#activityGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}