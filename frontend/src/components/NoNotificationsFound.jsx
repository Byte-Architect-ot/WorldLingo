import React from "react";
import { Bell } from "lucide-react";

const NoNotificationsFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fadeIn">
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center">
          <Bell className="w-10 h-10 text-slate-400" />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-slate-800 mb-2">
        All Caught Up
      </h3>
      <p className="text-slate-500 max-w-sm">
        You have no new notifications. When someone sends you a friend request, it will appear here.
      </p>
    </div>
  );
};

export default NoNotificationsFound;