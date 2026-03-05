"use client";
import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Calendar, MapPin, Video, Clock, UserCircle, 
  Linkedin, Twitter, ArrowLeft, Share2, Globe 
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

function EventDetailsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const identifier = searchParams.get('id');
  
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper to resolve image paths from Laravel Backend
  const getImageUrl = (url) => {
    if (!url) return null;
    if (url.startsWith('http')) return url;
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    const cleanPath = url.startsWith('/') ? url : `/${url}`;
    return `${backendUrl}${cleanPath}`;
  };

  useEffect(() => {
    if (!identifier) {
      setError("No event ID provided in the URL.");
      setIsLoading(false);
      return;
    }

    const fetchEventDetails = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/events/${identifier}`);
        const data = await res.json();
        
        // Debugging: Check your console to see if 'speakers' exists in the data
        console.log("Fetched Event Data:", data);

        if (res.ok && data.success) {
          setEvent(data.data);
        } else {
          throw new Error(data.message || "Event not found.");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEventDetails();
  }, [identifier]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 pt-24 flex flex-col items-center justify-center">
        <div className="flex flex-col items-center text-emerald-600">
          <Loader2 className="w-12 h-12 animate-spin mb-4" />
          <p className="font-medium text-lg">Loading event details...</p>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-slate-50 pt-32 pb-20 flex flex-col items-center">
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-red-100 shadow-sm text-center max-w-md w-full mx-4">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Event Not Found</h2>
          <p className="text-slate-600 mb-8">{error || "The event you are looking for does not exist."}</p>
          <button onClick={() => router.push('/events')} className="bg-slate-900 text-white font-semibold py-3 px-6 rounded-xl hover:bg-slate-800 transition-colors w-full sm:w-auto">
            Back to All Events
          </button>
        </div>
      </div>
    );
  }

  const eventDate = new Date(event.event_date);

  const EventDetailsCard = (
    <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 w-full">
      <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Event Details</h3>
      
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div>
            <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Date</p>
            <p className="font-bold text-slate-900 text-base md:text-lg leading-tight">
              {eventDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div>
            <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Time</p>
            <p className="font-bold text-slate-900 text-base md:text-lg">
              {eventDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>

        {event.location && (
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Location</p>
              <p className="font-bold text-slate-900 text-sm md:text-base">{event.location}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 space-y-3 pt-6 border-t border-slate-100">
        {event.meeting_link && (
          <a 
            href={event.meeting_link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-blue-600 text-white font-bold py-3.5 md:py-4 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 text-sm md:text-base"
          >
            <Video className="w-5 h-5" /> Join Virtual Meeting
          </a>
        )}
        
        {event.location && !event.meeting_link && (
          <button className="w-full bg-emerald-600 text-white font-bold py-3.5 md:py-4 rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 text-sm md:text-base">
            RSVP to Attend
          </button>
        )}
        
        <button className="w-full bg-slate-50 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-100 transition-colors border border-slate-200 flex items-center justify-center gap-2 text-sm md:text-base">
          <Calendar className="w-4 h-4" /> Add to Calendar
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="bg-white border-b border-slate-200 py-4 px-4 sticky top-16 md:top-20 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button onClick={() => router.push('/events')} className="flex items-center gap-2 text-sm md:text-base text-slate-500 hover:text-emerald-700 font-medium transition-colors">
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> Back
          </button>
          <button className="flex items-center gap-2 text-sm md:text-base text-slate-500 hover:text-emerald-700 font-medium transition-colors">
            <Share2 className="w-4 h-4 md:w-5 md:h-5" /> Share
          </button>
        </div>
      </div>

      <div className="grow py-8 md:py-12 px-4 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          
          <div className="lg:col-span-2 space-y-8 md:space-y-12">
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className={`inline-block px-3 py-1 md:py-1.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider mb-4 md:mb-6 ${
                event.status === 'upcoming' ? 'bg-blue-100 text-blue-700' : 
                event.status === 'ongoing' ? 'bg-emerald-100 text-emerald-700' : 
                'bg-slate-200 text-slate-700'
              }`}>
                {event.status} Event
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight break-words">
                {event.title}
              </h1>
              
              {event.image_url && (
                <div className="w-full h-64 sm:h-[400px] md:h-[600px] rounded-2xl md:rounded-3xl overflow-hidden mb-8 shadow-sm">
                  <img src={getImageUrl(event.image_url)} alt={event.title} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="block lg:hidden mb-8">
                {EventDetailsCard}
              </div>

              <div className="prose prose-slate prose-base md:prose-lg max-w-none text-slate-600">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">About This Event</h3>
                <p className="whitespace-pre-wrap leading-relaxed break-words">
                  {event.description || "No detailed description provided for this event."}
                </p>
              </div>
            </motion.div>

            {/* SPEAKERS SECTION: Ensure event.speakers exists and map it */}
            {event.speakers && event.speakers.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <hr className="border-slate-200 mb-8 md:mb-12" />
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 md:mb-8 flex items-center gap-3">
                  <UserCircle className="w-7 h-7 md:w-8 md:h-8 text-emerald-500" /> Featured Speakers
                </h3>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  {event.speakers.map((speaker) => (
                    <div key={speaker.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                      
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-4 border-4 border-emerald-50 shadow-sm bg-slate-100 shrink-0">
                        {speaker.image_url ? (
                          <img 
                            src={getImageUrl(speaker.image_url)} 
                            alt={speaker.name} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-300">
                            <UserCircle className="w-12 h-12 md:w-16 md:h-16" />
                          </div>
                        )}
                      </div>

                      <h4 className="text-lg md:text-xl font-bold text-slate-900 mb-1">{speaker.name}</h4>
                      {speaker.role && <p className="text-emerald-600 font-semibold text-xs md:text-sm mb-3">{speaker.role}</p>}
                      <p className="text-slate-600 text-sm mb-6 leading-relaxed line-clamp-9">
                        {speaker.short_description}
                      </p>
                      
                      {/* Social Links parsing */}
                      {speaker.social_links && (
                        <div className="flex items-center gap-3 mt-auto">
                          {typeof speaker.social_links === 'string' ? (() => {
                            try {
                              const links = JSON.parse(speaker.social_links);
                              return (
                                <>
                                  {links.linkedin && (
                                    <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-50 text-slate-400 hover:text-[#0A66C2] rounded-lg transition-colors">
                                      <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
                                    </a>
                                  )}
                                  {links.twitter && (
                                    <a href={links.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-50 text-slate-400 hover:text-black rounded-lg transition-colors">
                                      <Twitter className="w-4 h-4 md:w-5 md:h-5" />
                                    </a>
                                  )}
                                </>
                              );
                            } catch (e) { return null; }
                          })() : (
                            <>
                              {speaker.social_links.linkedin && (
                                <a href={speaker.social_links.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-50 text-slate-400 hover:text-[#0A66C2] rounded-lg transition-colors">
                                  <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
                                </a>
                              )}
                              {speaker.social_links.twitter && (
                                <a href={speaker.social_links.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-50 text-slate-400 hover:text-black rounded-lg transition-colors">
                                  <Twitter className="w-4 h-4 md:w-5 md:h-5" />
                                </a>
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            className="hidden lg:block lg:sticky lg:top-40 space-y-6"
          >
            {EventDetailsCard}

            <div className="bg-emerald-950 p-6 md:p-8 rounded-3xl text-emerald-50 text-center relative overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-800 rounded-full blur-3xl opacity-50"></div>
              <Globe className="w-8 h-8 md:w-10 md:h-10 mx-auto text-emerald-400 mb-4 relative z-10" />
              <h4 className="text-base md:text-lg font-bold text-white mb-2 relative z-10">Have questions?</h4>
              <p className="text-xs md:text-sm text-emerald-200/80 mb-6 relative z-10">Reach out to the OAFN coordinating team regarding this event.</p>
              <Link href="/contact" className="inline-block bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2 px-5 md:py-2.5 md:px-6 rounded-lg transition-colors relative z-10 text-xs md:text-sm">
                Contact Us
              </Link>
            </div>
          </motion.div>
          
        </div>
      </div>
    </>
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

export default function EventDetailsPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-emerald-200 selection:text-emerald-900 pt-16 md:pt-24 flex flex-col">
      <Navbar />
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-12 h-12 text-emerald-600" />
        </div>
      }>
        <EventDetailsContent />
      </Suspense>
      <Footer />
    </main>
  );
}