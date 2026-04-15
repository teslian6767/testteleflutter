import { ArrowLeft, Building2, User, ArrowRight, CheckCircle } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";

export default function Signup() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="pt-8 pb-8 px-6">
        <Link to="/login">
          <Button
            variant="ghost"
            className="mb-6 p-0 h-auto hover:bg-transparent"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </Button>
        </Link>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Join MyTelephone
          </h1>
          <p className="text-gray-600">
            Choose your account type to get started
          </p>
        </div>
      </div>

      {/* Account Type Selection */}
      <div className="px-6 space-y-4">
        {/* Business Account */}
        <div
          onClick={() => navigate("/register-business")}
          className="bg-white rounded-3xl shadow-xl p-6 border-2 border-indigo-200 hover:border-indigo-400 hover:shadow-2xl transition-all cursor-pointer"
        >
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-2xl shadow-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Business Account
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Perfect for businesses looking to connect, network, and grow their customer base
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Create business profile</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>List products & services</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Connect with buyers & sellers</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Advanced analytics & insights</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold text-center shadow-md flex items-center justify-center gap-2">
              Register as Business
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Personal Account */}
        <div
          onClick={() => navigate("/register-personal")}
          className="bg-white rounded-3xl shadow-xl p-6 border-2 border-gray-200 hover:border-gray-400 hover:shadow-2xl transition-all cursor-pointer"
        >
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-gray-600 to-gray-800 p-4 rounded-2xl shadow-lg">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Personal Account
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                For individuals exploring business opportunities and connections
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Browse businesses</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Message & connect</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Discover products</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Upgrade to business later</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-6 py-3 rounded-xl font-semibold text-center shadow-md flex items-center justify-center gap-2">
              Register as Individual
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Already have account */}
      <div className="px-6 mt-8 pb-8">
        <div className="text-center">
          <p className="text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-600 font-semibold hover:text-indigo-700">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
