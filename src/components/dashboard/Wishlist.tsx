import React from 'react';
import { Heart, MapPin, Bed, Bath, Square, X, Share, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

const Wishlist: React.FC = () => {
  const wishlistItems = [
    {
      id: 1,
      title: 'Luxury Penthouse Suite',
      location: 'Vasant Vihar, Delhi',
      price: '₹4.5 Cr',
      image: 'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=800',
      beds: 4,
      baths: 4,
      area: '3500 sq ft',
      addedDate: '2024-01-15',
      views: 234,
      priceChange: '+2.5%'
    },
    {
      id: 2,
      title: 'Modern 3BHK Apartment',
      location: 'Cyber City, Gurgaon',
      price: '₹1.8 Cr',
      image: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800',
      beds: 3,
      baths: 3,
      area: '1650 sq ft',
      addedDate: '2024-01-12',
      views: 156,
      priceChange: '-1.2%'
    },
    {
      id: 3,
      title: 'Independent Villa',
      location: 'Sector 50, Noida',
      price: '₹3.2 Cr',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      beds: 5,
      baths: 5,
      area: '2800 sq ft',
      addedDate: '2024-01-10',
      views: 189,
      priceChange: '0%'
    },
    {
      id: 4,
      title: 'Studio Apartment',
      location: 'Connaught Place, Delhi',
      price: '₹65 L',
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800',
      beds: 1,
      baths: 1,
      area: '600 sq ft',
      addedDate: '2024-01-08',
      views: 98,
      priceChange: '+5.2%'
    },
    {
      id: 5,
      title: 'Duplex House',
      location: 'Greater Kailash, Delhi',
      price: '₹2.8 Cr',
      image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
      beds: 4,
      baths: 3,
      area: '2200 sq ft',
      addedDate: '2024-01-05',
      views: 167,
      priceChange: '+3.1%'
    }
  ];

  const removeFromWishlist = (id: number, title: string) => {
    toast.success(`${title} removed from wishlist`);
    // Here you would typically update the state or call an API
  };

  const shareProperty = (title: string) => {
    navigator.share ? 
      navigator.share({ title, url: window.location.href }) :
      toast.success('Link copied to clipboard');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-3xl p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Heart className="h-8 w-8 fill-current" />
          <h1 className="text-3xl font-bold">My Wishlist</h1>
        </div>
        <p className="text-red-100">Properties you've saved for later consideration</p>
        <div className="mt-4 flex items-center gap-6 text-red-100">
          <span>{wishlistItems.length} Properties Saved</span>
          <span>Total Value: ₹12.85 Cr</span>
        </div>
      </div>

      {/* Wishlist Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Saved</p>
              <p className="text-2xl font-bold text-gray-900">{wishlistItems.length}</p>
            </div>
            <Heart className="h-8 w-8 text-red-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Price</p>
              <p className="text-2xl font-bold text-gray-900">₹2.57 Cr</p>
            </div>
            <div className="text-green-500 text-sm font-medium">+2.1%</div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Views</p>
              <p className="text-2xl font-bold text-gray-900">844</p>
            </div>
            <Eye className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Price Alerts</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
            <div className="text-orange-500 text-sm font-medium">Active</div>
          </div>
        </div>
      </div>

      {/* Wishlist Items */}
      <div className="space-y-4">
        {wishlistItems.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300">
            <div className="flex">
              <div className="w-72 h-48 flex-shrink-0">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                      <div className="flex items-center gap-2 ml-4">
                        <button
                          onClick={() => shareProperty(item.title)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Share className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => removeFromWishlist(item.id, item.title)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1 text-gray-600 mb-3">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{item.location}</span>
                    </div>

                    <div className="flex items-center gap-6 mb-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Bed className="h-4 w-4" />
                        <span>{item.beds} Beds</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="h-4 w-4" />
                        <span>{item.baths} Baths</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Square className="h-4 w-4" />
                        <span>{item.area}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>{item.views} views</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>Added on {new Date(item.addedDate).toLocaleDateString()}</span>
                      <span className={`px-2 py-1 rounded-full font-medium ${
                        item.priceChange.startsWith('+') 
                          ? 'bg-red-100 text-red-700' 
                          : item.priceChange.startsWith('-')
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                      }`}>
                        {item.priceChange} price change
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right ml-6">
                    <div className="text-2xl font-bold text-blue-600 mb-2">{item.price}</div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all text-sm font-medium">
                        View Details
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium">
                        Contact
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {wishlistItems.length === 0 && (
        <div className="text-center py-16">
          <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">Your wishlist is empty</h3>
          <p className="text-gray-600 mb-6">Start exploring properties and save your favorites here</p>
          <button className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all">
            Browse Properties
          </button>
        </div>
      )}

      {/* Bulk Actions */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Bulk Actions</h3>
        <div className="flex flex-wrap gap-4">
          <button className="px-4 py-2 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors">
            Compare Properties
          </button>
          <button className="px-4 py-2 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition-colors">
            Set Price Alerts
          </button>
          <button className="px-4 py-2 bg-purple-50 text-purple-700 rounded-xl hover:bg-purple-100 transition-colors">
            Schedule Site Visits
          </button>
          <button className="px-4 py-2 bg-orange-50 text-orange-700 rounded-xl hover:bg-orange-100 transition-colors">
            Request Brochures
          </button>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;