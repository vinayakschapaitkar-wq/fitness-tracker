import { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { IPhoneFrame } from "./components/iphone-frame";
import { MobileDashboard } from "./components/mobile-dashboard";
import { ActivityHub } from "./components/activity-hub";
import { Progress } from "./components/progress";
import { Reminders } from "./components/reminders";
import { LoginOnboarding } from "./components/login-onboarding";
import { AdminDashboard } from "./components/admin-dashboard";
import { UserProfile } from "./components/user-profile";
import { UserStorage } from "./utils/user-storage";
import { 
  Home, 
  Sparkles, 
  TrendingUp, 
  Bell,
  Settings,
  User
} from "lucide-react";

const navigation = [
  { name: "Steps", icon: Home, id: "home", color: "text-purple-600" },
  { name: "Activity", icon: Sparkles, id: "activity", color: "text-pink-600" },
  { name: "Progress", icon: TrendingUp, id: "progress", color: "text-purple-600" },
  { name: "Reminders", icon: Bell, id: "reminders", color: "text-pink-600" }
];

function FitnessApp({ userDetails, onLogout }: { userDetails: any; onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState("home");
  const [showProfile, setShowProfile] = useState(false);

  if (showProfile) {
    return <UserProfile onBack={() => setShowProfile(false)} />;
  }

  const renderActiveComponent = () => {
    switch (activeTab) {
      case "home":
        return <MobileDashboard />;
      case "activity":
        return <ActivityHub />;
      case "progress":
        return <Progress />;
      case "reminders":
        return <Reminders />;
      default:
        return <MobileDashboard />;
    }
  };

  return (
    <div className="h-full bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex flex-col">
      {/* Mobile Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-lg border-b border-pink-200 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 via-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white text-lg">👟</span>
            </div>
            <div>
              <h1 className="font-bold text-lg bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                FitLife
              </h1>
              <p className="text-xs text-gray-500">Step into wellness</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="text-gray-500 hover:text-purple-600"
              title="Logout"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <button
              onClick={() => setShowProfile(true)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                <span className="text-sm">👟</span>
              </div>
              <span className="text-sm font-medium text-gray-700">{userDetails?.name?.split(' ')[0] || 'User'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-6">
        {renderActiveComponent()}
      </main>

      {/* Bottom Navigation */}
      <div className="bg-white/90 backdrop-blur-lg border-t border-pink-200 shadow-lg">
        <div className="flex items-center justify-around py-2">
          {navigation.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                className={`flex flex-col items-center gap-1 h-16 px-3 transition-all ${
                  isActive 
                    ? 'text-purple-600 bg-purple-50' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab(item.id)}
              >
                <div className={`p-1 rounded-lg ${isActive ? 'bg-gradient-to-br from-pink-100 to-purple-100' : ''}`}>
                  <IconComponent className={`w-5 h-5 ${isActive ? 'text-purple-600' : ''}`} />
                </div>
                <span className="text-xs">{item.name}</span>
                {isActive && (
                  <div className="w-1 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"></div>
                )}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [userDetails, setUserDetails] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  // Check for existing user session on mount
  useEffect(() => {
    const currentUser = UserStorage.getCurrentUser();
    if (currentUser) {
      setUserDetails(currentUser);
      setIsLoggedIn(true);
    }
  }, []);

  const handleLoginComplete = (details: any) => {
    // Save user to storage
    const savedUser = UserStorage.saveUser(details);
    setUserDetails(savedUser);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    UserStorage.logout();
    setUserDetails(null);
    setIsLoggedIn(false);
    setIsAdmin(false);
  };

  const handleAdminLogin = (password: string) => {
    // Simple admin password check (in production, use proper authentication)
    if (password === 'admin123') {
      setIsAdmin(true);
      setShowAdminLogin(false);
    } else {
      alert('Incorrect password');
    }
  };

  // Admin Login Screen
  if (showAdminLogin) {
    return (
      <IPhoneFrame>
        <div className="h-full bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl space-y-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Admin Login
              </h2>
              <p className="text-sm text-gray-600 mt-2">Enter admin password to continue</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                handleAdminLogin(formData.get('password') as string);
              }}
              className="space-y-4"
            >
              <input
                type="password"
                name="password"
                placeholder="Admin password"
                className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-purple-400 focus:outline-none bg-white/70"
                autoFocus
              />
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-3 rounded-xl"
              >
                Login as Admin
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setShowAdminLogin(false)}
                className="w-full text-gray-600"
              >
                Back
              </Button>
            </form>
            <p className="text-xs text-center text-gray-500 mt-4">
              Demo password: <span className="font-mono bg-gray-100 px-2 py-1 rounded">admin123</span>
            </p>
          </div>
        </div>
      </IPhoneFrame>
    );
  }

  // Admin Dashboard
  if (isAdmin) {
    return (
      <IPhoneFrame>
        <AdminDashboard onLogout={() => setIsAdmin(false)} />
      </IPhoneFrame>
    );
  }

  // Main App
  return (
    <IPhoneFrame>
      {!isLoggedIn ? (
        <div className="h-full flex flex-col">
          <LoginOnboarding onComplete={handleLoginComplete} />
          <div className="absolute bottom-4 left-0 right-0 flex justify-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAdminLogin(true)}
              className="text-xs text-gray-400 hover:text-purple-600"
            >
              Admin Access
            </Button>
          </div>
        </div>
      ) : (
        <FitnessApp userDetails={userDetails} onLogout={handleLogout} />
      )}
    </IPhoneFrame>
  );
}