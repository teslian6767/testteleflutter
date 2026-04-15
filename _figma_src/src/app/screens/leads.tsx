import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Plus, User, Mail, Phone, Building, ChevronRight, MoreVertical, Trash2, Edit, MessageCircle, UserPlus, UserCheck, PhoneCall, ListChecks, Filter, ArrowUpDown, TrendingUp, DollarSign, Target, Clock, AlertCircle, Award } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

// Mock leads data
const mockLeads = [
  {
    id: 1,
    name: "Rajesh Electronics",
    contact: "Rajesh Kumar",
    email: "rajesh@electronics.com",
    phone: "+91 98765 43210",
    stage: "new",
    value: "₹50,000",
    date: "2024-01-15"
  },
  {
    id: 2,
    name: "Metro Wholesale",
    contact: "Priya Sharma",
    email: "priya@metrowholesale.com",
    phone: "+91 98765 43211",
    stage: "new",
    value: "₹75,000",
    date: "2024-01-14"
  },
  {
    id: 3,
    name: "City Mart",
    contact: "Amit Patel",
    email: "amit@citymart.com",
    phone: "+91 98765 43212",
    stage: "contacted",
    value: "₹30,000",
    date: "2024-01-13"
  },
  {
    id: 4,
    name: "Global Traders",
    contact: "Sunita Reddy",
    email: "sunita@globaltraders.com",
    phone: "+91 98765 43213",
    stage: "followup",
    value: "₹120,000",
    date: "2024-01-12"
  },
  {
    id: 5,
    name: "Prime Retail",
    contact: "Vikram Singh",
    email: "vikram@primeretail.com",
    phone: "+91 98765 43214",
    stage: "followup",
    value: "₹85,000",
    date: "2024-01-11"
  },
  {
    id: 6,
    name: "Super Store Co",
    contact: "Meena Desai",
    email: "meena@superstore.com",
    phone: "+91 98765 43215",
    stage: "qualified",
    value: "₹95,000",
    date: "2024-01-10"
  },
  {
    id: 7,
    name: "Tech Solutions",
    contact: "Rahul Verma",
    email: "rahul@techsolutions.com",
    phone: "+91 98765 43216",
    stage: "qualified",
    value: "₹150,000",
    date: "2024-01-09"
  },
  {
    id: 8,
    name: "Best Buy India",
    contact: "Anjali Mehta",
    email: "anjali@bestbuy.in",
    phone: "+91 98765 43217",
    stage: "converted",
    value: "₹200,000",
    date: "2024-01-08"
  },
  {
    id: 9,
    name: "Smart Bazaar",
    contact: "Karan Malhotra",
    email: "karan@smartbazaar.com",
    phone: "+91 98765 43218",
    stage: "converted",
    value: "₹180,000",
    date: "2024-01-07"
  },
];

type LeadStage = "new" | "contacted" | "followup" | "qualified" | "converted";
type TabType = "overview" | LeadStage | "archived";

const stageConfig = {
  new: {
    label: "New",
    color: "bg-blue-500",
    lightColor: "bg-blue-50",
    textColor: "text-blue-700",
  },
  contacted: {
    label: "Contacted",
    color: "bg-yellow-500",
    lightColor: "bg-yellow-50",
    textColor: "text-yellow-700",
  },
  followup: {
    label: "Followup",
    color: "bg-orange-500",
    lightColor: "bg-orange-50",
    textColor: "text-orange-700",
  },
  qualified: {
    label: "Qualified",
    color: "bg-purple-500",
    lightColor: "bg-purple-50",
    textColor: "text-purple-700",
  },
  converted: {
    label: "Converted",
    color: "bg-green-500",
    lightColor: "bg-green-50",
    textColor: "text-green-700",
  },
};

