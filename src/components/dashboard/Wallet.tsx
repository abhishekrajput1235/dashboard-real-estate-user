import React, { useState } from "react";
import {
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  ArrowLeftRight,
  QrCode,
  Search,
} from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { motion } from "framer-motion";



type Transaction = {
  id: number;
  type: "Credit" | "Debit" | "Reward";
  amount: string;
  mode: string;
  description: string;
  date: string;
  status: "success" | "pending" | "credited";
};

const Walletpage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"odhMoney" | "odhRupee" | "odhRewards">("odhMoney");
  const [balances, setBalances] = useState({
    odhMoney: 12500,
    odhRupee: 8200,
    odhRewards: 2450,
  });
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 1,
      type: "Credit",
      amount: "5000",
      mode: "UPI",
      description: "Added via Google Pay",
      date: "2024-02-01",
      status: "success",
    },
    {
      id: 2,
      type: "Debit",
      amount: "2000",
      mode: "Wallet",
      description: "Property consultation fee",
      date: "2024-01-28",
      status: "success",
    },
    {
      id: 3,
      type: "Reward",
      amount: "500",
      mode: "ODH Rewards",
      description: "Cashback from site visit",
      date: "2024-01-25",
      status: "credited",
    },
    {
      id: 4,
      type: "Debit",
      amount: "1200",
      mode: "Card",
      description: "Amazon shopping voucher",
      date: "2024-01-20",
      status: "pending",
    },
  ]);
  const [filter, setFilter] = useState<"all" | "credit" | "debit" | "reward">("all");
  const [search, setSearch] = useState("");
  const tabs = [
  { key: "odhMoney", label: "ODH Money" },
  { key: "odhRupee", label: "ODH Rupee" },
  { key: "odhRewards", label: "ODH Rewards" },
];


  const handleAction = (type: "add" | "withdraw" | "reward") => {
    const amount = type === "reward" ? 200 : 1000;
    const newTx: Transaction = {
      id: transactions.length + 1,
      type: type === "withdraw" ? "Debit" : type === "reward" ? "Reward" : "Credit",
      amount: String(amount),
      mode: type === "reward" ? "Reward Program" : "Wallet",
      description:
        type === "add"
          ? "Money added to wallet"
          : type === "withdraw"
          ? "Money withdrawn from wallet"
          : "Reward credited",
      date: new Date().toISOString(),
      status: type === "withdraw" ? "pending" : "success",
    };

    setBalances((prev) => {
      const updated = { ...prev };
      if (type === "add") updated.odhMoney += amount;
      if (type === "withdraw") updated.odhMoney -= amount;
      if (type === "reward") updated.odhRewards += amount;
      return updated;
    });

    setTransactions([newTx, ...transactions]);
  };

  const filteredTx = transactions.filter((tx) => {
    if (filter === "credit" && tx.type !== "Credit") return false;
    if (filter === "debit" && tx.type !== "Debit") return false;
    if (filter === "reward" && tx.type !== "Reward") return false;
    if (search && !tx.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Transaction History", 14, 20);

    const rows = filteredTx.map((tx) => [
      tx.id.toString(),
      tx.type,
      tx.description,
      tx.mode,
      tx.type === "Reward" ? tx.amount + " pts" : "₹" + tx.amount,
      new Date(tx.date).toLocaleDateString(),
      tx.status,
    ]);

autoTable(doc, {
  head: [["ID", "Type", "Description", "Mode", "Amount", "Date", "Status"]],
  body: rows,
  startY: 30,
  styles: { fontSize: 8 },
  headStyles: { fillColor: [41, 128, 185] },
});


    doc.save("transaction-history.pdf");
  };

  const actions = [
    { label: "Add Money", icon: ArrowDownCircle, color: "bg-green-100 text-green-600", action: () => handleAction("add") },
    { label: "Withdraw", icon: ArrowUpCircle, color: "bg-red-100 text-red-600", action: () => handleAction("withdraw") },
    { label: "Transfer", icon: ArrowLeftRight, color: "bg-blue-100 text-blue-600", action: () => alert("Transfer flow here") },
    { label: "Pay via QR", icon: QrCode, color: "bg-purple-100 text-purple-600", action: () => alert("QR Payment flow here") },
  ];

  return (
    <div className="space-y-6">
      {/* <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Wallet className="h-8 w-8" />
          <h1 className="text-3xl font-bold">My Wallet</h1>
        </div>
        <p className="text-indigo-100">Manage your funds, transactions & rewards</p>
      </div> */}
      <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 via-indigo-600 to-black p-8 text-white shadow-xl"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent rounded-3xl blur-2xl" />

      {/* Wallet Header Content */}
      <div className="relative flex items-center gap-4 mb-6">
        <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl shadow-md">
          <Wallet className="h-8 w-8 text-white" />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold tracking-wide">My Wallet</h1>
          <p className="text-indigo-100 text-sm">Manage your funds & rewards</p>
        </div>
      </div>

      {/* Balance Section */}
      <div className="relative mt-4">
        <p className="text-sm uppercase tracking-wide text-indigo-200">Total Balance</p>
        <h2 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-white to-teal-200 drop-shadow-md">
          ₹12,500
        </h2>
      </div>
    </motion.div>

      {/* <div className="flex gap-3">
        {[
          { key: "odhMoney", label: "ODH Money" },
          { key: "odhRupee", label: "ODH Rupee" },
          { key: "odhRewards", label: "ODH Rewards" },
        ].map((tab) => (
          <button
            key={tab.key}
            className={`px-4 py-2 rounded-xl font-medium transition-colors ${
              activeTab === tab.key ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            onClick={() => setActiveTab(tab.key as any)}
          >
            {tab.label}
          </button>
        ))}
      </div> */}
      <div className="flex gap-3 relative bg-gray-100 p-2 rounded-2xl w-fit shadow-inner">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`relative z-10 px-5 py-2 text-sm font-semibold rounded-xl transition-all ${
              isActive
                ? "text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {tab.label}
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md"
                transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
              />
            )}
          </button>
        );
      })}
    </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Current Balance</h2>
        <p className="text-3xl font-bold text-blue-600">
          {activeTab === "odhRewards" ? balances[activeTab] + " pts" : "₹" + balances[activeTab]}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={action.action}
              className="flex flex-col items-center justify-center gap-2 bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:border-blue-300 transition-all"
            >
              <div className={`p-3 rounded-full ${action.color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-gray-700">{action.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          onClick={exportPDF}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Export Transactions as PDF
        </button>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex gap-2">
          {["all", "credit", "debit", "reward"].map((f) => (
            <button
              key={f}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${
                filter === f ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"
              }`}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onClick={() => setFilter(f as any)}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions"
            className="pl-10 pr-4 py-2 border rounded-lg text-sm w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Transaction History</h2>
        </div>
        <div className="p-6 space-y-4">
          {filteredTx.length === 0 ? (
            <p className="text-gray-500 text-sm">No transactions found</p>
          ) : (
            filteredTx.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
              >
                <div>
                  <h4 className="font-medium text-gray-900">{tx.description}</h4>
                  <p className="text-sm text-gray-600">{tx.mode}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(tx.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`font-bold ${
                      tx.type === "Debit" ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {tx.type === "Debit" ? "-" : "+"}
                    {tx.type === "Reward" ? tx.amount + " pts" : "₹" + tx.amount}
                  </p>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      tx.status === "success"
                        ? "bg-green-100 text-green-800"
                        : tx.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {tx.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Walletpage;
