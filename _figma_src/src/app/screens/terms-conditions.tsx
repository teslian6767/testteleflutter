import { ArrowLeft, FileText, Shield, AlertCircle, UserCheck, Scale } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center gap-3">
            <Link to="/account">
              <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-semibold">Terms & Conditions</h1>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Last Updated */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-gray-900">Last Updated</p>
              <p className="text-sm text-gray-600">April 10, 2026</p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all">
            <div className="bg-green-100 p-2 rounded-lg mb-2 w-fit">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm font-semibold text-gray-900">Privacy Policy</p>
          </button>

          <button className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all">
            <div className="bg-purple-100 p-2 rounded-lg mb-2 w-fit">
              <UserCheck className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-sm font-semibold text-gray-900">User Agreement</p>
          </button>
        </div>

        {/* Terms Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Scale className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-900">1. Acceptance of Terms</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              By accessing and using MyTelephone ("the App"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-green-600" />
              <h2 className="text-lg font-bold text-gray-900">2. Use License</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Permission is granted to temporarily download one copy of the materials on MyTelephone for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 ml-3">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose</li>
              <li>Attempt to decompile or reverse engineer any software</li>
              <li>Remove any copyright or proprietary notations</li>
              <li>Transfer the materials to another person</li>
            </ul>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <UserCheck className="w-5 h-5 text-purple-600" />
              <h2 className="text-lg font-bold text-gray-900">3. User Accounts</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              When you create an account with us, you must provide accurate, complete, and current information. Failure to do so constitutes a breach of the Terms.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              You are responsible for safeguarding the password and for all activities that occur under your account. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-orange-600" />
              <h2 className="text-lg font-bold text-gray-900">4. Business Listings</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Users may create business profiles and list products/services. By posting content, you grant MyTelephone a non-exclusive, worldwide, royalty-free license to use, reproduce, and distribute such content on the platform.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              You are solely responsible for the accuracy and legality of your business information and listings. We reserve the right to remove any content that violates these terms or applicable laws.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h2 className="text-lg font-bold text-gray-900">5. Prohibited Uses</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              You may not use our App:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 ml-3">
              <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
              <li>To violate any international, federal, provincial or state regulations</li>
              <li>To infringe upon or violate our intellectual property rights</li>
              <li>To harass, abuse, insult, harm, defame, or discriminate</li>
              <li>To submit false or misleading information</li>
              <li>To upload viruses or malicious code</li>
              <li>To spam, phish, or engage in fraudulent activities</li>
            </ul>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-teal-600" />
              <h2 className="text-lg font-bold text-gray-900">6. Subscription & Payments</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Some features of the App may require a paid subscription. By subscribing, you agree to pay all fees associated with your selected plan.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Subscriptions automatically renew unless cancelled before the renewal date. Refunds are subject to our refund policy.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-gray-900">7. Privacy</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Your use of the App is also governed by our Privacy Policy. Please review our Privacy Policy, which also governs the App and informs users of our data collection practices.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <Scale className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-bold text-gray-900">8. Disclaimer</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              The materials on MyTelephone are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
              <h2 className="text-lg font-bold text-gray-900">9. Limitations</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              In no event shall MyTelephone or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the App.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-900">10. Modifications</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any significant changes by posting the new Terms on this page and updating the "Last Updated" date.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <Scale className="w-5 h-5 text-purple-600" />
              <h2 className="text-lg font-bold text-gray-900">11. Governing Law</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-green-600" />
              <h2 className="text-lg font-bold text-gray-900">12. Contact Information</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              If you have any questions about these Terms & Conditions, please contact us at:
            </p>
            <div className="mt-3 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Email:</strong> legal@mytelephone.com
              </p>
              <p className="text-sm text-gray-700 mt-1">
                <strong>Address:</strong> Kaarwa Universal Pvt Ltd, India
              </p>
            </div>
          </div>
        </div>

        {/* Acceptance Button */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border border-green-100">
          <div className="flex items-start gap-3">
            <UserCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">You have accepted these terms</h3>
              <p className="text-sm text-gray-600">
                By using MyTelephone, you agree to abide by these Terms & Conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
