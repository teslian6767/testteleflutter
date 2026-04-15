import { Link, useParams } from "react-router";
import { ArrowLeft, Package, MessageCircle, Share2, Building, MapPin, Tag } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { myProducts, businesses } from "../data/mockData";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const product = myProducts.find((p) => p.id === id);
  const [showCreditDialog, setShowCreditDialog] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pb-20">
        <div className="text-center">
          <h2 className="text-2xl mb-2">Product Not Found</h2>
          <Link to="/you">
            <Button>Go Back</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Get the business that owns this product
  const business = businesses.find((b) => b.id === product.businessId) || {
    id: "user-1",
    name: "Anderson Enterprises",
    category: "Business",
    description: "Your business",
    location: "New York, NY",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop",
    products: [],
    isConnected: true
  };

  // Mock related products
  const relatedProducts = myProducts.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  // Mock specifications
  const specifications = [
    { label: "Brand", value: business.name },
    { label: "Category", value: product.category },
    { label: "SKU", value: `SKU-${product.id.toUpperCase()}` },
    { label: "Availability", value: "In Stock" },
    { label: "Shipping", value: "Free Shipping" },
    { label: "Warranty", value: "1 Year Manufacturer Warranty" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to="/you">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <h1 className="text-xl">Product Details</h1>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowShareDialog(true)}>
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Product Image */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-80 object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Tag className="w-4 h-4" />
                <span>{product.category}</span>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <div className="text-3xl font-bold text-blue-600">
              ${product.price.toFixed(2)}
            </div>
            <p className="text-sm text-gray-600 mt-1">Price per unit</p>
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button 
              size="lg" 
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
              onClick={() => setShowCreditDialog(true)}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Inquire
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="flex-1"
              onClick={() => setShowShareDialog(true)}
            >
              <Share2 className="w-5 h-5 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Seller Information */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="font-semibold mb-4">Seller Information</h3>
          <Link to={`/profile/${business.id}`}>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <img
                src={business.image}
                alt={business.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h4 className="font-semibold">{business.name}</h4>
                <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                  <Building className="w-3 h-3" />
                  <span>{business.category}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{business.location}</span>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 rotate-180 text-gray-400" />
            </div>
          </Link>
        </div>

        {/* Specifications */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="font-semibold mb-4">Specifications</h3>
          <div className="space-y-3">
            {specifications.map((spec, index) => (
              <div 
                key={index}
                className="flex justify-between py-2 border-b border-gray-100 last:border-0"
              >
                <span className="text-gray-600">{spec.label}</span>
                <span className="font-medium">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="font-semibold mb-4">Product Details</h3>
          <div className="text-gray-700 space-y-3">
            <p>
              This {product.name.toLowerCase()} is designed to meet the highest quality standards
              and provide exceptional value for businesses of all sizes.
            </p>
            <p>
              Key features include durability, ease of use, and compatibility with modern
              workplace environments. Perfect for both individual use and bulk orders.
            </p>
            <p>
              We offer competitive pricing for bulk orders and can provide customization
              options to meet your specific business needs.
            </p>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold mb-4">Related Products</h3>
            <div className="grid grid-cols-2 gap-3">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`}>
                  <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-3">
                      <h5 className="font-medium text-sm line-clamp-2">{relatedProduct.name}</h5>
                      <p className="text-blue-600 font-semibold mt-1">
                        ${relatedProduct.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Credit Dialog */}
      <Dialog open={showCreditDialog} onOpenChange={setShowCreditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Inquire About Product</DialogTitle>
            <DialogDescription>
              Start a conversation to inquire about this product. This requires 1 credit
              and the conversation will automatically close after 24 hours.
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
            <Button
              onClick={() => {
                setShowCreditDialog(false);
                alert("Inquiry sent! Conversation started.");
              }}
            >
              Start Inquiry
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Product</DialogTitle>
            <DialogDescription>
              Share this product with your connections
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-3">
            <Button
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg"
              onClick={() => {
                setShowShareDialog(false);
                alert("Sharing via MyTelephone...");
              }}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Share via MyTelephone
            </Button>
            <Button
              className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg"
              onClick={() => {
                setShowShareDialog(false);
                alert("Sharing via WhatsApp...");
              }}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Share via WhatsApp
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
