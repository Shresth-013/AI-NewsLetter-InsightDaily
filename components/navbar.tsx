"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    router.push("/signin");
  };

  if (!user) {
    return null;
  }

  return (
     <header className="sticky top-0 z-50 border-b border-blue-100 bg-blue-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Brand */}
          <div className="flex flex-col leading-tight">
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold tracking-tight text-black">
                Insight
              </span>
              <span className="rounded bg-black px-1.5 py-0.5 text-sm font-semibold text-white">
                Daily
              </span>
            </div>
            <span className="mt-0.5 text-sm font-medium text-blue-700">
              Personalized AI newsletter
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <span className="hidden sm:block rounded-md bg-gradient-to-r from-blue-100 to-indigo-100 px-3 py-1 text-sm font-medium text-indigo-800">
  {user.email}
</span>


            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-white hover:text-red-600 hover:ring-2 hover:ring-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}