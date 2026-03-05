"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, MapPin, Video, Plus, Trash2, Loader2, UserCircle, Upload, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function CreateEventPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Event State
  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    event_date: "",
    location: "",
    meeting_link: "",
    status: "upcoming"
  });
  const [eventFile, setEventFile] = useState(null); // Actual file object

  // Speakers Array State
  const [speakers, setSpeakers] = useState([
    { name: "", role: "", short_description: "", imageFile: null, linkedin: "", twitter: "" }
  ]);

  const handleEventChange = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value });
  };

  const handleSpeakerChange = (index, field, value) => {
    const updatedSpeakers = [...speakers];
    updatedSpeakers[index][field] = value;
    setSpeakers(updatedSpeakers);
  };

  const addSpeakerField = () => {
    setSpeakers([...speakers, { name: "", role: "", short_description: "", imageFile: null, linkedin: "", twitter: "" }]);
  };

  const removeSpeakerField = (index) => {
    const updatedSpeakers = speakers.filter((_, i) => i !== index);
    setSpeakers(updatedSpeakers);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("admin_token");
      
      // 1. Create the Event using FormData
      const eventFormData = new FormData();
      eventFormData.append("title", eventData.title);
      eventFormData.append("description", eventData.description || "");
      eventFormData.append("event_date", eventData.event_date);
      eventFormData.append("location", eventData.location || "");
      eventFormData.append("meeting_link", eventData.meeting_link || "");
      eventFormData.append("status", eventData.status);
      
      if (eventFile) {
        eventFormData.append("image", eventFile); // "image" matches the Laravel request key
      }

      const eventRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/events`, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${token}` 
          // Note: Browser automatically sets Content-Type to multipart/form-data
        },
        body: eventFormData,
      });

      const eventJson = await eventRes.json();
      if (!eventRes.ok || !eventJson.success) throw new Error(eventJson.message || "Failed to create event");

      const eventId = eventJson.data.id;

      // 2. Add Speakers sequentially using FormData
      const validSpeakers = speakers.filter(s => s.name.trim() !== "");

      for (const speaker of validSpeakers) {
        const speakerFormData = new FormData();
        speakerFormData.append("name", speaker.name);
        speakerFormData.append("role", speaker.role || "");
        speakerFormData.append("short_description", speaker.short_description);
        
        if (speaker.imageFile) {
          speakerFormData.append("image", speaker.imageFile);
        }

        const social_links = {};
        if (speaker.linkedin) social_links.linkedin = speaker.linkedin;
        if (speaker.twitter) social_links.twitter = speaker.twitter;
        speakerFormData.append("social_links", JSON.stringify(social_links));

        const speakerRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/events/${eventId}/speakers`, {
          method: "POST",
          headers: {
            "Accept": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: speakerFormData,
        });

        if (!speakerRes.ok) console.error(`Failed to add speaker: ${speaker.name}`);
      }

      router.push("/admin/events");
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="mb-8 flex items-center justify-between px-4 md:px-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create New Event</h1>
          <p className="text-slate-600 mt-1 text-sm md:text-base">Upload assets and publish your event.</p>
        </div>
        <Link href="/admin/events" className="text-slate-500 hover:text-slate-800 font-medium">Cancel</Link>
      </div>

      {error && <div className="mx-4 md:mx-0 mb-6 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 font-medium">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-8 px-4 md:px-0">
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-4">
            <Calendar className="w-5 h-5 text-emerald-600" /> Event Details
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Event Image Upload */}
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-emerald-600"/> Event Cover Image
              </label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer relative">
                <input 
                    type="file" 
                    accept="image/*" 
                    onChange={(e) => setEventFile(e.target.files[0])}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Upload className="w-8 h-8 text-slate-400 mb-2" />
                <span className="text-sm text-slate-600 font-medium">
                    {eventFile ? eventFile.name : "Click to select or drag cover image"}
                </span>
                <span className="text-xs text-slate-400 mt-1">PNG, JPG or WebP (Max 5MB)</span>
              </div>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-bold text-slate-700">Event Title <span className="text-red-500">*</span></label>
              <input type="text" name="title" required value={eventData.title} onChange={handleEventChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20" />
            </div>

            <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Date & Time <span className="text-red-500">*</span></label>
              <input type="datetime-local" name="event_date" required value={eventData.event_date} onChange={handleEventChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
            </div>

            <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Status</label>
              <select name="status" value={eventData.status} onChange={handleEventChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none">
                <option value="upcoming">Upcoming</option><option value="ongoing">Ongoing</option><option value="completed">Completed</option>
              </select>
            </div>

            <div className="md:col-span-2 space-y-2"><label className="text-sm font-bold text-slate-700">Description</label>
              <textarea name="description" rows="3" value={eventData.description} onChange={handleEventChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" placeholder="Briefly describe the event..."></textarea>
            </div>

            <div className="space-y-2"><label className="text-sm font-bold text-slate-700 flex items-center gap-2"><MapPin className="w-4 h-4"/> Physical Location</label>
              <input type="text" name="location" value={eventData.location} onChange={handleEventChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" placeholder="e.g. Abuja" />
            </div>

            <div className="space-y-2"><label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Video className="w-4 h-4"/> Virtual Meeting Link</label>
              <input type="url" name="meeting_link" value={eventData.meeting_link} onChange={handleEventChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
            </div>
          </div>
        </div>

        {/* --- SPEAKERS SECTION --- */}
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2"><UserCircle className="w-5 h-5 text-emerald-600" /> Event Speakers</h2>
            <button type="button" onClick={addSpeakerField} className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-lg">
              <Plus className="w-4 h-4" /> Add Speaker
            </button>
          </div>

          <div className="space-y-8">
            {speakers.map((speaker, index) => (
              <div key={index} className="relative p-6 bg-slate-50 rounded-xl border border-slate-200">
                {speakers.length > 1 && (
                  <button type="button" onClick={() => removeSpeakerField(index)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  {/* Speaker Image Upload */}
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-slate-700">Speaker Profile Picture</label>
                    <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => handleSpeakerChange(index, "imageFile", e.target.files[0])}
                        className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Name <span className="text-red-500">*</span></label>
                    <input type="text" value={speaker.name} onChange={(e) => handleSpeakerChange(index, "name", e.target.value)} required className="w-full p-2.5 bg-white border border-slate-200 rounded-lg outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Role / Title</label>
                    <input type="text" value={speaker.role} onChange={(e) => handleSpeakerChange(index, "role", e.target.value)} className="w-full p-2.5 bg-white border border-slate-200 rounded-lg outline-none" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-slate-700">Short Bio <span className="text-red-500">*</span></label>
                    <textarea rows="2" value={speaker.short_description} onChange={(e) => handleSpeakerChange(index, "short_description", e.target.value)} required className="w-full p-2.5 bg-white border border-slate-200 rounded-lg outline-none"></textarea>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">LinkedIn URL</label>
                    <input type="url" value={speaker.linkedin} onChange={(e) => handleSpeakerChange(index, "linkedin", e.target.value)} className="w-full p-2.5 bg-white border border-slate-200 rounded-lg outline-none text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Twitter/X URL</label>
                    <input type="url" value={speaker.twitter} onChange={(e) => handleSpeakerChange(index, "twitter", e.target.value)} className="w-full p-2.5 bg-white border border-slate-200 rounded-lg outline-none text-sm" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4 mb-10">
          <button type="submit" disabled={isLoading} className="w-full md:w-auto bg-emerald-600 text-white font-bold py-3.5 px-8 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 disabled:opacity-70 flex items-center justify-center gap-2">
            {isLoading ? <><Loader2 className="w-5 h-5 animate-spin" /> Saving Event...</> : "Publish Event"}
          </button>
        </div>
      </form>
    </div>
  );
}