import React from 'react';
import { 
  Gift, Star, Trophy, Target, Coins, 
  ShoppingBag, CreditCard, Users, Calendar,
  TrendingUp, Award
} from 'lucide-react';

const Rewards: React.FC = () => {
  const rewardStats = [
    { label: 'Total Points', value: '2,450', icon: Star, color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { label: 'Cashback Earned', value: '₹12,500', icon: Coins, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Tier Status', value: 'Gold', icon: Trophy, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Referrals', value: '8', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' }
  ];

  const recentRewards = [
    {
      id: 1,
      type: 'Purchase Cashback',
      points: 500,
      amount: '₹2,500',
      description: 'Cashback on property booking',
      date: '2024-01-15',
      status: 'credited'
    },
    {
      id: 2,
      type: 'Referral Bonus',
      points: 1000,
      amount: '₹5,000',
      description: 'Friend joined through your referral',
      date: '2024-01-12',
      status: 'credited'
    },
    {
      id: 3,
      type: 'Site Visit Reward',
      points: 100,
      amount: '₹500',
      description: 'Completed scheduled site visit',
      date: '2024-01-10',
      status: 'credited'
    },
    {
      id: 4,
      type: 'Review Bonus',
      points: 50,
      amount: '₹250',
      description: 'Left a property review',
      date: '2024-01-08',
      status: 'pending'
    }
  ];

  const availableRewards = [
    {
      id: 1,
      title: 'Property Consultation',
      description: 'Free consultation with property expert',
      cost: 500,
      category: 'services',
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      title: '₹5,000 Property Cashback',
      description: 'Cashback on next property purchase',
      cost: 1000,
      category: 'cashback',
      image: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      title: 'Premium Site Visits',
      description: '5 premium property site visits',
      cost: 750,
      category: 'services',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      title: 'Legal Document Review',
      description: 'Professional legal document review',
      cost: 800,
      category: 'services',
      image: 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 5,
      title: '₹2,000 Shopping Voucher',
      description: 'Amazon shopping voucher',
      cost: 400,
      category: 'vouchers',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 6,
      title: 'Home Loan Pre-Approval',
      description: 'Fast-track home loan pre-approval',
      cost: 300,
      category: 'services',
      image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const tierBenefits = {
    current: 'Gold',
    nextTier: 'Platinum',
    progress: 65,
    benefits: [
      '10% cashback on all transactions',
      'Priority customer support',
      'Exclusive property previews',
      'Free legal consultations',
      'Waived processing fees'
    ],
    nextTierBenefits: [
      '15% cashback on all transactions',
      'Dedicated relationship manager',
      'Premium property access',
      'Free home inspection services',
      'Concierge services'
    ]
  };

  const earnMethods = [
    { title: 'Property Purchase', points: '1000-5000', icon: ShoppingBag },
    { title: 'Referral Program', points: '1000', icon: Users },
    { title: 'Site Visits', points: '100', icon: Calendar },
    { title: 'Property Reviews', points: '50', icon: Star },
    { title: 'Profile Completion', points: '200', icon: Target },
    { title: 'Monthly EMI', points: '100', icon: CreditCard }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Gift className="h-8 w-8" />
          <h1 className="text-3xl font-bold">Rewards & Cashback</h1>
        </div>
        <p className="text-purple-100">Earn points and cashback on every interaction</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {rewardStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
                <div className={`p-2 ${stat.bg} rounded-lg`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-xs text-green-600">+12% this month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tier Progress */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 text-white mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="h-6 w-6" />
              <span className="text-lg font-semibold">{tierBenefits.current} Member</span>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Progress to {tierBenefits.nextTier}</span>
                <span>{tierBenefits.progress}%</span>
              </div>
              <div className="w-full bg-white/30 rounded-full h-2">
                <div 
                  className="bg-white h-2 rounded-full transition-all duration-500"
                  style={{ width: `${tierBenefits.progress}%` }}
                ></div>
              </div>
            </div>

            <p className="text-sm text-yellow-100">
              Complete 5 more transactions to reach {tierBenefits.nextTier}
            </p>
          </div>

          {/* Current Benefits */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Benefits</h3>
            <div className="space-y-3">
              {tierBenefits.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-gray-600">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ways to Earn */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ways to Earn</h3>
            <div className="space-y-3">
              {earnMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Icon className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{method.title}</span>
                    </div>
                    <span className="text-sm font-semibold text-blue-600">{method.points} pts</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Available Rewards */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Redeem Rewards</h2>
              <p className="text-gray-600 mt-1">Exchange your points for amazing rewards</p>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {availableRewards.map((reward) => (
                  <div key={reward.id} className="border border-gray-200 rounded-xl overflow-hidden hover:border-blue-300 transition-all duration-300 group">
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={reward.image} 
                        alt={reward.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-1">{reward.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{reward.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm font-semibold text-gray-900">{reward.cost} pts</span>
                        </div>
                        <button 
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            reward.cost <= 2450 
                              ? 'bg-blue-600 text-white hover:bg-blue-700' 
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                          disabled={reward.cost > 2450}
                        >
                          {reward.cost <= 2450 ? 'Redeem' : 'Insufficient Points'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentRewards.map((reward) => (
              <div key={reward.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${
                    reward.status === 'credited' ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    <Award className={`h-5 w-5 ${
                      reward.status === 'credited' ? 'text-green-600' : 'text-yellow-600'
                    }`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{reward.type}</h4>
                    <p className="text-sm text-gray-600">{reward.description}</p>
                    <p className="text-xs text-gray-500">{new Date(reward.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{reward.amount}</p>
                  <p className="text-sm text-blue-600">+{reward.points} pts</p>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    reward.status === 'credited' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {reward.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rewards;