import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { motion } from "motion/react";
import { ShieldCheck, AlertCircle, Sparkles, Mail, Copy, Check, ExternalLink } from "lucide-react";
import { auth, googleAuthProvider, firebaseConfig } from "./firebase";
import { GoogleUserProfile } from "./types";

// Import custom styled components
import Header from "./components/Header";
import LoginScreen from "./components/LoginScreen";
import LogoutDialog from "./components/LogoutDialog";

export default function App() {
  const [user, setUser] = useState<GoogleUserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);

  // Logout Dialog Visibility State
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  // Listen to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        if (firebaseUser) {
          setUser({
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName,
            email: firebaseUser.email,
            photoURL: firebaseUser.photoURL,
          });
        } else {
          setUser(null);
        }
        setIsLoading(false);
      },
      (error) => {
        console.error("onAuthStateChanged error:", error);
        setAuthError(`Auth state listener error: ${error.message}`);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Handle click on Sign in with Google
  const handleSignInClick = async () => {
    setIsLoading(true);
    setAuthError(null);

    try {
      // Force account chooser every single time (configured on googleAuthProvider custom parameters setup)
      const result = await signInWithPopup(auth, googleAuthProvider);
      if (result.user) {
        setUser({
          uid: result.user.uid,
          displayName: result.user.displayName,
          email: result.user.email,
          photoURL: result.user.photoURL,
        });
      }
    } catch (error: any) {
      console.error("Firebase Google sign-in failed:", error);
      
      // If the user closed the login popup, we shouldn't show a fatal diagnostic banner
      if (error.code === "auth/popup-closed-by-user" || error.code === "auth/cancelled-popup-request") {
        return;
      }
      
      // Formulate a descriptive error containing instructions or other details
      setAuthError(error.code || error.message || "An unknown authentication error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyDomain = () => {
    navigator.clipboard.writeText(window.location.hostname);
    setCopiedDomain(true);
    setTimeout(() => setCopiedDomain(false), 2000);
  };

  // Trigger Logout Dialog
  const handleLogoutClick = () => {
    setIsLogoutDialogOpen(true);
  };

  // Perform actual sign-out
  const handleConfirmLogout = async () => {
    setIsLogoutDialogOpen(false);
    setIsLoading(true);
    
    try {
      await signOut(auth);
      setUser(null);
    } catch (error: any) {
      console.error("Logout error:", error);
      setAuthError(`Sign out failed: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans animate-fade-in" id="app-root-container">
      {/* Top Header visible ONLY when logged in */}
      {user && (
        <Header
          user={user}
          onLogoutClick={handleLogoutClick}
        />
      )}

      {/* Main Content Stage */}
      <main className="flex-1 flex flex-col justify-center items-center max-w-7xl w-full mx-auto px-4 py-8">
        {/* Error notification banner if any */}
        {authError && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl p-6 mb-8 bg-white border border-rose-200 rounded-2xl shadow-lg shadow-rose-100/30 font-sans"
            id="error-banner"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-rose-50 text-rose-600 rounded-xl border border-rose-100 shrink-0">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                {authError.includes("unauthorized-domain") || authError.includes("auth/unauthorized-domain") ? (
                  <div>
                    <h3 className="font-semibold text-rose-900 text-base leading-snug">
                      Authorized Domain Setup Required
                    </h3>
                    <p className="text-slate-600 text-xs md:text-sm mt-1.5 leading-relaxed">
                      Firebase Authentication restricts Google Sign-In to whitelisted domains to prevent unauthorized access. You must add the current hosting domain to your Firebase Console.
                    </p>

                    {/* Step-by-step interactive instructions */}
                    <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200/60 text-xs space-y-3.5">
                      <div>
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] mr-1.5">1</span>
                        <span className="font-semibold text-slate-700">Copy the current preview domain:</span>
                        <div className="mt-2 flex items-center justify-between gap-2 p-2 px-3 bg-white border border-slate-200 rounded-lg font-mono text-xs text-slate-800 break-all select-all">
                          <span>{window.location.hostname}</span>
                          <button
                            onClick={handleCopyDomain}
                            className="shrink-0 flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded transition-all text-[11px] font-sans font-medium cursor-pointer"
                          >
                            {copiedDomain ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-600" />
                                <span className="text-emerald-700">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div>
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] mr-1.5">2</span>
                        <span className="font-semibold text-slate-700">Add to your Firebase Project Settings:</span>
                        <p className="text-slate-500 mt-1 pl-6 leading-relaxed">
                          Go to the <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-0.5 font-medium">Firebase Console <ExternalLink className="h-3 w-3" /></a> &gt; Click your project <span className="font-mono text-slate-700 font-medium">&quot;{firebaseConfig.projectId}&quot;</span> &gt; Go to <strong>Authentication</strong> &gt; Select the <strong>Settings</strong> tab &gt; Under <strong>Authorized domains</strong>, click <strong>&quot;Add domain&quot;</strong> and paste the copied address.
                        </p>
                      </div>

                      <div className="pt-1.5">
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] mr-1.5">3</span>
                        <span className="font-semibold text-slate-700">Re-attempt Sign-In:</span>
                        <p className="text-slate-500 mt-1 pl-6 leading-relaxed">
                          Once updated, dismiss this diagnostic screen below and click <strong>&quot;Sign In with Google&quot;</strong> again.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h3 className="font-semibold text-rose-900 text-base leading-snug">
                      Authentication Notice
                    </h3>
                    <p className="text-slate-600 text-xs md:text-sm mt-1">
                      {authError}
                    </p>
                  </div>
                )}

                <div className="mt-4 flex justify-end gap-2.5">
                  <button 
                    onClick={() => setAuthError(null)}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    Dismiss Resolution Screen
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Dynamic Views depending on Authentication State */}
        <div className="w-full flex justify-center">
          {isLoading ? (
            /* Universal Loader */
            <div className="flex flex-col items-center gap-3 py-16" id="loading-spinner-stage">
              <div className="h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-medium text-slate-500 font-sans">Checking authorization state...</p>
            </div>
          ) : !user ? (
            /* Logged Out view: Centered Login screen */
            <LoginScreen
              onLoginClick={handleSignInClick}
              isLoading={isLoading}
            />
          ) : (
            /* Logged In view: Professional Polish Layout */
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-4xl mx-auto"
              id="dashboard-user-card"
            >
              {/* Profile Greeting Section */}
              <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      referrerPolicy="no-referrer"
                      src={user.photoURL || "/default-avatar.png"}
                      alt={user.displayName || "Google User"}
                      className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover border-2 border-[#4285F4] shadow-sm"
                      id="dashboard-user-avatar"
                      onError={(e) => {
                        const imgEl = e.currentTarget;
                        imgEl.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || "G")}&background=4285F4&color=fff&size=100`;
                      }}
                    />
                    <span className="absolute bottom-0 right-0 h-4 w-4 bg-emerald-500 rounded-full border-2 border-white" />
                  </div>
                  <div>
                    <h2 id="dashboard-user-display-name" className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight leading-tight">
                      Welcome back, {user.displayName || "User"}!
                    </h2>
                    <p id="dashboard-user-email" className="text-sm text-slate-500 font-sans mt-0.5">
                      {user.email || "Securely authenticated session active"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <span className="px-3 py-1 font-sans font-semibold text-xs rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm inline-flex items-center gap-1.5 self-start">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    Live Connection Active
                  </span>
                </div>
              </div>

              {/* Professional Polish Grid Panels */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Panel 1: Auth Provider */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="text-[#4285F4] mb-4">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-1">Auth Provider</h3>
                    <p className="text-sm text-slate-500">Google Identity Platform</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-50 text-[10px] font-mono text-slate-400">
                    PROVIDER ID: google.com
                  </div>
                </div>

                {/* Panel 2: Session Duration */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="text-[#4285F4] mb-4">
                      <Sparkles className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-1">Session Level</h3>
                    <p className="text-sm text-slate-500">Fully Certified Authorization</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-50 text-[10px] font-mono text-slate-400">
                    STATUS: ACTIVE_OK
                  </div>
                </div>

                {/* Panel 3: Profile Info */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="text-[#4285F4] mb-4">
                      <Mail className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-1">Profile Email</h3>
                    <p className="text-sm text-slate-500 truncate" title={user.email || ""}>
                      {user.email || "Not Provided"}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-50 text-[10px] font-mono text-slate-400 truncate">
                    UID: {user.uid}
                  </div>
                </div>
              </div>

              {/* Account Selection Banner */}
              <div className="mt-8 bg-[#4285F4]/5 border border-[#4285F4]/20 rounded-2xl p-6 md:p-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                    <svg className="w-6 h-6 text-[#4285F4]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.928 4.176-1.288 1.288-3.312 2.688-7.16 2.688-6.192 0-11.088-5.024-11.088-11.232s4.896-11.232 11.088-11.232c3.344 0 5.856 1.32 7.712 3.104l2.304-2.304c-2.096-2.008-4.816-3.528-10.016-3.528-9.352 0-17 7.648-17 17s7.648 17 17 17c5.056 0 8.872-1.656 11.904-4.816 3.12-3.12 4.112-7.536 4.112-11.136 0-.696-.048-1.368-.144-2.016h-15.872z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#4285F4] uppercase tracking-wider">Account Selection Mode Enabled</p>
                    <p className="text-slate-600 text-xs md:text-sm mt-0.5">
                      Automatic re-authentication is disabled. You are guaranteed a fresh Google Picker prompt on subsequent sign-in sessions if you sign out.
                    </p>
                  </div>
                </div>
              </div>

              {/* Prompt Sign-Out Auxiliary bottom footer button */}
              <div className="mt-6 flex justify-end">
                <button
                  id="dashboard-inline-logout-btn"
                  onClick={handleLogoutClick}
                  className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all cursor-pointer font-sans"
                >
                  Prompt Sign Out Dialog
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Confirmation Logout Dialog Element */}
      <LogoutDialog
        isOpen={isLogoutDialogOpen}
        onCancel={() => setIsLogoutDialogOpen(false)}
        onConfirm={handleConfirmLogout}
      />

      {/* Decorative Brand Footer */}
      <footer className="py-6 text-center text-[11px] text-slate-400 border-t border-slate-100/60 font-sans" id="brand-footer">
        Firebase Google Auth Platform • Connected to live config ID: &quot;{firebaseConfig.projectId}&quot;
      </footer>
    </div>
  );
}
