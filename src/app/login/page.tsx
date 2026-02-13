"use client";

// import { supabase } from "@/lib/supabaseClient";
import { supabase } from "@/lib/supabaseClient";
export default function LoginPage() {
  const handleLogin = async () => {
 await supabase.auth.signInWithOAuth({
  provider: "google",
  options: {
    redirectTo: "https://bookmarkk-teja595s-projects.vercel.app/bookmarks",
  },
});

  };

  return (
    <div className="flex h-screen items-center justify-center">
      <button
        onClick={handleLogin}
        className="px-6 py-3 bg-black text-white rounded"
      >
        Sign in with Google
      </button>
    </div>
  );
}
