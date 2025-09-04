import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  ClipboardList, 
  FileText, 
  FolderOpen, 
  CheckCircle, 
  ArrowLeft, 
  ArrowRight, 
  Save,
  Building2,
  MapPin,
  Calendar,
  User,
  ChevronRight,
  AlertCircle,
  Settings,
  Home
} from "lucide-react";

// Enhanced Landing Page Component
function LandingPage() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const cardsData = [
    { 
      id: 1, 
      title: "Management of Change Checklist", 
      description: "Complete MOC assessment and documentation",
      icon: ClipboardList,
      color: "from-blue-500 to-blue-600",
      route: "/form"
    },
    { 
      id: 2, 
      title: "Safety Review Forms", 
      description: "HAZOP, HIRA and safety assessments",
      icon: AlertCircle,
      color: "from-orange-500 to-red-500",
      route: "/safety"
    },
    { 
      id: 3, 
      title: "Document Management", 
      description: "Process drawings and technical docs",
      icon: FolderOpen,
      color: "from-green-500 to-emerald-600",
      route: "/documents"
    },
    { 
      id: 4, 
      title: "Compliance Tracking", 
      description: "Regulatory and statutory compliance",
      icon: CheckCircle,
      color: "from-purple-500 to-indigo-600",
      route: "/compliance"
    },
  ];

  const filteredCards = cardsData.filter((card) =>
    card.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">MOC System</h1>
                <p className="text-sm text-gray-600">Management of Change</p>
              </div>
            </div>
            <nav className="flex items-center space-x-1">
              <Link 
                to="/" 
                className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 flex items-center space-x-2"
              >
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Link>
              <div className="w-px h-6 bg-gray-300 mx-2"></div>
              <button className="p-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200">
                <Settings className="w-5 h-5" />
              </button>
            </nav>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Process Change Management
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Streamlined workflows for safe and compliant industrial process modifications
          </p>
        </motion.div>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-lg mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search forms and documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-white/90 backdrop-blur border border-gray-200 rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg transition-all duration-200"
            />
          </div>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          <AnimatePresence>
            {filteredCards.length > 0 ? (
              filteredCards.map(({ id, title, description, icon: Icon, color, route }) => (
                <motion.div
                  key={id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
                  onClick={() => navigate(route)}
                >
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                  
                  {/* Content */}
                  <div className="relative p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className={`p-3 bg-gradient-to-r ${color} rounded-xl shadow-lg`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors duration-200" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                      {title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">Click to start</span>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-200 rounded-2xl transition-colors duration-300"></div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-12"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 text-lg">No forms found matching your search</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
export default LandingPage;