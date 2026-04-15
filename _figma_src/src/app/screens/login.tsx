import { useState } from "react";
import { Phone, ArrowRight, Shield, Users, TrendingUp, MessageCircle } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export default function Login() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const navigate = useNavigate();

  const handleSendOTP = () => {
    if (phoneNumber.length === 10) {
      navigate("/verify-otp", { state: { phoneNumber } });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="pt-12 pb-8 px-6">
        <div className="text-center">
          <div className="inline-flex h-20 w-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl items-center justify-center shadow-xl mb-4">
            <Phone className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            MyTelephone
          </h1>
          <p className="text-gray-600">Connect with businesses worldwide</p>
        </div>
      </div>

      {/* Features Cards */}
      <div className="px-6 mb-8">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-3 text-center shadow-md border border-white">
            <div className="bg-blue-100 p-2 rounded-xl mb-2 w-fit mx-auto">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-xs font-semibold text-gray-700">Connect</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-3 text-center shadow-md border border-white">
            <div className="bg-purple-100 p-2 rounded-xl mb-2 w-fit mx-auto">
              <MessageCircle className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-xs font-semibold text-gray-700">Message</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-3 text-center shadow-md border border-white">
            <div className="bg-green-100 p-2 rounded-xl mb-2 w-fit mx-auto">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-xs font-semibold text-gray-700">Grow</p>
          </div>
        </div>
      </div>

      {/* Login Form */}
      <div className="px-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Enter your phone number to continue</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gray-500">
                  <Phone className="w-5 h-5" />
                  <span className="text-sm font-medium">+91</span>
                  <div className="h-5 w-px bg-gray-300"></div>
                </div>
                <Input
                  type="tel"
                  placeholder="Enter 10-digit number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className="pl-24 h-14 text-lg"
                  maxLength={10}
                />
              </div>
            </div>

            <Button
              onClick={handleSendOTP}
              disabled={phoneNumber.length !== 10}
              className="w-full h-14 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 text-white text-lg font-semibold rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send OTP
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-medium">New to MyTelephone?</span>
            </div>
          </div>

          {/* Sign Up Button */}
          <Link to="/signup">
            <Button
              variant="outline"
              className="w-full h-14 border-2 border-indigo-200 hover:border-indigo-300 hover:bg-indigo-50 text-indigo-700 text-lg font-semibold rounded-xl"
            >
              Create Account
            </Button>
          </Link>
        </div>
      </div>

      {/* Security Badge */}
      <div className="px-6 mt-8 pb-8">
        <div className="flex items-center justify-center gap-2 text-gray-500">
          <Shield className="w-4 h-4" />
          <p className="text-sm">Secure & Private</p>
        </div>
      </div>
    </div>
  );
}
