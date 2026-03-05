"use client";
import { useState, useEffect } from "react";
import { Users, UserX, UserCheck, Trash2, Search, Mail, Loader2 } from "lucide-react";

export default function MembersDashboard() {
    const [members, setMembers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");

    const fetchMembers = async () => {
        setIsLoading(true);
        try {
            const token = localStorage.getItem("admin_token");
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/admin/members`, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                }
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setMembers(data.data);
            } else {
                throw new Error(data.message || "Failed to fetch members.");
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    const handleToggleStatus = async (id, currentStatus) => {
        const action = currentStatus ? "suspend" : "activate";
        if (!confirm(`Are you sure you want to ${action} this member?`)) return;

        try {
            const token = localStorage.getItem("admin_token");
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/admin/members/${id}/toggle-status`, {
                method: 'PATCH',
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                }
            });
            if (res.ok) {
                setMembers(members.map(member =>
                    member.id === id ? { ...member, is_active: !currentStatus } : member
                ));
            }
        } catch (err) {
            console.error("Failed to toggle status:", err);
            alert("Failed to update status. Please try again.");
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("CRITICAL WARNING: Are you sure you want to permanently delete this member? This action cannot be undone.")) return;

        try {
            const token = localStorage.getItem("admin_token");
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/admin/members/${id}`, {
                method: 'DELETE',
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                }
            });
            if (res.ok) {
                setMembers(members.filter(member => member.id !== id));
            }
        } catch (err) {
            console.error("Failed to delete member:", err);
            alert("Failed to delete member. Please try again.");
        }
    };

    const filteredMembers = members.filter(member =>
        member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Members Directory</h1>
                    <p className="text-slate-600 mt-1">Manage platform users, farmers, and their access.</p>
                </div>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search members..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 min-w-[300px]"
                    />
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                {isLoading ? (
                    <div className="p-12 text-center text-slate-500 flex flex-col items-center">
                        <Loader2 className="w-8 h-8 animate-spin text-emerald-500 mb-4" />
                        <p>Loading members directory...</p>
                    </div>
                ) : error ? (
                    <div className="p-12 text-center text-red-500">
                        <p>{error}</p>
                    </div>
                ) : filteredMembers.length === 0 ? (
                    <div className="p-12 text-center text-slate-500">
                        <Users className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                        <p>No members found matching your search.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm">
                                    <th className="p-4 font-semibold">Member</th>
                                    <th className="p-4 font-semibold">Contact</th>
                                    <th className="p-4 font-semibold">Role</th>
                                    <th className="p-4 font-semibold">Status</th>
                                    <th className="p-4 font-semibold">Joined</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredMembers.map((member) => (
                                    <tr key={member.id} className="hover:bg-slate-50 transition-colors group">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold shrink-0">
                                                    {member.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900">{member.name}</p>
                                                    <p className="text-xs text-slate-500">ID: #{member.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2 text-slate-600 text-sm">
                                                <Mail className="w-4 h-4 text-slate-400" />
                                                {member.email}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg uppercase tracking-wider">
                                                {member.role}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            {member.is_active ? (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span> Active
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"></span> Suspended
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4 text-sm text-slate-500">
                                            {new Date(member.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => handleToggleStatus(member.id, member.is_active)}
                                                    className={`p-2 rounded-lg transition-colors ${member.is_active
                                                            ? 'text-orange-600 hover:bg-orange-50'
                                                            : 'text-emerald-600 hover:bg-emerald-50'
                                                        }`}
                                                    title={member.is_active ? "Suspend Member" : "Activate Member"}
                                                >
                                                    {member.is_active ? <UserX className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(member.id)}
                                                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Delete Member"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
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