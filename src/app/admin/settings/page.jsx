"use client";
import { useState } from "react";
import { Settings, UserPlus, ShieldPlus, AlertCircle, CheckCircle } from "lucide-react";

export default function AdminSettingsPage() {
    const [formData, setFormData] = useState({ name: "", email: "", password: "" });
    const [status, setStatus] = useState({ loading: false, error: null, success: null });

    const handleCreateAdmin = async (e) => {
        e.preventDefault();
        setStatus({ loading: true, error: null, success: null });

        try {
            const token = localStorage.getItem("admin_token");
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/admin/add-admin`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Failed to create admin");

            setStatus({ loading: false, error: null, success: "New admin successfully added!" });
            setFormData({ name: "", email: "", password: "" });
        } catch (err) {
            setStatus({ loading: false, error: err.message, success: null });
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 border-b pb-4">Platform Settings</h1>
                <p className="text-slate-500 mt-2">Manage backend configurations and administrative access.</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                        <ShieldPlus className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">Add New Administrator</h2>
                        <p className="text-sm text-slate-500">Create a sub-admin account to help manage OAFN.</p>
                    </div>
                </div>

                <div className="p-6">
                    {status.error && (
                        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-2 border border-red-100 text-sm font-medium">
                            <AlertCircle className="w-5 h-5 shrink-0" /> {status.error}
                        </div>
                    )}
                    {status.success && (
                        <div className="mb-6 p-4 bg-emerald-50 text-emerald-700 rounded-xl flex items-center gap-2 border border-emerald-100 text-sm font-medium">
                            <CheckCircle className="w-5 h-5 shrink-0" /> {status.success}
                        </div>
                    )}

                    <form onSubmit={handleCreateAdmin} className="space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                                placeholder="Admin Name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                                placeholder="admin@oafn.org"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Secure Password</label>
                            <input
                                type="password"
                                required
                                minLength={8}
                                value={formData.password}
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                                placeholder="Minimum 8 characters"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status.loading}
                            className="mt-6 flex items-center gap-2 bg-slate-900 text-white font-bold px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50"
                        >
                            <UserPlus className="w-4 h-4" />
                            {status.loading ? "Creating..." : "Create Admin Account"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
