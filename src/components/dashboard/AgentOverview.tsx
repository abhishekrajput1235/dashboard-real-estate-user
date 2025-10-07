import React from "react";
import {
  Building2,
  Users,
  DollarSign,
  Award,
  MapPin,
  Calendar,
  TrendingUp,
  Phone,
  Mail,
  PlusCircle,
  Wallet,
} from "lucide-react";

const AgentOverview: React.FC = () => {
  const stats = [
    { name: "Listed Properties", value: "24", icon: Building2, color: "bg-blue-500", trend: "+5 this month" },
    { name: "Active Leads", value: "18", icon: Users, color: "bg-emerald-500", trend: "+7 new leads" },
    { name: "Total Sales", value: "₹3.8 Cr", icon: DollarSign, color: "bg-green-500", trend: "₹40L this month" },
    { name: "Commission Earned", value: "₹18.5L", icon: Award, color: "bg-purple-500", trend: "+₹2.3L this month" },
  ];

  const recentListings = [
    {
      id: 1,
      title: "Luxury 4BHK Villa",
      location: "Gurgaon, Haryana",
      price: "₹3.5 Cr",
      status: "Listed",
      date: "2024-02-02",
      image: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      id: 2,
      title: "Premium Office Space",
      location: "Noida, UP",
      price: "₹1.2 Cr",
      status: "Sold",
      date: "2024-01-28",
      image: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ];

  const recentLeads = [
    { name: "Rohit Sharma", interest: "3BHK Apartment in Noida", contact: "rohith@example.com", date: "2024-02-01" },
    { name: "Priya Singh", interest: "Commercial Space in Gurgaon", contact: "priya.singh@example.com", date: "2024-01-30" },
  ];

  const upcomingPayouts = [
    { title: "Commission - Villa Sale", amount: "₹3,20,000", dueDate: "10 Feb 2024" },
    { title: "Commission - Office Lease", amount: "₹85,000", dueDate: "15 Feb 2024" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome, Agent!</h1>
        <p className="text-indigo-100 text-lg">Here’s your business overview & latest updates</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    {stat.trend}
                  </p>
                </div>
                <div className={`p-3 ${stat.color} rounded-xl`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Listings */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Listings</h2>
            <a href="/dashboard/properties/my" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View all
            </a>
          </div>

          <div className="space-y-4">
            {recentListings.map((listing) => (
              <div
                key={listing.id}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <img src={listing.image} alt={listing.title} className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{listing.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {listing.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {listing.date}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{listing.price}</p>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      listing.status === "Sold"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {listing.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Leads</h2>
          {recentLeads.map((lead, idx) => (
            <div key={idx} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
              <h3 className="font-medium text-gray-900">{lead.name}</h3>
              <p className="text-sm text-gray-600">{lead.interest}</p>
              <p className="text-xs text-gray-500 mt-1">Date: {lead.date}</p>
              <div className="flex gap-3 mt-2 text-sm">
                <a href={`mailto:${lead.contact}`} className="text-blue-600 hover:underline flex items-center gap-1">
                  <Mail className="h-4 w-4" /> Email
                </a>
                <a href={`tel:${lead.contact}`} className="text-green-600 hover:underline flex items-center gap-1">
                  <Phone className="h-4 w-4" /> Call
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Earnings & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Payouts */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Upcoming Payouts</h2>
          <div className="space-y-4">
            {upcomingPayouts.map((payout, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100"
              >
                <div>
                  <h3 className="font-medium text-gray-900">{payout.title}</h3>
                  <p className="text-xs text-green-600 mt-1">Due: {payout.dueDate}</p>
                </div>
                <p className="font-bold text-gray-900">{payout.amount}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
          <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl p-3 text-left transition-colors flex items-center gap-2">
              <PlusCircle className="h-5 w-5" />
              Add New Property
            </button>
            <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl p-3 text-left transition-colors flex items-center gap-2">
              <Users className="h-5 w-5" />
              Manage Leads
            </button>
            <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl p-3 text-left transition-colors flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              Withdraw Commission
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentOverview;
