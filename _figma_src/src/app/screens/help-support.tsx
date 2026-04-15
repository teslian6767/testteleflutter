import { ArrowLeft, MessageCircle, Mail, Phone, FileQuestion, BookOpen, Video, Send } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useState } from "react";

export default function HelpSupport() {
  const [contactSubject, setContactSubject] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const faqs = [
    {
      question: "How do I connect with other businesses?",
      answer: "Browse businesses on the Connect tab, then tap the connect button on their profile. You can also search for specific businesses using the search bar."
    },
    {
      question: "How does the messaging system work?",
      answer: "Once connected with a business, you can send messages directly through the Messages tab. Conversations are organized into folders for easy management."
    },
    {
      question: "How can I manage my products?",
      answer: "Go to the You tab to view all your products. You can add new products, edit existing ones, and share them with your connections."
    },
    {
      question: "What are the subscription plans?",
      answer: "We offer Free, Premium, and Business plans with different features. Visit the Subscription page in Account Settings to view details and upgrade."
    },
    {
      question: "How do I change my business information?",
      answer: "Tap on Account Settings, then Edit Profile to update your business name, category, description, contact details, and more."
    },
    {
      question: "Can I filter my connections?",
      answer: "Yes! In the Network tab, you can organize connections into folders like Buyers and Sellers, and use filters to find specific connections."
    }
  ];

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
            <h1 className="text-2xl font-semibold">Help & Support</h1>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Contact Options Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Contact Us</h2>

          <div className="grid grid-cols-3 gap-3">
            <a
              href="mailto:support@mytelephone.com"
              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100 flex flex-col items-center text-center hover:shadow-md transition-all"
            >
              <div className="bg-blue-100 p-3 rounded-lg mb-2">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-sm font-semibold text-gray-900">Email</p>
            </a>

            <a
              href="tel:+919876543210"
              className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100 flex flex-col items-center text-center hover:shadow-md transition-all"
            >
              <div className="bg-green-100 p-3 rounded-lg mb-2">
                <Phone className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-sm font-semibold text-gray-900">Call</p>
            </a>

            <button className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-4 border border-purple-100 flex flex-col items-center text-center hover:shadow-md transition-all">
              <div className="bg-purple-100 p-3 rounded-lg mb-2">
                <MessageCircle className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-sm font-semibold text-gray-900">Chat</p>
            </button>
          </div>
        </div>

        {/* Help Resources Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Help Resources</h2>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-200">
            <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
              <div className="bg-orange-100 p-2 rounded-lg">
                <BookOpen className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-gray-900">User Guide</h3>
                <p className="text-sm text-gray-600">Complete guide to using the app</p>
              </div>
            </button>

            <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
              <div className="bg-pink-100 p-2 rounded-lg">
                <Video className="w-5 h-5 text-pink-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-gray-900">Video Tutorials</h3>
                <p className="text-sm text-gray-600">Watch step-by-step videos</p>
              </div>
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Frequently Asked Questions</h2>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            {faqs.map((faq, index) => (
              <details key={index} className="group border-b last:border-b-0 border-gray-200">
                <summary className="flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 transition-colors">
                  <FileQuestion className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  <span className="flex-1 font-medium text-gray-900">{faq.question}</span>
                  <svg
                    className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-4 pb-4 pt-2 text-sm text-gray-600 bg-gray-50">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Send Us a Message</h2>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <Input
                  type="text"
                  placeholder="What do you need help with?"
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  placeholder="Describe your issue or question..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  rows={5}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-5 border border-teal-100">
          <h3 className="font-semibold text-gray-900 mb-3">Contact Information</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-teal-600" />
              support@mytelephone.com
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-teal-600" />
              +91 98765 43210
            </p>
            <p className="text-xs text-gray-500 mt-3">
              Support hours: Monday - Friday, 9:00 AM - 6:00 PM IST
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
