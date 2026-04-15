import { Bell, Lock, HelpCircle, FileText, LogOut, ChevronRight, CreditCard, User, Wallet } from "lucide-react";
import { Link } from "react-router";

export default function Account() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b border-gray-200">
        <div className="p-4">
          <h1 className="text-2xl">Account Settings</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Management Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Profile Management</h2>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-100">
            <Link
              to="/edit-profile"
              className="flex items-center gap-4 hover:bg-white/50 rounded-lg p-2 -m-2 transition-colors"
            >
              <div className="bg-blue-100 p-2 rounded-lg">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-gray-900">Edit Profile</h3>
                <p className="text-sm text-gray-600">Update your business information</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>
          </div>
        </div>

        {/* Billing & Payments Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Billing & Payments</h2>
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4 space-y-3 border border-orange-100">
            <Link
              to="/subscription"
              className="flex items-center gap-4 hover:bg-white/50 rounded-lg p-2 -m-2 transition-colors"
            >
              <div className="bg-orange-100 p-2 rounded-lg">
                <CreditCard className="w-6 h-6 text-orange-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-gray-900">Subscription</h3>
                <p className="text-sm text-gray-600">Manage your subscription plan</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>
            
            <div className="border-t border-orange-200"></div>
            
            <Link
              to="/payment-methods"
              className="flex items-center gap-4 hover:bg-white/50 rounded-lg p-2 -m-2 transition-colors"
            >
              <div className="bg-purple-100 p-2 rounded-lg">
                <Wallet className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-gray-900">Payment Methods</h3>
                <p className="text-sm text-gray-600">Manage cards and payment options</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Preferences</h2>
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-100">
            <Link
              to="/notifications"
              className="flex items-center gap-4 hover:bg-white/50 rounded-lg p-2 -m-2 transition-colors"
            >
              <div className="bg-green-100 p-2 rounded-lg">
                <Bell className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
                <p className="text-sm text-gray-600">Manage notification preferences</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>
          </div>
        </div>

        {/* Security & Privacy Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Security & Privacy</h2>
          <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg p-4 border border-violet-100">
            <Link
              to="/privacy-security"
              className="flex items-center gap-4 hover:bg-white/50 rounded-lg p-2 -m-2 transition-colors"
            >
              <div className="bg-violet-100 p-2 rounded-lg">
                <Lock className="w-6 h-6 text-violet-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-gray-900">Privacy & Security</h3>
                <p className="text-sm text-gray-600">Control your privacy settings</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>
          </div>
        </div>

        {/* Help & Legal Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Help & Legal</h2>
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-4 space-y-3 border border-teal-100">
            <Link
              to="/help-support"
              className="flex items-center gap-4 hover:bg-white/50 rounded-lg p-2 -m-2 transition-colors"
            >
              <div className="bg-teal-100 p-2 rounded-lg">
                <HelpCircle className="w-6 h-6 text-teal-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-gray-900">Help & Support</h3>
                <p className="text-sm text-gray-600">Get help and contact us</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            <div className="border-t border-teal-200"></div>

            <Link
              to="/terms-conditions"
              className="flex items-center gap-4 hover:bg-white/50 rounded-lg p-2 -m-2 transition-colors"
            >
              <div className="bg-gray-100 p-2 rounded-lg">
                <FileText className="w-6 h-6 text-gray-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-gray-900">Terms & Conditions</h3>
                <p className="text-sm text-gray-600">Read our terms and policies</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>
          </div>
        </div>

        {/* Logout Button */}
        <button className="w-full bg-white border-2 border-red-200 rounded-xl shadow-sm p-4 flex items-center justify-center gap-2 text-red-600 hover:bg-red-50 transition-all mt-6">
          <LogOut className="w-5 h-5" />
          <span className="font-semibold">Log Out</span>
        </button>

        {/* App Info - Moved to Bottom */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-center text-sm text-gray-600">
            <p>Version 1.0.0</p>
            <p className="mt-1">© 2026 Kaarwa Universal Pvt Ltd</p>
          </div>
        </div>
      </div>
    </div>
  );
}