import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, Check, Sparkles, Crown, Zap, X } from "lucide-react";
import { Button } from "../components/ui/button";

export default function SubscriptionPlans() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    {
      id: "basic",
      name: "Basic",
      price: "Free",
      priceValue: 0,
      icon: Sparkles,
      color: "from-blue-400 to-cyan-500",
      borderColor: "border-blue-500",
      features: [
        { name: "Search", value: "Yes" },
        { name: "Network Request Sent", value: "30 / Month" },
        { name: "Network Request Accepted", value: "Yes" },
        { name: "Messages Sent", value: "30 / Month" },
        { name: "Messages Accepted", value: "Yes" },
        { name: "Phone / WhatsApp Contacts", value: "No" },
        { name: "Add Products / Content", value: "No" },
        { name: "Share Information", value: "No" }
      ]
    },
    {
      id: "premium",
      name: "Premium",
      price: "₹250 / month",
      priceValue: 250,
      icon: Crown,
      color: "from-purple-500 to-pink-500",
      borderColor: "border-purple-500",
      popular: true,
      features: [
        { name: "Search", value: "Yes" },
        { name: "Network Request Sent", value: "300 / Month" },
        { name: "Network Request Accepted", value: "Yes" },
        { name: "Messages Sent", value: "300 / Month" },
        { name: "Messages Accepted", value: "Yes" },
        { name: "Phone / WhatsApp Contacts", value: "No" },
        { name: "Add Products / Content", value: "No" },
        { name: "Share Information", value: "No" }
      ]
    },
    {
      id: "ultimate",
      name: "Ultimate",
      price: "₹500 / month",
      priceValue: 500,
      icon: Zap,
      color: "from-orange-500 to-red-500",
      borderColor: "border-orange-500",
      features: [
        { name: "Search", value: "Yes" },
        { name: "Network Request Sent", value: "Unlimited*" },
        { name: "Network Request Accepted", value: "Yes" },
        { name: "Messages Sent", value: "Unlimited*" },
        { name: "Messages Accepted", value: "Yes" },
        { name: "Phone / WhatsApp Contacts", value: "Yes" },
        { name: "Add Products / Content", value: "Yes" },
        { name: "Share Information", value: "Yes" }
      ]
    }
  ];

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    // In a real app, this would navigate to payment screen
    setTimeout(() => {
      navigate("/subscription");
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center gap-3">
            <Link to="/subscription">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl">Choose Your Plan</h1>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Header Text */}
        <div className="text-center mb-8 mt-4">
          <h2 className="text-3xl mb-2">Unlock Your Business Potential</h2>
          <p className="text-gray-600">Select the perfect plan for your business needs</p>
        </div>

        {/* Plans Grid */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isSelected = selectedPlan === plan.id;
            
            return (
              <div
                key={plan.id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ${
                  isSelected ? "ring-4 ring-offset-2 " + plan.borderColor : ""
                } ${plan.popular ? "border-4 " + plan.borderColor : "border border-gray-200"}`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className={`bg-gradient-to-r ${plan.color} text-white text-center py-2 px-4 text-sm font-semibold`}>
                    ⭐ MOST POPULAR
                  </div>
                )}

                <div className="p-6">
                  {/* Plan Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl mb-1">{plan.name}</h3>
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-bold bg-gradient-to-r bg-clip-text text-transparent" style={{
                            backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                          }}>
                            {plan.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                      >
                        <span className="text-gray-700 text-sm">{feature.name}</span>
                        <span className={`font-semibold text-sm ${
                          feature.value === "No" 
                            ? "text-red-500" 
                            : feature.value === "Yes"
                            ? "text-green-600"
                            : feature.value.includes("Unlimited")
                            ? "text-green-600"
                            : "text-blue-600"
                        }`}>
                          {feature.value === "Yes" ? (
                            <Check className="w-5 h-5" />
                          ) : feature.value === "No" ? (
                            <X className="w-5 h-5" />
                          ) : (
                            feature.value
                          )}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Select Button */}
                  <Button
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`w-full h-12 text-lg font-semibold transition-all duration-300 ${
                      isSelected
                        ? `bg-gradient-to-r ${plan.color} text-white shadow-xl scale-105`
                        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }`}
                  >
                    {isSelected ? (
                      <span className="flex items-center gap-2">
                        <Check className="w-5 h-5" />
                        Selected
                      </span>
                    ) : (
                      "Select Plan"
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Info */}
        <div className="mt-8 text-center text-sm text-gray-600 max-w-2xl mx-auto space-y-3">
          <p className="text-xs bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-yellow-800">
            <strong>* Fair Use Policy:</strong> Unlimited features are subject to fair use policy to ensure quality service for all users.
          </p>
          <p className="mb-2">All plans include 24/7 customer support and regular updates.</p>
          <p>Cancel or change your plan anytime.</p>
        </div>
      </div>
    </div>
  );
}
