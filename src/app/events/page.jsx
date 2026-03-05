"use client";
import React, { useState, useEffect } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, MapPin, Video, ArrowRight, Clock, Leaf, UserCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function PublicEventsPage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Helper to handle both external URLs and local Laravel storage paths
  const getImageUrl = (url) => {
    if (!url) return null;
    // If it's already a full URL (http/https), return it
    if (url.startsWith('http')) return url;
    // Otherwise, prefix with the backend URL (e.g., http://localhost:8000)
    return `${process.env.NEXT_PUBLIC_API_URL}${url.startsWith('/') ? '' : '/'}${url}`;
  };

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/events`);
        const data = await res.json();

        if (data.success) {
          setEvents(data.data);
        }
      } catch (err) {
        console.error("Failed to fetch events:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-emerald-200 selection:text-emerald-900 flex flex-col pt-24">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-emerald-950 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white mb-6"
          >
            Summits & <span className="text-emerald-400">Events</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-emerald-100/80 leading-relaxed max-w-2xl mx-auto"
          >
            Join OAFN at our upcoming national summits, farmer field schools, and capacity-building workshops across Nigeria.
          </motion.p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="grow py-20 px-4 max-w-7xl mx-auto w-full">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-emerald-600">
            <Loader2 className="w-10 h-10 animate-spin mb-4" />
            <p className="font-medium">Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-slate-200 shadow-sm max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">No Upcoming Events</h3>
            <p className="text-slate-600">
              We are currently planning our next series of summits and workshops. Please check back later or subscribe to our newsletter for updates.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, idx) => {
              const eventDate = new Date(event.event_date);
              const month = eventDate.toLocaleString('default', { month: 'short' });
              const day = eventDate.getDate();
              const fullImageUrl = getImageUrl(event.image_url);

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all group flex flex-col"
                >
                  {/* Event Image or Branded Placeholder */}
                  <div className="h-48 relative overflow-hidden flex-shrink-0 bg-slate-100">
                    {fullImageUrl ? (
                      <img
                        src={fullImageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                      />
                    ) : null}

                    {/* Placeholder (Visible if no image or image fails to load) */}
                    <div className={`absolute inset-0 bg-gradient-to-br from-emerald-800 to-emerald-950 flex items-center justify-center overflow-hidden ${fullImageUrl ? 'hidden' : 'flex'}`}>
                      <Leaf className="absolute -bottom-4 -right-4 w-32 h-32 text-emerald-400/10 rotate-12" />
                      <Leaf className="w-12 h-12 text-emerald-400/40" />
                    </div>

                    {/* Date Badge */}
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur rounded-xl p-2 text-center min-w-[3.5rem] shadow-md border border-white/20 z-10">
                      <span className="block text-sm font-bold text-emerald-600 uppercase leading-none mb-1">{month}</span>
                      <span className="block text-2xl font-black text-slate-900 leading-none">{day}</span>
                    </div>

                    {/* Status Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <span className={`text-[10px] px-2.5 py-1 rounded-full font-black uppercase tracking-widest shadow-sm ${event.status === 'upcoming' ? 'bg-blue-500 text-white' :
                          event.status === 'ongoing' ? 'bg-emerald-500 text-white' :
                            'bg-slate-500 text-white'
                        }`}>
                        {event.status}
                      </span>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                      {event.title}
                    </h3>

                    <p className="text-slate-600 text-sm mb-6 line-clamp-3 flex-grow">
                      {event.description || "Join us for this important OAFN event to connect with fellow agroecology practitioners."}
                    </p>

                    <div className="space-y-3 mb-6">
                      {event.location && (
                        <div className="flex items-start gap-3 text-slate-600 text-sm">
                          <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="leading-tight">{event.location}</span>
                        </div>
                      )}

                      {event.meeting_link && (
                        <div className="flex items-center gap-3 text-slate-600 text-sm">
                          <Video className="w-4 h-4 text-blue-500 shrink-0" />
                          <span className="font-medium text-blue-600">Virtual Available</span>
                        </div>
                      )}

                      <div className="flex items-center gap-3 text-slate-600 text-sm">
                        <Clock className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{eventDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>

                    {event.speakers && event.speakers.length > 0 && (
                      <div className="mb-6 pt-4 border-t border-slate-100">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Speakers</p>
                        <div className="flex flex-wrap gap-2">
                          {event.speakers.map((speaker, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-2 bg-slate-50 px-2 py-1.5 rounded-lg border border-slate-100">
                              <div className="w-6 h-6 rounded-full overflow-hidden bg-white shrink-0 border border-slate-200">
                                {speaker.image_url ? (
                                  <img
                                    src={getImageUrl(speaker.image_url)}
                                    alt={speaker.name}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-slate-300">
                                    <UserCircle className="w-4 h-4" />
                                  </div>
                                )}
                              </div>
                              <span className="text-xs font-bold text-slate-700 truncate max-w-[120px]">{speaker.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <Link
                      href={`/events/details?id=${event.slug || event.id}`}
                      className="w-full bg-slate-50 text-emerald-700 font-bold py-3 px-4 rounded-xl hover:bg-emerald-600 hover:text-white transition-all flex items-center justify-center gap-2 border border-slate-200 hover:border-emerald-600 mt-auto"
                    >
                      View Details <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}

function Loader2({ className }) {
  return (
    <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );
}