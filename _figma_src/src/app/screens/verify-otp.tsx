import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Shield, CheckCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { Button } from "../components/ui/button";

export default function VerifyOTP() {
  const location = useLocation();
  const navigate = useNavigate();
  const phoneNumber = location.state?.phoneNumber || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const otpValue = otp.join("");
    if (otpValue.length === 6) {
      // Navigate to main app
      navigate("/");
    }
  };

  const handleResend = () => {
    setTimer(30);
    setCanResend(false);
    setOtp(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="pt-8 pb-8 px-6">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 p-0 h-auto hover:bg-transparent"
        >
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </Button>

        <div className="text-center">
          <div className="inline-flex h-20 w-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl items-center justify-center shadow-xl mb-4">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Verify OTP
          </h1>
          <p className="text-gray-600">
            Enter the 6-digit code sent to
          </p>
          <p className="text-indigo-600 font-semibold">
            +91 {phoneNumber}
          </p>
        </div>
      </div>

      {/* OTP Input */}
      <div className="px-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          <div className="mb-8">
            <div className="flex gap-3 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="tel"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-14 text-center text-xl font-bold border-2 border-gray-300 rounded-xl focus:border-indigo-600 focus:outline-none transition-colors"
                />
              ))}
            </div>
          </div>

          <Button
            onClick={handleVerify}
            disabled={otp.join("").length !== 6}
            className="w-full h-14 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 text-white text-lg font-semibold rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Verify & Continue
          </Button>

          {/* Resend OTP */}
          <div className="mt-6 text-center">
            {canResend ? (
              <button
                onClick={handleResend}
                className="text-indigo-600 font-semibold hover:text-indigo-700"
              >
                Resend OTP
              </button>
            ) : (
              <p className="text-gray-600">
                Resend OTP in <span className="font-semibold text-indigo-600">{timer}s</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Help Text */}
      <div className="px-6 mt-8 pb-8">
        <div className="text-center">
          <p className="text-sm text-gray-500">
            Didn't receive the code?
          </p>
          <button className="text-sm text-indigo-600 font-semibold mt-1 hover:text-indigo-700">
            Try another method
          </button>
        </div>
      </div>
    </div>
  );
}
