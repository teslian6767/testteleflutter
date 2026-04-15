import { Home, Network, MessageCircle, User, Settings } from "lucide-react";
import { Link, useLocation } from "react-router";

export function BottomNavigation() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/network", icon: Network, label: "Network" },
    { path: "/conversations", icon: MessageCircle, label: "Messages" },
    { path: "/you", icon: User, label: "You" },
    { path: "/account", icon: Settings, label: "Account" }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center justify-center flex-1 h-full"
            >
              <Icon
                className={`w-6 h-6 ${
                  isActive ? "text-blue-600" : "text-gray-500"
                }`}
              />
              <span
                className={`text-xs mt-1 ${
                  isActive ? "text-blue-600" : "text-gray-500"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}