import React, { useState, useEffect } from "react";
import { 
  Building2, MapPin, Bed, Bath, Square, Heart, 
  Eye, Filter, Search, Grid, List, Share2, ArrowRight,
  Car, Wifi, Trees, Shield, Dumbbell, Waves, Star,
  Phone, Mail, Calendar, TrendingUp, Award, Users
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type PropertyType = {
  id: number;
  title: string;
  location: string;
  city: string;
  price: number;
  originalPrice?: number;
  images: string[];
  beds: number;
  baths: number;
  area: string;
  type: string;
  status: "available" | "sold" | "booked";
  saved: boolean;
  views: number;
  description: string;
  amenities: string[];
  rating: number;
  reviews: number;
  agent: {
    name: string;
    phone: string;
    image: string;
  };
  features: string[];
  yearBuilt: number;
  parking: number;
  furnishing: "furnished" | "semi-furnished" | "unfurnished";
  possession: string;
  facing: string;
  floor: string;
  totalFloors: number;
  isNew?: boolean;
  isPremium?: boolean;
};

const properties: PropertyType[] = [
  {
    id: 1,
    title: "Luxury 3BHK Penthouse",
    location: "Cyber City, Sector 47",
    city: "Gurgaon",
    price: 18500000,
    originalPrice: 22000000,
    images: [
      "https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    beds: 3,
    baths: 4,
    area: "2150 sq ft",
    type: "penthouse",
    status: "available",
    saved: true,
    views: 156,
    description: "Stunning penthouse with panoramic city views, premium finishes, and world-class amenities. Features spacious balconies and modern interiors.",
    amenities: ["Swimming Pool", "Gym", "Concierge", "Valet Parking", "Rooftop Garden", "Club House", "24/7 Security", "Power Backup"],
    rating: 4.8,
    reviews: 23,
    agent: {
      name: "Rajesh Kumar",
      phone: "+91 9876543210",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    features: ["City View", "Balcony", "Modular Kitchen", "Master Suite", "Walk-in Closet"],
    yearBuilt: 2022,
    parking: 2,
    furnishing: "semi-furnished",
    possession: "Ready to Move",
    facing: "North-East",
    floor: "12th Floor",
    totalFloors: 15,
    isNew: true,
    isPremium: true
  },
  {
    id: 2,
    title: "Spacious Family Villa",
    location: "Sector 62, Noida Extension",
    city: "Noida",
    price: 32000000,
    images: [
      "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    beds: 4,
    baths: 5,
    area: "3200 sq ft",
    type: "villa",
    status: "available",
    saved: false,
    views: 89,
    description: "Independent villa with private garden, modern architecture, and premium location. Perfect for large families seeking luxury and space.",
    amenities: ["Private Garden", "Servant Room", "Study Room", "Parking", "Security", "Club House", "Swimming Pool", "Kids Play Area"],
    rating: 4.6,
    reviews: 18,
    agent: {
      name: "Priya Sharma",
      phone: "+91 9876543211",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    features: ["Garden View", "Private Pool", "Modern Kitchen", "Home Theatre", "Wine Cellar"],
    yearBuilt: 2021,
    parking: 3,
    furnishing: "unfurnished",
    possession: "Ready to Move",
    facing: "South",
    floor: "Ground Floor",
    totalFloors: 2,
    isPremium: true
  },
  {
    id: 3,
    title: "Modern 2BHK Apartment",
    location: "Dwarka Sector 12",
    city: "Delhi",
    price: 8500000,
    images: [
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1454804/pexels-photo-1454804.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    beds: 2,
    baths: 2,
    area: "1100 sq ft",
    type: "apartment",
    status: "available",
    saved: true,
    views: 234,
    description: "Well-designed 2BHK apartment in prime location with excellent connectivity to metro and major commercial hubs.",
    amenities: ["Metro Connectivity", "Shopping Mall", "Gym", "Security", "Lift", "Power Backup", "Water Supply", "Parking"],
    rating: 4.4,
    reviews: 31,
    agent: {
      name: "Amit Singh",
      phone: "+91 9876543212",
      image: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    features: ["Metro Access", "Balcony", "Modular Kitchen", "Wooden Flooring", "Split ACs"],
    yearBuilt: 2020,
    parking: 1,
    furnishing: "furnished",
    possession: "Ready to Move",
    facing: "East",
    floor: "5th Floor",
    totalFloors: 12,
    isNew: false
  },
  {
    id: 4,
    title: "Studio Apartment",
    location: "Sector 18, Noida",
    city: "Noida",
    price: 4200000,
    images: [
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    beds: 1,
    baths: 1,
    area: "650 sq ft",
    type: "studio",
    status: "booked",
    saved: false,
    views: 67,
    description: "Compact and efficient studio apartment perfect for young professionals. Located in the heart of Noida's business district.",
    amenities: ["Metro Access", "Food Court", "Gym", "Wifi", "Housekeeping", "Laundry", "Security", "Reception"],
    rating: 4.2,
    reviews: 15,
    agent: {
      name: "Sarah Khan",
      phone: "+91 9876543213",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    features: ["Compact Design", "Smart Storage", "Workspace", "Kitchenette", "Murphy Bed"],
    yearBuilt: 2023,
    parking: 1,
    furnishing: "furnished",
    possession: "Ready to Move",
    facing: "West",
    floor: "8th Floor",
    totalFloors: 20,
    isNew: true
  },
  {
    id: 5,
    title: "Luxury 4BHK Duplex",
    location: "Golf Course Road",
    city: "Gurgaon",
    price: 45000000,
    originalPrice: 50000000,
    images: [
      "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    beds: 4,
    baths: 5,
    area: "4200 sq ft",
    type: "duplex",
    status: "available",
    saved: true,
    views: 198,
    description: "Ultra-luxury duplex with private elevator, terrace garden, and premium specifications. Located on the prestigious Golf Course Road.",
    amenities: ["Private Elevator", "Terrace Garden", "Home Theatre", "Wine Cellar", "Servant Quarter", "Driver Room", "Gym", "Swimming Pool"],
    rating: 4.9,
    reviews: 41,
    agent: {
      name: "Vikram Malhotra",
      phone: "+91 9876543214",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    features: ["Golf View", "Private Terrace", "Italian Marble", "Imported Fixtures", "Smart Home"],
    yearBuilt: 2022,
    parking: 4,
    furnishing: "semi-furnished",
    possession: "Under Construction",
    facing: "North",
    floor: "10th & 11th Floor",
    totalFloors: 25,
    isPremium: true
  },
  {
    id: 6,
    title: "Cozy 1BHK Apartment",
    location: "Vasant Kunj",
    city: "Delhi",
    price: 6800000,
    images: [
      "https://images.pexels.com/photos/1454804/pexels-photo-1454804.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    beds: 1,
    baths: 1,
    area: "750 sq ft",
    type: "apartment",
    status: "available",
    saved: false,
    views: 145,
    description: "Charming 1BHK apartment in peaceful locality with green surroundings and excellent amenities for comfortable living.",
    amenities: ["Garden", "Jogging Track", "Community Hall", "Security", "Maintenance", "Power Backup", "Water Supply", "Parking"],
    rating: 4.3,
    reviews: 28,
    agent: {
      name: "Neha Gupta",
      phone: "+91 9876543215",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    features: ["Garden View", "Balcony", "Modern Kitchen", "Wardrobe", "False Ceiling"],
    yearBuilt: 2019,
    parking: 1,
    furnishing: "semi-furnished",
    possession: "Ready to Move",
    facing: "North",
    floor: "3rd Floor",
    totalFloors: 8,
    isNew: false
  }
];

const PropertiesPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCity, setFilterCity] = useState("all");
  const [priceRange, setPriceRange] = useState(50000000);
  const [sortBy, setSortBy] = useState("featured");
  const [currentImageIndex, setCurrentImageIndex] = useState<{[key: number]: number}>({});

  const filteredProperties = properties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || p.type === filterType;
    const matchesCity = filterCity === "all" || p.city === filterCity;
    const matchesPrice = p.price <= priceRange;
    return matchesSearch && matchesType && matchesCity && matchesPrice;
  }).sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "newest":
        return b.yearBuilt - a.yearBuilt;
      case "rating":
        return b.rating - a.rating;
      default:
        return b.isPremium ? 1 : -1;
    }
  });

  const cities = [...new Set(properties.map(p => p.city))];
  const types = [...new Set(properties.map(p => p.type))];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => {
        const newIndex = { ...prev };
        properties.forEach(property => {
          if (property.images.length > 1) {
            newIndex[property.id] = ((prev[property.id] || 0) + 1) % property.images.length;
          }
        });
        return newIndex;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(1)} Cr`;
    } else {
      return `₹${(price / 100000).toFixed(0)} L`;
    }
  };

  const PropertyCard = ({ property }: { property: PropertyType }) => {
    const currentImg = currentImageIndex[property.id] || 0;
    
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group relative"
      >
        {/* Image Carousel */}
        <div className="relative overflow-hidden">
          <div className="relative h-64">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImg}
                src={property.images[currentImg]}
                alt={property.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </AnimatePresence>
            
            {/* Image indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {property.images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    idx === currentImg ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Status Badge */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold capitalize backdrop-blur-sm ${
                property.status === "available"
                  ? "bg-emerald-500/90 text-white"
                  : property.status === "sold"
                  ? "bg-red-500/90 text-white"
                  : "bg-amber-500/90 text-white"
              }`}
            >
              {property.status}
            </span>
            {property.isNew && (
              <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-500/90 text-white">
                NEW
              </span>
            )}
            {property.isPremium && (
              <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-yellow-400 to-orange-500 text-white flex items-center gap-1">
                <Award className="h-3 w-3" />
                PREMIUM
              </span>
            )}
          </div>

          {/* Save Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`absolute top-4 right-4 p-2 rounded-full transition-all backdrop-blur-sm ${
              property.saved
                ? "bg-red-500/90 text-white"
                : "bg-white/80 text-gray-700 hover:bg-red-500/90 hover:text-white"
            }`}
          >
            <Heart className={`h-4 w-4 ${property.saved ? "fill-current" : ""}`} />
          </motion.button>

          {/* Price Overlay */}
          <div className="absolute bottom-4 right-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-2 rounded-xl backdrop-blur-sm">
            <div className="text-lg font-bold">{formatPrice(property.price)}</div>
            {property.originalPrice && (
              <div className="text-xs line-through opacity-75">
                {formatPrice(property.originalPrice)}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {property.title}
              </h3>
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-sm font-medium">{property.rating}</span>
                <span className="text-xs text-gray-500">({property.reviews})</span>
              </div>
            </div>
            
            <div className="flex items-center gap-1 text-gray-600">
              <MapPin className="h-4 w-4 text-red-500" />
              <span className="text-sm">{property.location}, {property.city}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
            {property.description}
          </p>

          {/* Property Details */}
          <div className="grid grid-cols-4 gap-3 py-2 border-t border-b border-gray-100">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                <Bed className="h-4 w-4" />
                <span className="text-sm font-semibold">{property.beds}</span>
              </div>
              <span className="text-xs text-gray-500">Beds</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-teal-600 mb-1">
                <Bath className="h-4 w-4" />
                <span className="text-sm font-semibold">{property.baths}</span>
              </div>
              <span className="text-xs text-gray-500">Baths</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-purple-600 mb-1">
                <Square className="h-4 w-4" />
              </div>
              <span className="text-xs text-gray-500 font-medium">{property.area}</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
                <Car className="h-4 w-4" />
                <span className="text-sm font-semibold">{property.parking}</span>
              </div>
              <span className="text-xs text-gray-500">Parking</span>
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1">
              {property.features.slice(0, 3).map((feature, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded-full border border-blue-100"
                >
                  {feature}
                </span>
              ))}
              {property.features.length > 3 && (
                <span className="px-2 py-1 text-xs bg-gray-50 text-gray-600 rounded-full border border-gray-200">
                  +{property.features.length - 3} more
                </span>
              )}
            </div>
          </div>

          {/* Agent Info */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <img
              src={property.agent.image}
              alt={property.agent.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="text-sm font-semibold text-gray-900">{property.agent.name}</div>
              <div className="text-xs text-gray-600">Licensed Agent</div>
            </div>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <Phone className="h-3 w-3" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Mail className="h-3 w-3" />
              </motion.button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl hover:shadow-lg font-semibold text-sm transition-all"
            >
              View Details <ArrowRight className="h-4 w-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="flex items-center gap-1 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 text-sm font-semibold text-gray-700 hover:text-blue-600 transition-all"
            >
              <Share2 className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <div className="space-y-8 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 via-purple-900/70 to-pink-900/70 z-10" />
          <img
            src="https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=1600"
            className="w-full h-80 object-cover"
            alt="Hero"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center z-20 p-8 space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-2xl"
            >
              Find Your Dream Home
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-white/90 drop-shadow-lg max-w-2xl"
            >
              Discover premium properties with world-class amenities and unmatched luxury
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 text-white/80 text-sm"
            >
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                <span>{properties.length}+ Properties</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>50+ Agents</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                <span>Premium Listings</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-6"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search by location, title, or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                />
              </div>

              {/* Property Type */}
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="pl-10 pr-8 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm text-gray-900 capitalize"
                >
                  <option value="all">All Types</option>
                  {types.map(type => (
                    <option key={type} value={type} className="capitalize">{type}</option>
                  ))}
                </select>
              </div>

              {/* City Filter */}
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={filterCity}
                  onChange={(e) => setFilterCity(e.target.value)}
                  className="pl-10 pr-8 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm text-gray-900"
                >
                  <option value="all">All Cities</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="pl-10 pr-8 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm text-gray-900"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="flex-1 min-w-[200px] space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Max Price</span>
                  <span className="font-semibold text-blue-600">{formatPrice(priceRange)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50000000}
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full h-2 bg-gradient-to-r from-blue-200 to-purple-200 rounded-lg appearance-none slider"
                />
              </div>
            </div>

            {/* View Mode */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-3 rounded-lg transition-all ${
                  viewMode === "grid" 
                    ? "bg-white text-blue-600 shadow-md" 
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-3 rounded-lg transition-all ${
                  viewMode === "list" 
                    ? "bg-white text-blue-600 shadow-md" 
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Results Summary */}
          <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center text-sm text-gray-600">
            <span>{filteredProperties.length} properties found</span>
            <div className="flex gap-4">
              <span>{filteredProperties.filter(p => p.status === "available").length} available</span>
              <span>{filteredProperties.filter(p => p.isPremium).length} premium</span>
            </div>
          </div>
        </motion.div>

        {/* Properties Grid */}
        <AnimatePresence>
          {filteredProperties.length > 0 ? (
            <motion.div
              layout
              className={`${
                viewMode === "grid" 
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
                  : "space-y-8"
              }`}
            >
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20 bg-white/50 rounded-3xl backdrop-blur-sm"
            >
              <Building2 className="h-20 w-20 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No Properties Found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search filters to find more properties.</p>
              <button 
                onClick={() => {
                  setSearchTerm("");
                  setFilterType("all");
                  setFilterCity("all");
                  setPriceRange(50000000);
                }}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
              >
                Clear All Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%; 
          background: linear-gradient(45deg, #3B82F6, #8B5CF6);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(45deg, #3B82F6, #8B5CF6);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
};

export default PropertiesPage;