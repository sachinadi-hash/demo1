import { motion } from "motion/react";
import { LogIn, ShieldCheck, RefreshCw, Zap } from "lucide-react";

interface LoginScreenProps {
  onLoginClick: () => void;
  isLoading: boolean;
}

export default function LoginScreen({ onLoginClick, isLoading }: LoginScreenProps) {
  return (
    <div className="w-full flex flex-col items-center justify-center py-10 px-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md bg-white border border-slate-100/80 rounded-3xl shadow-xl shadow-slate-100/50 p-8 md:p-10 text-center"
        id="login-card"
      >
        {/* Brand Banner */}
        <div className="flex justify-center mb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-lg shadow-blue-100 text-white">
            <LogIn className="h-7 w-7" />
          </div>
        </div>

        {/* Header Text */}
        <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-800 tracking-tight mb-2">
          Firebase Auth Demo
        </h2>
        <p className="text-slate-500 font-sans text-sm md:text-base leading-relaxed mb-8">
          Secure, seamless access powered by Firebase and Google Sign-In. Experience single-click modern identification.
        </p>

        {/* Feature Highlights */}
        <div className="space-y-4 mb-8 text-left bg-slate-50 p-5 rounded-2xl border border-slate-100">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 text-blue-600 p-1.5 rounded-lg shrink-0 mt-0.5">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <p className="font-sans font-semibold text-xs md:text-sm text-slate-700 leading-tight">
                Forced Account Chooser
              </p>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                Prevents automatic logins. You can choose any account on alternate sign-ins.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-indigo-100 text-indigo-600 p-1.5 rounded-lg shrink-0 mt-0.5">
              <RefreshCw className="h-4 w-4 animate-spin-slow" />
            </div>
            <div>
              <p className="font-sans font-semibold text-xs md:text-sm text-slate-700 leading-tight">
                Authentic State Handling
              </p>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                Dynamic view state updates automatically using standard <span className="font-mono">onAuthStateChanged()</span> hooks.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-emerald-100 text-emerald-600 p-1.5 rounded-lg shrink-0 mt-0.5">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <p className="font-sans font-semibold text-xs md:text-sm text-slate-700 leading-tight">
                Responsive Header
              </p>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                Pristine layout adapts safely to mobile viewports, keeping controls accessible.
              </p>
            </div>
          </div>
        </div>

        {/* Google Sign-In Button */}
        <button
          id="google-signin-btn"
          disabled={isLoading}
          onClick={onLoginClick}
          className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-slate-700 font-sans font-medium text-sm md:text-base border border-slate-200 hover:border-slate-300 py-3 px-4 rounded-xl shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
        >
          {isLoading ? (
            <div className="h-5 w-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              {/* Google G Logo Custom SVG */}
              <svg className="h-5 w-5 shrink-0 group-hover:scale-105 transition-transform" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
              </svg>
              <span>Sign in with Google</span>
            </>
          )}
        </button>

        {/* Info label about prompt: select_account */}
        <p className="text-[11px] text-slate-400 mt-4 leading-normal font-sans italic">
          Google account chooser is forced. You can select another account every time.
        </p>
      </motion.div>
    </div>
  );
}
