"use client";
import { useState, useEffect } from "react";
import { Plus, Calendar, MapPin, Video, MoreVertical } from "lucide-react";
import Link from "next/link";

export default function AdminEventsPage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetching the public events list
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/events`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setEvents(data.data);
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header & Actions */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Events Management</h1>
          <p className="text-slate-600 mt-1">Create, update, and manage OAFN programs and summits.</p>
        </div>
        
        {/* We will build the /admin/events/create page next! */}
        <Link 
          href="/admin/events/create" 
          className="bg-emerald-600 text-white font-semibold py-2.5 px-5 rounded-xl hover:bg-emerald-700 transition-colors flex items-center gap-2 shadow-sm shadow-emerald-600/20"
        >
          <Plus className="w-5 h-5" /> New Event
        </Link>
      </div>

      {/* Events List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-slate-500 text-center">Loading events...</div>
        ) : events.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Calendar className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <p>No events found. Click "New Event" to create one.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-600">
                  <th className="p-4">Event Details</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Location / Link</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {events.map((event) => (
                  <tr key={event.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4">
                      <p className="font-bold text-slate-900">{event.title}</p>
                      <p className="text-sm text-slate-500 truncate max-w-xs">{event.description}</p>
                    </td>
                    <td className="p-4 text-sm text-slate-700 whitespace-nowrap">
                      {new Date(event.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="p-4 text-sm text-slate-600">
                      {event.location && (
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-slate-400"/> {event.location}</span>
                      )}
                      {event.meeting_link && (
                        <span className="flex items-center gap-1 mt-1 text-blue-600"><Video className="w-4 h-4"/> Virtual Link</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${
                        event.status === 'upcoming' ? 'bg-blue-100 text-blue-700' : 
                        event.status === 'ongoing' ? 'bg-emerald-100 text-emerald-700' : 
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {event.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}