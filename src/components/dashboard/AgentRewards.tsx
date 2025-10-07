import React, { useState } from "react";
import { Gift, Download, Trophy, Car, Home, HeartPulse } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const RewardsPage: React.FC = () => {
  const [rewards] = useState({
    odhMoney: 12500,
    cashback: 5000,
    referrals: 12,
    milestones: [
      { id: 1, title: "Health & Insurance", achieved: true, icon: <HeartPulse className="h-6 w-6" />, reward: "₹5L Health + ₹15L Accidental Cover" },
      { id: 2, title: "Education Fund", achieved: false, icon: <Trophy className="h-6 w-6" />, reward: "₹10,000/month till 72 months" },
      { id: 3, title: "Car Fund", achieved: false, icon: <Car className="h-6 w-6" />, reward: "Maruti Brezza / Toyota Fortuner" },
      { id: 4, title: "Luxury Car Fund", achieved: false, icon: <Car className="h-6 w-6" />, reward: "BMW X7 / Mercedes GLS" },
      { id: 5, title: "House Fund", achieved: false, icon: <Home className="h-6 w-6" />, reward: "Up to ₹7.2 Cr House Fund" },
    ],
  });

  // Export as PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Rewards & Perks Summary", 14, 16);
    autoTable(doc, {
      startY: 20,
      head: [["Milestone", "Reward", "Status"]],
      body: rewards.milestones.map((m) => [
        m.title,
        m.reward,
        m.achieved ? "Achieved" : "In Progress",
      ]),
    });
    doc.save("rewards-summary.pdf");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-indigo-600 p-8 rounded-3xl text-white shadow-lg flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Rewards & Perks</h1>
          <p className="text-indigo-100 mt-1">
            Track your cashback, ODH money, and milestone rewards
          </p>
        </div>
        <Gift className="h-12 w-12" />
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm">ODH Money</h2>
          <p className="text-2xl font-bold text-indigo-600 mt-1">
            ₹{rewards.odhMoney.toLocaleString()}
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm">Cashback Earned</h2>
          <p className="text-2xl font-bold text-green-600 mt-1">
            ₹{rewards.cashback.toLocaleString()}
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm">Referrals</h2>
          <p className="text-2xl font-bold text-emerald-600 mt-1">
            {rewards.referrals} Friends
          </p>
        </div>
      </div>

      {/* Milestones */}
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Milestone Rewards</h2>
          <button
            onClick={exportPDF}
            className="bg-emerald-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-emerald-700"
          >
            <Download className="h-4 w-4" /> Export PDF
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {rewards.milestones.map((m) => (
            <div
              key={m.id}
              className={`p-5 border rounded-2xl flex items-start gap-4 ${
                m.achieved ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-200"
              }`}
            >
              <div className="p-3 bg-white rounded-xl shadow">{m.icon}</div>
              <div>
                <h3 className="font-semibold text-gray-800">{m.title}</h3>
                <p className="text-sm text-gray-600">{m.reward}</p>
                <p
                  className={`mt-1 text-xs font-medium ${
                    m.achieved ? "text-green-600" : "text-yellow-600"
                  }`}
                >
                  {m.achieved ? "Achieved" : "In Progress"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Special Perks */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Special Perks</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>✈️ Dubai Adventure Trip for top referrals</li>
          <li>🎁 25% Cashback on EMI & Booking Amount</li>
          <li>🚗 Premium & Luxury Car Funds</li>
          <li>🏡 House Fund up to ₹36 Cr</li>
        </ul>
      </div>
    </div>
  );
};

export default RewardsPage;
