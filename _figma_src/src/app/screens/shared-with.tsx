import { Link } from "react-router";
import { ArrowLeft, Share2, Package, FileText, TrendingUp } from "lucide-react";
import { Button } from "../components/ui/button";
import { sharedWithPeople } from "../data/mockData";

export default function SharedWith() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center gap-3">
            <Link to="/you">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl">Shared With</h1>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Summary Card */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-sm p-4 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Share2 className="w-6 h-6" />
            <h2 className="text-lg font-semibold">Information Shared</h2>
          </div>
          <p className="text-sm opacity-90">
            You've shared information with {sharedWithPeople.length} people
          </p>
        </div>

        {/* People List */}
        <div className="space-y-3">
          {sharedWithPeople.map((person) => (
            <div
              key={person.id}
              className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3">
                <img
                  src={person.avatar}
                  alt={person.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{person.name}</h3>
                  <p className="text-sm text-gray-600">{person.company}</p>
                  
                  {/* Shared Items Count */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="bg-blue-100 px-2 py-1 rounded-full">
                      <p className="text-xs font-medium text-blue-700">
                        {person.sharedItems} items shared
                      </p>
                    </div>
                  </div>

                  {/* Shared Types */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {person.types.map((type, index) => {
                      let icon;
                      let colorClass;
                      
                      if (type === "Products") {
                        icon = <Package className="w-3 h-3" />;
                        colorClass = "bg-purple-50 text-purple-700";
                      } else if (type === "Content") {
                        icon = <FileText className="w-3 h-3" />;
                        colorClass = "bg-green-50 text-green-700";
                      } else {
                        icon = <TrendingUp className="w-3 h-3" />;
                        colorClass = "bg-orange-50 text-orange-700";
                      }

                      return (
                        <div
                          key={index}
                          className={`flex items-center gap-1 px-2 py-1 rounded ${colorClass}`}
                        >
                          {icon}
                          <span className="text-xs font-medium">{type}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Last Shared */}
                  <p className="text-xs text-gray-500 mt-2">
                    Last shared: {new Date(person.lastShared).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (if no people) */}
        {sharedWithPeople.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <Share2 className="w-12 h-12 mx-auto text-gray-400 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">No shared information yet</h3>
            <p className="text-sm text-gray-600">
              Start sharing products, content, or leads with your connections
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
