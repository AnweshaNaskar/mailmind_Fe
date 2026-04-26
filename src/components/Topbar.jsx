import { Bell } from "lucide-react";

export default function TopBar({ user }) {
  return (
    <div className="sticky top-0 z-50 w-full">
      <div className="mx-auto max-w-6xl px-6 py-3">
        
        {/* Glass container */}
        <div className="flex items-center justify-between px-4 py-2 rounded-2xl bg-white/50 backdrop-blur-md border border-white/40 shadow-sm">
          
          {/* Left - Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center font-bold">
              M
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-gray-900">MailMind</p>
              <p className="text-xs text-gray-500">Dashboard</p>
            </div>
          </div>

          {/* Right - User section */}
          <div className="flex items-center gap-4">

            {/* Notification icon */}
            <button className="relative p-2 rounded-full hover:bg-white/60 transition">
              <Bell size={18} className="text-gray-700" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* User card */}
            <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/60 border border-white/40">
              
              {/* Avatar */}
              <div className="relative">
                <img
                  src={user?.avatar || "https://i.pravatar.cc/100"}
                  alt="avatar"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
              </div>

              {/* User info */}
              <div className="leading-tight">
                <p className="text-sm font-medium text-gray-900">
                  {user?.name || "Guest User"}
                </p>
                <p className="text-xs text-gray-500">
                  {user?.email || "guest@mail.com"}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}