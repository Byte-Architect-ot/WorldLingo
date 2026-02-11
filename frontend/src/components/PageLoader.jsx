import React from "react";
import { useThemeStore } from "../store/useThemeStore.js";

const PageLoader = () => {
  const { theme } = useThemeStore();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-slate-50"
      data-theme={theme}
    >
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/30 animate-pulse">
          <span className="text-2xl font-bold text-white">S</span>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-1">
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
};

export default PageLoader;