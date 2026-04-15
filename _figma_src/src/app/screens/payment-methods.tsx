import { CreditCard, Plus, Trash2, CheckCircle, ChevronLeft } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

interface PaymentMethod {
  id: string;
  type: "visa" | "mastercard" | "amex";
  last4: string;
  expiry: string;
  isDefault: boolean;
}

export default function PaymentMethods() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: "1",
      type: "visa",
      last4: "4242",
      expiry: "12/25",
      isDefault: true
    },
    {
      id: "2",
      type: "mastercard",
      last4: "8888",
      expiry: "08/26",
      isDefault: false
    }
  ]);

  const [showAddDialog, setShowAddDialog] = useState(false);

  const getCardIcon = (type: string) => {
    return <CreditCard className="w-8 h-8" />;
  };

  const getCardGradient = (type: string) => {
    switch (type) {
      case "visa":
        return "from-blue-500 to-blue-600";
      case "mastercard":
        return "from-orange-500 to-red-500";
      case "amex":
        return "from-green-500 to-emerald-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const handleSetDefault = (id: string) => {
    setPaymentMethods(methods =>
      methods.map(method => ({
        ...method,
        isDefault: method.id === id
      }))
    );
  };

  const handleDelete = (id: string) => {
    setPaymentMethods(methods => methods.filter(method => method.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="p-4 flex items-center gap-3">
          <Link to="/account" className="text-gray-600 hover:text-gray-900">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl">Payment Methods</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Add New Card Button */}
        <button
          onClick={() => setShowAddDialog(true)}
          className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl shadow-md p-4 flex items-center justify-center gap-2 hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          <span className="font-semibold">Add Payment Method</span>
        </button>

        {/* Saved Cards */}
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={`bg-gradient-to-r ${getCardGradient(method.type)} rounded-xl shadow-md p-4 text-white`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {getCardIcon(method.type)}
                  <div>
                    <p className="font-semibold text-lg uppercase">{method.type}</p>
                    <p className="text-sm text-white/80">•••• {method.last4}</p>
                  </div>
                </div>
                {method.isDefault && (
                  <div className="bg-white/20 px-3 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-xs font-medium">Default</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm text-white/80">Expires {method.expiry}</p>
                <div className="flex gap-2">
                  {!method.isDefault && (
                    <button
                      onClick={() => handleSetDefault(method.id)}
                      className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                    >
                      Set Default
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(method.id)}
                    className="bg-white/20 hover:bg-red-500/50 p-1.5 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {paymentMethods.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600">No payment methods added</p>
            <p className="text-sm text-gray-500 mt-1">Add a card to manage subscriptions</p>
          </div>
        )}
      </div>

      {/* Add Card Dialog */}
      {showAddDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold">Add Payment Method</h2>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={19}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={5}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CVV
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={4}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Set as default payment method</span>
              </label>
            </div>
            <div className="p-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setShowAddDialog(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddDialog(false)}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium hover:shadow-lg transition-all"
              >
                Add Card
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
