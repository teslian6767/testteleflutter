import { useState } from "react";
import { Folder, MessageCircle, ArrowLeft, Coins, Clock, Check, X, FolderInput, UserCheck, Send, Inbox, Search, Phone, UserPlus, PhoneCall, ArrowDownLeft, ArrowUpRight, Filter, ArrowUpDown, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "../components/ui/sheet";
import { Badge } from "../components/ui/badge";
import { businesses, currentUser } from "../data/mockData";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

interface Message {
  id: string;
  from: typeof businesses[0];
  subject: string;
  preview: string;
  date: string;
  hasActiveConversation?: boolean;
  conversationEndsAt?: string;
  folderName?: string;
}

interface ConnectionRequest {
  id: string;
  business: typeof businesses[0];
  message: string;
  date: string;
}

export default function Messages() {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [userCredits] = useState(15); // Mock credits
  const [showCreditDialog, setShowCreditDialog] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showChangeFolderDialog, setShowChangeFolderDialog] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [showCreateFolderDialog, setShowCreateFolderDialog] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [selectedColor, setSelectedColor] = useState({ color: "text-blue-600", bgColor: "bg-blue-100" });
  const [showCallDialog, setShowCallDialog] = useState(false);
  const [showMessageDialog, setShowMessageDialog] = useState(false);

  // Filter and Sort states
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [sortBy, setSortBy] = useState<string>("date-desc"); // date-desc, date-asc, name-asc, name-desc
  const [filterType, setFilterType] = useState<string>("all"); // all, active, inactive
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [folderSearchQuery, setFolderSearchQuery] = useState("");

  const colorOptions = [
    { color: "text-blue-600", bgColor: "bg-blue-100", displayColor: "bg-blue-500" },
    { color: "text-green-600", bgColor: "bg-green-100", displayColor: "bg-green-500" },
    { color: "text-purple-600", bgColor: "bg-purple-100", displayColor: "bg-purple-500" },
    { color: "text-red-600", bgColor: "bg-red-100", displayColor: "bg-red-500" },
    { color: "text-yellow-600", bgColor: "bg-yellow-100", displayColor: "bg-yellow-500" },
    { color: "text-pink-600", bgColor: "bg-pink-100", displayColor: "bg-pink-500" },
    { color: "text-indigo-600", bgColor: "bg-indigo-100", displayColor: "bg-indigo-500" },
    { color: "text-orange-600", bgColor: "bg-orange-100", displayColor: "bg-orange-500" },
  ];

  // Mock messages data
  const inquiries: Message[] = [
    {
      id: "msg-1",
      from: businesses[0],
      subject: "Bulk Order Inquiry",
      preview: "Hi, I'm interested in ordering 100 units of your wireless mouse...",
      date: "2026-04-03"
    },
    {
      id: "msg-2",
      from: businesses[1],
      subject: "Partnership Opportunity",
      preview: "We would like to discuss a potential partnership for office supplies...",
      date: "2026-04-02",
      hasActiveConversation: true,
      conversationEndsAt: "2026-04-04 14:30"
    }
  ];

  const general: Message[] = [
    {
      id: "msg-3",
      from: businesses[3],
      subject: "Product Availability",
      preview: "Do you have the standing desk in stock? We need 20 units urgently...",
      date: "2026-04-03"
    },
    {
      id: "msg-4",
      from: businesses[2],
      subject: "Pricing Information",
      preview: "Can you provide a quote for bulk furniture orders?",
      date: "2026-04-01"
    }
  ];

  const archived: Message[] = [
    {
      id: "msg-5",
      from: businesses[4],
      subject: "Previous Order Follow-up",
      preview: "Thank you for the previous order. Everything arrived in perfect condition...",
      date: "2026-03-25"
    }
  ];

  // Mock received and sent requests
  const receivedRequests: ConnectionRequest[] = [
    {
      id: "req-1",
      business: businesses[2],
      message: "I'd like to discuss a potential bulk order for office equipment.",
      date: "2026-04-03"
    },
    {
      id: "req-2",
      business: businesses[4],
      message: "Interested in your furniture collection. Can we connect?",
      date: "2026-04-02"
    }
  ];

  const sentRequests: ConnectionRequest[] = [
    {
      id: "req-3",
      business: businesses[5],
      message: "Would love to explore partnership opportunities with your company.",
      date: "2026-04-01"
    }
  ];

  // Mock phone connects data
  interface PhoneConnect {
    id: string;
    business: typeof businesses[0];
    date: string;
    time: string;
    callType: "in-app" | "phone";
    direction: "incoming" | "outgoing";
  }

  const phoneConnects: PhoneConnect[] = [
    {
      id: "call-1",
      business: businesses[0],
      date: "2026-04-10",
      time: "10:30 AM",
      callType: "in-app",
      direction: "incoming"
    },
    {
      id: "call-2",
      business: businesses[1],
      date: "2026-04-10",
      time: "09:15 AM",
      callType: "phone",
      direction: "outgoing"
    },
    {
      id: "call-3",
      business: businesses[3],
      date: "2026-04-09",
      time: "03:45 PM",
      callType: "in-app",
      direction: "outgoing"
    },
    {
      id: "call-4",
      business: businesses[2],
      date: "2026-04-09",
      time: "11:20 AM",
      callType: "phone",
      direction: "incoming"
    },
    {
      id: "call-5",
      business: businesses[4],
      date: "2026-04-08",
      time: "02:10 PM",
      callType: "in-app",
      direction: "incoming"
    },
    {
      id: "call-6",
      business: businesses[5],
      date: "2026-04-08",
      time: "09:00 AM",
      callType: "phone",
      direction: "outgoing"
    }
  ];

  const folders = [
    {
      id: "general",
      name: "General",
      count: general.length,
      color: "text-green-600",
      bgColor: "bg-green-100",
      messages: general
    },
    {
      id: "archived",
      name: "Archived",
      count: archived.length,
      color: "text-gray-600",
      bgColor: "bg-gray-100",
      messages: archived
    }
  ];

  const getTimeRemaining = (endTime: string) => {
    const now = new Date();
    const end = new Date(endTime);
    const diff = end.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  // Add folder name to each message
  const allConversations = [
    ...inquiries.map(m => ({ ...m, folderName: "Inquiries" })),
    ...general.map(m => ({ ...m, folderName: "General" })),
    ...archived.map(m => ({ ...m, folderName: "Archived" }))
  ];

  // Combine all messages and requests for search
  const allMessages = [...inquiries, ...general, ...archived];
  const allRequests = [...receivedRequests, ...sentRequests];
  
  // Filter messages based on search
  const filteredMessages = searchQuery
    ? allMessages.filter((msg) =>
        msg.from.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.from.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.from.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.from.type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.subject?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  // Filter requests based on search
  const filteredRequests = searchQuery
    ? allRequests.filter((req) =>
        req.business.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.business.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.business.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.business.type?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header with Credits */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl">Messages</h1>
            
          </div>
        </div>
      </div>

      <div className="p-4">
        {selectedFolder ? (
          // Show messages/requests in selected folder
          <>
            <Button
              variant="ghost"
              onClick={() => setSelectedFolder(null)}
              className="mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Folders
            </Button>

            {/* System folders content */}
            {selectedFolder === "accepted" && (() => {
              // Get unique categories
              const categories = Array.from(new Set(allMessages.map(m => m.from.category)));

              // Apply filters and sorting
              let filteredMessages = allMessages.filter((message) => {
                const matchesSearch = folderSearchQuery === "" ||
                  message.from.name?.toLowerCase().includes(folderSearchQuery.toLowerCase()) ||
                  message.subject?.toLowerCase().includes(folderSearchQuery.toLowerCase());

                const matchesType = filterType === "all" ||
                  (filterType === "active" && message.hasActiveConversation) ||
                  (filterType === "inactive" && !message.hasActiveConversation);

                const matchesCategory = filterCategory === "all" || message.from.category === filterCategory;

                return matchesSearch && matchesType && matchesCategory;
              });

              // Apply sorting
              filteredMessages = [...filteredMessages].sort((a, b) => {
                if (sortBy === "date-desc") {
                  return new Date(b.date).getTime() - new Date(a.date).getTime();
                } else if (sortBy === "date-asc") {
                  return new Date(a.date).getTime() - new Date(b.date).getTime();
                } else if (sortBy === "name-asc") {
                  return a.from.name.localeCompare(b.from.name);
                } else if (sortBy === "name-desc") {
                  return b.from.name.localeCompare(a.from.name);
                }
                return 0;
              });

              const activeFiltersCount = (filterType !== "all" ? 1 : 0) + (filterCategory !== "all" ? 1 : 0);

              return (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-800">All Messages</h2>

                  <div className="flex items-center gap-2">
                    {/* Sort Dropdown */}
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-[140px] h-9">
                        <ArrowUpDown className="w-4 h-4 mr-2" />
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="date-desc">Newest First</SelectItem>
                        <SelectItem value="date-asc">Oldest First</SelectItem>
                        <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                        <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Filter Button */}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowFilterSheet(true)}
                      className="h-9"
                    >
                      <SlidersHorizontal className="w-4 h-4 mr-2" />
                      Filter
                      {activeFiltersCount > 0 && (
                        <Badge className="ml-2 bg-blue-600 text-white text-xs px-1.5 py-0">
                          {activeFiltersCount}
                        </Badge>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search messages..."
                    value={folderSearchQuery}
                    onChange={(e) => setFolderSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {filteredMessages.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    {folderSearchQuery || activeFiltersCount > 0 ? "No messages match your filters" : "No messages"}
                  </div>
                ) : (
                  filteredMessages.map((message) => (
                    <div key={message.id} className="bg-gradient-to-br from-white to-purple-50/20 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 border border-purple-100/40">
                      <div className="flex gap-4 mb-4">
                        <img
                          src={message.from.image}
                          alt={message.from.name}
                          className="w-14 h-14 rounded-xl object-cover shadow-sm"
                        />
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900">{message.from.name}</h3>
                          <p className="text-sm text-gray-600 font-medium">{message.subject}</p>
                          <p className="text-xs text-gray-500 mt-1">{message.date}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mb-4 leading-relaxed">{message.preview}</p>

                      {message.hasActiveConversation ? (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                            <div className="flex items-center gap-2">
                              <MessageCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm font-semibold text-green-700">
                                Active Conversation
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                              <Clock className="w-3 h-3" />
                              <span>Ends in {getTimeRemaining(message.conversationEndsAt!)}</span>
                            </div>
                          </div>
                          <Link to={`/chat/${message.id}`}>
                            <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-sm">
                              Continue Conversation
                            </Button>
                          </Link>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="flex-1 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white shadow-sm"
                            title="Connect"
                          >
                            <UserPlus className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-sm"
                            title="Call"
                            onClick={() => setShowCallDialog(true)}
                          >
                            <PhoneCall className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white shadow-sm"
                            title="Message"
                            onClick={() => setShowMessageDialog(true)}
                          >
                            <MessageCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
              );
            })()}

            {selectedFolder === "sent" && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Sent</h2>
                {sentRequests.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    No sent requests
                  </div>
                ) : (
                  sentRequests.map((request) => (
                    <div key={request.id} className="bg-gradient-to-br from-white to-amber-50/30 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 border border-amber-100/50">
                      <div className="flex gap-4 mb-4">
                        <img
                          src={request.business.image}
                          alt={request.business.name}
                          className="w-16 h-16 rounded-xl object-cover shadow-sm"
                        />
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900">{request.business.name}</h3>
                          <p className="text-sm text-gray-600 font-medium">{request.business.category}</p>
                          <p className="text-xs text-gray-500 mt-1">{request.date}</p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-100 rounded-lg h-fit">
                          <Clock className="w-4 h-4 text-amber-700" />
                          <span className="text-xs font-semibold text-amber-700">Pending</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">{request.message}</p>
                    </div>
                  ))
                )}
              </div>
            )}

            {selectedFolder === "received" && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-800">Received</h2>
                {receivedRequests.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    No received requests
                  </div>
                ) : (
                  receivedRequests.map((request) => (
                    <div key={request.id} className="bg-gradient-to-br from-white to-blue-50/30 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 border border-blue-100/50">
                      <div className="flex gap-4 mb-4">
                        <img
                          src={request.business.image}
                          alt={request.business.name}
                          className="w-16 h-16 rounded-xl object-cover shadow-sm"
                        />
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900">{request.business.name}</h3>
                          <p className="text-sm text-gray-600 font-medium">{request.business.category}</p>
                          <p className="text-xs text-gray-500 mt-1">{request.date}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mb-4 leading-relaxed">{request.message}</p>
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-sm">
                          <Check className="w-4 h-4 mr-2" />
                          Accept
                        </Button>
                        <Button variant="outline" className="flex-1 border-gray-300 hover:bg-gray-50">
                          <X className="w-4 h-4 mr-2" />
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Phone Connects folder content */}
            {selectedFolder === "phoneConnects" && (() => {
              // Get unique categories
              const categories = Array.from(new Set(phoneConnects.map(c => c.business.category)));

              // Apply filters and sorting
              let filteredCalls = phoneConnects.filter((call) => {
                const matchesSearch = folderSearchQuery === "" ||
                  call.business.name?.toLowerCase().includes(folderSearchQuery.toLowerCase());

                const matchesCategory = filterCategory === "all" || call.business.category === filterCategory;

                return matchesSearch && matchesCategory;
              });

              // Apply sorting
              filteredCalls = [...filteredCalls].sort((a, b) => {
                if (sortBy === "date-desc") {
                  return new Date(b.date + " " + b.time).getTime() - new Date(a.date + " " + a.time).getTime();
                } else if (sortBy === "date-asc") {
                  return new Date(a.date + " " + a.time).getTime() - new Date(b.date + " " + b.time).getTime();
                } else if (sortBy === "name-asc") {
                  return a.business.name.localeCompare(b.business.name);
                } else if (sortBy === "name-desc") {
                  return b.business.name.localeCompare(a.business.name);
                }
                return 0;
              });

              const activeFiltersCount = (filterCategory !== "all" ? 1 : 0);

              return (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Calls</h2>

                  <div className="flex items-center gap-2">
                    {/* Sort Dropdown */}
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-[140px] h-9">
                        <ArrowUpDown className="w-4 h-4 mr-2" />
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="date-desc">Newest First</SelectItem>
                        <SelectItem value="date-asc">Oldest First</SelectItem>
                        <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                        <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Filter Button */}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowFilterSheet(true)}
                      className="h-9"
                    >
                      <SlidersHorizontal className="w-4 h-4 mr-2" />
                      Filter
                      {activeFiltersCount > 0 && (
                        <Badge className="ml-2 bg-blue-600 text-white text-xs px-1.5 py-0">
                          {activeFiltersCount}
                        </Badge>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search calls..."
                    value={folderSearchQuery}
                    onChange={(e) => setFolderSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {filteredCalls.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    {folderSearchQuery || activeFiltersCount > 0 ? "No calls match your filters" : "No calls"}
                  </div>
                ) : (
                  filteredCalls.map((connect) => (
                    <div 
                      key={connect.id} 
                      className={`rounded-lg shadow-sm p-4 ${
                        connect.direction === "incoming" 
                          ? "bg-gradient-to-r from-green-50 to-white border-l-4 border-green-500" 
                          : "bg-gradient-to-r from-blue-50 to-white border-l-4 border-blue-500"
                      }`}
                    >
                      <div className="flex gap-3 mb-3">
                        <img
                          src={connect.business.image}
                          alt={connect.business.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {connect.direction === "incoming" ? (
                              <ArrowDownLeft className="w-4 h-4 text-green-600" />
                            ) : (
                              <ArrowUpRight className="w-4 h-4 text-blue-600" />
                            )}
                            <span className={`text-xs font-semibold ${
                              connect.direction === "incoming" ? "text-green-600" : "text-blue-600"
                            }`}>
                              {connect.direction === "incoming" ? "Incoming" : "Outgoing"}
                            </span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className={`text-xs font-medium ${
                              connect.callType === "in-app" ? "text-purple-600" : "text-gray-600"
                            }`}>
                              {connect.callType === "in-app" ? "MyTelephone" : "Phone"}
                            </span>
                          </div>
                          <h3 className="font-semibold">{connect.business.name}</h3>
                          <p className="text-sm text-gray-600">{connect.business.category}</p>
                          <p className="text-xs text-gray-500 mt-1">{connect.date} • {connect.time}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                          title="Connected"
                        >
                          <UserCheck className="w-5 h-5" />
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                          title="Call"
                          onClick={() => setShowCallDialog(true)}
                        >
                          <PhoneCall className="w-5 h-5" />
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                          title="Message"
                          onClick={() => setShowMessageDialog(true)}
                        >
                          <MessageCircle className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              );
            })()}

            {/* Regular folder content */}
            {folders
              .filter((f) => f.id === selectedFolder)
              .map((folder) => {
                // Get unique categories
                const categories = Array.from(new Set(folder.messages.map(m => m.from.category)));

                // Apply filters and sorting
                let filteredMessages = folder.messages.filter((message) => {
                  const matchesSearch = folderSearchQuery === "" ||
                    message.from.name?.toLowerCase().includes(folderSearchQuery.toLowerCase()) ||
                    message.subject?.toLowerCase().includes(folderSearchQuery.toLowerCase());

                  const matchesType = filterType === "all" ||
                    (filterType === "active" && message.hasActiveConversation) ||
                    (filterType === "inactive" && !message.hasActiveConversation);

                  const matchesCategory = filterCategory === "all" || message.from.category === filterCategory;

                  return matchesSearch && matchesType && matchesCategory;
                });

                // Apply sorting
                filteredMessages = [...filteredMessages].sort((a, b) => {
                  if (sortBy === "date-desc") {
                    return new Date(b.date).getTime() - new Date(a.date).getTime();
                  } else if (sortBy === "date-asc") {
                    return new Date(a.date).getTime() - new Date(b.date).getTime();
                  } else if (sortBy === "name-asc") {
                    return a.from.name.localeCompare(b.from.name);
                  } else if (sortBy === "name-desc") {
                    return b.from.name.localeCompare(a.from.name);
                  }
                  return 0;
                });

                const activeFiltersCount = (filterType !== "all" ? 1 : 0) + (filterCategory !== "all" ? 1 : 0);

                return (
                <div key={folder.id} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">{folder.name}</h2>

                    <div className="flex items-center gap-2">
                      {/* Sort Dropdown */}
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-[140px] h-9">
                          <ArrowUpDown className="w-4 h-4 mr-2" />
                          <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="date-desc">Newest First</SelectItem>
                          <SelectItem value="date-asc">Oldest First</SelectItem>
                          <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                          <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                        </SelectContent>
                      </Select>

                      {/* Filter Button */}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setShowFilterSheet(true)}
                        className="h-9"
                      >
                        <SlidersHorizontal className="w-4 h-4 mr-2" />
                        Filter
                        {activeFiltersCount > 0 && (
                          <Badge className="ml-2 bg-blue-600 text-white text-xs px-1.5 py-0">
                            {activeFiltersCount}
                          </Badge>
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Search Bar */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search in this folder..."
                      value={folderSearchQuery}
                      onChange={(e) => setFolderSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  {filteredMessages.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      {folderSearchQuery || activeFiltersCount > 0 ? "No messages match your filters" : "No messages in this folder"}
                    </div>
                  ) : (
                    filteredMessages.map((message) => (
                      <div key={message.id} className="bg-gradient-to-br from-white to-purple-50/20 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 border border-purple-100/40">
                        <div className="flex gap-4 mb-4">
                          <img
                            src={message.from.image}
                            alt={message.from.name}
                            className="w-14 h-14 rounded-xl object-cover shadow-sm"
                          />
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900">{message.from.name}</h3>
                            <p className="text-sm text-gray-600 font-medium">{message.subject}</p>
                            <p className="text-xs text-gray-500 mt-1">{message.date}</p>
                          </div>
                        </div>

                        <p className="text-sm text-gray-700 mb-4 leading-relaxed">{message.preview}</p>

                        {message.hasActiveConversation ? (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                              <div className="flex items-center gap-2">
                                <MessageCircle className="w-4 h-4 text-green-600" />
                                <span className="text-sm font-semibold text-green-700">
                                  Active Conversation
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                                <Clock className="w-3 h-3" />
                                <span>Ends in {getTimeRemaining(message.conversationEndsAt!)}</span>
                              </div>
                            </div>
                            <Link to={`/chat/${message.id}`}>
                              <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-sm">
                                Continue Conversation
                              </Button>
                            </Link>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="flex-1 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white shadow-sm"
                              title="Connect"
                            >
                              <UserPlus className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-sm"
                              title="Call"
                              onClick={() => setShowCallDialog(true)}
                            >
                              <PhoneCall className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              className="flex-1 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white shadow-sm"
                              title="Message"
                              onClick={() => setShowMessageDialog(true)}
                            >
                              <MessageCircle className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              );
              })}
          </>
        ) : (
          // Show all folders
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, category, location, or type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Search Results */}
            {searchQuery && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold">
                  Search Results ({filteredMessages.length + filteredRequests.length})
                </h2>
                
                {filteredMessages.length === 0 && filteredRequests.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    No messages found matching "{searchQuery}"
                  </div>
                ) : (
                  <>
                    {/* Filtered Messages */}
                    {filteredMessages.map((message) => (
                      <div key={message.id} className="bg-gradient-to-br from-white to-purple-50/20 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 border border-purple-100/40">
                        <div className="flex gap-4 mb-4">
                          <img
                            src={message.from.image}
                            alt={message.from.name}
                            className="w-14 h-14 rounded-xl object-cover shadow-sm"
                          />
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900">{message.from.name}</h3>
                            <p className="text-sm text-gray-600 font-medium">{message.from.category}</p>
                            <p className="text-xs text-gray-500">
                              {message.from.location} • {message.from.type}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">{message.date}</p>
                          </div>
                        </div>

                        <p className="text-sm font-bold text-gray-800 mb-1">{message.subject}</p>
                        <p className="text-sm text-gray-700 mb-4 leading-relaxed">{message.preview}</p>

                        {message.hasActiveConversation ? (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                              <div className="flex items-center gap-2">
                                <MessageCircle className="w-4 h-4 text-green-600" />
                                <span className="text-sm font-semibold text-green-700">
                                  Active Conversation
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                                <Clock className="w-3 h-3" />
                                <span>Ends in {getTimeRemaining(message.conversationEndsAt!)}</span>
                              </div>
                            </div>
                            <Link to={`/chat/${message.id}`}>
                              <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-sm">
                                Continue Conversation
                              </Button>
                            </Link>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="flex-1 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white shadow-sm"
                              title="Connect"
                            >
                              <UserPlus className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-sm"
                              title="Call"
                              onClick={() => setShowCallDialog(true)}
                            >
                              <PhoneCall className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              className="flex-1 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white shadow-sm"
                              title="Message"
                              onClick={() => setShowMessageDialog(true)}
                            >
                              <MessageCircle className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Filtered Requests */}
                    {filteredRequests.map((request) => (
                      <div key={request.id} className="bg-gradient-to-br from-white to-blue-50/30 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 border border-blue-100/50">
                        <div className="flex gap-4 mb-4">
                          <img
                            src={request.business.image}
                            alt={request.business.name}
                            className="w-16 h-16 rounded-xl object-cover shadow-sm"
                          />
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900">{request.business.name}</h3>
                            <p className="text-sm text-gray-600 font-medium">{request.business.category}</p>
                            <p className="text-xs text-gray-500">
                              {request.business.location} • {request.business.type}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">{request.date}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-4 leading-relaxed">{request.message}</p>
                        <div className="flex gap-3">
                          <Button className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-sm">
                            <Check className="w-4 h-4 mr-2" />
                            Accept
                          </Button>
                          <Button variant="outline" className="flex-1 border-gray-300 hover:bg-gray-50">
                            <X className="w-4 h-4 mr-2" />
                            Decline
                          </Button>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}

            {/* System Folders - Only show when not searching */}
            {!searchQuery && (
              <>
                <div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setSelectedFolder("accepted")}
                      className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-sm p-4 hover:from-green-600 hover:to-green-700 flex flex-col items-center text-center text-white"
                    >
                      <div className="bg-white/20 p-3 rounded-lg mb-3">
                        <MessageCircle className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">All Messages</h3>
                      <p className="text-xs text-white/80">{allMessages.length} messages</p>
                    </button>
                    
                    
                    
                    <button
                      onClick={() => setSelectedFolder("phoneConnects")}
                      className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-sm p-4 hover:from-blue-600 hover:to-blue-700 flex flex-col items-center text-center text-white"
                    >
                      <div className="bg-white/20 p-3 rounded-lg mb-3">
                        <Phone className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">Calls</h3>
                      <p className="text-xs text-white/80">{phoneConnects.length} connects</p>
                    </button>
                  </div>
                </div>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-gray-50 text-gray-500">Your Folders</span>
                  </div>
                </div>

                {/* Custom Folders */}
                <div>
                  <div className="grid grid-cols-3 gap-3">
                    {/* Create Folder Button - First */}
                    <button
                      onClick={() => setShowCreateFolderDialog(true)}
                      className="bg-white rounded-lg shadow-sm p-4 hover:bg-gray-50 flex flex-col items-center text-center border-2 border-dashed border-gray-300"
                    >
                      <div className="bg-gray-100 p-3 rounded-lg mb-3">
                        <FolderInput className="w-8 h-8 text-gray-400" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1 text-gray-700">Create Folder</h3>
                      
                    </button>
                    
                    {folders.map((folder) => (
                      <button
                        key={folder.id}
                        onClick={() => setSelectedFolder(folder.id)}
                        className="bg-white rounded-lg shadow-sm p-4 hover:bg-gray-50 flex flex-col items-center text-center"
                      >
                        <div className={`${folder.bgColor} p-3 rounded-lg mb-3`}>
                          <Folder className={`w-8 h-8 ${folder.color}`} />
                        </div>
                        <h3 className="font-semibold text-sm mb-1">{folder.name}</h3>
                        <p className="text-xs text-gray-600">{folder.count} messages</p>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Credit Dialog */}
      <Dialog open={showCreditDialog} onOpenChange={setShowCreditDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Start Conversation</DialogTitle>
            <DialogDescription>
              Start a conversation for 1 credit. Conversations auto-close in 24 hours.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowCreditDialog(false)}
            >
              Cancel
            </Button>
            <Link to={`/chat/${selectedMessage?.id}`}>
              <Button type="button">
                Start Conversation
              </Button>
            </Link>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Folder Dialog */}
      <Dialog open={showCreateFolderDialog} onOpenChange={setShowCreateFolderDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create Folder</DialogTitle>
            <DialogDescription>
              Create a new folder to organize your messages.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              type="text"
              placeholder="Folder Name"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              className="w-full"
            />
            <div className="grid grid-cols-8 gap-3">
              {colorOptions.map((option) => (
                <button
                  key={option.color}
                  onClick={() => setSelectedColor(option)}
                  className={`w-7 h-7 ${option.displayColor} rounded-full hover:opacity-80 transition-opacity ${selectedColor.color === option.color ? 'ring-4 ring-blue-500' : ''}`}
                >
                </button>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowCreateFolderDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => {
                // Add new folder logic here
                setShowCreateFolderDialog(false);
              }}
            >
              Create Folder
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
            <Button
              className="bg-green-600 hover:bg-green-700 text-white py-6 text-lg"
              onClick={() => {
                setShowMessageDialog(false);
                alert("Messaging via WhatsApp...");
              }}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              WhatsApp
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Filter Sheet */}
      <Sheet open={showFilterSheet} onOpenChange={setShowFilterSheet}>
        <SheetContent side="bottom" className="h-[70vh]">
          <SheetHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <SheetTitle>Filter Messages</SheetTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFilterType("all");
                  setFilterCategory("all");
                }}
                className="text-blue-600 hover:text-blue-700"
              >
                Clear All
              </Button>
            </div>
            <SheetDescription className="sr-only">
              Filter messages by conversation status and business category
            </SheetDescription>
          </SheetHeader>

          <div className="py-6 space-y-6 overflow-y-auto max-h-[calc(70vh-180px)]">
            {/* Conversation Status Filter - Only show for message folders, not calls */}
            {selectedFolder !== "phoneConnects" && (
              <div className="space-y-3">
                <h3 className="font-semibold text-base text-gray-900">Conversation Status</h3>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-4 py-3 rounded-lg border-2 transition-all ${
                      filterType === "all"
                        ? "border-blue-600 bg-blue-50 text-blue-700 font-semibold"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilterType("active")}
                    className={`px-4 py-3 rounded-lg border-2 transition-all ${
                      filterType === "active"
                        ? "border-green-600 bg-green-50 text-green-700 font-semibold"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    Active
                  </button>
                  <button
                    onClick={() => setFilterType("inactive")}
                    className={`px-4 py-3 rounded-lg border-2 transition-all ${
                      filterType === "inactive"
                        ? "border-gray-600 bg-gray-50 text-gray-700 font-semibold"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    Inactive
                  </button>
                </div>
              </div>
            )}

            {/* Business Category Filter */}
            {selectedFolder && (() => {
              let categories: string[] = [];

              if (selectedFolder === "phoneConnects") {
                categories = Array.from(new Set(phoneConnects.map(c => c.business.category)));
              } else if (selectedFolder === "accepted") {
                categories = Array.from(new Set(allMessages.map(m => m.from.category)));
              } else {
                const folder = folders.find(f => f.id === selectedFolder);
                if (folder) {
                  categories = Array.from(new Set(folder.messages.map(m => m.from.category)));
                }
              }

              return (
                <div key="category-filter" className="space-y-3">
                  <h3 className="font-semibold text-base text-gray-900">Business Category</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setFilterCategory("all")}
                      className={`px-4 py-3 rounded-lg border-2 transition-all text-sm ${
                        filterCategory === "all"
                          ? "border-blue-600 bg-blue-50 text-blue-700 font-semibold"
                          : "border-gray-200 hover:border-gray-300 text-gray-700"
                      }`}
                    >
                      All Categories
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setFilterCategory(category)}
                        className={`px-4 py-3 rounded-lg border-2 transition-all text-sm ${
                          filterCategory === category
                            ? "border-purple-600 bg-purple-50 text-purple-700 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-700"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t">
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowFilterSheet(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => setShowFilterSheet(false)}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}