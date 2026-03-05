"use client";
import { useState, useEffect } from "react";
import { Users, Calendar, MessageSquare, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalEvents: 0,
    unreadMessages: 0,
    recentMessages: []
  });

  // Fetch stats from Laravel backend
  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : null;
    fetch(process.env.NEXT_PUBLIC_API_URL + '/api/v1/admin/dashboard-stats', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStats(data.data);
        }
      })
      .catch(err => console.error("Failed to fetch stats", err));
  }, []);

  const statCards = [
    { title: "Total Members", value: stats.totalMembers, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Upcoming Events", value: stats.totalEvents, icon: Calendar, color: "text-emerald-600", bg: "bg-emerald-50" },
    { title: "Unread Messages", value: stats.unreadMessages, icon: MessageSquare, color: "text-orange-600", bg: "bg-orange-50" },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-600 mt-1">Here is what is happening with OAFN today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {statCards.map((card, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${card.bg}`}>
              <card.icon className={`w-7 h-7 ${card.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{card.title}</p>
              <h3 className="text-3xl font-bold text-slate-900">{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions & Recent Activity Area */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-hidden">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Messages</h3>
          {stats.recentMessages.length === 0 ? (
            <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              No recent messages found.
            </div>
          ) : (
            <div className="space-y-4">
              {stats.recentMessages.map((msg, idx) => (
                <div key={idx} className="p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-slate-900">{msg.name}</h4>
                    <span className="text-xs text-slate-400 font-medium">
                      {new Date(msg.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-2">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full bg-emerald-50 text-emerald-700 font-semibold py-3 px-4 rounded-xl hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4" /> Create New Event
            </button>
            <button className="w-full bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
              <Users className="w-4 h-4" /> Add Directory Member
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}