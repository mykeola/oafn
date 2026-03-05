"use client";
import { useState, useEffect } from "react";
import { Mail, Calendar, CheckCircle, Clock, Trash2 } from "lucide-react";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem("admin_token");

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/admin/messages`, {
          headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
          }
        });

        const data = await response.json();

        if (response.ok && data.success) {
          setMessages(data.data);
        } else {
          throw new Error(data.message || "Failed to fetch messages.");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      const token = localStorage.getItem("admin_token");
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/admin/messages/${id}/read`, {
        method: 'PATCH',
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      if (res.ok) {
        setMessages(messages.map(msg => msg.id === id ? { ...msg, status: 'read' } : msg));
      }
    } catch (err) {
      console.error("Failed to mark as read:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    try {
      const token = localStorage.getItem("admin_token");
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/admin/messages/${id}`, {
        method: 'DELETE',
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      if (res.ok) {
        setMessages(messages.filter(msg => msg.id !== id));
      }
    } catch (err) {
      console.error("Failed to delete message:", err);
    }
  };

  if (isLoading) return <div className="p-8 text-slate-500 flex items-center gap-2"><Clock className="animate-spin w-5 h-5" /> Loading messages...</div>;
  if (error) return <div className="p-8 text-red-500 bg-red-50 rounded-xl m-8 border border-red-100">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Support Messages</h1>
          <p className="text-slate-600 mt-1">Manage inquiries from the contact page.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {messages.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Mail className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <p>No messages found in the inbox.</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {messages.map((msg) => (
              <li key={msg.id} className="p-6 hover:bg-slate-50 transition-colors group">
                <div className="flex flex-col md:flex-row gap-4 justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-slate-900 text-lg">{msg.name}</h3>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${msg.status === 'unread' ? 'bg-orange-100 text-orange-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                        {msg.status === 'unread' ? 'Unread' : 'Read'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                      <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" /> {msg.email}</span>
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(msg.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                      {msg.message}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {msg.status === 'unread' && (
                      <button
                        onClick={() => handleMarkAsRead(msg.id)}
                        className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        title="Mark as Read"
                      >
                        <CheckCircle className="w-5 h-5" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(msg.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}