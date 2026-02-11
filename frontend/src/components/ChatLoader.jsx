import React from "react";
import { MessageCircle } from "lucide-react";

const ChatLoader = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-slate-50">
      <div className="relative">
        <div className="w-20 h-20 rounded-2xl bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
          <MessageCircle className="w-10 h-10 text-white" />
        </div>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
      <p className="mt-8 text-slate-500 font-medium">Connecting to chat...</p>
    </div>
  );
};

export default ChatLoader;