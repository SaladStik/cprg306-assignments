"use client";

import { useUserAuth } from "./_utils/auth-context";
import Link from "next/link";

export default function Page() {
  const { user, gitHubSignIn, firebaseSignOut } = useUserAuth();

  const handleSignIn = async () => {
    try {
      await gitHubSignIn();
    } catch (error) {
      console.error("Error signing in:", error);
    }
  };

  const handleSignOut = async () => {
    try {
      await firebaseSignOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-6">Shopping List</h1>
      
      {user ? (
        <div className="space-y-4">
          <p className="text-xl">
            Welcome, {user.displayName} ({user.email})
          </p>
          <div className="flex gap-4">
            <Link
              href="/week-10/shopping-list"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded"
            >
              Go to Shopping List
            </Link>
            <button
              onClick={handleSignOut}
              className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded"
            >
              Sign Out
            </button>
          </div>
        </div>
      ) : (
        <div>
          <p className="text-slate-400 mb-4">Please sign in to access your shopping list.</p>
          <button
            onClick={handleSignIn}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded"
          >
            Sign in with GitHub
          </button>
        </div>
      )}
    </main>
  );
}
