import { Link, useNavigate } from "react-router";
import { MapPin, Building, Mail, Phone, Edit, Package, MessageSquare, MessageCircle, Users, ShoppingBag, FileText, TrendingUp, PhoneCall, BarChart3, Star, Share2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { currentUser, featuredProducts, myProducts, sharedWithPeople } from "../data/mockData";

export default function You() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="p-4 flex items-center justify-between">
          <h1 className="text-2xl">My Profile</h1>
          <Link to="/edit-profile">
            <Button variant="ghost" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </Link>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Profile Card with Banner */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Banner */}
          <div 
            className="h-32 relative"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1758630737900-a28682c5aa69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMG9mZmljZSUyMGludGVyaW9yfGVufDF8fHx8MTc3NTI2MDQzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          
          {/* Profile Info */}
          <div className="p-4">
            <h2 className="text-xl font-bold">{currentUser.name}</h2>
            <p className="text-base text-gray-900 mt-1">{currentUser.company}</p>
            <p className="text-sm text-gray-600">{currentUser.category}</p>
            
            <div className="flex items-center gap-2 text-sm text-gray-700 mt-3">
              <MapPin className="w-4 h-4 flex-shrink-0 text-blue-600" />
              <span>{currentUser.location}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2 px-1">Quick Stats</h3>
          <div className="grid grid-cols-3 gap-3 mb-3">
            <div 
              onClick={() => navigate('/network')}
              className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-sm p-4 text-white text-center cursor-pointer hover:shadow-md transition-all active:scale-95"
            >
              <Users className="w-6 h-6 mx-auto mb-2 opacity-90" />
              <p className="text-2xl font-bold">156</p>
              <p className="text-xs opacity-90 mt-1">Connections</p>
            </div>
            
            <div 
              onClick={() => navigate('/messages')}
              className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-sm p-4 text-white text-center cursor-pointer hover:shadow-md transition-all active:scale-95"
            >
              <MessageCircle className="w-6 h-6 mx-auto mb-2 opacity-90" />
              <p className="text-2xl font-bold">24</p>
              <p className="text-xs opacity-90 mt-1">Messages</p>
            </div>
            
            <div 
              onClick={() => navigate('/messages')}
              className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-sm p-4 text-white text-center cursor-pointer hover:shadow-md transition-all active:scale-95"
            >
              <PhoneCall className="w-6 h-6 mx-auto mb-2 opacity-90" />
              <p className="text-2xl font-bold">0</p>
              <p className="text-xs opacity-90 mt-1">Calls</p>
            </div>
          </div>

          {/* Additional Stats Row */}
          <div className="grid grid-cols-3 gap-3">
            <div 
              onClick={() => navigate('/leads')}
              className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg shadow-sm p-4 text-white text-center cursor-pointer hover:shadow-md transition-all active:scale-95"
            >
              <TrendingUp className="w-6 h-6 mx-auto mb-2 opacity-90" />
              <p className="text-2xl font-bold">9</p>
              <p className="text-xs opacity-90 mt-1">Leads</p>
            </div>
            
            <div 
              onClick={() => navigate('/all-products')}
              className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg shadow-sm p-4 text-white text-center cursor-pointer hover:shadow-md transition-all active:scale-95"
            >
              <Package className="w-6 h-6 mx-auto mb-2 opacity-90" />
              <p className="text-2xl font-bold">{myProducts.length}</p>
              <p className="text-xs opacity-90 mt-1">Products</p>
            </div>
            
            <div 
              onClick={() => navigate('/shared-with')}
              className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg shadow-sm p-4 text-white text-center cursor-pointer hover:shadow-md transition-all active:scale-95"
            >
              <Share2 className="w-6 h-6 mx-auto mb-2 opacity-90" />
              <p className="text-2xl font-bold">{sharedWithPeople.length}</p>
              <p className="text-xs opacity-90 mt-1">Information</p>
            </div>
          </div>
        </div>

        {/* Manage Section */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2 px-1">Manage</h3>
          <div className="grid grid-cols-3 gap-3">
            <Link to="/leads" className="block">
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-sm p-4 text-white text-center hover:shadow-md transition-all active:scale-95">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 opacity-90" />
                <p className="text-sm font-medium">Leads</p>
              </div>
            </Link>
            
            <Link to="/all-products" className="block">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-sm p-4 text-white text-center hover:shadow-md transition-all active:scale-95">
                <Package className="w-8 h-8 mx-auto mb-2 opacity-90" />
                <p className="text-sm font-medium">Products</p>
              </div>
            </Link>
            
            <Link to="/content" className="block">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-sm p-4 text-white text-center hover:shadow-md transition-all active:scale-95">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-90" />
                <p className="text-sm font-medium">Content</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Business Info */}
        
      </div>
    </div>
  );
}