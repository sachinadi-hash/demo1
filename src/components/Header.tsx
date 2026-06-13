import { motion } from "motion/react";
import { LogOut, KeyRound } from "lucide-react";
import { GoogleUserProfile } from "../types";

interface HeaderProps {
  user: GoogleUserProfile;
  onLogoutClick: () => void;
}

export default function Header({ user, onLogoutClick }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 h-16 w-full bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between shadow-sm z-30"
      id="app-header"
    >
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Left Side: Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#4285F4] rounded-md flex items-center justify-center text-white font-bold text-sm tracking-widest shadow-sm">
            F
          </div>
          <span className="font-display font-semibold text-base md:text-lg tracking-tight text-slate-800 sm:inline-block">
            Firebase Google Auth Demo
          </span>
        </div>

        {/* Right Side: Profile Info + Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-3">
            <span id="header-user-name" className="hidden md:inline text-sm font-medium text-slate-600">
              {user.displayName}
            </span>
            <img
              id="header-user-avatar"
              referrerPolicy="no-referrer"
              src={user.photoURL || "/default-avatar.png"}
              alt={user.displayName || "Google User"}
              className="w-10 h-10 rounded-full border-2 border-[#4285F4] shadow-sm object-cover"
              onError={(e) => {
                const imgEl = e.currentTarget;
                imgEl.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || "G")}&background=4285F4&color=fff&size=80`;
              }}
            />
          </div>

          {/* Logout Button */}
          <button
            id="header-logout-btn"
            onClick={onLogoutClick}
            className="px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 shadow-sm active:bg-slate-100 transition-all cursor-pointer font-sans"
          >
            Logout
          </button>
        </div>
      </div>
    </motion.header>
  );
}
