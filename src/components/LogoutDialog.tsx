import { motion, AnimatePresence } from "motion/react";
import { LogOut, X } from "lucide-react";

interface LogoutDialogProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function LogoutDialog({ isOpen, onCancel, onConfirm }: LogoutDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onCancel}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-xl border border-slate-100 z-10"
            id="logout-dialog-box"
          >
            {/* Header / Close button */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-2 text-rose-600">
                <LogOut className="h-5 w-5 animate-pulse" />
                <h3 className="font-display font-semibold text-lg text-slate-800">Confirm Sign Out</h3>
              </div>
              <button
                onClick={onCancel}
                className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-50"
                aria-label="Close dialog"
                id="close-logout-modal-btn"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="space-y-3 mb-6">
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                Are you sure you want to log out?
              </p>
              <p className="text-xs text-slate-400">
                You will need to select your account again to sign back in.
              </p>
            </div>

            {/* Actions Footer */}
            <div className="flex items-center justify-end gap-3">
              <button
                id="cancel-logout-btn"
                onClick={onCancel}
                className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer font-sans"
              >
                Cancel
              </button>
              <button
                id="confirm-logout-btn"
                onClick={onConfirm}
                className="px-4 py-2 text-sm font-medium text-white bg-rose-600 hover:bg-rose-700 active:bg-rose-800 rounded-xl transition-all font-sans cursor-pointer flex items-center gap-1.5 shadow-sm shadow-rose-100"
              >
                Logout
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
