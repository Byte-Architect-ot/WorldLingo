import React from "react";
import { Link, useLocation } from "react-router";
import useAuthUser from "../hooks/useAuthUser.js";
import { Bell, LogOut, Settings, ChevronDown } from "lucide-react";
import ThemeSelector from "./ThemeSelector.jsx";
import useLogout from "../hooks/useLogout.js";

const Navbar = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const isChatPage = location.pathname?.startsWith("/chat");
  const { logoutMutation } = useLogout();

  return (
    <nav className="h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 sticky top-0 z-30">
      <div className="h-full px-6 flex items-center justify-between max-w-7xl mx-auto">
        {isChatPage && (
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="text-lg font-bold text-white">S</span>
            </div>
            <span className="font-bold text-lg text-slate-800 hidden sm:block">WordLingo</span>
          </Link>
        )}

        <div className={`flex items-center gap-3 ${!isChatPage ? 'ml-auto' : ''}`}>
          <Link to="/notifications" className="relative">
            <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-slate-100 transition-colors">
              <Bell className="w-5 h-5 text-slate-600" />
            </button>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </Link>

          <ThemeSelector />

          <div className="dropdown dropdown-end">
            <button tabIndex={0} className="flex items-center gap-2 h-10 pl-2 pr-3 rounded-xl hover:bg-slate-100 transition-colors">
              <div className="w-8 h-8 rounded-lg overflow-hidden ring-2 ring-slate-100">
                <img
                  src={authUser?.profilePic}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
            <ul tabIndex={0} className="dropdown-content mt-3 p-2 bg-white rounded-2xl w-56 border border-slate-200 shadow-xl">
              <li className="px-4 py-3 border-b border-slate-100">
                <p className="font-semibold text-slate-800 text-sm">{authUser?.fullName}</p>
                <p className="text-xs text-slate-500 mt-0.5">{authUser?.email}</p>
              </li>
              <li className="p-1">
                <button className="flex items-center gap-3 w-full px-3 py-2.5 hover:bg-slate-50 rounded-xl transition-colors text-slate-600">
                  <Settings className="w-4 h-4" />
                  <span className="text-sm">Settings</span>
                </button>
              </li>
              <li className="p-1">
                <button 
                  onClick={logoutMutation}
                  className="flex items-center gap-3 w-full px-3 py-2.5 hover:bg-red-50 rounded-xl transition-colors text-red-600"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Logout</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;