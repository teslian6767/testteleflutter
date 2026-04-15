import { ShoppingCart, Store, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { businesses, Business } from "../data/mockData";

export default function Homepage() {
  const buyFromBusinesses = businesses.filter(b => 
    ["Electronics", "Office Supplies", "Furniture"].includes(b.category)
  );
  
  const sellToBusinesses = businesses.filter(b => 
    ["Raw Materials", "Packaging", "Equipment"].includes(b.category)
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-blue-600 text-white p-6">
        <h1 className="text-2xl mb-2">Business Connect</h1>
        <p className="text-blue-100">Grow your network, expand your business</p>
      </div>

      <div className="p-4 space-y-6">
        {/* Buy From Section */}
        <section className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-full">
                <ShoppingCart className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-xl">Buy From</h2>
                <p className="text-sm text-gray-600">Purchase products you need</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {buyFromBusinesses.map((business) => (
              <Link
                key={business.id}
                to={`/profile/${business.id}`}
                className="block border border-gray-200 rounded-lg p-4 hover:border-blue-400 transition-colors"
              >
                <div className="flex gap-3">
                  <img
                    src={business.image}
                    alt={business.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{business.name}</h3>
                    <p className="text-sm text-gray-600">{business.category}</p>
                    <p className="text-sm text-gray-500 mt-1">{business.description}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Sell To Section */}
        <section className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-full">
                <Store className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl">Sell To</h2>
                <p className="text-sm text-gray-600">Businesses looking for your products</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {sellToBusinesses.map((business) => (
              <Link
                key={business.id}
                to={`/profile/${business.id}`}
                className="block border border-gray-200 rounded-lg p-4 hover:border-blue-400 transition-colors"
              >
                <div className="flex gap-3">
                  <img
                    src={business.image}
                    alt={business.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{business.name}</h3>
                    <p className="text-sm text-gray-600">{business.category}</p>
                    <p className="text-sm text-gray-500 mt-1">{business.description}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
