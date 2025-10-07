import React, { useState } from "react";
import {
  CreditCard,
  Plus,
  Trash2,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";

const PaymentsPage: React.FC = () => {
  const [methods, setMethods] = useState([
    { id: 1, type: "Visa", number: "**** 1234", expiry: "08/27" },
    { id: 2, type: "MasterCard", number: "**** 5678", expiry: "11/26" },
  ]);

  const [payments] = useState([
    { id: 1, type: "debit", amount: 5000, date: "2025-09-01", method: "Visa ****1234" },
    { id: 2, type: "credit", amount: 1200, date: "2025-08-28", method: "MasterCard ****5678" },
    { id: 3, type: "debit", amount: 3000, date: "2025-08-22", method: "Visa ****1234" },
  ]);

  const exportHistory = () => {
    window.print();
  };

  const removeMethod = (id: number) => {
    setMethods((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-8 rounded-3xl text-white shadow-lg flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Payments</h1>
          <p className="text-purple-100 mt-1">Manage your cards and track your payments</p>
        </div>
        <CreditCard className="h-12 w-12" />
      </div>

      {/* Payment Methods */}
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Saved Payment Methods</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700">
            <Plus className="h-4 w-4" /> Add New
          </button>
        </div>
        <div className="space-y-4">
          {methods.map((method) => (
            <div
              key={method.id}
              className="flex items-center justify-between border rounded-xl p-4 hover:bg-gray-50 transition"
            >
              <div>
                <p className="font-medium text-gray-800">{method.type} {method.number}</p>
                <p className="text-sm text-gray-500">Expiry: {method.expiry}</p>
              </div>
              <button
                onClick={() => removeMethod(method.id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Payment History</h2>
          <button
            onClick={exportHistory}
            className="bg-emerald-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-emerald-700"
          >
            <Download className="h-4 w-4" /> Export
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-600 border-b">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Amount</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50 transition">
                  <td className="py-3 px-4 text-gray-700">{p.date}</td>
                  <td className="py-3 px-4 text-gray-700">{p.method}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        p.type === "credit"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {p.type === "credit" ? (
                        <ArrowDownLeft className="h-3 w-3" />
                      ) : (
                        <ArrowUpRight className="h-3 w-3" />
                      )}
                      {p.type.toUpperCase()}
                    </span>
                  </td>
                  <td
                    className={`py-3 px-4 font-medium ${
                      p.type === "credit" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {p.type === "credit" ? "+" : "-"}₹{p.amount.toLocaleString()}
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

export default PaymentsPage;
