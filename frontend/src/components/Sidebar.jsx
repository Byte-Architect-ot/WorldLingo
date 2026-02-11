import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import useAuthUser from "../hooks/useAuthUser";
import { Bell, Home, Menu, X, Settings, HelpCircle, LogOut } from "lucide-react";
import useLogout from "../hooks/useLogout";

const Sidebar = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const currentPath = location.pathname;
  const [isOpen, setIsOpen] = useState(false);
  const { logoutMutation } = useLogout();

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/notifications", label: "Notifications", icon: Bell, badge: 3 },
  ];

  const NavLinks = () => (
    <div className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentPath === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              isActive
                ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Icon className="w-5 h-5" />
            {item.label}
            {item.badge && (
              <span className={`ml-auto px-2 py-0.5 text-xs rounded-full font-semibold ${
                isActive ? 'bg-white/20 text-white' : 'bg-red-100 text-red-600'
              }`}>
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );

  const UserInfo = () => (
    <div className="p-4">
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-4 border border-slate-200">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 rounded-xl overflow-hidden ring-2 ring-white shadow">
              <img
                src={authUser?.profilePic}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-slate-800 truncate">
              {authUser?.fullName}
            </p>
            <p className="text-xs text-emerald-600 font-medium">Online</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 bg-white border-r border-slate-200 flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-slate-100">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <span className="text-lg font-bold text-white">S</span>
            </div>
            <span className="text-xl font-bold text-slate-800">WordLingo</span>
          </Link>
        </div>

        <nav className="flex-1 p-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-4">
            Menu
          </p>
          <NavLinks />

          <div className="mt-8">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-4">
              Support
            </p>
            <div className="space-y-1">
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-all">
                <Settings className="w-5 h-5" />
                Settings
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-all">
                <HelpCircle className="w-5 h-5" />
                Help Center
              </a>
            </div>
          </div>
        </nav>

        <UserInfo />
      </aside>

      {/* Mobile Menu Button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-lg"
        onClick={() => setIsOpen(true)}
      >
        <Menu className="w-5 h-5 text-slate-600" />
      </button>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <aside className="fixed left-0 top-0 h-full w-80 bg-white border-r border-slate-200 flex flex-col z-50 animate-slideIn shadow-2xl">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center">
                  <span className="text-lg font-bold text-white">S</span>
                </div>
                <span className="text-xl font-bold text-slate-800">WordLingo</span>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <nav className="flex-1 p-4 overflow-y-auto">
              <NavLinks />
            </nav>

            <UserInfo />
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;