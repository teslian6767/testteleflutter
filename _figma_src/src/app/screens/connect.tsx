import { useState } from "react";
import { Search, MapPin, UserPlus, Phone, MessageCircle, PhoneCall, UserCheck, Filter, X, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import { businesses } from "../data/mockData";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "../components/ui/sheet";
import { Checkbox } from "../components/ui/checkbox";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import logo from "../assets/logo.png";
import { CreateLeadDialog } from "../components/CreateLeadDialog";

export default function Connect() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchMode, setSearchMode] = useState<"businesses" | "products">("businesses");
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  const [locationSearch, setLocationSearch] = useState("");
  const [showCallDialog, setShowCallDialog] = useState(false);
  const [showMessageDialog, setShowMessageDialog] = useState(false);
  
  // Multi-select filter states
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedDeliveryOptions, setSelectedDeliveryOptions] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [selectedFilterCategory, setSelectedFilterCategory] = useState<string>("type");
  
  // Temp states for filter sheet (before applying)
  const [tempTypes, setTempTypes] = useState<string[]>([]);
  const [tempCategories, setTempCategories] = useState<string[]>([]);
  const [tempDeliveryOptions, setTempDeliveryOptions] = useState<string[]>([]);
  const [tempMinPrice, setTempMinPrice] = useState<string>("");
  const [tempMaxPrice, setTempMaxPrice] = useState<string>("");
  
  // Search states for filter options
  const [typeSearch, setTypeSearch] = useState<string>("");
  const [categorySearch, setCategorySearch] = useState<string>("");
  const [deliverySearch, setDeliverySearch] = useState<string>("");

  // Extract unique locations from businesses
  const locations = ["all", ...Array.from(new Set(businesses.map(b => b.location)))];
  
  // Filter locations based on search
  const filteredLocations = locations.filter(location => 
    location.toLowerCase().includes(locationSearch.toLowerCase())
  );
  
  // Business types
  const businessTypes = ["Shop", "Wholesaler", "Manufacturer", "Exporter", "Services", "Importers"];

  // Business categories
  const businessCategories = Array.from(new Set(businesses.map(b => b.category)));

  // Delivery options
  const deliveryOptions = ["Standard", "Express"];

  const filteredBusinesses = businesses.filter(business => {
    const matchesSearch = 
      business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      business.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      business.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation = selectedLocation === "all" || business.location === selectedLocation;
    
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(business.type || "");
    
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(business.category);
    
    const matchesDelivery = selectedDeliveryOptions.length === 0 || 
      (business.deliveryOptions && business.deliveryOptions.some(option => selectedDeliveryOptions.includes(option)));
    
    return matchesSearch && matchesLocation && matchesType && matchesCategory && matchesDelivery;
  });

  // Handler functions
  const handleOpenFilters = () => {
    setTempTypes(selectedTypes);
    setTempCategories(selectedCategories);
    setTempDeliveryOptions(selectedDeliveryOptions);
    setTempMinPrice(minPrice);
    setTempMaxPrice(maxPrice);
    setShowFilterSheet(true);
  };

  const handleClearFilters = () => {
    setTempTypes([]);
    setTempCategories([]);
    setTempDeliveryOptions([]);
    setTempMinPrice("");
    setTempMaxPrice("");
  };

  const handleApplyFilters = () => {
    setSelectedTypes(tempTypes);
    setSelectedCategories(tempCategories);
    setSelectedDeliveryOptions(tempDeliveryOptions);
    setMinPrice(tempMinPrice);
    setMaxPrice(tempMaxPrice);
    setShowFilterSheet(false);
  };

  const totalActiveFilters = selectedTypes.length + selectedCategories.length + selectedDeliveryOptions.length;

  // Separate businesses based on user's interests
  const sellToBusinesses = filteredBusinesses.slice(0, 4); // Mock: businesses user wants to sell to
  const buyFromBusinesses = filteredBusinesses.slice(4, 8); // Mock: businesses user wants to buy from
  const recommendedBusinesses = filteredBusinesses.slice(8); // Mock: recommended connections

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white sticky top-0 z-10 border-b border-gray-200">
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-12 w-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">MyTelephone</h1>
          </div>
          
          {/* Search bar with inline toggle */}
          <div className="flex items-center gap-2">
            {/* Toggle between Businesses and Products */}
            <button
              onClick={() => setSearchMode(searchMode === "businesses" ? "products" : "businesses")}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                searchMode === "products" ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${
                  searchMode === "products" ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
            
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder={searchMode === "businesses" ? "Search businesses, phone no...." : "Search products..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="bg-purple-600 text-white border-0 hover:bg-purple-700">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <div className="px-2 py-2 border-b border-gray-200">
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search locations..."
                      value={locationSearch}
                      onChange={(e) => setLocationSearch(e.target.value)}
                      className="pl-8 h-8 text-sm"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                </div>
                <div className="max-h-[200px] overflow-y-auto">
                  {filteredLocations.length === 0 ? (
                    <div className="px-2 py-6 text-center text-sm text-gray-500">
                      No locations found
                    </div>
                  ) : (
                    <>
                      <SelectItem value="all">All Locations</SelectItem>
                      {filteredLocations.slice(1).map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </>
                  )}
                </div>
              </SelectContent>
            </Select>

            <Button
              size="m"
              className="bg-blue-800 hover:bg-blue-700 text-white"
              onClick={handleOpenFilters}
            >
              <Filter className="w-5 h-5 mr-2" />
              Filter
              {totalActiveFilters > 0 && (
                <Badge className="ml-2 bg-red-500 text-white text-xs">
                  {totalActiveFilters}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Sell To Section */}
        {sellToBusinesses.length > 0 && (
          <div>
            
            
          </div>
        )}

        {/* Buy From Section */}
        {buyFromBusinesses.length > 0 && (
          <div>
            
            
          </div>
        )}

        {/* Recommended Business Profiles Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Recommended For You</h2>
          <div className="grid grid-cols-2 gap-4">
            {filteredBusinesses.map((business) => (
              <div
                key={business.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                <Link to={`/profile/${business.id}`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={business.image}
                      alt={business.name}
                      className="w-full h-36 object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </Link>

                <div className="p-4 space-y-3">
                  <div>
                    <Link to={`/profile/${business.id}`}>
                      <h3 className="font-bold text-base text-gray-900 hover:text-blue-600 transition-colors duration-200 mb-1.5 line-clamp-1">
                        {business.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-600 font-medium">{business.category}</p>
                    {business.type && (
                      <p className="text-xs text-gray-500 mt-0.5">{business.type}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-sm bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-3 py-2 rounded-lg">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span className="text-xs font-medium">{business.location}</span>
                  </div>

                  <div className="flex gap-2 pt-1">
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-sm hover:shadow-md transition-all duration-200"
                      title={business.isConnected ? "Connected" : "Connect"}
                    >
                      {business.isConnected ? (
                        <UserCheck className="w-4 h-4" />
                      ) : (
                        <UserPlus className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-sm hover:shadow-md transition-all duration-200"
                      title="Call"
                      onClick={() => setShowCallDialog(true)}
                    >
                      <PhoneCall className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white shadow-sm hover:shadow-md transition-all duration-200"
                      title="Message"
                      onClick={() => setShowMessageDialog(true)}
                    >
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Connections Section */}
        {recommendedBusinesses.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Recommended Connections</h2>
            <div className="grid grid-cols-2 gap-4">
              {recommendedBusinesses.map((business) => (
                <div
                  key={business.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  <Link to={`/profile/${business.id}`}>
                    <div className="relative overflow-hidden">
                      <img
                        src={business.image}
                        alt={business.name}
                        className="w-full h-36 object-cover transition-transform duration-300 hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                  </Link>

                  <div className="p-4 space-y-3">
                    <div>
                      <Link to={`/profile/${business.id}`}>
                        <h3 className="font-bold text-base text-gray-900 hover:text-blue-600 transition-colors duration-200 mb-1.5 line-clamp-1">
                          {business.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-600 font-medium">{business.category}</p>
                      {business.type && (
                        <p className="text-xs text-gray-500 mt-0.5">{business.type}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-sm bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-3 py-2 rounded-lg">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span className="text-xs font-medium">{business.location}</span>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <Button
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-sm hover:shadow-md transition-all duration-200"
                        title={business.isConnected ? "Connected" : "Connect"}
                      >
                        {business.isConnected ? (
                          <UserCheck className="w-4 h-4" />
                        ) : (
                          <UserPlus className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-sm hover:shadow-md transition-all duration-200"
                        title="Call"
                        onClick={() => setShowCallDialog(true)}
                      >
                        <PhoneCall className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white shadow-sm hover:shadow-md transition-all duration-200"
                        title="Message"
                        onClick={() => setShowMessageDialog(true)}
                      >
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {filteredBusinesses.length === 0 && (
          <div className="col-span-2 text-center py-12 text-gray-500">
            No businesses found matching your search
          </div>
        )}
      </div>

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

      {/* Filter Sheet */}
      <Sheet open={showFilterSheet} onOpenChange={setShowFilterSheet}>
        <SheetContent side="bottom" className="h-[80vh]">
          <SheetHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <SheetTitle>Filters</SheetTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearFilters}
                className="text-blue-600 hover:text-blue-700"
              >
                Clear All
              </Button>
            </div>
            <SheetDescription className="sr-only">
              Filter businesses by type, category, and delivery options
            </SheetDescription>
          </SheetHeader>
          
          <div className="py-6 space-y-6 overflow-y-auto max-h-[calc(80vh-180px)]">
            {/* Two-column layout: Left sidebar with filter categories, Right panel with options */}
            <div className="flex h-full">
              {/* Left Sidebar - Filter Categories */}
              <div className="w-1/3 border-r pr-4 space-y-2">
                <button
                  onClick={() => setSelectedFilterCategory("type")}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    selectedFilterCategory === "type"
                      ? "bg-blue-100 text-blue-600 font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  Business Type
                  {tempTypes.length > 0 && (
                    <Badge className="ml-2 bg-blue-600 text-white text-xs">
                      {tempTypes.length}
                    </Badge>
                  )}
                </button>
                <button
                  onClick={() => setSelectedFilterCategory("category")}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    selectedFilterCategory === "category"
                      ? "bg-blue-100 text-blue-600 font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  Category
                  {tempCategories.length > 0 && (
                    <Badge className="ml-2 bg-blue-600 text-white text-xs">
                      {tempCategories.length}
                    </Badge>
                  )}
                </button>
                <button
                  onClick={() => setSelectedFilterCategory("delivery")}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    selectedFilterCategory === "delivery"
                      ? "bg-blue-100 text-blue-600 font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  Delivery Options
                  {tempDeliveryOptions.length > 0 && (
                    <Badge className="ml-2 bg-blue-600 text-white text-xs">
                      {tempDeliveryOptions.length}
                    </Badge>
                  )}
                </button>
                <button
                  onClick={() => setSelectedFilterCategory("price")}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    selectedFilterCategory === "price"
                      ? "bg-blue-100 text-blue-600 font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  Price Range
                  {(tempMinPrice || tempMaxPrice) && (
                    <Badge className="ml-2 bg-blue-600 text-white text-xs">
                      1
                    </Badge>
                  )}
                </button>
              </div>

              {/* Right Panel - Filter Options */}
              <div className="flex-1 pl-4 overflow-y-auto">
                {selectedFilterCategory === "type" && (
                  <div>
                    <h3 className="font-semibold text-base mb-4">Select Business Type</h3>
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Search types..."
                        value={typeSearch}
                        onChange={(e) => setTypeSearch(e.target.value)}
                        className="pl-8 h-8 text-sm"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                    <div className="space-y-2">
                      {businessTypes
                        .filter(type => type.toLowerCase().includes(typeSearch.toLowerCase()))
                        .map((type) => (
                          <button
                            key={type}
                            onClick={() => {
                              if (tempTypes.includes(type)) {
                                setTempTypes(tempTypes.filter((t) => t !== type));
                              } else {
                                setTempTypes([...tempTypes, type]);
                              }
                            }}
                            className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                              tempTypes.includes(type)
                                ? "border-blue-600 bg-blue-50 text-blue-600"
                                : "border-gray-200 hover:border-gray-300 text-gray-700"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {selectedFilterCategory === "category" && (
                  <div>
                    <h3 className="font-semibold text-base mb-4">Select Category</h3>
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Search categories..."
                        value={categorySearch}
                        onChange={(e) => setCategorySearch(e.target.value)}
                        className="pl-8 h-8 text-sm"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                    <div className="space-y-2">
                      {businessCategories
                        .filter(category => category.toLowerCase().includes(categorySearch.toLowerCase()))
                        .map((category) => (
                          <button
                            key={category}
                            onClick={() => {
                              if (tempCategories.includes(category)) {
                                setTempCategories(tempCategories.filter((c) => c !== category));
                              } else {
                                setTempCategories([...tempCategories, category]);
                              }
                            }}
                            className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                              tempCategories.includes(category)
                                ? "border-blue-600 bg-blue-50 text-blue-600"
                                : "border-gray-200 hover:border-gray-300 text-gray-700"
                            }`}
                          >
                            {category}
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {selectedFilterCategory === "delivery" && (
                  <div>
                    <h3 className="font-semibold text-base mb-4">Select Delivery Options</h3>
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Search delivery options..."
                        value={deliverySearch}
                        onChange={(e) => setDeliverySearch(e.target.value)}
                        className="pl-8 h-8 text-sm"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                    <div className="space-y-2">
                      {deliveryOptions
                        .filter(option => option.toLowerCase().includes(deliverySearch.toLowerCase()))
                        .map((option) => (
                          <button
                            key={option}
                            onClick={() => {
                              if (tempDeliveryOptions.includes(option)) {
                                setTempDeliveryOptions(tempDeliveryOptions.filter((o) => o !== option));
                              } else {
                                setTempDeliveryOptions([...tempDeliveryOptions, option]);
                              }
                            }}
                            className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                              tempDeliveryOptions.includes(option)
                                ? "border-blue-600 bg-blue-50 text-blue-600"
                                : "border-gray-200 hover:border-gray-300 text-gray-700"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {selectedFilterCategory === "price" && (
                  <div>
                    <h3 className="font-semibold text-base mb-4">Set Price Range</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Minimum Price (₹)
                        </label>
                        <Input
                          type="number"
                          placeholder="Min price"
                          value={tempMinPrice}
                          onChange={(e) => setTempMinPrice(e.target.value)}
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Maximum Price (₹)
                        </label>
                        <Input
                          type="number"
                          placeholder="Max price"
                          value={tempMaxPrice}
                          onChange={(e) => setTempMaxPrice(e.target.value)}
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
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
                onClick={handleApplyFilters}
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