export default function Leads() {
  const [selectedTab, setSelectedTab] = useState<TabType>("overview");
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [openStageMenuId, setOpenStageMenuId] = useState<number | null>(null);
  const [showAddLeadDialog, setShowAddLeadDialog] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);
  
  // Filter and Sort states
  const [valueFilter, setValueFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date-newest");

  // Group leads by stage
  const leadsByStage = mockLeads.reduce((acc, lead) => {
    const stage = lead.stage as LeadStage;
    if (!acc[stage]) {
      acc[stage] = [];
    }
    acc[stage].push(lead);
    return acc;
  }, {} as Record<LeadStage, typeof mockLeads>);
  
  // Filter and sort function
  const filterAndSortLeads = (leads: typeof mockLeads) => {
    let filtered = [...leads];
    
    // Apply value filter
    if (valueFilter !== "all") {
      filtered = filtered.filter(lead => {
        const value = parseInt(lead.value.replace(/[₹,]/g, ""));
        if (valueFilter === "low") return value < 50000;
        if (valueFilter === "medium") return value >= 50000 && value < 100000;
        if (valueFilter === "high") return value >= 100000;
        return true;
      });
    }
    
    // Apply date filter
    if (dateFilter !== "all") {
      const today = new Date("2024-01-15");
      filtered = filtered.filter(lead => {
        const leadDate = new Date(lead.date);
        const diffDays = Math.floor((today.getTime() - leadDate.getTime()) / (1000 * 60 * 60 * 24));
        if (dateFilter === "today") return diffDays === 0;
        if (dateFilter === "week") return diffDays <= 7;
        if (dateFilter === "month") return diffDays <= 30;
        return true;
      });
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      if (sortBy === "date-newest") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (sortBy === "date-oldest") {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      if (sortBy === "value-high") {
        const aVal = parseInt(a.value.replace(/[₹,]/g, ""));
        const bVal = parseInt(b.value.replace(/[₹,]/g, ""));
        return bVal - aVal;
      }
      if (sortBy === "value-low") {
        const aVal = parseInt(a.value.replace(/[₹,]/g, ""));
        const bVal = parseInt(b.value.replace(/[₹,]/g, ""));
        return aVal - bVal;
      }
      if (sortBy === "name-az") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "name-za") {
        return b.name.localeCompare(a.name);
      }
      return 0;
    });
    
    return filtered;
  };

  const handleMenuToggle = (leadId: number) => {
    setOpenMenuId(openMenuId === leadId ? null : leadId);
  };

  // Calculate dashboard metrics
  const totalLeads = mockLeads.length;
  const convertedLeads = leadsByStage.converted?.length || 0;
  const conversionRate = Math.round((convertedLeads / totalLeads) * 100);
  const totalValue = mockLeads.reduce((sum, lead) => {
    return sum + parseInt(lead.value.replace(/[₹,]/g, ""));
  }, 0);
  const avgDealSize = Math.round(totalValue / totalLeads);
  const hotLeads = mockLeads.filter(lead => lead.stage === "qualified" || lead.stage === "followup");
  const recentLeads = [...mockLeads].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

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
            <h1 className="text-2xl">Lead Pipeline</h1>
          </div>

          <Button
            className="w-full mb-4"
            onClick={() => setShowAddLeadDialog(true)}
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Lead
          </Button>

          {/* Tabs */}
          <div className="overflow-x-auto -mx-4 px-4">
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1 min-w-max">
              <button
                key="overview"
                onClick={() => setSelectedTab("overview")}
                className={`py-2 px-4 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedTab === "overview"
                    ? "bg-gray-500 text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Overview
              </button>
              {(Object.keys(stageConfig) as LeadStage[]).map((stage) => (
                <button
                  key={stage}
                  onClick={() => setSelectedTab(stage)}
                  className={`py-2 px-4 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                    selectedTab === stage
                      ? `${stageConfig[stage].color} text-white`
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {stageConfig[stage].label}
                  <span className="ml-1 text-xs opacity-80">
                    ({leadsByStage[stage]?.length || 0})
                  </span>
                </button>
              ))}
              <button
                key="archived"
                onClick={() => setSelectedTab("archived" as TabType)}
                className={`py-2 px-4 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedTab === "archived"
                    ? "bg-gray-700 text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Archived
                <span className="ml-1 text-xs opacity-80">
                  (0)
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Dashboard Overview */}
        {selectedTab === "overview" && (
          <>
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-sm p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <Target className="w-5 h-5 opacity-80" />
                </div>
                <p className="text-2xl font-bold">{totalLeads}</p>
                <p className="text-sm opacity-90">Total Leads</p>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-sm p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <Award className="w-5 h-5 opacity-80" />
                </div>
                <p className="text-2xl font-bold">{conversionRate}%</p>
                <p className="text-sm opacity-90">Conversion Rate</p>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-sm p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign className="w-5 h-5 opacity-80" />
                </div>
                <p className="text-2xl font-bold">₹{(totalValue / 1000).toFixed(0)}k</p>
                <p className="text-sm opacity-90">Pipeline Value</p>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-sm p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-5 h-5 opacity-80" />
                </div>
                <p className="text-2xl font-bold">₹{(avgDealSize / 1000).toFixed(0)}k</p>
                <p className="text-sm opacity-90">Avg Deal Size</p>
              </div>
            </div>

            {/* Pipeline Visualization */}
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h2 className="text-lg font-semibold mb-4">Pipeline Stages</h2>
              <div className="overflow-x-auto -mx-4 px-4">
                <div className="flex items-center gap-2 min-w-max">
                  {(Object.keys(stageConfig) as LeadStage[]).map((stage, index) => (
                    <div key={stage} className="flex items-center">
                      <button 
                        onClick={() => setSelectedTab(stage)}
                        className="flex flex-col items-center hover:opacity-80 transition-opacity"
                      >
                        <div className={`w-14 h-14 rounded-full ${stageConfig[stage].color} flex items-center justify-center text-white font-bold text-lg shadow-md`}>
                          {leadsByStage[stage]?.length || 0}
                        </div>
                        <p className="text-xs mt-2 text-center font-medium text-gray-700 whitespace-nowrap">
                          {stageConfig[stage].label}
                        </p>
                        <p className="text-xs text-gray-500">
                          {leadsByStage[stage]?.reduce((sum, lead) => {
                            return sum + parseInt(lead.value.replace(/[₹,]/g, ""));
                          }, 0) ? `₹${(leadsByStage[stage]?.reduce((sum, lead) => {
                            return sum + parseInt(lead.value.replace(/[₹,]/g, ""));
                          }, 0) / 1000).toFixed(0)}k` : '₹0'}
                        </p>
                      </button>
                      {index < Object.keys(stageConfig).length - 1 && (
                        <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 mx-1" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stage Breakdown Cards */}
            <div>
              <h2 className="text-lg font-semibold mb-3">Stage Breakdown</h2>
              <div className="grid grid-cols-1 gap-3">
                {(Object.keys(stageConfig) as LeadStage[]).map((stage) => {
                  const stageLeads = leadsByStage[stage] || [];
                  const stageValue = stageLeads.reduce((sum, lead) => {
                    return sum + parseInt(lead.value.replace(/[₹,]/g, ""));
                  }, 0);
                  return (
                    <button
                      key={stage}
                      onClick={() => setSelectedTab(stage)}
                      className="bg-white rounded-lg shadow-sm p-4 text-left hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${stageConfig[stage].color}`} />
                          <h3 className="font-semibold">{stageConfig[stage].label}</h3>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{stageLeads.length} leads</span>
                        <span className="font-medium text-gray-900">₹{(stageValue / 1000).toFixed(0)}k</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hot Leads Alert */}
            {hotLeads.length > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-orange-900 mb-1">Attention Required</h3>
                    <p className="text-sm text-orange-800 mb-3">
                      You have {hotLeads.length} hot {hotLeads.length === 1 ? 'lead' : 'leads'} in Follow Up or Qualified stage
                    </p>
                    <div className="space-y-2">
                      {hotLeads.slice(0, 3).map((lead) => (
                        <div key={lead.id} className="flex items-center justify-between text-sm bg-white rounded p-2">
                          <span className="font-medium text-gray-900">{lead.name}</span>
                          <span className="text-gray-600">{lead.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Recent Leads */}
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold">Recent Leads</h2>
                <Clock className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-2">
                {recentLeads.map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{lead.name}</p>
                      <p className="text-xs text-gray-500">{lead.contact}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-900">{lead.value}</span>
                      <div className={`px-2 py-1 rounded-full text-xs ${stageConfig[lead.stage as LeadStage].lightColor} ${stageConfig[lead.stage as LeadStage].textColor}`}>
                        {stageConfig[lead.stage as LeadStage].label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-sm p-4 text-white">
              <h3 className="font-semibold mb-3">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setShowAddLeadDialog(true)}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-3 text-left transition-colors"
                >
                  <Plus className="w-5 h-5 mb-1" />
                  <p className="text-sm font-medium">Add Lead</p>
                </button>
                <button
                  onClick={() => setSelectedTab("new")}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-3 text-left transition-colors"
                >
                  <UserPlus className="w-5 h-5 mb-1" />
                  <p className="text-sm font-medium">View New</p>
                </button>
                <button
                  onClick={() => setSelectedTab("followup")}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-3 text-left transition-colors"
                >
                  <Clock className="w-5 h-5 mb-1" />
                  <p className="text-sm font-medium">Follow Ups</p>
                </button>
                <button
                  onClick={() => setSelectedTab("converted")}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-3 text-left transition-colors"
                >
                  <Award className="w-5 h-5 mb-1" />
                  <p className="text-sm font-medium">Converted</p>
                </button>
              </div>
            </div>
          </>
        )}

        {/* Current Stage Leads */}
        {selectedTab !== "overview" && selectedTab !== "archived" && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold">
                {stageConfig[selectedTab].label} ({filterAndSortLeads(leadsByStage[selectedTab] || []).length})
              </h2>
              <div className="flex gap-2">
                {/* Filter Button */}
                <div className="relative">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowFilterMenu(!showFilterMenu);
                      setShowSortMenu(false);
                    }}
                    className={valueFilter !== "all" || dateFilter !== "all" ? "bg-blue-50 border-blue-500" : ""}
                  >
                    <Filter className="w-4 h-4 mr-1" />
                    Filter
                  </Button>
                  
                  {showFilterMenu && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setShowFilterMenu(false)}
                      />
                      <div className="absolute right-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-20">
                        <h3 className="font-semibold text-sm mb-3">Filter Leads</h3>
                        
                        <div className="space-y-3">
                          <div>
                            <label className="text-xs font-medium text-gray-700 block mb-1">
                              By Value
                            </label>
                            <select
                              value={valueFilter}
                              onChange={(e) => setValueFilter(e.target.value)}
                              className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="all">All Values</option>
                              <option value="low">Low (&lt; ₹50k)</option>
                              <option value="medium">Medium (₹50k - ₹100k)</option>
                              <option value="high">High (₹100k+)</option>
                            </select>
                          </div>
                          
                          <div>
                            <label className="text-xs font-medium text-gray-700 block mb-1">
                              By Date
                            </label>
                            <select
                              value={dateFilter}
                              onChange={(e) => setDateFilter(e.target.value)}
                              className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="all">All Time</option>
                              <option value="today">Today</option>
                              <option value="week">Last 7 Days</option>
                              <option value="month">Last 30 Days</option>
                            </select>
                          </div>
                        </div>
                        
                        {(valueFilter !== "all" || dateFilter !== "all") && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full mt-3"
                            onClick={() => {
                              setValueFilter("all");
                              setDateFilter("all");
                            }}
                          >
                            Clear Filters
                          </Button>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {/* Sort Button */}
                <div className="relative">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowSortMenu(!showSortMenu);
                      setShowFilterMenu(false);
                    }}
                  >
                    <ArrowUpDown className="w-4 h-4 mr-1" />
                    Sort
                  </Button>
                  
                  {showSortMenu && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setShowSortMenu(false)}
                      />
                      <div className="absolute right-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                        <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">
                          Sort By
                        </div>
                        {[
                          { value: "date-newest", label: "Date (Newest First)" },
                          { value: "date-oldest", label: "Date (Oldest First)" },
                          { value: "value-high", label: "Value (High to Low)" },
                          { value: "value-low", label: "Value (Low to High)" },
                          { value: "name-az", label: "Name (A to Z)" },
                          { value: "name-za", label: "Name (Z to A)" },
                        ].map((option) => (
                          <button
                            key={option.value}
                            className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 ${
                              sortBy === option.value ? 'bg-blue-50 text-blue-700 font-medium' : ''
                            }`}
                            onClick={() => {
                              setSortBy(option.value);
                              setShowSortMenu(false);
                            }}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {filterAndSortLeads(leadsByStage[selectedTab] || []).length > 0 ? (
              <div className="space-y-3">
                {filterAndSortLeads(leadsByStage[selectedTab] || []).map((lead) => (
                  <div key={lead.id} className="bg-white rounded-lg shadow-sm p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{lead.name}</h3>
                        <p className="text-sm text-gray-600">{lead.contact}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {/* Stage Selection Button */}
                        <div className="relative">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setOpenStageMenuId(openStageMenuId === lead.id ? null : lead.id)}
                            title="Change Stage"
                          >
                            <ListChecks className="w-4 h-4" />
                          </Button>

                          {openStageMenuId === lead.id && (
                            <>
                              <div 
                                className="fixed inset-0 z-10" 
                                onClick={() => setOpenStageMenuId(null)}
                              />
                              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">
                                  Move to Stage
                                </div>
                                {(Object.keys(stageConfig) as LeadStage[]).map((stage) => (
                                  <button 
                                    key={stage}
                                    className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 ${
                                      lead.stage === stage ? 'bg-gray-100 font-medium' : ''
                                    }`}
                                    onClick={() => {
                                      alert(`Moving lead to ${stageConfig[stage].label}`);
                                      setOpenStageMenuId(null);
                                    }}
                                  >
                                    <div className={`w-2 h-2 rounded-full ${stageConfig[stage].color}`} />
                                    {stageConfig[stage].label}
                                  </button>
                                ))}
                              </div>
                            </>
                          )}
                        </div>

                        {/* More Options Button */}
                        <div className="relative">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleMenuToggle(lead.id)}
                          >
                            <MoreVertical className="w-4 h-4" />
                          </Button>

                          {openMenuId === lead.id && (
                            <>
                              <div 
                                className="fixed inset-0 z-10" 
                                onClick={() => setOpenMenuId(null)}
                              />
                              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                                  <Edit className="w-4 h-4" />
                                  Edit Lead
                                </button>
                                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                                  <MessageCircle className="w-4 h-4" />
                                  Send Message
                                </button>
                                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                                  <Phone className="w-4 h-4" />
                                  Call Lead
                                </button>
                                <div className="border-t border-gray-200 my-1" />
                                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-red-600">
                                  <Trash2 className="w-4 h-4" />
                                  Delete Lead
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-700 mb-3">
                      <Building className="w-4 h-4 flex-shrink-0" />
                      <span>Est. Value: {lead.value}</span>
                    </div>

                    <div className="pt-3 border-t border-gray-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{lead.date}</span>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${stageConfig[selectedTab].lightColor} ${stageConfig[selectedTab].textColor}`}>
                          {stageConfig[selectedTab].label}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                          title="Connect"
                        >
                          <UserPlus className="w-5 h-5" />
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                          title="Call"
                        >
                          <PhoneCall className="w-5 h-5" />
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                          title="Message"
                        >
                          <MessageCircle className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <p className="text-gray-500">No leads in this stage</p>
              </div>
            )}
          </div>
        )}

        {/* Archived Leads */}
        {selectedTab === "archived" && (
          <div>
            <h2 className="text-xl font-semibold mb-3">
              Archived (0)
            </h2>
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <p className="text-gray-500">No archived leads</p>
            </div>
          </div>
        )}

        {/* Summary Stats */}
        
      </div>

      {/* Add Lead Dialog */}
      <Dialog open={showAddLeadDialog} onOpenChange={setShowAddLeadDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Lead</DialogTitle>
            <DialogDescription>
              Enter the details of the new lead
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Company Name
              </label>
              <input
                type="text"
                placeholder="Enter company name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Contact Person
              </label>
              <input
                type="text"
                placeholder="Enter contact name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Phone
              </label>
              <input
                type="tel"
                placeholder="Enter phone number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Estimated Value
              </label>
              <input
                type="text"
                placeholder="e.g., ₹50,000"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Notes
              </label>
              <textarea
                placeholder="Enter notes about products, requirements, or other details..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                Add details about which products they're interested in or what this lead is about
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAddLeadDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="bg-blue-600 text-white hover:bg-blue-700"
              onClick={() => {
                setShowAddLeadDialog(false);
                alert("Lead would be added here");
              }}
            >
              Add Lead
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}