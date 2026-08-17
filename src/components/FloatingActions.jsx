import { useState } from "react";

const FloatingActions = ({ userProfilePic, onTerminalClick, onChatClick }) => {
  // Default icon if no user picture is provided
  const defaultProfile = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

  return (
    <div className="relative">
      {/* 1. PROFILE BUTTON (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-[9999] group">
        <div className="w-14 h-14 rounded-full border-2 border-white shadow-lg overflow-hidden cursor-pointer transition-transform hover:scale-110 active:scale-95 bg-blue-500">
          <img 
            src={userProfilePic || defaultProfile} 
            alt="Profile" 
            className="w-full h-full object-cover"
          />
        </div>
        {/* Tooltip */}
        <span className="absolute left-16 top-4 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          User Settings
        </span>
      </div>

      {/* 2. TERMINAL BUTTON (Bottom Right - Top) */}
      <div 
        onClick={onTerminalClick}
        className="fixed bottom-28 right-6 z-[9999] group cursor-pointer"
      >
        <div className="w-14 h-14 bg-[#1a1a1a] rounded-full border-2 border-white flex items-center justify-center shadow-xl transition-transform hover:scale-110">
          <span className="text-white font-mono font-bold text-xl">$_</span>
        </div>
        <span className="absolute right-16 top-4 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
          Terminal
        </span>
      </div>

      {/* 3. CHATBOT BUTTON (Bottom Right - Bottom) */}
      <div 
        onClick={onChatClick}
        className="fixed bottom-6 right-6 z-[9999] group cursor-pointer"
      >
        <div className="w-16 h-16 transition-transform hover:scale-110">
          <img 
            src="/path-to-your-bot-icon.png" // Replace with your bot image path
            alt="Assistant" 
            className="w-full h-full object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
};

export default FloatingActions;