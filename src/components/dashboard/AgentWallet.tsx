import React, { useState } from "react";
import { Download, CreditCard, Wallet, ArrowUpRight, ArrowDownLeft } from "lucide-react";

const WalletPage: React.FC = () => {
  const [balance, setBalance] = useState(25000);
  const [transactions] = useState([
    { id: 1, type: "credit", amount: 5000, date: "2025-09-01", description: "Payment from Client A" },
    { id: 2, type: "debit", amount: 1200, date: "2025-08-28", description: "Property Listing Fee" },
    { id: 3, type: "credit", amount: 3000, date: "2025-08-21", description: "Payment from Client B" },
    { id: 4, type: "debit", amount: 800, date: "2025-08-19", description: "Subscription" },
  ]);

  // Simple PDF Export (using browser print to PDF)
  const exportPDF = () => {
    window.print();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-emerald-600 p-8 rounded-3xl text-white shadow-lg flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Wallet</h1>
          <p className="text-indigo-100 mt-1">Manage your balance and track transactions</p>
        </div>
        <Wallet className="h-12 w-12" />
      </div>

      {/* Balance + Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm">Current Balance</h2>
          <p className="text-3xl font-bold text-indigo-600 mt-2">₹{balance.toLocaleString()}</p>
        </div>
        <button className="bg-indigo-600 text-white p-6 rounded-2xl shadow hover:bg-indigo-700 flex items-center justify-center gap-2">
          <CreditCard className="h-5 w-5" /> Add Money
        </button>
        <button 
          onClick={exportPDF}
          className="bg-emerald-600 text-white p-6 rounded-2xl shadow hover:bg-emerald-700 flex items-center justify-center gap-2"
        >
          <Download className="h-5 w-5" /> Export History
        </button>
      </div>

      {/* Transactions */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-600 border-b">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id} className="border-b hover:bg-gray-50 transition">
                  <td className="py-3 px-4 text-gray-700">{txn.date}</td>
                  <td className="py-3 px-4 text-gray-700">{txn.description}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        txn.type === "credit"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {txn.type === "credit" ? (
                        <ArrowDownLeft className="h-3 w-3" />
                      ) : (
                        <ArrowUpRight className="h-3 w-3" />
                      )}
                      {txn.type.toUpperCase()}
                    </span>
                  </td>
                  <td
                    className={`py-3 px-4 font-medium ${
                      txn.type === "credit" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {txn.type === "credit" ? "+" : "-"}₹{txn.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
