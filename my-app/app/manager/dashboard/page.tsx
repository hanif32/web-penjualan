"use client"

import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Users, MapPin, DollarSign, ShoppingBag, ArrowRight, Clock, Download, Menu, Bell, Apple } from 'lucide-react';
import { motion } from 'framer-motion';

const DashboardPage = () => {
  // Sample data for visualization
  const salesData = [
    { month: 'Jan', sales: 4000, target: 2400 },
    { month: 'Feb', sales: 3000, target: 2500 },
    { month: 'Mar', sales: 5000, target: 3000 },
    { month: 'Apr', sales: 7800, target: 3500 },
    { month: 'May', sales: 5780, target: 3800 },
    { month: 'Jun', sales: 9800, target: 4200 },
    { month: 'Jul', sales: 8700, target: 4500 },
    { month: 'Aug', sales: 10300, target: 4800 },
    { month: 'Sep', sales: 9100, target: 5000 },
  ];

  const storeData = [
    { name: 'New York', value: 38 },
    { name: 'San Francisco', value: 25 },
    { name: 'Los Angeles', value: 20 },
    { name: 'Chicago', value: 15 },
    { name: 'Others', value: 22 },
  ];

  const productData = [
    { name: 'iPhone', value: 45 },
    { name: 'MacBook', value: 25 },
    { name: 'iPad', value: 15 },
    { name: 'Accessories', value: 15 },
  ];

  // Apple brand colors
  const COLORS = ['#007AFF', '#34C759', '#FF9500', '#FF2D55', '#AF52DE'];

  // Stat cards data
  const statCards = [
    {
      title: "Total Revenue",
      value: "$12.4M",
      change: "+24%",
      trend: "up",
      icon: <DollarSign className="h-6 w-6 text-blue-600" />,
      period: "vs last month"
    },
    {
      title: "Active Employees",
      value: "1,285",
      change: "+12%",
      trend: "up",
      icon: <Users className="h-6 w-6 text-green-600" />,
      period: "vs last month"
    },
    {
      title: "Store Locations",
      value: "120",
      change: "+5",
      trend: "up",
      icon: <MapPin className="h-6 w-6 text-purple-600" />,
      period: "new stores"
    },
    {
      title: "Product Sales",
      value: "85.4K",
      change: "-2%",
      trend: "down",
      icon: <ShoppingBag className="h-6 w-6 text-amber-600" />,
      period: "vs last month"
    }
  ];

  // Current time
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showSidebar, setShowSidebar] = useState(true);
  const [chartVisible, setChartVisible] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setShowSidebar(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Animation trigger for charts
    const animationTimer = setTimeout(() => {
      setChartVisible(true);
    }, 300);

    return () => {
      clearInterval(timer);
      clearTimeout(animationTimer);
    };
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8 }
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <motion.div
        className={`${showSidebar ? 'w-64' : 'w-20'} bg-black text-white h-screen fixed transition-all duration-300 ease-in-out z-30`}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-center h-16 border-b border-gray-800">
          <motion.div
            className="flex items-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Apple className="h-8 w-8 text-white" />
            {showSidebar && <span className="ml-2 text-xl font-semibold">Upple Executive</span>}
          </motion.div>
        </div>
        <div className="p-4">
          <motion.div
            className={`flex items-center p-3 mb-3 rounded-lg bg-gray-800 text-white cursor-pointer`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="p-2 bg-blue-500 rounded-lg">
              <Users className="h-5 w-5" />
            </div>
            {showSidebar && <span className="ml-3">Dashboard</span>}
          </motion.div>

          {showSidebar && (
            <motion.div
              className="space-y-2 mt-8"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.p variants={itemVariants} className="text-xs uppercase text-gray-500 font-semibold mb-4">Menu</motion.p>
              {['Financial', 'Products', 'Operations', 'Marketing', 'Human Resources'].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center p-3 rounded-lg hover:bg-gray-800 cursor-pointer"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>{item}</span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
        <div className="absolute bottom-0 w-full p-4">
          <motion.button
            className="w-full flex items-center justify-center p-2 bg-gray-800 rounded-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSidebar(!showSidebar)}
          >
            <Menu className="h-5 w-5" />
            {showSidebar && <span className="ml-2">Collapse</span>}
          </motion.button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col ${showSidebar ? 'ml-64' : 'ml-20'} transition-all duration-300 ease-in-out overflow-y-auto h-screen`}>
        {/* Header (navbar tetap di atas) */}
        <motion.header
          className="px-6 py-4 border-b border-gray-200 bg-white shadow-sm sticky top-0 z-20"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <img src="/image/profile.jpg" alt="Tim Cook" className="h-12 w-12 rounded-full border-2 border-gray-200 mr-4" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">CEO Dashboard</h1>
                <p className="text-gray-500 text-sm">
                  Welcome back, Tim Cook | {currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} | {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Bell className="h-6 w-6 text-gray-600" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
              </motion.div>
              <div className="bg-gray-100 px-4 py-2 rounded-md">
                <p className="text-sm font-medium text-gray-700">Fiscal Year 2025</p>
                <p className="text-xs text-gray-700">Q2 Performance</p>
              </div>
              <motion.button
                className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium flex items-center"
                whileHover={{ scale: 1.05, backgroundColor: "#333" }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </motion.button>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="p-6 flex-1 overflow-y-auto">
          {/* Hero Section */}
          <motion.div
            className="mb-8 bg-gradient-to-r from-gray-800 to-black rounded-xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center">
              <div className="p-8 flex-1">
                <h2 className="text-2xl font-bold text-white mb-2">Good morning, Tim</h2>
                <p className="text-gray-300 mb-4">Here's what's happening with Apple today</p>
                <div className="flex space-x-3">
                  <motion.button
                    className="bg-white text-black px-4 py-2 rounded-md text-sm font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Analytics
                  </motion.button>
                  <motion.button
                    className="bg-transparent border border-white text-white px-4 py-2 rounded-md text-sm font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Schedule Meeting
                  </motion.button>
                </div>
              </div>
              <div className="p-8 flex-1 flex justify-end">
                <img src="/image/display.jpg" alt="Apple Product Showcase" height={150} width={200} className="rounded-lg shadow-lg" />
              </div>
            </div>
          </motion.div>

          {/* Stats Overview */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {statCards.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all"
                variants={itemVariants}
                whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
              >
                <div className="flex justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                    <h3 className="text-2xl font-bold mt-1 text-black">{stat.value}</h3>
                    <div className="flex items-center mt-2">
                      {stat.trend === "up" ? (
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                      )}
                      <span className={`text-xs font-medium ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                        {stat.change}
                      </span>
                      <span className="text-xs text-gray-500 ml-1">
                        {stat.period}
                      </span>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    {stat.icon}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Sales Performance */}
            <motion.div
              className="col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={chartVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-black">Sales Performance</h2>
                <div className="flex items-center">
                  <div className="flex items-center mr-4">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-1"></div>
                    <span className="text-xs text-gray-500">Actual</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-gray-300 rounded-full mr-1"></div>
                    <span className="text-xs text-gray-500">Target</span>
                  </div>
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                    <XAxis dataKey="month" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip contentStyle={{ borderRadius: '8px' }} />
                    <Line
                      type="monotone"
                      dataKey="sales"
                      stroke="#007AFF"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6, stroke: '#007AFF', strokeWidth: 2, fill: 'white' }}
                      animationDuration={2000}
                      animationEasing="ease-in-out"
                    />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="#d1d5db"
                      strokeDasharray="5 5"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      animationDuration={2000}
                      animationEasing="ease-in-out"
                      animationBegin={300}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Product Distribution */}
            <motion.div
              className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={chartVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h2 className="text-lg font-semibold mb-4 text-black">Revenue by Product</h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={productData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      animationDuration={2000}
                      animationEasing="ease-in-out"
                    >
                      {productData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Store Performance */}
            <motion.div
              className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={chartVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-black">Top Performing Stores</h2>
                <motion.button
                  className="text-sm text-gray-500 hover:text-black flex items-center"
                  whileHover={{ x: 5 }}
                >
                  View all <ArrowRight className="h-4 w-4 ml-1" />
                </motion.button>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={storeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip contentStyle={{ borderRadius: '8px' }} />
                    <Bar
                      dataKey="value"
                      fill="#007AFF"
                      radius={[4, 4, 0, 0]}
                      animationDuration={2000}
                      animationEasing="ease-in-out"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Recent Activities */}
            <motion.div
              className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={chartVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-700">Recent Activities</h2>
                <motion.button
                  className="text-sm text-gray-500 hover:text-black flex items-center"
                  whileHover={{ x: 5 }}
                >
                  View all <ArrowRight className="h-4 w-4 ml-1" />
                </motion.button>
              </div>
              <motion.div
                className="space-y-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {[
                  { icon: <Users className="h-4 w-4 text-blue-500" />, title: "15 new employees onboarded", time: "2 hours ago", image: "/api/placeholder/32/32" },
                  { icon: <ShoppingBag className="h-4 w-4 text-green-500" />, title: "New iPhone 16 Pro sales exceeded expectations", time: "Yesterday", image: "/api/placeholder/32/32" },
                  { icon: <MapPin className="h-4 w-4 text-purple-500" />, title: "New store opened in Seattle, WA", time: "2 days ago", image: "/api/placeholder/32/32" },
                  { icon: <DollarSign className="h-4 w-4 text-amber-500" />, title: "Quarterly financial report published", time: "3 days ago", image: "/api/placeholder/32/32" },
                  { icon: <TrendingUp className="h-4 w-4 text-red-500" />, title: "Market share increased by 5% in Asia", time: "1 week ago", image: "/api/placeholder/32/32" },
                ].map((activity, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                    variants={itemVariants}
                    whileHover={{ x: 5, backgroundColor: "#f9fafb" }}
                  >
                    <div className="bg-gray-50 p-2 rounded-full mr-3">
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.title}</p>
                      <div className="flex items-center mt-1">
                        <Clock className="h-3 w-3 text-gray-400 mr-1" />
                        <span className="text-xs text-gray-500">{activity.time}</span>
                      </div>
                    </div>
                    <img src={activity.image} alt="Activity thumbnail" className="h-8 w-8 rounded-md" />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;