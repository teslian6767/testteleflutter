import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Plus, Folder, MoreVertical, Edit, FolderInput, Star, Trash2, Search, FileDown, Share2, Phone, User, Image, Video, FileText, File, Music, FileImage } from "lucide-react";
import { Button } from "../components/ui/button";
import { myProducts } from "../data/mockData";
import { jsPDF } from "jspdf";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { businesses } from "../data/mockData";

// Mock conversations for sharing
const mockConversations = [
  {
    id: "conv-1",
    business: businesses[0],
    subject: "Bulk Order Inquiry",
    hasActiveConversation: true
  },
  {
    id: "conv-2",
    business: businesses[1],
    subject: "Partnership Opportunity",
    hasActiveConversation: true
  },
  {
    id: "conv-3",
    business: businesses[3],
    subject: "Product Availability",
    hasActiveConversation: false
  },
  {
    id: "conv-4",
    business: businesses[4],
    subject: "Pricing Information",
    hasActiveConversation: false
  }
];

export default function AllProducts() {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [shareMode, setShareMode] = useState<"product" | "folder" | "all">("product");
  const [selectedProductToShare, setSelectedProductToShare] = useState<any>(null);
  const [selectedConversations, setSelectedConversations] = useState<string[]>([]);
  const [showWhatsAppDialog, setShowWhatsAppDialog] = useState(false);
  const [whatsappPhoneNumber, setWhatsappPhoneNumber] = useState("");
  const [showAddContentDialog, setShowAddContentDialog] = useState(false);

  // Group products by category
  const productsByCategory = myProducts.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {} as Record<string, typeof myProducts>);

  const categories = Object.keys(productsByCategory);

  const handleMenuToggle = (productId: number) => {
    setOpenMenuId(openMenuId === productId ? null : productId);
  };

  const generatePDF = (products: typeof myProducts, title: string) => {
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.text(title, 20, 20);
    
    // Add date
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);
    
    let yPosition = 45;
    
    products.forEach((product, index) => {
      // Check if we need a new page
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 20;
      }
      
      // Product details
      doc.setFontSize(14);
      doc.text(`${index + 1}. ${product.name}`, 20, yPosition);
      yPosition += 7;
      
      doc.setFontSize(10);
      doc.text(`Price: $${product.price.toFixed(2)}`, 25, yPosition);
      yPosition += 5;
      
      doc.text(`Category: ${product.category}`, 25, yPosition);
      yPosition += 5;
      
      // Handle long descriptions
      const description = product.description || "No description";
      const splitDescription = doc.splitTextToSize(`Description: ${description}`, 160);
      doc.text(splitDescription, 25, yPosition);
      yPosition += (splitDescription.length * 5) + 8;
    });
    
    // Add summary
    doc.setFontSize(12);
    doc.text(`Total Products: ${products.length}`, 20, yPosition + 5);
    
    // Save the PDF
    doc.save(`${title.replace(/\s+/g, '_')}_${new Date().getTime()}.pdf`);
  };

  const handleGenerateAllPDF = () => {
    generatePDF(myProducts, "All Products");
  };

  const handleGenerateFolderPDF = () => {
    if (selectedFolder) {
      const products = productsByCategory[selectedFolder];
      generatePDF(products, `${selectedFolder} Products`);
    }
  };

  const handleShareProduct = (product: any) => {
    setSelectedProductToShare(product);
    setShareMode("product");
    setShowShareDialog(true);
  };

  const handleShareFolder = (folder: string) => {
    setSelectedFolder(folder);
    setShareMode("folder");
    setShowShareDialog(true);
  };

  const handleShareAll = () => {
    setShareMode("all");
    setShowShareDialog(true);
  };

  const handleShare = () => {
    // Logic to share the selected products/folder/all products
    console.log("Sharing:", shareMode, selectedProductToShare, selectedFolder, selectedConversations);
    setShowShareDialog(false);
  };

  const handleWhatsAppShare = () => {
    // Logic to share via WhatsApp
    console.log("Sharing via WhatsApp:", whatsappPhoneNumber, shareMode, selectedProductToShare, selectedFolder, selectedConversations);
    setShowWhatsAppDialog(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <Link to="/you">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl">All Products</h1>
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-3">
            <Link to="/create-product" className="flex-1">
              <Button className="w-full">
                <Plus className="w-5 h-5 mr-2" />
                Create Product
              </Button>
            </Link>
            
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {selectedFolder ? (
          // Show products in selected folder
          <>
            <Button
              variant="ghost"
              onClick={() => setSelectedFolder(null)}
              className="mb-2"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Folders
            </Button>

            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">{selectedFolder}</h2>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleGenerateFolderPDF}
                >
                  <FileDown className="w-4 h-4 mr-2" />
                  PDF
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShareFolder(selectedFolder)}
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {(selectedFolder === "All Products" ? myProducts : productsByCategory[selectedFolder])?.map((product) => (
                <Link key={product.id} to={`/product/${product.id}`}>
                  <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-3">
                      <h3 className="font-medium">{product.name}</h3>
                      <p className="text-blue-600 font-semibold mt-1">
                        ${product.price.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="relative">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="w-full mt-2"
                          onClick={(e) => {
                            e.preventDefault();
                            handleMenuToggle(product.id);
                          }}
                        >
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                        
                        {openMenuId === product.id && (
                          <>
                            <div 
                              className="fixed inset-0 z-10" 
                              onClick={() => setOpenMenuId(null)}
                            />
                            <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                                <Edit className="w-4 h-4" />
                                Edit Product
                              </button>
                              <button 
                                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                                onClick={() => {
                                  handleShareProduct(product);
                                  setOpenMenuId(null);
                                }}
                              >
                                <Share2 className="w-4 h-4" />
                                Share to Chat
                              </button>
                              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                                <FolderInput className="w-4 h-4" />
                                Change Folder
                              </button>
                              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                                <Star className="w-4 h-4" />
                                Mark as Featured
                              </button>
                              <div className="border-t border-gray-200 my-1" />
                              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-red-600">
                                <Trash2 className="w-4 h-4" />
                                Delete Product
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        ) : (
          // Show folders
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Product Folders</h2>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleGenerateAllPDF}
                >
                  <FileDown className="w-4 h-4 mr-2" />
                  PDF
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShareAll}
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* All Products Folder */}
            <button
              onClick={() => setSelectedFolder("All Products")}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-sm p-4 flex items-center gap-4 hover:from-blue-600 hover:to-blue-700 transition-all"
            >
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                <Folder className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left text-white">
                <h3 className="font-semibold">All Products</h3>
                <p className="text-sm opacity-90">
                  {myProducts.length} products
                </p>
              </div>
            </button>

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedFolder(category)}
                className="w-full bg-white rounded-lg shadow-sm p-4 flex items-center gap-4 hover:bg-gray-50"
              >
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Folder className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold">{category}</h3>
                  <p className="text-sm text-gray-600">
                    {productsByCategory[category].length} products
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Share Products</DialogTitle>
            <DialogDescription>
              Choose how you want to share your products.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            <Button
              type="button"
              className="w-full bg-purple-600 text-white hover:bg-purple-700"
              onClick={() => {
                setShowShareDialog(false);
                alert("Share on MyTelephone feature coming soon!");
              }}
            >
              <Phone className="w-4 h-4 mr-2" />
              Share on MyTelephone
            </Button>
            <Button
              type="button"
              className="w-full bg-green-600 text-white hover:bg-green-700"
              onClick={() => {
                setShowShareDialog(false);
                setShowWhatsAppDialog(true);
              }}
            >
              <Phone className="w-4 h-4 mr-2" />
              Share on WhatsApp
            </Button>
            <Button
              type="button"
              className="w-full bg-blue-600 text-white hover:bg-blue-700"
              onClick={handleShare}
            >
              Share
            </Button>
            <Button
              type="button"
              className="w-full bg-gray-100 text-gray-900 hover:bg-gray-200"
              onClick={() => setShowShareDialog(false)}
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* WhatsApp Share Dialog */}
      <Dialog open={showWhatsAppDialog} onOpenChange={setShowWhatsAppDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Share via WhatsApp</DialogTitle>
            <DialogDescription>
              Enter the WhatsApp phone number to share the products with.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <div className="relative">
              <input
                type="tel"
                placeholder="Enter phone number (e.g., +1234567890)"
                value={whatsappPhoneNumber}
                onChange={(e) => setWhatsappPhoneNumber(e.target.value)}
                className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2"
                onClick={() => {
                  // Mock contact selection - in real app would open contact picker
                  alert("Contact selection would open here");
                }}
              >
                <User className="w-5 h-5 text-gray-600" />
              </Button>
            </div>
            <p className="text-xs text-gray-500">
              Click the icon to select from contacts or recent calls
            </p>
          </div>
          <DialogFooter>
            <Button
              type="button"
              className="bg-gray-100 text-gray-900 hover:bg-gray-200"
              onClick={() => setShowWhatsAppDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="bg-green-600 text-white hover:bg-green-700"
              onClick={handleWhatsAppShare}
            >
              <Phone className="w-4 h-4 mr-2" />
              Share on WhatsApp
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Content Dialog */}
      <Dialog open={showAddContentDialog} onOpenChange={setShowAddContentDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Content</DialogTitle>
            <DialogDescription>
              Select the type of content you want to upload
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-blue-50"
              onClick={() => {
                setShowAddContentDialog(false);
                alert("Image upload would open here");
              }}
            >
              <Image className="w-8 h-8 text-blue-600" />
              <span className="text-sm font-medium">Image</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-purple-50"
              onClick={() => {
                setShowAddContentDialog(false);
                alert("Video upload would open here");
              }}
            >
              <Video className="w-8 h-8 text-purple-600" />
              <span className="text-sm font-medium">Video</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-red-50"
              onClick={() => {
                setShowAddContentDialog(false);
                alert("PDF upload would open here");
              }}
            >
              <FileText className="w-8 h-8 text-red-600" />
              <span className="text-sm font-medium">PDF</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-green-50"
              onClick={() => {
                setShowAddContentDialog(false);
                alert("Document upload would open here");
              }}
            >
              <File className="w-8 h-8 text-green-600" />
              <span className="text-sm font-medium">Document</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-orange-50"
              onClick={() => {
                setShowAddContentDialog(false);
                alert("Audio upload would open here");
              }}
            >
              <Music className="w-8 h-8 text-orange-600" />
              <span className="text-sm font-medium">Audio</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-pink-50"
              onClick={() => {
                setShowAddContentDialog(false);
                alert("Gallery upload would open here");
              }}
            >
              <FileImage className="w-8 h-8 text-pink-600" />
              <span className="text-sm font-medium">Gallery</span>
            </Button>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAddContentDialog(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}