import { useState } from "react";
import { Folder, ArrowLeft, Check, X, Clock, FolderInput, UserCheck, Send, Inbox, Search, ArrowUpDown, SlidersHorizontal } from "lucide-react";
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
import {
  connectedBusinesses,
  buyersNetwork,
  sellersNetwork,
  receivedRequests,
  sentRequests
} from "../data/mockData";

export default function Network() {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showChangeFolderDialog, setShowChangeFolderDialog] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState<any>(null);
  const [showCreateFolderDialog, setShowCreateFolderDialog] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [selectedColor, setSelectedColor] = useState({ color: "text-blue-600", bgColor: "bg-blue-100" });

  // Filter and Sort states
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [sortBy, setSortBy] = useState<string>("name-asc"); // name-asc, name-desc, location-asc, location-desc
  const [filterBusinessType, setFilterBusinessType] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterLocation, setFilterLocation] = useState<string>("all");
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

  const folders = [
    {
      id: "all",
      name: "All Connections",
      count: connectedBusinesses.length,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      businesses: connectedBusinesses
    },
    {
      id: "buyers",
      name: "Buyers",
      count: buyersNetwork.length,
      color: "text-green-600",
      bgColor: "bg-green-100",
      businesses: buyersNetwork
    },
    {
      id: "sellers",
      name: "Sellers",
      count: sellersNetwork.length,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      businesses: sellersNetwork
    }
  ];

  // Add folder name to each business
  const businessesWithFolder = connectedBusinesses.map(business => ({
    ...business,
    folderName: folders.find(f => f.businesses.some(b => b.id === business.id))?.name || "All Connections"
  }));

  // Combine all businesses for search
  const allBusinesses = connectedBusinesses;
  const allRequests = [...receivedRequests, ...sentRequests];

  // Filter businesses based on search
  const filteredBusinesses = searchQuery
    ? allBusinesses.filter((business) =>
        business.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.type?.toLowerCase().includes(searchQuery.toLowerCase())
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
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4">
          <h1 className="text-2xl">Network</h1>
        </div>
      </div>

      <div className="p-4">
        {selectedFolder ? (
          // Show businesses/requests in selected folder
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
              // Get unique values for filters
              const businessTypes = Array.from(new Set(connectedBusinesses.map(b => b.type).filter(Boolean)));
              const categories = Array.from(new Set(connectedBusinesses.map(b => b.category)));
              const locations = Array.from(new Set(connectedBusinesses.map(b => b.location)));

              // Apply filters and sorting
              let filteredBusinesses = connectedBusinesses.filter((business) => {
                const matchesSearch = folderSearchQuery === "" ||
                  business.name?.toLowerCase().includes(folderSearchQuery.toLowerCase()) ||
                  business.category?.toLowerCase().includes(folderSearchQuery.toLowerCase()) ||
                  business.location?.toLowerCase().includes(folderSearchQuery.toLowerCase());

                const matchesType = filterBusinessType === "all" || business.type === filterBusinessType;
                const matchesCategory = filterCategory === "all" || business.category === filterCategory;
                const matchesLocation = filterLocation === "all" || business.location === filterLocation;

                return matchesSearch && matchesType && matchesCategory && matchesLocation;
              });

              // Apply sorting
              filteredBusinesses = [...filteredBusinesses].sort((a, b) => {
                if (sortBy === "name-asc") {
                  return a.name.localeCompare(b.name);
                } else if (sortBy === "name-desc") {
                  return b.name.localeCompare(a.name);
                } else if (sortBy === "location-asc") {
                  return a.location.localeCompare(b.location);
                } else if (sortBy === "location-desc") {
                  return b.location.localeCompare(a.location);
                }
                return 0;
              });

              const activeFiltersCount =
                (filterBusinessType !== "all" ? 1 : 0) +
                (filterCategory !== "all" ? 1 : 0) +
                (filterLocation !== "all" ? 1 : 0);

              return (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">All Connections</h2>

                  <div className="flex items-center gap-2">
                    {/* Sort Dropdown */}
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-[140px] h-9">
                        <ArrowUpDown className="w-4 h-4 mr-2" />
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                        <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                        <SelectItem value="location-asc">Location (A-Z)</SelectItem>
                        <SelectItem value="location-desc">Location (Z-A)</SelectItem>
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
                    placeholder="Search connections..."
                    value={folderSearchQuery}
                    onChange={(e) => setFolderSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {filteredBusinesses.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    {folderSearchQuery || activeFiltersCount > 0 ? "No connections match your filters" : "No connections"}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredBusinesses.map((business) => (
                      <div key={business.id} className="bg-gradient-to-br from-white to-gray-50/50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-4 border border-gray-100">
                        <Link
                          to={`/profile/${business.id}`}
                          className="flex items-center gap-3"
                        >
                          <img
                            src={business.image}
                            alt={business.name}
                            className="w-14 h-14 rounded-xl object-cover shadow-sm"
                          />
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900">{business.name}</h4>
                            <p className="text-sm text-gray-600 font-medium">{business.category}</p>
                            {business.type && (
                              <p className="text-xs text-gray-500 mt-0.5">{business.type}</p>
                            )}
                            <p className="text-xs text-gray-500 mt-0.5">{business.location}</p>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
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
                <h2 className="text-xl font-semibold">Received</h2>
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

            {/* Regular folder content */}
            {folders
              .filter((f) => f.id === selectedFolder)
              .map((folder) => {
                // Get unique values for filters
                const businessTypes = Array.from(new Set(folder.businesses.map(b => b.type).filter(Boolean)));
                const categories = Array.from(new Set(folder.businesses.map(b => b.category)));
                const locations = Array.from(new Set(folder.businesses.map(b => b.location)));

                // Apply filters and sorting
                let filteredBusinesses = folder.businesses.filter((business) => {
                  const matchesSearch = folderSearchQuery === "" ||
                    business.name?.toLowerCase().includes(folderSearchQuery.toLowerCase()) ||
                    business.category?.toLowerCase().includes(folderSearchQuery.toLowerCase()) ||
                    business.location?.toLowerCase().includes(folderSearchQuery.toLowerCase());

                  const matchesType = filterBusinessType === "all" || business.type === filterBusinessType;
                  const matchesCategory = filterCategory === "all" || business.category === filterCategory;
                  const matchesLocation = filterLocation === "all" || business.location === filterLocation;

                  return matchesSearch && matchesType && matchesCategory && matchesLocation;
                });

                // Apply sorting
                filteredBusinesses = [...filteredBusinesses].sort((a, b) => {
                  if (sortBy === "name-asc") {
                    return a.name.localeCompare(b.name);
                  } else if (sortBy === "name-desc") {
                    return b.name.localeCompare(a.name);
                  } else if (sortBy === "location-asc") {
                    return a.location.localeCompare(b.location);
                  } else if (sortBy === "location-desc") {
                    return b.location.localeCompare(a.location);
                  }
                  return 0;
                });

                const activeFiltersCount =
                  (filterBusinessType !== "all" ? 1 : 0) +
                  (filterCategory !== "all" ? 1 : 0) +
                  (filterLocation !== "all" ? 1 : 0);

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
                          <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                          <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                          <SelectItem value="location-asc">Location (A-Z)</SelectItem>
                          <SelectItem value="location-desc">Location (Z-A)</SelectItem>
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

                  {filteredBusinesses.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      {folderSearchQuery || activeFiltersCount > 0 ? "No businesses match your filters" : "No businesses in this folder"}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredBusinesses.map((business) => (
                        <div key={business.id} className="bg-gradient-to-br from-white to-gray-50/50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-4 border border-gray-100">
                          <Link
                            to={`/profile/${business.id}`}
                            className="flex items-center gap-3"
                          >
                            <img
                              src={business.image}
                              alt={business.name}
                              className="w-14 h-14 rounded-xl object-cover shadow-sm"
                            />
                            <div className="flex-1">
                              <h4 className="font-bold text-gray-900">{business.name}</h4>
                              <p className="text-sm text-gray-600 font-medium">{business.category}</p>
                              {business.type && (
                                <p className="text-xs text-gray-500 mt-0.5">{business.type}</p>
                              )}
                            </div>
                          </Link>
                          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                            <div className={`flex items-center gap-1.5 text-sm ${folder.color} ${folder.bgColor} px-3 py-1.5 rounded-lg flex-1`}>
                              <Folder className="w-4 h-4" />
                              <span className="font-medium">{folder.name}</span>
                            </div>
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                setSelectedBusiness(business);
                                setShowChangeFolderDialog(true);
                              }}
                              className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Change folder"
                            >
                              <FolderInput className="w-5 h-5 text-blue-600" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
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
                  Search Results ({filteredBusinesses.length + filteredRequests.length})
                </h2>
                
                {filteredBusinesses.length === 0 && filteredRequests.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    No connections found matching "{searchQuery}"
                  </div>
                ) : (
                  <>
                    {/* Filtered Businesses */}
                    {filteredBusinesses.length > 0 && (
                      <div className="space-y-3">
                        {filteredBusinesses.map((business) => {
                          // Find which folder this business belongs to
                          const businessFolder = folders.find(f =>
                            f.businesses.some(b => b.id === business.id)
                          );

                          return (
                            <div key={business.id} className="bg-gradient-to-br from-white to-gray-50/50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-4 border border-gray-100">
                              <Link
                                to={`/profile/${business.id}`}
                                className="flex items-center gap-3"
                              >
                                <img
                                  src={business.image}
                                  alt={business.name}
                                  className="w-14 h-14 rounded-xl object-cover shadow-sm"
                                />
                                <div className="flex-1">
                                  <h4 className="font-bold text-gray-900">{business.name}</h4>
                                  <p className="text-sm text-gray-600 font-medium">{business.category}</p>
                                  <p className="text-xs text-gray-500 mt-0.5">
                                    {business.location} • {business.type}
                                  </p>
                                </div>
                              </Link>
                              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                                <div className={`flex items-center gap-1.5 text-xs ${businessFolder?.color || 'text-blue-600'} ${businessFolder?.bgColor || 'bg-blue-100'} px-3 py-1.5 rounded-lg flex-1`}>
                                  <Folder className="w-3 h-3" />
                                  <span className="font-medium">{businessFolder?.name || "All Connections"}</span>
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setSelectedBusiness(business);
                                    setShowChangeFolderDialog(true);
                                  }}
                                  className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                                  title="Change folder"
                                >
                                  <FolderInput className="w-5 h-5 text-blue-600" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Filtered Requests */}
                    {filteredRequests.map((request) => (
                      <div key={request.id} className="bg-white rounded-lg shadow-sm p-4">
                        <div className="flex gap-3 mb-3">
                          <img
                            src={request.business.image}
                            alt={request.business.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold">{request.business.name}</h3>
                            <p className="text-sm text-gray-600">{request.business.category}</p>
                            <p className="text-xs text-gray-500">
                              {request.business.location} • {request.business.type}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">{request.date}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-4">{request.message}</p>
                        <div className="flex gap-2">
                          <Button className="flex-1">
                            <Check className="w-4 h-4 mr-2" />
                            Accept
                          </Button>
                          <Button variant="outline" className="flex-1">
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
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setSelectedFolder("accepted")}
                      className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-sm p-4 hover:from-green-600 hover:to-green-700 flex flex-col items-center text-center text-white"
                    >
                      <div className="bg-white/20 p-3 rounded-lg mb-3">
                        <UserCheck className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">All Connections</h3>
                      
                    </button>
                    
                    <button
                      onClick={() => setSelectedFolder("sent")}
                      className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-sm p-4 hover:from-blue-600 hover:to-blue-700 flex flex-col items-center text-center text-white"
                    >
                      <div className="bg-white/20 p-3 rounded-lg mb-3">
                        <Send className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">Sent</h3>
                      
                    </button>
 
                    <button
                      onClick={() => setSelectedFolder("received")}
                      className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-sm p-4 hover:from-purple-600 hover:to-purple-700 flex flex-col items-center text-center text-white"
                    >
                      <div className="bg-white/20 p-3 rounded-lg mb-3">
                        <Inbox className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">Received</h3>
                      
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
                    
                    {/* Only show Buyers and Sellers folders */}
                    {folders.filter(f => f.id === "buyers" || f.id === "sellers").map((folder) => (
                      <button
                        key={folder.id}
                        onClick={() => setSelectedFolder(folder.id)}
                        className="bg-white rounded-lg shadow-sm p-4 hover:bg-gray-50 flex flex-col items-center text-center"
                      >
                        <div className={`${folder.bgColor} p-3 rounded-lg mb-3`}>
                          <Folder className={`w-7 h-7 ${folder.color}`} />
                        </div>
                        <h3 className="font-semibold text-sm mb-1">{folder.name}</h3>
                        <p className="text-xs text-gray-600">{folder.count} businesses</p>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Change Folder Dialog */}
      <Dialog open={showChangeFolderDialog} onOpenChange={setShowChangeFolderDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Change Folder</DialogTitle>
            <DialogDescription>
              Select a folder to move {selectedBusiness?.name} to.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-3">
            {folders.map((folder) => (
              <button
                key={folder.id}
                onClick={() => {
                  // Handle change folder logic here
                  setShowChangeFolderDialog(false);
                }}
                className="bg-white rounded-lg shadow-sm p-4 hover:bg-gray-50 flex flex-col items-center text-center"
              >
                <div className={`${folder.bgColor} p-3 rounded-lg mb-3`}>
                  <Folder className={`w-8 h-8 ${folder.color}`} />
                </div>
                <h3 className="font-semibold text-sm mb-1">{folder.name}</h3>
                <p className="text-xs text-gray-600">{folder.count} businesses</p>
              </button>
            ))}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowChangeFolderDialog(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Folder Dialog */}
      <Dialog open={showCreateFolderDialog} onOpenChange={setShowCreateFolderDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create Folder</DialogTitle>
            <DialogDescription>
              Enter a name and select a color for your new folder.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              type="text"
              placeholder="Folder Name"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="grid grid-cols-8 gap-3">
              {colorOptions.map((color) => (
                <button
                  key={color.color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 ${color.displayColor} rounded-full hover:opacity-80 transition-opacity ${selectedColor.color === color.color ? "ring-4 ring-blue-500" : ""}`}
                >
                </button>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowCreateFolderDialog(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                // Handle create folder logic here
                setShowCreateFolderDialog(false);
              }}
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Filter Sheet */}
      <Sheet open={showFilterSheet} onOpenChange={setShowFilterSheet}>
        <SheetContent side="bottom" className="h-[70vh]">
          <SheetHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <SheetTitle>Filter Connections</SheetTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFilterBusinessType("all");
                  setFilterCategory("all");
                  setFilterLocation("all");
                }}
                className="text-blue-600 hover:text-blue-700"
              >
                Clear All
              </Button>
            </div>
            <SheetDescription className="sr-only">
              Filter connections by business type, category, and location
            </SheetDescription>
          </SheetHeader>

          <div className="py-6 space-y-6 overflow-y-auto max-h-[calc(70vh-180px)]">
            {/* Business Type Filter */}
            {selectedFolder && (() => {
              let businessTypes: string[] = [];

              if (selectedFolder === "accepted") {
                businessTypes = Array.from(new Set(connectedBusinesses.map(b => b.type).filter(Boolean)));
              } else {
                const folder = folders.find(f => f.id === selectedFolder);
                if (folder) {
                  businessTypes = Array.from(new Set(folder.businesses.map(b => b.type).filter(Boolean)));
                }
              }

              return businessTypes.length > 0 ? (
                <div className="space-y-3">
                  <h3 className="font-semibold text-base text-gray-900">Business Type</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setFilterBusinessType("all")}
                      className={`px-4 py-3 rounded-lg border-2 transition-all text-sm ${
                        filterBusinessType === "all"
                          ? "border-blue-600 bg-blue-50 text-blue-700 font-semibold"
                          : "border-gray-200 hover:border-gray-300 text-gray-700"
                      }`}
                    >
                      All Types
                    </button>
                    {businessTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => setFilterBusinessType(type)}
                        className={`px-4 py-3 rounded-lg border-2 transition-all text-sm ${
                          filterBusinessType === type
                            ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-700"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null;
            })()}

            {/* Business Category Filter */}
            {selectedFolder && (() => {
              let categories: string[] = [];

              if (selectedFolder === "accepted") {
                categories = Array.from(new Set(connectedBusinesses.map(b => b.category)));
              } else {
                const folder = folders.find(f => f.id === selectedFolder);
                if (folder) {
                  categories = Array.from(new Set(folder.businesses.map(b => b.category)));
                }
              }

              return (
                <div className="space-y-3">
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

            {/* Location Filter */}
            {selectedFolder && (() => {
              let locations: string[] = [];

              if (selectedFolder === "accepted") {
                locations = Array.from(new Set(connectedBusinesses.map(b => b.location)));
              } else {
                const folder = folders.find(f => f.id === selectedFolder);
                if (folder) {
                  locations = Array.from(new Set(folder.businesses.map(b => b.location)));
                }
              }

              return (
                <div className="space-y-3">
                  <h3 className="font-semibold text-base text-gray-900">Location</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setFilterLocation("all")}
                      className={`px-4 py-3 rounded-lg border-2 transition-all text-sm ${
                        filterLocation === "all"
                          ? "border-blue-600 bg-blue-50 text-blue-700 font-semibold"
                          : "border-gray-200 hover:border-gray-300 text-gray-700"
                      }`}
                    >
                      All Locations
                    </button>
                    {locations.map((location) => (
                      <button
                        key={location}
                        onClick={() => setFilterLocation(location)}
                        className={`px-4 py-3 rounded-lg border-2 transition-all text-sm ${
                          filterLocation === location
                            ? "border-green-600 bg-green-50 text-green-700 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-700"
                        }`}
                      >
                        {location}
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