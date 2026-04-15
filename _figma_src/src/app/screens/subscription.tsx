import React from "react";
import { Link } from "react-router";
import { ArrowLeft, CreditCard, Download, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/button";

export default function Subscription() {
  // Mock data for current subscription
  const currentPlan = {
    name: "Basic",
    price: "Free",
    status: "Active",
    startDate: "January 1, 2026",
    renewalDate: "-"
  };

  // Mock subscription history
  const subscriptionHistory = [
    {
      id: 1,
      plan: "Basic",
      startDate: "Jan 1, 2026",
      endDate: "Ongoing",
      amount: "Free",
      status: "Active"
    }
  ];

  // Mock invoices
  const invoices = [
    {
      id: 1,
      invoiceNumber: "INV-2026-001",
      date: "Jan 1, 2026",
      plan: "Basic",
      amount: "Free",
      status: "Paid"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center gap-3">
            <Link to="/account">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl">Subscription</h1>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Current Plan */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-6 text-white shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm opacity-90 mb-1">Current Plan</p>
              <h2 className="text-3xl mb-1">{currentPlan.name}</h2>
              <p className="text-2xl opacity-90">{currentPlan.price}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
              {currentPlan.status}
            </div>
          </div>
          <div className="space-y-2 text-sm opacity-90">
            <div className="flex justify-between">
              <span>Started:</span>
              <span>{currentPlan.startDate}</span>
            </div>
            <div className="flex justify-between">
              <span>Renewal:</span>
              <span>{currentPlan.renewalDate}</span>
            </div>
          </div>
        </div>

        {/* Upgrade Plan Button */}
        <Link to="/subscription-plans">
          <Button className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white" size="lg">
            <CreditCard className="w-5 h-5 mr-2" />
            Choose a Plan
          </Button>
        </Link>

        {/* Subscription History */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold">Subscription History</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {subscriptionHistory.map((item) => (
              <div key={item.id} className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium">{item.plan}</h4>
                    <p className="text-sm text-gray-600">
                      {item.startDate} - {item.endDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{item.amount}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      item.status === "Active" 
                        ? "bg-green-100 text-green-700" 
                        : "bg-gray-100 text-gray-700"
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Invoices */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold">Invoices</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium">{invoice.invoiceNumber}</h4>
                    <p className="text-sm text-gray-600">{invoice.date} • {invoice.plan}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right mr-2">
                      <p className="font-semibold">{invoice.amount}</p>
                      <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
                        {invoice.status}
                      </span>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Billing Info */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <button className="w-full flex items-center justify-between hover:bg-gray-50 rounded-lg p-2 transition-colors">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-gray-600" />
              <div className="text-left">
                <h4 className="font-medium">Billing Information</h4>
                <p className="text-sm text-gray-600">Manage payment methods</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
}