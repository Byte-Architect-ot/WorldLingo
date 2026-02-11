import React from "react";
import { Users, ArrowDown } from "lucide-react";

const NoFriendsFound = () => {
  return (
    <div className="bg-white rounded-2xl p-12 text-center border border-slate-100 shadow-sm">
      <div className="relative inline-block mb-6">
        <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center">
          <Users className="w-10 h-10 text-blue-500" />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-slate-800 mb-2">
        No Friends Yet
      </h3>
      <p className="text-slate-500 max-w-sm mx-auto mb-6">
        Start connecting with language partners below to begin your learning journey.
      </p>
      <div className="flex items-center justify-center gap-2 text-sm text-blue-500 animate-bounce">
        <ArrowDown className="w-4 h-4" />
        <span className="font-medium">Scroll to discover partners</span>
      </div>
    </div>
  );
};

export default NoFriendsFound;