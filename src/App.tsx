import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { Dashboard } from "./components/Dashboard";
import { ProfileSetup } from "./components/ProfileSetup";
import { AdminPanel } from "./components/AdminPanel";
import { LanguageProvider } from "./contexts/LanguageContext";

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 to-emerald-100">
        <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm h-16 flex justify-between items-center border-b border-green-200 shadow-sm px-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">🌱</span>
            </div>
            <h2 className="text-xl font-bold text-green-800">KrishiRakshak</h2>
          </div>
          <Authenticated>
            <SignOutButton />
          </Authenticated>
        </header>
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-6xl mx-auto">
            <Content />
          </div>
        </main>
        <Toaster />
      </div>
    </LanguageProvider>
  );
}

function Content() {
  const currentProfile = useQuery(api.profiles.getCurrentProfile);

  if (currentProfile === undefined) {
    return (
      <div className="flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <Unauthenticated>
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-green-800 mb-4">
            KrishiRakshak
          </h1>
          <p className="text-xl text-green-600 mb-2">
            AI-Powered Crop Disease Detection
          </p>
          <p className="text-lg text-gray-600">
            Upload crop images and get instant disease diagnosis with treatment recommendations
          </p>
        </div>
        <div className="max-w-md mx-auto">
          <SignInForm />
        </div>
      </Unauthenticated>

      <Authenticated>
        {!currentProfile?.profile ? (
          <ProfileSetup />
        ) : currentProfile.profile.role === "admin" ? (
          <AdminPanel />
        ) : (
          <Dashboard />
        )}
      </Authenticated>
    </div>
  );
}
