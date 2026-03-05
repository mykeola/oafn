"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, Calendar, Users, MessageSquare,
  Settings, LogOut, Menu, X, Leaf
} from "lucide-react";
import Image from "next/image";

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleAdminLogout = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      if (token) {
        await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/admin/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });
      }
    } catch (e) {
      console.error("Logout failed:", e);
    } finally {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      window.location.href = '/admin/login'; // Force a full navigation to clear memory state
    }
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin" },
    { name: "Events", icon: Calendar, path: "/admin/events" },
    { name: "Members Directory", icon: Users, path: "/admin/members" },
    { name: "Messages", icon: MessageSquare, path: "/admin/messages" },
    { name: "Settings", icon: Settings, path: "/admin/settings" },
  ];

  const [adminUser, setAdminUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedUser = localStorage.getItem('admin_user');
    if (storedUser) {
      setAdminUser(JSON.parse(storedUser));
    }
  }, []);

  const getFirstName = (fullName) => {
    if (!fullName) return 'Admin';
    return fullName.split(' ')[0];
  };

  const getInitial = (fullName) => {
    if (!fullName) return 'A';
    return fullName.charAt(0).toUpperCase();
  };

  const firstName = mounted ? getFirstName(adminUser?.name) : 'Admin';
  const initial = mounted ? getInitial(adminUser?.name) : 'A';

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-emerald-950 text-emerald-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="h-full flex flex-col">
          {/* Admin Brand */}
          <div className="h-16 flex items-center px-6 border-b border-emerald-900/50">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-green-600 rounded-lg flex items-center justify-center">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1 shadow-inner shrink-0 overflow-hidden">
                              <Image
                                src="/oafn-logo.png"
                                alt="OAFN Logo"
                                width={40}
                                height={40}
                                className="object-contain w-full h-full"
                                priority
                              />
                            </div>
              </div>
              <span className="text-white font-bold text-lg tracking-tight">OAFN Admin</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/20"
                    : "text-emerald-100/70 hover:bg-emerald-900 hover:text-white"
                    }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-emerald-900/50">
            <button onClick={handleAdminLogout} className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-emerald-100/70 hover:bg-red-500/10 hover:text-red-400 transition-colors">
              <LogOut className="w-5 h-5" />
              <span className="font-medium text-sm">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-30">
          <button
            className="md:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-4 ml-auto">
            <div className="text-sm text-slate-600 hidden sm:block">
              Welcome back, <span className="font-semibold text-slate-900">{firstName}</span>
            </div>
            <div className="w-9 h-9 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold border border-emerald-200">
              {initial}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}