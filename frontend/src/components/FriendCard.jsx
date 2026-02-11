import React from "react";
import { Link } from "react-router";
import { MessageCircle, MapPin } from "lucide-react";
import { LANGUAGE_TO_FLAG } from "../constants/index.js";

const FriendCard = ({ friend }) => {
  return (
    <div className="group bg-white rounded-2xl p-5 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
      <div className="flex items-center gap-4 mb-4">
        <div className="relative">
          <div className="w-14 h-14 rounded-xl overflow-hidden ring-2 ring-slate-100 group-hover:ring-blue-100 transition-all">
            <img
              src={friend.profilePic}
              alt={friend.fullName}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
            {friend.fullName}
          </h3>
          {friend.location && (
            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3" />
              {friend.location}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-600 border border-blue-100">
          {getLanguageFlag(friend.nativeLanguage)}
          {friend.nativeLanguage}
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
          {getLanguageFlag(friend.learningLanguage)}
          {friend.learningLanguage}
        </span>
      </div>

      <Link 
        to={`/chat/${friend._id}`} 
        className="flex items-center justify-center gap-2 w-full h-10 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-medium transition-all shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/30"
      >
        <MessageCircle className="w-4 h-4" />
        Message
      </Link>
    </div>
  );
};

export default FriendCard;

export function getLanguageFlag(language) {
  if (!language) return null;

  const langLower = language.toLowerCase();
  const countryCode = LANGUAGE_TO_FLAG[langLower];

  if (countryCode) {
    return (
      <img
        src={`https://flagcdn.com/20x15/${countryCode}.png`}
        alt={`${langLower} flag`}
        className="w-5 h-4 rounded-sm object-cover"
      />
    );
  }
  return null;
}