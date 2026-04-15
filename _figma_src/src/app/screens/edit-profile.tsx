import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, Upload, X, Search, Camera, ChevronDown, MapPin, Building, Phone, Package, Grid, Layers, Tag, Star, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "../components/ui/select";
import { currentUser } from "../data/mockData";

export default function EditProfile() {
  const navigate = useNavigate();
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [company, setCompany] = useState(currentUser.company);
  const [businessType, setBusinessType] = useState("retailer");
  
  // Multiple category selection states
  const [businessCategories, setBusinessCategories] = useState<string[]>([]);
  const [categorySearch, setCategorySearch] = useState("");
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [customCategory, setCustomCategory] = useState("");
  
  const [categoryLevel2Items, setCategoryLevel2Items] = useState<string[]>([]);
  const [categoryLevel2Search, setCategoryLevel2Search] = useState("");
  const [showCategoryLevel2Dropdown, setShowCategoryLevel2Dropdown] = useState(false);
  const [customCategoryLevel2, setCustomCategoryLevel2] = useState("");
  
  const [categoryLevel3Items, setCategoryLevel3Items] = useState<string[]>([]);
  const [categoryLevel3Search, setCategoryLevel3Search] = useState("");
  const [showCategoryLevel3Dropdown, setShowCategoryLevel3Dropdown] = useState(false);
  const [customCategoryLevel3, setCustomCategoryLevel3] = useState("");
  
  const [categoryLevel4Items, setCategoryLevel4Items] = useState<string[]>([]);
  const [categoryLevel4Search, setCategoryLevel4Search] = useState("");
  const [showCategoryLevel4Dropdown, setShowCategoryLevel4Dropdown] = useState(false);
  const [customCategoryLevel4, setCustomCategoryLevel4] = useState("");
  
  const [location, setLocation] = useState(currentUser.location);
  const [bio, setBio] = useState(currentUser.bio);
  const [imagePreview, setImagePreview] = useState(currentUser.image);
  const [bannerPreview, setBannerPreview] = useState("https://images.unsplash.com/photo-1758630737900-a28682c5aa69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMG9mZmljZSUyMGludGVyaW9yfGVufDF8fHx8MTc3NTI2MDQzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral");
  const [sellsCategories, setSellsCategories] = useState<string[]>(currentUser.sellsCategories);
  const [purchasesCategories, setPurchasesCategories] = useState<string[]>(currentUser.purchasesCategories);
  const [sellsSearch, setSellsSearch] = useState("");
  const [purchasesSearch, setPurchasesSearch] = useState("");
  const [showSellsDropdown, setShowSellsDropdown] = useState(false);
  const [showPurchasesDropdown, setShowPurchasesDropdown] = useState(false);
  const [registrationType, setRegistrationType] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [deliveryOptions, setDeliveryOptions] = useState<string[]>([]);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [gpsLocation, setGpsLocation] = useState("");
  const [showDeliveryDropdown, setShowDeliveryDropdown] = useState(false);

  // Refs for click outside detection
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const categoryLevel2DropdownRef = useRef<HTMLDivElement>(null);
  const categoryLevel3DropdownRef = useRef<HTMLDivElement>(null);
  const categoryLevel4DropdownRef = useRef<HTMLDivElement>(null);

  // Business category recommendations
  const categoryRecommendations = [
    "Electronics & Technology",
    "Fashion & Apparel",
    "Food & Beverage",
    "Home & Garden",
    "Health & Beauty",
    "Automotive",
    "Industrial Equipment",
    "Office Supplies",
    "Construction Materials",
    "Furniture & Furnishings",
    "Textiles & Fabrics",
    "Packaging Materials",
    "Agricultural Products",
    "Chemicals & Raw Materials",
    "Machinery & Tools",
    "Sports & Recreation",
    "Toys & Games",
    "Books & Media",
    "Jewelry & Accessories",
    "Pet Supplies"
  ];

  // Level 2 subcategories based on Level 1 selection
  const getCategoryLevel2Options = (level1: string): string[] => {
    const level2Map: Record<string, string[]> = {
      "Electronics & Technology": ["Computers & Laptops", "Mobile Phones & Accessories", "Home Electronics", "Gaming Devices", "Cameras & Photography"],
      "Fashion & Apparel": ["Men's Clothing", "Women's Clothing", "Kids' Clothing", "Footwear", "Accessories"],
      "Food & Beverage": ["Packaged Foods", "Beverages", "Dairy Products", "Fresh Produce", "Bakery Items"],
      "Home & Garden": ["Home Decor", "Kitchenware", "Bedding & Bath", "Garden Tools", "Outdoor Furniture"],
      "Health & Beauty": ["Skincare", "Haircare", "Cosmetics", "Personal Care", "Health Supplements"],
      "Automotive": ["Auto Parts", "Car Accessories", "Tires & Wheels", "Car Care Products", "Automotive Tools"],
      "Industrial Equipment": ["Heavy Machinery", "Power Tools", "Industrial Supplies", "Safety Equipment", "Material Handling"],
      "Office Supplies": ["Stationery", "Office Furniture", "Printers & Scanners", "Office Electronics", "Storage & Organization"],
      "Construction Materials": ["Cement & Concrete", "Steel & Metal", "Timber & Wood", "Tiles & Flooring", "Paint & Coatings"],
      "Furniture & Furnishings": ["Living Room Furniture", "Bedroom Furniture", "Office Furniture", "Outdoor Furniture", "Kids Furniture"],
      "Textiles & Fabrics": ["Cotton Fabrics", "Synthetic Fabrics", "Silk & Wool", "Home Textiles", "Industrial Textiles"],
      "Packaging Materials": ["Cardboard Boxes", "Plastic Packaging", "Bubble Wrap", "Labels & Stickers", "Packaging Tape"],
      "Agricultural Products": ["Seeds & Fertilizers", "Farm Equipment", "Irrigation Systems", "Animal Feed", "Pesticides"],
      "Chemicals & Raw Materials": ["Industrial Chemicals", "Laboratory Chemicals", "Polymers & Resins", "Solvents", "Additives"],
      "Machinery & Tools": ["Manufacturing Machinery", "Hand Tools", "Power Tools", "Testing Equipment", "Maintenance Tools"],
      "Sports & Recreation": ["Sports Equipment", "Fitness Gear", "Outdoor Recreation", "Team Sports", "Water Sports"],
      "Toys & Games": ["Educational Toys", "Action Figures", "Board Games", "Outdoor Toys", "Electronic Toys"],
      "Books & Media": ["Fiction Books", "Non-Fiction Books", "Educational Books", "Magazines", "Digital Media"],
      "Jewelry & Accessories": ["Fine Jewelry", "Fashion Jewelry", "Watches", "Sunglasses", "Handbags"],
      "Pet Supplies": ["Pet Food", "Pet Toys", "Pet Grooming", "Pet Healthcare", "Pet Accessories"]
    };
    return level2Map[level1] || [];
  };

  // Level 3 subcategories based on Level 2 selection
  const getCategoryLevel3Options = (level2: string): string[] => {
    const level3Map: Record<string, string[]> = {
      "Computers & Laptops": ["Business Laptops", "Gaming Laptops", "Desktop Computers", "Laptop Accessories", "Computer Peripherals"],
      "Mobile Phones & Accessories": ["Smartphones", "Feature Phones", "Phone Cases", "Chargers & Cables", "Screen Protectors"],
      "Men's Clothing": ["T-Shirts & Shirts", "Trousers & Jeans", "Formal Wear", "Ethnic Wear", "Winter Wear"],
      "Women's Clothing": ["Dresses & Tops", "Sarees & Suits", "Western Wear", "Ethnic Wear", "Winter Collection"],
      "Packaged Foods": ["Snacks & Chips", "Instant Meals", "Canned Foods", "Frozen Foods", "Dry Fruits & Nuts"],
      "Beverages": ["Soft Drinks", "Juices", "Tea & Coffee", "Energy Drinks", "Mineral Water"],
      "Home Decor": ["Wall Art", "Decorative Lighting", "Cushions & Curtains", "Vases & Planters", "Mirrors"],
      "Kitchenware": ["Cookware", "Dinnerware", "Kitchen Appliances", "Storage Containers", "Cutlery"],
      "Skincare": ["Face Wash", "Moisturizers", "Sunscreen", "Face Masks", "Anti-Aging Products"],
      "Haircare": ["Shampoo", "Conditioner", "Hair Oil", "Hair Styling", "Hair Color"],
      "Auto Parts": ["Engine Parts", "Brake Systems", "Suspension Parts", "Electrical Parts", "Exhaust Systems"],
      "Car Accessories": ["Car Mats", "Seat Covers", "Car Perfumes", "Phone Holders", "Steering Covers"],
      "Heavy Machinery": ["Excavators", "Cranes", "Bulldozers", "Forklifts", "Loaders"],
      "Power Tools": ["Drills", "Sanders", "Grinders", "Saws", "Impact Drivers"],
      "Stationery": ["Pens & Pencils", "Notebooks & Diaries", "Files & Folders", "Desk Accessories", "Art Supplies"],
      "Office Furniture": ["Desks", "Chairs", "Storage Cabinets", "Conference Tables", "Workstations"],
      "Cement & Concrete": ["Portland Cement", "White Cement", "Ready Mix Concrete", "Cement Blocks", "Cement Additives"],
      "Steel & Metal": ["Steel Rods", "Steel Sheets", "Aluminum Profiles", "Copper Wires", "Metal Pipes"],
      "Living Room Furniture": ["Sofas", "Coffee Tables", "TV Units", "Recliners", "Bookshelves"],
      "Bedroom Furniture": ["Beds", "Wardrobes", "Dressing Tables", "Nightstands", "Mattresses"],
      "Cotton Fabrics": ["Plain Cotton", "Printed Cotton", "Organic Cotton", "Cotton Blends", "Denim"],
      "Synthetic Fabrics": ["Polyester", "Nylon", "Spandex", "Rayon", "Acrylic"],
      "Cardboard Boxes": ["Corrugated Boxes", "Shipping Boxes", "Gift Boxes", "Storage Boxes", "Moving Boxes"],
      "Plastic Packaging": ["Plastic Bags", "Stretch Film", "Bubble Mailers", "Plastic Bottles", "Food Containers"],
      "Seeds & Fertilizers": ["Vegetable Seeds", "Flower Seeds", "Organic Fertilizers", "Chemical Fertilizers", "Bio Fertilizers"],
      "Farm Equipment": ["Tractors", "Harvesters", "Ploughs", "Sprayers", "Seeders"],
      "Industrial Chemicals": ["Acids", "Alkalis", "Salts", "Oxides", "Catalysts"],
      "Laboratory Chemicals": ["Reagents", "Indicators", "Solvents", "Standards", "Culture Media"],
      "Manufacturing Machinery": ["CNC Machines", "Lathe Machines", "Milling Machines", "Welding Machines", "Cutting Machines"],
      "Hand Tools": ["Hammers", "Screwdrivers", "Wrenches", "Pliers", "Measuring Tools"],
      "Sports Equipment": ["Cricket Equipment", "Football Equipment", "Badminton Equipment", "Tennis Equipment", "Basketball Equipment"],
      "Fitness Gear": ["Dumbbells", "Yoga Mats", "Treadmills", "Resistance Bands", "Exercise Bikes"],
      "Educational Toys": ["Building Blocks", "Puzzles", "Science Kits", "Learning Tablets", "Musical Toys"],
      "Action Figures": ["Superhero Figures", "Movie Characters", "Anime Figures", "Collectible Figures", "Action Playsets"],
      "Fiction Books": ["Mystery & Thriller", "Romance", "Science Fiction", "Fantasy", "Historical Fiction"],
      "Non-Fiction Books": ["Biography", "Self-Help", "Business & Finance", "History", "Travel"],
      "Fine Jewelry": ["Gold Jewelry", "Diamond Jewelry", "Platinum Jewelry", "Silver Jewelry", "Gemstone Jewelry"],
      "Fashion Jewelry": ["Costume Jewelry", "Artificial Jewelry", "Fashion Rings", "Fashion Earrings", "Fashion Necklaces"],
      "Pet Food": ["Dog Food", "Cat Food", "Bird Food", "Fish Food", "Small Pet Food"],
      "Pet Toys": ["Chew Toys", "Interactive Toys", "Plush Toys", "Fetch Toys", "Puzzle Toys"]
    };
    return level3Map[level2] || [];
  };

  // Level 4 subcategories based on Level 3 selection
  const getCategoryLevel4Options = (level3: string): string[] => {
    const level4Map: Record<string, string[]> = {
      "Business Laptops": ["Thin & Light", "Convertible 2-in-1", "Workstation Laptops", "Budget Business", "Premium Business"],
      "Gaming Laptops": ["Entry Level Gaming", "Mid-Range Gaming", "High-End Gaming", "Gaming Accessories Bundle", "VR-Ready Laptops"],
      "Smartphones": ["Budget Smartphones", "Mid-Range Smartphones", "Flagship Smartphones", "Gaming Smartphones", "Camera-Focused Phones"],
      "Phone Cases": ["Silicone Cases", "Hard Cases", "Leather Cases", "Flip Cases", "Designer Cases"],
      "T-Shirts & Shirts": ["Casual T-Shirts", "Polo Shirts", "Formal Shirts", "Sports T-Shirts", "Designer Shirts"],
      "Trousers & Jeans": ["Casual Jeans", "Formal Trousers", "Chinos", "Cargo Pants", "Denim Shorts"],
      "Dresses & Tops": ["Casual Dresses", "Party Dresses", "Formal Tops", "Crop Tops", "Tunics"],
      "Sarees & Suits": ["Silk Sarees", "Cotton Sarees", "Designer Sarees", "Salwar Suits", "Lehenga Choli"],
      "Snacks & Chips": ["Potato Chips", "Nachos", "Popcorn", "Cookies", "Crackers"],
      "Instant Meals": ["Instant Noodles", "Ready-to-Eat Meals", "Instant Pasta", "Instant Soup", "Meal Kits"],
      "Soft Drinks": ["Cola Drinks", "Lemon Drinks", "Orange Drinks", "Energy Drinks", "Flavored Soda"],
      "Tea & Coffee": ["Green Tea", "Black Tea", "Herbal Tea", "Instant Coffee", "Ground Coffee"],
      "Wall Art": ["Canvas Paintings", "Framed Prints", "Wall Decals", "Metal Art", "Wooden Art"],
      "Decorative Lighting": ["LED Strips", "Pendant Lights", "Table Lamps", "Floor Lamps", "Wall Sconces"],
      "Cookware": ["Non-Stick Cookware", "Stainless Steel Cookware", "Cast Iron Cookware", "Pressure Cookers", "Woks & Kadai"],
      "Dinnerware": ["Dinner Sets", "Plates", "Bowls", "Serving Dishes", "Glassware"],
      "Face Wash": ["Gel-Based Face Wash", "Foam Face Wash", "Cream Face Wash", "Scrub Face Wash", "Herbal Face Wash"],
      "Moisturizers": ["Day Cream", "Night Cream", "Body Lotion", "Hand Cream", "Anti-Aging Cream"],
      "Shampoo": ["Anti-Dandruff Shampoo", "Hair Growth Shampoo", "Moisturizing Shampoo", "Herbal Shampoo", "Color Protection Shampoo"],
      "Hair Oil": ["Coconut Hair Oil", "Almond Hair Oil", "Argan Hair Oil", "Herbal Hair Oil", "Hair Growth Oil"],
      "Engine Parts": ["Pistons", "Cylinder Heads", "Crankshafts", "Camshafts", "Engine Gaskets"],
      "Brake Systems": ["Brake Pads", "Brake Discs", "Brake Drums", "Brake Calipers", "Brake Fluid"],
      "Car Mats": ["Rubber Mats", "Carpet Mats", "3D Mats", "Waterproof Mats", "Custom Fit Mats"],
      "Seat Covers": ["Leather Seat Covers", "Fabric Seat Covers", "Velvet Seat Covers", "Custom Seat Covers", "Universal Seat Covers"],
      "Excavators": ["Mini Excavators", "Crawler Excavators", "Wheeled Excavators", "Long Reach Excavators", "Hybrid Excavators"],
      "Cranes": ["Tower Cranes", "Mobile Cranes", "Overhead Cranes", "Gantry Cranes", "Jib Cranes"],
      "Drills": ["Cordless Drills", "Hammer Drills", "Impact Drills", "Rotary Drills", "Drill Press"],
      "Sanders": ["Orbital Sanders", "Belt Sanders", "Disc Sanders", "Detail Sanders", "Drywall Sanders"],
      "Pens & Pencils": ["Ball Pens", "Gel Pens", "Fountain Pens", "Mechanical Pencils", "Color Pencils"],
      "Notebooks & Diaries": ["Spiral Notebooks", "Hardcover Notebooks", "Pocket Diaries", "Planners", "Journals"],
      "Desks": ["Office Desks", "Study Desks", "Standing Desks", "L-Shaped Desks", "Computer Desks"],
      "Chairs": ["Office Chairs", "Executive Chairs", "Conference Chairs", "Ergonomic Chairs", "Gaming Chairs"],
      "Portland Cement": ["OPC 43 Grade", "OPC 53 Grade", "PPC Cement", "PSC Cement", "Low Heat Cement"],
      "White Cement": ["Premium White Cement", "Standard White Cement", "Wall Care White Cement", "Birla White", "J.K. White"],
      "Steel Rods": ["TMT Bars", "TOR Steel", "Mild Steel Rods", "Stainless Steel Rods", "Carbon Steel Rods"],
      "Steel Sheets": ["Galvanized Sheets", "Cold Rolled Sheets", "Hot Rolled Sheets", "Stainless Steel Sheets", "Corrugated Sheets"],
      "Sofas": ["3-Seater Sofas", "2-Seater Sofas", "L-Shaped Sofas", "Sofa Cum Beds", "Recliners"],
      "Coffee Tables": ["Wooden Coffee Tables", "Glass Coffee Tables", "Metal Coffee Tables", "Marble Coffee Tables", "Nesting Tables"],
      "Beds": ["King Size Beds", "Queen Size Beds", "Single Beds", "Storage Beds", "Platform Beds"],
      "Wardrobes": ["Sliding Door Wardrobes", "Hinged Door Wardrobes", "Walk-in Wardrobes", "Modular Wardrobes", "Portable Wardrobes"],
      "Plain Cotton": ["White Cotton", "Colored Cotton", "Muslin Cotton", "Voile Cotton", "Cambric Cotton"],
      "Printed Cotton": ["Floral Prints", "Geometric Prints", "Abstract Prints", "Digital Prints", "Block Prints"],
      "Polyester": ["Polyester Fabric", "Polyester Satin", "Polyester Chiffon", "Polyester Georgette", "Polyester Crepe"],
      "Nylon": ["Nylon Fabric", "Nylon Mesh", "Nylon Taffeta", "Nylon Ripstop", "Nylon Spandex"],
      "Corrugated Boxes": ["Single Wall Boxes", "Double Wall Boxes", "Triple Wall Boxes", "Die-Cut Boxes", "RSC Boxes"],
      "Shipping Boxes": ["Small Shipping Boxes", "Medium Shipping Boxes", "Large Shipping Boxes", "Heavy-Duty Boxes", "Flat Rate Boxes"],
      "Plastic Bags": ["Shopping Bags", "Garbage Bags", "Ziplock Bags", "Carry Bags", "Vacuum Bags"],
      "Stretch Film": ["Hand Stretch Film", "Machine Stretch Film", "Colored Stretch Film", "Pre-Stretched Film", "Bundling Film"],
      "Vegetable Seeds": ["Tomato Seeds", "Cucumber Seeds", "Carrot Seeds", "Capsicum Seeds", "Leafy Vegetable Seeds"],
      "Flower Seeds": ["Rose Seeds", "Marigold Seeds", "Sunflower Seeds", "Hibiscus Seeds", "Mixed Flower Seeds"],
      "Tractors": ["Mini Tractors", "Compact Tractors", "Utility Tractors", "Row Crop Tractors", "Orchard Tractors"],
      "Harvesters": ["Combine Harvesters", "Forage Harvesters", "Potato Harvesters", "Sugar Cane Harvesters", "Corn Harvesters"],
      "Acids": ["Sulfuric Acid", "Hydrochloric Acid", "Nitric Acid", "Acetic Acid", "Phosphoric Acid"],
      "Alkalis": ["Sodium Hydroxide", "Potassium Hydroxide", "Calcium Hydroxide", "Ammonia Solution", "Sodium Carbonate"],
      "Reagents": ["pH Indicators", "Buffer Solutions", "Titration Reagents", "Staining Reagents", "Test Reagents"],
      "Indicators": ["pH Indicators", "Redox Indicators", "Metal Indicators", "Adsorption Indicators", "Universal Indicators"],
      "CNC Machines": ["CNC Lathes", "CNC Milling Machines", "CNC Routers", "CNC Plasma Cutters", "CNC Grinding Machines"],
      "Lathe Machines": ["Engine Lathes", "Turret Lathes", "Tool Room Lathes", "Bench Lathes", "Precision Lathes"],
      "Hammers": ["Claw Hammers", "Ball Peen Hammers", "Sledge Hammers", "Rubber Mallets", "Dead Blow Hammers"],
      "Screwdrivers": ["Flathead Screwdrivers", "Phillips Screwdrivers", "Torx Screwdrivers", "Precision Screwdrivers", "Electric Screwdrivers"],
      "Cricket Equipment": ["Cricket Bats", "Cricket Balls", "Batting Gloves", "Batting Pads", "Cricket Helmets"],
      "Football Equipment": ["Footballs", "Football Boots", "Shin Guards", "Goalkeeper Gloves", "Football Nets"],
      "Dumbbells": ["Rubber Dumbbells", "Chrome Dumbbells", "Adjustable Dumbbells", "Hex Dumbbells", "Neoprene Dumbbells"],
      "Yoga Mats": ["PVC Yoga Mats", "TPE Yoga Mats", "NBR Yoga Mats", "Cork Yoga Mats", "Eco-Friendly Yoga Mats"],
      "Building Blocks": ["Wooden Blocks", "Plastic Blocks", "Magnetic Blocks", "Foam Blocks", "Interlocking Blocks"],
      "Puzzles": ["Jigsaw Puzzles", "3D Puzzles", "Brain Teasers", "Logic Puzzles", "Educational Puzzles"],
      "Superhero Figures": ["Marvel Figures", "DC Comics Figures", "Avengers Figures", "Batman Figures", "Spider-Man Figures"],
      "Movie Characters": ["Star Wars Figures", "Harry Potter Figures", "Disney Figures", "Transformers", "Jurassic Park Figures"],
      "Mystery & Thriller": ["Detective Fiction", "Crime Thrillers", "Psychological Thrillers", "Legal Thrillers", "Spy Novels"],
      "Romance": ["Contemporary Romance", "Historical Romance", "Paranormal Romance", "Romantic Comedy", "Young Adult Romance"],
      "Biography": ["Political Biography", "Sports Biography", "Celebrity Biography", "Historical Biography", "Autobiography"],
      "Self-Help": ["Personal Development", "Motivational Books", "Success Books", "Productivity Books", "Mindfulness Books"],
      "Gold Jewelry": ["Gold Rings", "Gold Necklaces", "Gold Earrings", "Gold Bracelets", "Gold Chains"],
      "Diamond Jewelry": ["Diamond Rings", "Diamond Necklaces", "Diamond Earrings", "Diamond Pendants", "Diamond Bracelets"],
      "Costume Jewelry": ["Fashion Necklaces", "Fashion Bracelets", "Fashion Rings", "Fashion Earrings", "Fashion Anklets"],
      "Artificial Jewelry": ["Kundan Jewelry", "Meenakari Jewelry", "Oxidized Jewelry", "Temple Jewelry", "Pearl Jewelry"],
      "Dog Food": ["Dry Dog Food", "Wet Dog Food", "Puppy Food", "Adult Dog Food", "Senior Dog Food"],
      "Cat Food": ["Dry Cat Food", "Wet Cat Food", "Kitten Food", "Adult Cat Food", "Senior Cat Food"],
      "Chew Toys": ["Rubber Chew Toys", "Rope Toys", "Dental Chew Toys", "Nylon Bones", "Rawhide Chews"],
      "Interactive Toys": ["Puzzle Toys", "Treat Dispensers", "Electronic Toys", "Laser Toys", "Ball Launchers"]
    };
    return level4Map[level3] || [];
  };

  const filteredCategories = categorySearch.trim()
    ? categoryRecommendations.filter(cat =>
        cat.toLowerCase().includes(categorySearch.toLowerCase())
      )
    : categoryRecommendations;

  // Get all unique level 2 options from all selected level 1 categories
  const categoryLevel2Options = businessCategories.length > 0 
    ? Array.from(new Set(businessCategories.flatMap(cat => getCategoryLevel2Options(cat))))
    : [];
  const filteredCategoryLevel2 = categoryLevel2Search.trim()
    ? categoryLevel2Options.filter(cat =>
        cat.toLowerCase().includes(categoryLevel2Search.toLowerCase())
      )
    : categoryLevel2Options;

  // Get all unique level 3 options from all selected level 2 categories
  const categoryLevel3Options = categoryLevel2Items.length > 0
    ? Array.from(new Set(categoryLevel2Items.flatMap(cat => getCategoryLevel3Options(cat))))
    : [];
  const filteredCategoryLevel3 = categoryLevel3Search.trim()
    ? categoryLevel3Options.filter(cat =>
        cat.toLowerCase().includes(categoryLevel3Search.toLowerCase())
      )
    : categoryLevel3Options;

  // Get all unique level 4 options from all selected level 3 categories
  const categoryLevel4Options = categoryLevel3Items.length > 0
    ? Array.from(new Set(categoryLevel3Items.flatMap(cat => getCategoryLevel4Options(cat))))
    : [];
  const filteredCategoryLevel4 = categoryLevel4Search.trim()
    ? categoryLevel4Options.filter(cat =>
        cat.toLowerCase().includes(categoryLevel4Search.toLowerCase())
      )
    : categoryLevel4Options;

  const filteredSellsCategories = sellsSearch.trim()
    ? categoryRecommendations.filter(cat =>
        cat.toLowerCase().includes(sellsSearch.toLowerCase())
      )
    : categoryRecommendations;

  const filteredPurchasesCategories = purchasesSearch.trim()
    ? categoryRecommendations.filter(cat =>
        cat.toLowerCase().includes(purchasesSearch.toLowerCase())
      )
    : categoryRecommendations;

  const addSellsCategory = () => {
    if (sellsSearch.trim() && !sellsCategories.includes(sellsSearch.trim())) {
      setSellsCategories([...sellsCategories, sellsSearch.trim()]);
      setSellsSearch("");
    }
  };

  const removeSellsCategory = (category: string) => {
    setSellsCategories(sellsCategories.filter(cat => cat !== category));
  };

  const addPurchasesCategory = () => {
    if (purchasesSearch.trim() && !purchasesCategories.includes(purchasesSearch.trim())) {
      setPurchasesCategories([...purchasesCategories, purchasesSearch.trim()]);
      setPurchasesSearch("");
    }
  };

  const removePurchasesCategory = (category: string) => {
    setPurchasesCategories(purchasesCategories.filter(cat => cat !== category));
  };

  const toggleDeliveryOption = (option: string) => {
    if (deliveryOptions.includes(option)) {
      setDeliveryOptions(deliveryOptions.filter(opt => opt !== option));
    } else {
      setDeliveryOptions([...deliveryOptions, option]);
    }
  };

  const getGPSLocation = () => {
    setIsGettingLocation(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          // In a real app, you would use a geocoding service to convert coordinates to address
          setGpsLocation(`Lat: ${latitude.toFixed(6)}, Long: ${longitude.toFixed(6)}`);
          setIsGettingLocation(false);
        },
        (error) => {
          let errorMessage = "Unable to get your location.";
          
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = "Location access denied. Please enable location permissions in your browser settings.";
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = "Location information is unavailable. Please try again.";
              break;
            case error.TIMEOUT:
              errorMessage = "Location request timed out. Please try again.";
              break;
            default:
              errorMessage = "An unknown error occurred while getting location.";
          }
          
          console.error("Geolocation error:", error.message, error);
          alert(errorMessage);
          setIsGettingLocation(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      alert("Geolocation is not supported by your browser");
      setIsGettingLocation(false);
    }
  };

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
        setShowCategoryDropdown(false);
      }
      if (categoryLevel2DropdownRef.current && !categoryLevel2DropdownRef.current.contains(event.target as Node)) {
        setShowCategoryLevel2Dropdown(false);
      }
      if (categoryLevel3DropdownRef.current && !categoryLevel3DropdownRef.current.contains(event.target as Node)) {
        setShowCategoryLevel3Dropdown(false);
      }
      if (categoryLevel4DropdownRef.current && !categoryLevel4DropdownRef.current.contains(event.target as Node)) {
        setShowCategoryLevel4Dropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save to a database
    console.log({
      name,
      email,
      phone,
      company,
      location,
      bio,
      imagePreview,
      sellsCategories,
      purchasesCategories
    });
    navigate("/you");
  };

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
              <h1 className="text-2xl">Edit Profile</h1>
            </div>
            <button
              type="submit"
              onClick={handleSubmit}
              className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:shadow-lg transition-all"
            >
              <Check className="w-4 h-4" />
              <span className="font-medium">Save</span>
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-8">
        {/* Business Banner */}
        <div>
          <Label className="text-base">Business Banner</Label>
          <div className="relative mt-3 rounded-lg overflow-hidden h-40">
            <img
              src={bannerPreview}
              alt="Business Banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <label className="absolute bottom-3 right-3 cursor-pointer">
              <div className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-100">
                <Camera className="w-5 h-5 text-gray-700" />
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleBannerUpload}
              />
            </label>
          </div>
        </div>

        {/* Company Information */}
        <div className="bg-white rounded-lg p-5 space-y-5">
          <h3 className="text-lg font-semibold text-gray-900">Company Information</h3>

          {/* Company Details Block */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 space-y-4 border border-blue-100">
            <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
              <Building className="w-4 h-4 text-blue-600" />
              Company Details
            </h4>
            
            <div>
              <Label htmlFor="company">Company Name</Label>
              <Input
                id="company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="businessType">Business Type*</Label>
              <Select value={businessType} onValueChange={setBusinessType}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select business type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="retailer">Retailer</SelectItem>
                  <SelectItem value="wholesaler">Wholesaler</SelectItem>
                  <SelectItem value="manufacturer">Manufacturer</SelectItem>
                  <SelectItem value="exporter">Exporter</SelectItem>
                  <SelectItem value="importer">Importer</SelectItem>
                  <SelectItem value="service-provider">Service Provider</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="registrationType">Company Registration Type</Label>
              <Select value={registrationType} onValueChange={setRegistrationType}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select registration type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sole-proprietorship">Sole Proprietorship</SelectItem>
                  <SelectItem value="partnership">Partnership</SelectItem>
                  <SelectItem value="llp">Limited Liability Partnership (LLP)</SelectItem>
                  <SelectItem value="private-limited">Private Limited Company</SelectItem>
                  <SelectItem value="public-limited">Public Limited Company</SelectItem>
                  <SelectItem value="one-person-company">One Person Company (OPC)</SelectItem>
                  <SelectItem value="unregistered">Unregistered</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="gstNumber">GST Number (Optional)</Label>
              <Input
                id="gstNumber"
                type="text"
                value={gstNumber}
                onChange={(e) => setGstNumber(e.target.value.toUpperCase())}
                placeholder="e.g., 22AAAAA0000A1Z5"
                className="mt-2"
                maxLength={15}
              />
              <p className="text-xs text-gray-500 mt-1">Enter your 15-digit GST identification number</p>
            </div>
          </div>

          {/* Contact Information Block */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 space-y-4 border border-green-100">
            <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
              <Phone className="w-4 h-4 text-green-600" />
              Contact Information
            </h4>

            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="email">Company Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number*</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
              <Input
                id="whatsappNumber"
                type="tel"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="Enter WhatsApp number"
                className="mt-2"
              />
              <p className="text-xs text-gray-500 mt-1">Customers can reach you on WhatsApp</p>
            </div>
          </div>

          {/* Location Information Block */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 space-y-4 border border-purple-100">
            <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-purple-600" />
              Location Information
            </h4>

            <div>
              <Label htmlFor="location">Business Address</Label>
              <Input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                placeholder="Street address, City, State, ZIP Code, Country"
                className="mt-2"
              />
              <p className="text-xs text-gray-500 mt-1">Enter your complete business address manually</p>
            </div>

            <div>
              <Label htmlFor="gpsLocation">Get Location (GPS)</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="gpsLocation"
                  type="text"
                  value={gpsLocation}
                  onChange={(e) => setGpsLocation(e.target.value)}
                  placeholder="GPS coordinates will appear here"
                  className="flex-1"
                  readOnly
                />
                <Button
                  type="button"
                  onClick={getGPSLocation}
                  disabled={isGettingLocation}
                  className="px-4"
                >
                  {isGettingLocation ? (
                    <MapPin className="w-4 h-4 animate-pulse" />
                  ) : (
                    <MapPin className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-1">Click the button to get your current GPS location</p>
            </div>
          </div>

          {/* Business Operations Block */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4 space-y-4 border border-orange-100">
            <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
              <Package className="w-4 h-4 text-orange-600" />
              Business Operations
            </h4>

            <div>
              <Label className="text-base">Delivery Options</Label>
              <div className="relative mt-2">
                <button
                  type="button"
                  onClick={() => setShowDeliveryDropdown(!showDeliveryDropdown)}
                  className="w-full flex items-center justify-between px-3 py-2 border border-gray-200 rounded-md bg-white hover:bg-gray-50 transition-colors h-10"
                >
                  <span className="text-sm text-gray-700">
                    {deliveryOptions.length > 0
                      ? `${deliveryOptions.length} selected`
                      : 'Select delivery options'}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showDeliveryDropdown ? 'rotate-180' : ''}`} />
                </button>
                {showDeliveryDropdown && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {['Home Delivery', 'Doorstep Pickup', 'In-Store Pickup', 'Express Delivery', 'Same Day Delivery', 'International Shipping'].map((option) => (
                      <label
                        key={option}
                        className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                      >
                        <input
                          type="checkbox"
                          checked={deliveryOptions.includes(option)}
                          onChange={() => toggleDeliveryOption(option)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm">{option}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
              {deliveryOptions.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {deliveryOptions.map((option) => (
                    <div key={option} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs flex items-center gap-1.5">
                      {option}
                      <button
                        type="button"
                        onClick={() => toggleDeliveryOption(option)}
                        className="hover:text-purple-900"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <p className="text-xs text-gray-500 mt-2">Select all delivery methods you offer</p>
            </div>

            <div>
              <Label htmlFor="bio">About Business</Label>
              <Textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                className="mt-2"
                placeholder="Tell us about your business..."
              />
            </div>
          </div>
        </div>

        {/* Business Categories - 4 Level Multiple Selection */}
        <div className="bg-white rounded-lg p-6 space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Business Categories</h3>
          <p className="text-sm text-gray-500">Select one or more categories at each level to classify your business</p>

          {/* Level 1 Categories */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 space-y-4 border border-blue-100">
            <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
              <Grid className="w-4 h-4 text-blue-600" />
              Main Categories (Level 1)*
            </h4>
            
            <div>
              <Label className="text-base sr-only">Main Categories (Level 1)*</Label>
            <div className="relative mt-2" ref={categoryDropdownRef}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search categories..."
                  value={categorySearch}
                  onChange={(e) => {
                    setCategorySearch(e.target.value);
                    setShowCategoryDropdown(true);
                  }}
                  onFocus={() => setShowCategoryDropdown(true)}
                  className="pl-10"
                />
              </div>
              {showCategoryDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {categorySearch && (
                    <div
                      className="px-3 py-2.5 hover:bg-blue-50 cursor-pointer text-sm border-b border-gray-200 font-medium text-blue-600 sticky top-0 bg-white"
                      onClick={() => {
                        if (categorySearch.trim() && !businessCategories.includes(categorySearch.trim())) {
                          setBusinessCategories([...businessCategories, categorySearch.trim()]);
                          setCategorySearch("");
                          setShowCategoryDropdown(false);
                        }
                      }}
                    >
                      ✨ Add custom: "{categorySearch}"
                    </div>
                  )}
                  {filteredCategories.length > 0 && (
                    <>
                      <div className="px-3 py-2 text-xs font-medium text-gray-500 bg-gray-50 sticky top-0 border-b border-gray-200">
                        Select Categories
                      </div>
                      <label
                        className="flex items-center gap-3 px-3 py-2.5 hover:bg-blue-50 cursor-pointer border-b border-gray-200 bg-blue-50/50 sticky top-[33px]"
                      >
                        <input
                          type="checkbox"
                          checked={filteredCategories.every(cat => businessCategories.includes(cat))}
                          onChange={(e) => {
                            if (e.target.checked) {
                              // Select all filtered categories
                              const newCategories = [...businessCategories];
                              filteredCategories.forEach(cat => {
                                if (!newCategories.includes(cat)) {
                                  newCategories.push(cat);
                                }
                              });
                              setBusinessCategories(newCategories);
                            } else {
                              // Deselect all filtered categories
                              setBusinessCategories(businessCategories.filter(c => !filteredCategories.includes(c)));
                              setCategoryLevel2Items([]);
                              setCategoryLevel3Items([]);
                              setCategoryLevel4Items([]);
                            }
                          }}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm font-medium text-blue-700">Select All</span>
                      </label>
                      {filteredCategories.map((category) => (
                        <label
                          key={category}
                          className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                        >
                          <input
                            type="checkbox"
                            checked={businessCategories.includes(category)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setBusinessCategories([...businessCategories, category]);
                              } else {
                                setBusinessCategories(businessCategories.filter(c => c !== category));
                                // Clear child selections if parent is removed
                                setCategoryLevel2Items([]);
                                setCategoryLevel3Items([]);
                                setCategoryLevel4Items([]);
                              }
                            }}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <span className="text-sm">{category}</span>
                        </label>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
            {businessCategories.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {businessCategories.map((category) => (
                  <div key={category} className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm flex items-center gap-2">
                    {category}
                    <button
                      type="button"
                      onClick={() => {
                        setBusinessCategories(businessCategories.filter(c => c !== category));
                        setCategoryLevel2Items([]);
                        setCategoryLevel3Items([]);
                        setCategoryLevel4Items([]);
                      }}
                      className="hover:text-blue-900"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            </div>
          </div>

          {/* Level 2 Categories - Only show if Level 1 is selected */}
          {businessCategories.length > 0 && categoryLevel2Options.length > 0 && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 space-y-4 border border-green-100">
              <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                <Layers className="w-4 h-4 text-green-600" />
                Subcategories (Level 2)
              </h4>
              
              <div>
                <Label className="text-base sr-only">Subcategories (Level 2)</Label>
              <div className="relative mt-2" ref={categoryLevel2DropdownRef}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search subcategories..."
                    value={categoryLevel2Search}
                    onChange={(e) => {
                      setCategoryLevel2Search(e.target.value);
                      setShowCategoryLevel2Dropdown(true);
                    }}
                    onFocus={() => setShowCategoryLevel2Dropdown(true)}
                    className="pl-10"
                  />
                </div>
                {showCategoryLevel2Dropdown && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {categoryLevel2Search && (
                      <div
                        className="px-3 py-2.5 hover:bg-green-50 cursor-pointer text-sm border-b border-gray-200 font-medium text-green-600 sticky top-0 bg-white"
                        onClick={() => {
                          if (categoryLevel2Search.trim() && !categoryLevel2Items.includes(categoryLevel2Search.trim())) {
                            setCategoryLevel2Items([...categoryLevel2Items, categoryLevel2Search.trim()]);
                            setCategoryLevel2Search("");
                            setShowCategoryLevel2Dropdown(false);
                          }
                        }}
                      >
                        ✨ Add custom: "{categoryLevel2Search}"
                      </div>
                    )}
                    {filteredCategoryLevel2.length > 0 && (
                      <>
                        <div className="px-3 py-2 text-xs font-medium text-gray-500 bg-gray-50 sticky top-0 border-b border-gray-200">
                          Select Subcategories
                        </div>
                        <label
                          className="flex items-center gap-3 px-3 py-2.5 hover:bg-green-50 cursor-pointer border-b border-gray-200 bg-green-50/50 sticky top-[33px]"
                        >
                          <input
                            type="checkbox"
                            checked={filteredCategoryLevel2.every(cat => categoryLevel2Items.includes(cat))}
                            onChange={(e) => {
                              if (e.target.checked) {
                                const newCategories = [...categoryLevel2Items];
                                filteredCategoryLevel2.forEach(cat => {
                                  if (!newCategories.includes(cat)) {
                                    newCategories.push(cat);
                                  }
                                });
                                setCategoryLevel2Items(newCategories);
                              } else {
                                setCategoryLevel2Items(categoryLevel2Items.filter(c => !filteredCategoryLevel2.includes(c)));
                                setCategoryLevel3Items([]);
                                setCategoryLevel4Items([]);
                              }
                            }}
                            className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                          />
                          <span className="text-sm font-medium text-green-700">Select All</span>
                        </label>
                        {filteredCategoryLevel2.map((category) => (
                          <label
                            key={category}
                            className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                          >
                            <input
                              type="checkbox"
                              checked={categoryLevel2Items.includes(category)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setCategoryLevel2Items([...categoryLevel2Items, category]);
                                } else {
                                  setCategoryLevel2Items(categoryLevel2Items.filter(c => c !== category));
                                  setCategoryLevel3Items([]);
                                  setCategoryLevel4Items([]);
                                }
                              }}
                              className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                            />
                            <span className="text-sm">{category}</span>
                          </label>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>
              {categoryLevel2Items.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {categoryLevel2Items.map((category) => (
                    <div key={category} className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm flex items-center gap-2">
                      {category}
                      <button
                        type="button"
                        onClick={() => {
                          setCategoryLevel2Items(categoryLevel2Items.filter(c => c !== category));
                          setCategoryLevel3Items([]);
                          setCategoryLevel4Items([]);
                        }}
                        className="hover:text-green-900"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            </div>
          )}

          {/* Level 3 Categories - Only show if Level 2 is selected */}
          {categoryLevel2Items.length > 0 && categoryLevel3Options.length > 0 && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 space-y-4 border border-purple-100">
              <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                <Tag className="w-4 h-4 text-purple-600" />
                Subcategories (Level 3)
              </h4>
              
              <div>
                <Label className="text-base sr-only">Subcategories (Level 3)</Label>
              <div className="relative mt-2" ref={categoryLevel3DropdownRef}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search subcategories..."
                    value={categoryLevel3Search}
                    onChange={(e) => {
                      setCategoryLevel3Search(e.target.value);
                      setShowCategoryLevel3Dropdown(true);
                    }}
                    onFocus={() => setShowCategoryLevel3Dropdown(true)}
                    className="pl-10"
                  />
                </div>
                {showCategoryLevel3Dropdown && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {categoryLevel3Search && (
                      <div
                        className="px-3 py-2.5 hover:bg-purple-50 cursor-pointer text-sm border-b border-gray-200 font-medium text-purple-600 sticky top-0 bg-white"
                        onClick={() => {
                          if (categoryLevel3Search.trim() && !categoryLevel3Items.includes(categoryLevel3Search.trim())) {
                            setCategoryLevel3Items([...categoryLevel3Items, categoryLevel3Search.trim()]);
                            setCategoryLevel3Search("");
                            setShowCategoryLevel3Dropdown(false);
                          }
                        }}
                      >
                        ✨ Add custom: "{categoryLevel3Search}"
                      </div>
                    )}
                    {filteredCategoryLevel3.length > 0 && (
                      <>
                        <div className="px-3 py-2 text-xs font-medium text-gray-500 bg-gray-50 sticky top-0 border-b border-gray-200">
                          Select Subcategories
                        </div>
                        <label
                          className="flex items-center gap-3 px-3 py-2.5 hover:bg-purple-50 cursor-pointer border-b border-gray-200 bg-purple-50/50 sticky top-[33px]"
                        >
                          <input
                            type="checkbox"
                            checked={filteredCategoryLevel3.every(cat => categoryLevel3Items.includes(cat))}
                            onChange={(e) => {
                              if (e.target.checked) {
                                const newCategories = [...categoryLevel3Items];
                                filteredCategoryLevel3.forEach(cat => {
                                  if (!newCategories.includes(cat)) {
                                    newCategories.push(cat);
                                  }
                                });
                                setCategoryLevel3Items(newCategories);
                              } else {
                                setCategoryLevel3Items(categoryLevel3Items.filter(c => !filteredCategoryLevel3.includes(c)));
                                setCategoryLevel4Items([]);
                              }
                            }}
                            className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                          />
                          <span className="text-sm font-medium text-purple-700">Select All</span>
                        </label>
                        {filteredCategoryLevel3.map((category) => (
                          <label
                            key={category}
                            className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                          >
                            <input
                              type="checkbox"
                              checked={categoryLevel3Items.includes(category)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setCategoryLevel3Items([...categoryLevel3Items, category]);
                                } else {
                                  setCategoryLevel3Items(categoryLevel3Items.filter(c => c !== category));
                                  setCategoryLevel4Items([]);
                                }
                              }}
                              className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                            />
                            <span className="text-sm">{category}</span>
                          </label>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>
              {categoryLevel3Items.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {categoryLevel3Items.map((category) => (
                    <div key={category} className="bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full text-sm flex items-center gap-2">
                      {category}
                      <button
                        type="button"
                        onClick={() => {
                          setCategoryLevel3Items(categoryLevel3Items.filter(c => c !== category));
                          setCategoryLevel4Items([]);
                        }}
                        className="hover:text-purple-900"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            </div>
          )}

          {/* Level 4 Categories - Only show if Level 3 is selected */}
          {categoryLevel3Items.length > 0 && categoryLevel4Options.length > 0 && (
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4 space-y-4 border border-orange-100">
              <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                <Star className="w-4 h-4 text-orange-600" />
                Subcategories (Level 4)
              </h4>
              
              <div>
                <Label className="text-base sr-only">Subcategories (Level 4)</Label>
              <div className="relative mt-2" ref={categoryLevel4DropdownRef}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search subcategories..."
                    value={categoryLevel4Search}
                    onChange={(e) => {
                      setCategoryLevel4Search(e.target.value);
                      setShowCategoryLevel4Dropdown(true);
                    }}
                    onFocus={() => setShowCategoryLevel4Dropdown(true)}
                    className="pl-10"
                  />
                </div>
                {showCategoryLevel4Dropdown && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {categoryLevel4Search && (
                      <div
                        className="px-3 py-2.5 hover:bg-orange-50 cursor-pointer text-sm border-b border-gray-200 font-medium text-orange-600 sticky top-0 bg-white"
                        onClick={() => {
                          if (categoryLevel4Search.trim() && !categoryLevel4Items.includes(categoryLevel4Search.trim())) {
                            setCategoryLevel4Items([...categoryLevel4Items, categoryLevel4Search.trim()]);
                            setCategoryLevel4Search("");
                            setShowCategoryLevel4Dropdown(false);
                          }
                        }}
                      >
                        ✨ Add custom: "{categoryLevel4Search}"
                      </div>
                    )}
                    {filteredCategoryLevel4.length > 0 && (
                      <>
                        <div className="px-3 py-2 text-xs font-medium text-gray-500 bg-gray-50 sticky top-0 border-b border-gray-200">
                          Select Subcategories
                        </div>
                        <label
                          className="flex items-center gap-3 px-3 py-2.5 hover:bg-orange-50 cursor-pointer border-b border-gray-200 bg-orange-50/50 sticky top-[33px]"
                        >
                          <input
                            type="checkbox"
                            checked={filteredCategoryLevel4.every(cat => categoryLevel4Items.includes(cat))}
                            onChange={(e) => {
                              if (e.target.checked) {
                                const newCategories = [...categoryLevel4Items];
                                filteredCategoryLevel4.forEach(cat => {
                                  if (!newCategories.includes(cat)) {
                                    newCategories.push(cat);
                                  }
                                });
                                setCategoryLevel4Items(newCategories);
                              } else {
                                setCategoryLevel4Items(categoryLevel4Items.filter(c => !filteredCategoryLevel4.includes(c)));
                              }
                            }}
                            className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                          />
                          <span className="text-sm font-medium text-orange-700">Select All</span>
                        </label>
                        {filteredCategoryLevel4.map((category) => (
                          <label
                            key={category}
                            className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                          >
                            <input
                              type="checkbox"
                              checked={categoryLevel4Items.includes(category)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setCategoryLevel4Items([...categoryLevel4Items, category]);
                                } else {
                                  setCategoryLevel4Items(categoryLevel4Items.filter(c => c !== category));
                                }
                              }}
                              className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                            />
                            <span className="text-sm">{category}</span>
                          </label>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>
              {categoryLevel4Items.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {categoryLevel4Items.map((category) => (
                    <div key={category} className="bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-sm flex items-center gap-2">
                      {category}
                      <button
                        type="button"
                        onClick={() => {
                          setCategoryLevel4Items(categoryLevel4Items.filter(c => c !== category));
                        }}
                        className="hover:text-orange-900"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            </div>
          )}
        </div>

        {/* Product Categories */}
        

        {/* Submit Button */}
        <Button type="submit" className="w-full" size="lg">
          Save Changes
        </Button>
      </form>
    </div>
  );
}