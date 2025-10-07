import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Building2, Heart, CreditCard, TrendingUp, 
  MapPin, Calendar, Award, DollarSign 
} from 'lucide-react';

const Overview: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { name: 'Saved Properties', value: '12', icon: Building2, color: 'bg-blue-500', trend: '+3 this month' },
    { name: 'Wishlist Items', value: '8', icon: Heart, color: 'bg-red-500', trend: '+2 this week' },
    { name: 'Total Invested', value: '₹25L', icon: DollarSign, color: 'bg-green-500', trend: '+12% growth' },
    { name: 'Reward Points', value: '2,450', icon: Award, color: 'bg-purple-500', trend: '+150 this month' },
  ];

  const recentProperties = [
    {
      id: 1,
      title: 'Modern 3BHK Apartment',
      location: 'Gurgaon, Haryana',
      price: '₹1.2 Cr',
      image: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'Under Review',
      date: '2024-01-15'
    },
    {
      id: 2,
      title: 'Luxury Villa with Garden',
      location: 'Noida, UP',
      price: '₹2.5 Cr',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'Approved',
      date: '2024-01-10'
    },
    {
      id: 3,
      title: 'Commercial Space',
      location: 'Delhi',
      price: '₹80L',
      image: 'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'Pending',
      date: '2024-01-08'
    }
  ];

  const upcomingPayments = [
    { title: 'EMI Payment - Apartment', amount: '₹45,000', dueDate: '25 Jan 2024', type: 'Monthly EMI' },
    { title: 'Maintenance Fee', amount: '₹3,500', dueDate: '28 Jan 2024', type: 'Quarterly' },
    { title: 'Property Tax', amount: '₹12,000', dueDate: '31 Jan 2024', type: 'Annual' }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-3xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
            <p className="text-blue-100 text-lg">
              You're a {user?.membershipType} member since {new Date(user?.joinDate || '').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>
          <div className="hidden md:block">
            <img
              src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=ffffff&color=3b82f6&size=100`}
              alt={user?.name}
              className="w-20 h-20 rounded-full border-4 border-white/20"
            />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Properties */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Properties</h2>
              <a href="/dashboard/properties" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View all
              </a>
            </div>
            
            <div className="space-y-4">
              {recentProperties.map((property) => (
                <div key={property.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{property.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {property.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {property.date}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{property.price}</p>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      property.status === 'Approved' 
                        ? 'bg-green-100 text-green-800' 
                        : property.status === 'Under Review'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                    }`}>
                      {property.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Payments */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Upcoming Payments</h2>
              <a href="/dashboard/payments" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View all
              </a>
            </div>
            
            <div className="space-y-4">
              {upcomingPayments.map((payment, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-100">
                  <div>
                    <h3 className="font-medium text-gray-900">{payment.title}</h3>
                    <p className="text-sm text-gray-600">{payment.type}</p>
                    <p className="text-xs text-red-600 mt-1">Due: {payment.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{payment.amount}</p>
                    <button className="text-xs bg-red-600 text-white px-2 py-1 rounded-full hover:bg-red-700 transition-colors mt-1">
                      Pay Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-6 text-white">
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl p-3 text-left transition-colors">
                <span className="font-medium">Search Properties</span>
                <p className="text-xs text-purple-100 mt-1">Find your dream home</p>
              </button>
              <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl p-3 text-left transition-colors">
                <span className="font-medium">Schedule Site Visit</span>
                <p className="text-xs text-purple-100 mt-1">Book a property tour</p>
              </button>
              <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl p-3 text-left transition-colors">
                <span className="font-medium">Get Loan Pre-approval</span>
                <p className="text-xs text-purple-100 mt-1">Check your eligibility</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;