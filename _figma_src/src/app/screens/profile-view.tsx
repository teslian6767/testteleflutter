import { Link, useParams } from "react-router";
import { ArrowLeft, MapPin, Building, MessageCircle, UserPlus, UserCheck, FileText, Image as ImageIcon, Coins, Package, PhoneCall, Phone, TrendingUp, Download, Upload } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { businesses } from "../data/mockData";
import { useState } from "react";
import { CreateLeadDialog } from "../components/CreateLeadDialog";

export default function ProfileView() {
  const { id } = useParams();
  const business = businesses.find((b) => b.id === id);
  const [showCreditDialog, setShowCreditDialog] = useState(false);
  const [showCallDialog, setShowCallDialog] = useState(false);
  const [showMessageDialog, setShowMessageDialog] = useState(false);
  const [selectedProductContext, setSelectedProductContext] = useState<string>("");
  const [showCreateLeadDialog, setShowCreateLeadDialog] = useState(false);

  const handleAskAboutProduct = (productName: string) => {
    setSelectedProductContext(productName);
    if (!business?.isConnected) {
      setShowCreditDialog(true);
    } else {
      // Navigate to conversation with product context
      console.log(`Asking about: ${productName}`);
    }
  };

  if (!business) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pb-20">
        <div className="text-center">
          <h2 className="text-2xl mb-2">Business Not Found</h2>
          <Link to="/connect">
            <Button>Go to Connect</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Mock shared files and products
  const sharedImages = [
    { id: 1, url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop", name: "Product Catalog 2026" },
    { id: 2, url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop", name: "Factory Photos" },
    { id: 3, url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop", name: "Certificates" },
  ];

  const sharedPDFs = [
    { id: 1, name: "Company Profile.pdf", size: "2.4 MB", date: "Mar 28, 2026" },
    { id: 2, name: "Price List 2026.pdf", size: "1.8 MB", date: "Mar 25, 2026" },
  ];

  const sharedProducts = [
    { id: 1, name: "Premium Product A", price: "$149.99", image: "https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=400&h=300&fit=crop" },
    { id: 2, name: "Professional Service B", price: "$299.99", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center gap-3">
            <Link to="/connect">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl">Business Profile</h1>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <img
            src={business.image}
            alt={business.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold">{business.name}</h2>
                <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                  <Building className="w-4 h-4" />
                  <span>{business.category}{business.type ? ` • ${business.type}` : ''}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                  <MapPin className="w-4 h-4" />
                  <span>{business.location}</span>
                </div>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{business.description}</p>

            {/* Action Buttons - Moved to after basic info */}
            {!business.isConnected && (
              <div className="flex gap-3">
                <Button size="lg" className="flex-1 bg-black hover:bg-gray-900 text-white">
                  <UserPlus className="w-5 h-5" />
                </Button>
                <Button size="lg" className="flex-1 bg-green-600 hover:bg-green-700 text-white" onClick={() => setShowCallDialog(true)}>
                  <PhoneCall className="w-5 h-5" />
                </Button>
                <Button size="lg" className="flex-1 bg-purple-600 hover:bg-purple-700 text-white" onClick={() => setShowMessageDialog(true)}>
                  <MessageCircle className="w-5 h-5" />
                </Button>
              </div>
            )}
            
            {business.isConnected && (
              <div className="flex gap-3">
                <Button size="lg" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                  <UserCheck className="w-5 h-5" />
                </Button>
                <Button size="lg" className="flex-1 bg-green-600 hover:bg-green-700 text-white" onClick={() => setShowCallDialog(true)}>
                  <PhoneCall className="w-5 h-5" />
                </Button>
                <Button size="lg" className="flex-1 bg-purple-600 hover:bg-purple-700 text-white" onClick={() => setShowMessageDialog(true)}>
                  <MessageCircle className="w-5 h-5" />
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions Block - Moved here after first block */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Quick Actions</h2>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-100">
            <div className="flex gap-3">
              <Button 
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 hover:shadow-lg"
                onClick={() => setShowCreateLeadDialog(true)}
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Create Lead
              </Button>
              
              <Button className="flex-1 bg-gradient-to-r from-gray-700 to-gray-900 text-white border-0 hover:shadow-lg">
                <Package className="w-4 h-4 mr-2" />
                View All Products
              </Button>
            </div>
          </div>
        </div>

        {/* Credit Dialog */}
        <Dialog open={showCreditDialog} onOpenChange={setShowCreditDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Start Conversation</DialogTitle>
              <DialogDescription>
                Starting a conversation requires 1 credit. The conversation will automatically close after 24 hours.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium">Credit Required</p>
                  <p className="text-sm text-gray-600">Your current balance: 5 credits</p>
                </div>
                <div className="text-2xl font-bold text-blue-600">1</div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreditDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                setShowCreditDialog(false);
                // Here you would handle starting the conversation
              }}>
                Start Conversation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Call Dialog */}
        <Dialog open={showCallDialog} onOpenChange={setShowCallDialog}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Choose Call Option</DialogTitle>
              <DialogDescription>
                Select how you want to call this business
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-3">
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
                onClick={() => {
                  setShowCallDialog(false);
                  alert("Calling via MyTelephone...");
                }}
              >
                <PhoneCall className="w-5 h-5 mr-2" />
                MyTelephone
              </Button>
              <Button
                className="bg-green-600 hover:bg-green-700 text-white py-6 text-lg"
                onClick={() => {
                  setShowCallDialog(false);
                  alert("Calling via Phone...");
                }}
              >
                <Phone className="w-5 h-5 mr-2" />
                Phone
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Message Dialog */}
        <Dialog open={showMessageDialog} onOpenChange={setShowMessageDialog}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Choose Message Option</DialogTitle>
              <DialogDescription>
                Select how you want to message this business
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-3">
              <Button
                className="bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg"
                onClick={() => {
                  setShowMessageDialog(false);
                  alert("Messaging via MyTelephone...");
                }}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                MyTelephone
              </Button>
              
            </div>
          </DialogContent>
        </Dialog>

        {/* Shared Information */}
        {business.isConnected && (
          <div className="space-y-4">
            {/* Information Shared With You */}
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl p-4 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Download className="w-5 h-5" />
                Information Shared With You
              </h2>
              
              <div className="bg-white/95 rounded-lg p-4 space-y-4">
                {/* Shared Images */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Images ({sharedImages.length})</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {sharedImages.map((img) => (
                      <img
                        key={img.id}
                        src={img.url}
                        alt={img.name}
                        className="w-full h-20 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>

                {/* Shared PDFs */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Documents ({sharedPDFs.length})</h4>
                  <div className="space-y-2">
                    {sharedPDFs.map((pdf) => (
                      <div
                        key={pdf.id}
                        className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg"
                      >
                        <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-red-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{pdf.name}</p>
                          <p className="text-xs text-gray-500">{pdf.size}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shared Products */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Products ({sharedProducts.length})</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {sharedProducts.map((product) => (
                      <div key={product.id} className="bg-gray-50 rounded-lg overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-24 object-cover"
                        />
                        <div className="p-2">
                          <p className="font-medium text-sm truncate">{product.name}</p>
                          <p className="text-green-600 font-semibold text-sm">{product.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Information Shared By You */}
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-4 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Information Shared By You
              </h2>
              
              <div className="bg-white/95 rounded-lg p-4 space-y-4">
                {/* Shared Images */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Images ({sharedImages.length})</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {sharedImages.map((img) => (
                      <img
                        key={img.id}
                        src={img.url}
                        alt={img.name}
                        className="w-full h-20 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>

                {/* Shared PDFs */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Documents ({sharedPDFs.length})</h4>
                  <div className="space-y-2">
                    {sharedPDFs.map((pdf) => (
                      <div
                        key={pdf.id}
                        className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg"
                      >
                        <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-red-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{pdf.name}</p>
                          <p className="text-xs text-gray-500">{pdf.size}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shared Products */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Products ({sharedProducts.length})</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {sharedProducts.map((product) => (
                      <div key={product.id} className="bg-gray-50 rounded-lg overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-24 object-cover"
                        />
                        <div className="p-2">
                          <p className="font-medium text-sm truncate">{product.name}</p>
                          <p className="text-blue-600 font-semibold text-sm">{product.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Featured Products */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Featured Products</h2>
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4 border border-orange-100">
            {/* Mock products for this business */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-white border border-orange-200 rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=400&h=300&fit=crop"
                  alt="Product"
                  className="w-full h-32 object-cover"
                />
                <div className="p-3">
                  <h4 className="font-medium text-sm">Premium Product A</h4>
                  <p className="text-blue-600 font-semibold mt-1">$149.99</p>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full mt-2" 
                    onClick={() => handleAskAboutProduct("Premium Product A")}
                  >
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Ask About
                  </Button>
                </div>
              </div>
              <div className="bg-white border border-orange-200 rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"
                  alt="Product"
                  className="w-full h-32 object-cover"
                />
                <div className="p-3">
                  <h4 className="font-medium text-sm">Professional Service B</h4>
                  <p className="text-blue-600 font-semibold mt-1">$299.99</p>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full mt-2" 
                    onClick={() => handleAskAboutProduct("Professional Service B")}
                  >
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Ask About
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Create Lead Dialog */}
      <CreateLeadDialog
        open={showCreateLeadDialog}
        onOpenChange={setShowCreateLeadDialog}
        businessName={business.name}
        contactPerson={business.name}
        email={business.email}
        phone={business.phone}
      />
    </div>
  );
}