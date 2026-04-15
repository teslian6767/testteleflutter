import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Plus, Folder, MoreVertical, Edit, FolderInput, Star, Trash2, Search, FileDown, Share2, Phone, User, Image, Video, FileText, File, Music, FileImage } from "lucide-react";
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

// Mock content data
const mockContent = [
  {
    id: 1,
    name: "Product Catalog 2024",
    type: "PDF",
    category: "Documents",
    thumbnail: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400",
    size: "2.4 MB",
    date: "2024-01-15"
  },
  {
    id: 2,
    name: "Company Introduction",
    type: "Video",
    category: "Videos",
    thumbnail: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=400",
    size: "15.8 MB",
    date: "2024-01-14"
  },
  {
    id: 3,
    name: "Product Photography",
    type: "Image",
    category: "Images",
    thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    size: "3.2 MB",
    date: "2024-01-13"
  },
  {
    id: 4,
    name: "Business Presentation",
    type: "PDF",
    category: "Documents",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400",
    size: "5.1 MB",
    date: "2024-01-12"
  },
  {
    id: 5,
    name: "Factory Tour Video",
    type: "Video",
    category: "Videos",
    thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400",
    size: "28.5 MB",
    date: "2024-01-11"
  },
  {
    id: 6,
    name: "Product Specifications",
    type: "Document",
    category: "Documents",
    thumbnail: "https://images.unsplash.com/photo-1568667256549-094345857637?w=400",
    size: "1.8 MB",
    date: "2024-01-10"
  },
  {
    id: 7,
    name: "Brand Guidelines",
    type: "PDF",
    category: "Documents",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    size: "4.3 MB",
    date: "2024-01-09"
  },
  {
    id: 8,
    name: "Product Showcase",
    type: "Image",
    category: "Images",
    thumbnail: "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400",
    size: "2.1 MB",
    date: "2024-01-08"
  },
  {
    id: 9,
    name: "Customer Testimonials",
    type: "Video",
    category: "Videos",
    thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400",
    size: "12.4 MB",
    date: "2024-01-07"
  },
  {
    id: 10,
    name: "Marketing Materials",
    type: "Image",
    category: "Images",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    size: "6.7 MB",
    date: "2024-01-06"
  },
  {
    id: 11,
    name: "Price List",
    type: "PDF",
    category: "Documents",
    thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400",
    size: "0.9 MB",
    date: "2024-01-05"
  },
  {
    id: 12,
    name: "Background Music",
    type: "Audio",
    category: "Audio",
    thumbnail: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400",
    size: "4.5 MB",
    date: "2024-01-04"
  },
];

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

export default function Content() {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [shareMode, setShareMode] = useState<"content" | "folder" | "all">("content");
  const [selectedContentToShare, setSelectedContentToShare] = useState<any>(null);
  const [selectedConversations, setSelectedConversations] = useState<string[]>([]);
  const [showWhatsAppDialog, setShowWhatsAppDialog] = useState(false);
  const [whatsappPhoneNumber, setWhatsappPhoneNumber] = useState("");
  const [showAddContentDialog, setShowAddContentDialog] = useState(false);

  // Group content by category
  const contentByCategory = mockContent.reduce((acc, content) => {
    if (!acc[content.category]) {
      acc[content.category] = [];
    }
    acc[content.category].push(content);
    return acc;
  }, {} as Record<string, typeof mockContent>);

  const categories = Object.keys(contentByCategory);

  const handleMenuToggle = (contentId: number) => {
    setOpenMenuId(openMenuId === contentId ? null : contentId);
  };

  const handleShareContent = (content: any) => {
    setSelectedContentToShare(content);
    setShareMode("content");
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
    console.log("Sharing:", shareMode, selectedContentToShare, selectedFolder, selectedConversations);
    setShowShareDialog(false);
  };

  const handleWhatsAppShare = () => {
    console.log("Sharing via WhatsApp:", whatsappPhoneNumber, shareMode, selectedContentToShare, selectedFolder, selectedConversations);
    setShowWhatsAppDialog(false);
  };

  const getContentIcon = (type: string) => {
    switch (type) {
      case "Image":
        return <Image className="w-6 h-6 text-blue-600" />;
      case "Video":
        return <Video className="w-6 h-6 text-purple-600" />;
      case "PDF":
        return <FileText className="w-6 h-6 text-red-600" />;
      case "Document":
        return <File className="w-6 h-6 text-green-600" />;
      case "Audio":
        return <Music className="w-6 h-6 text-orange-600" />;
      default:
        return <File className="w-6 h-6 text-gray-600" />;
    }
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
            <h1 className="text-2xl">Content</h1>
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search content..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <Button
            className="w-full"
            onClick={() => setShowAddContentDialog(true)}
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Content
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {selectedFolder ? (
          // Show content in selected folder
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
                  onClick={() => handleShareFolder(selectedFolder)}
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {(selectedFolder === "All Content" ? mockContent : contentByCategory[selectedFolder])?.map((content) => (
                <div key={content.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative">
                    <img
                      src={content.thumbnail}
                      alt={content.name}
                      className="w-full h-40 object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-white rounded-lg p-1 shadow">
                      {getContentIcon(content.type)}
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium line-clamp-1">{content.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{content.type}</p>
                    <p className="text-xs text-gray-500 mt-1">{content.size} • {content.date}</p>
                    <div className="relative">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="w-full mt-2"
                        onClick={(e) => {
                          e.preventDefault();
                          handleMenuToggle(content.id);
                        }}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                      
                      {openMenuId === content.id && (
                        <>
                          <div 
                            className="fixed inset-0 z-10" 
                            onClick={() => setOpenMenuId(null)}
                          />
                          <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                            <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                              <Edit className="w-4 h-4" />
                              Edit Content
                            </button>
                            <button 
                              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                              onClick={() => {
                                handleShareContent(content);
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
                              Delete Content
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          // Show folders
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Content Folders</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={handleShareAll}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>

            {/* All Content Folder */}
            <button
              onClick={() => setSelectedFolder("All Content")}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg shadow-sm p-4 flex items-center gap-4 hover:from-purple-600 hover:to-purple-700 transition-all"
            >
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                <Folder className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left text-white">
                <h3 className="font-semibold">All Content</h3>
                <p className="text-sm opacity-90">
                  {mockContent.length} items
                </p>
              </div>
            </button>

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedFolder(category)}
                className="w-full bg-white rounded-lg shadow-sm p-4 flex items-center gap-4 hover:bg-gray-50"
              >
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Folder className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold">{category}</h3>
                  <p className="text-sm text-gray-600">
                    {contentByCategory[category].length} items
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
            <DialogTitle>Share Content</DialogTitle>
            <DialogDescription>
              Choose how you want to share your content.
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
              Enter the WhatsApp phone number to share the content with.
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