// Mock data for the Business Connectivity App

export interface Business {
  id: string;
  name: string;
  category: string;
  type?: string; // Shop, Wholesaler, Manufacturer, Exporter
  description: string;
  location: string;
  image: string;
  products: Product[];
  isConnected?: boolean;
  deliveryOptions?: string[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  businessId: string;
  category: string;
}

export interface ConnectionRequest {
  id: string;
  business: Business;
  date: string;
  message: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  location: string;
  bio: string;
  image: string;
  sellsCategories: string[];
  purchasesCategories: string[];
}

export const currentUser: User = {
  id: "user-1",
  name: "John Anderson",
  email: "john.anderson@business.com",
  phone: "+1 (555) 123-4567",
  company: "Anderson Enterprises",
  category: "Retail & Wholesale",
  location: "New York, NY",
  bio: "Experienced business professional specializing in retail and wholesale.",
  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  sellsCategories: ["Electronics", "Office Supplies", "Furniture"],
  purchasesCategories: ["Raw Materials", "Packaging", "Equipment"]
};

export const businesses: Business[] = [
  {
    id: "biz-1",
    name: "Tech Solutions Inc",
    category: "Electronics",
    type: "Wholesaler",
    description: "Leading supplier of electronic components and devices",
    location: "San Francisco, CA",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop",
    products: [],
    isConnected: true,
    deliveryOptions: ["Standard", "Express"]
  },
  {
    id: "biz-2",
    name: "Green Supplies Co",
    category: "Office Supplies",
    type: "Shop",
    description: "Eco-friendly office supplies and stationery",
    location: "Portland, OR",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
    products: [],
    isConnected: true,
    deliveryOptions: ["Standard"]
  },
  {
    id: "biz-3",
    name: "Furniture Direct",
    category: "Furniture",
    type: "Manufacturer",
    description: "Quality office and commercial furniture",
    location: "Chicago, IL",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop",
    products: [],
    isConnected: false,
    deliveryOptions: ["Standard", "Express"]
  },
  {
    id: "biz-4",
    name: "Industrial Materials Ltd",
    category: "Raw Materials",
    type: "Exporter",
    description: "Bulk raw materials and industrial components",
    location: "Houston, TX",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop",
    products: [],
    isConnected: true,
    deliveryOptions: ["Express"]
  },
  {
    id: "biz-5",
    name: "Pack Masters",
    category: "Packaging",
    type: "Wholesaler",
    description: "Custom packaging solutions for businesses",
    location: "Los Angeles, CA",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    products: [],
    isConnected: false,
    deliveryOptions: ["Standard"]
  },
  {
    id: "biz-6",
    name: "Equipment Hub",
    category: "Equipment",
    type: "Shop",
    description: "Industrial and commercial equipment supplier",
    location: "Boston, MA",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
    products: [],
    isConnected: false,
    deliveryOptions: ["Standard", "Express"]
  }
];

export const myProducts: Product[] = [
  {
    id: "prod-1",
    name: "Wireless Mouse",
    price: 29.99,
    description: "Ergonomic wireless mouse with long battery life",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
    businessId: "user-1",
    category: "Electronics"
  },
  {
    id: "prod-2",
    name: "Office Chair",
    price: 249.99,
    description: "Comfortable ergonomic office chair with lumbar support",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=300&fit=crop",
    businessId: "user-1",
    category: "Furniture"
  },
  {
    id: "prod-3",
    name: "LED Desk Lamp",
    price: 45.00,
    description: "Adjustable LED desk lamp with multiple brightness levels",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",
    businessId: "user-1",
    category: "Electronics"
  },
  {
    id: "prod-4",
    name: "Standing Desk",
    price: 399.99,
    description: "Height-adjustable standing desk for modern offices",
    image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=300&fit=crop",
    businessId: "user-1",
    category: "Furniture"
  },
  {
    id: "prod-5",
    name: "Notebook Set",
    price: 19.99,
    description: "Premium quality notebook set with 5 notebooks",
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=300&fit=crop",
    businessId: "user-1",
    category: "Office Supplies"
  },
  {
    id: "prod-6",
    name: "USB-C Hub",
    price: 69.99,
    description: "Multi-port USB-C hub with HDMI and card reader",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=300&fit=crop",
    businessId: "user-1",
    category: "Electronics"
  }
];

export const receivedRequests: ConnectionRequest[] = [
  {
    id: "req-1",
    business: businesses[2],
    date: "2026-04-01",
    message: "Would love to connect and explore potential business opportunities."
  },
  {
    id: "req-2",
    business: businesses[4],
    date: "2026-03-30",
    message: "Looking forward to collaborating on packaging solutions."
  },
  {
    id: "req-3",
    business: businesses[5],
    date: "2026-03-28",
    message: "Interested in your product offerings."
  }
];

export const sentRequests: ConnectionRequest[] = [
  {
    id: "req-4",
    business: {
      id: "biz-7",
      name: "Global Traders",
      category: "Import/Export",
      description: "International trading company",
      location: "Miami, FL",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop",
      products: []
    },
    date: "2026-04-02",
    message: "Interested in your import services."
  }
];

export const productInquiries = [
  {
    id: "inq-1",
    product: myProducts[0],
    business: businesses[0],
    message: "Interested in bulk order of 100 units. What's your best price?",
    date: "2026-04-02"
  },
  {
    id: "inq-2",
    product: myProducts[1],
    business: businesses[1],
    message: "Can you provide custom branding options?",
    date: "2026-04-01"
  },
  {
    id: "inq-3",
    product: myProducts[3],
    business: businesses[3],
    message: "Do you offer warranty on this product?",
    date: "2026-03-31"
  }
];

export const featuredProducts = myProducts.slice(0, 3);

export const connectedBusinesses = businesses.filter(b => b.isConnected);
export const buyersNetwork = connectedBusinesses.slice(0, 2);
export const sellersNetwork = connectedBusinesses.slice(2);

// People with whom information is shared
export const sharedWithPeople = [
  {
    id: 1,
    name: "Sarah Johnson",
    company: "Tech Solutions Ltd",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    sharedItems: 12,
    lastShared: "2024-01-15",
    types: ["Products", "Content"]
  },
  {
    id: 2,
    name: "Michael Chen",
    company: "Global Traders Inc",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    sharedItems: 8,
    lastShared: "2024-01-14",
    types: ["Products"]
  },
  {
    id: 3,
    name: "Priya Sharma",
    company: "Metro Wholesale",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    sharedItems: 15,
    lastShared: "2024-01-13",
    types: ["Products", "Content", "Leads"]
  },
  {
    id: 4,
    name: "David Williams",
    company: "Prime Retail Co",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    sharedItems: 6,
    lastShared: "2024-01-12",
    types: ["Content"]
  },
  {
    id: 5,
    name: "Lisa Anderson",
    company: "Best Buy India",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
    sharedItems: 10,
    lastShared: "2024-01-11",
    types: ["Products", "Content"]
  },
  {
    id: 6,
    name: "Rahul Verma",
    company: "City Mart",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    sharedItems: 5,
    lastShared: "2024-01-10",
    types: ["Products"]
  },
  {
    id: 7,
    name: "Emma Thompson",
    company: "Super Store Co",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    sharedItems: 9,
    lastShared: "2024-01-09",
    types: ["Content", "Leads"]
  },
];