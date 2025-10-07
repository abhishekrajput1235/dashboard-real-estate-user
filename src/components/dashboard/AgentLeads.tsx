import React, { useState } from "react";
import { Search, Grid, List, Phone, Eye, CheckCircle, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Dummy data for now (replace with API later)
const leadsData = [
  {
    id: 1,
    name: "Rohit Verma",
    email: "rohit.verma@example.com",
    phone: "+91 98765 11111",
    interest: "3BHK Apartment in Gurgaon",
    status: "New",
    avatar: "https://i.pravatar.cc/150?img=23",
  },
  {
    id: 2,
    name: "Sneha Kapoor",
    email: "sneha.kapoor@example.com",
    phone: "+91 99887 22222",
    interest: "Luxury Villa in Noida",
    status: "Contacted",
    avatar: "https://i.pravatar.cc/150?img=34",
  },
  {
    id: 3,
    name: "Ankit Singh",
    email: "ankit.singh@example.com",
    phone: "+91 91234 33333",
    interest: "Penthouse in Delhi",
    status: "Converted",
    avatar: "https://i.pravatar.cc/150?img=47",
  },
];

const AgentLeads: React.FC = () => {
  const [leads, setLeads] = useState(leadsData);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedLead, setSelectedLead] = useState<any | null>(null);

  // Filtered leads
  const filteredLeads = leads.filter(
    (lead) =>
      (lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.interest.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterStatus === "All" || lead.status === filterStatus)
  );

  // Actions
  const convertLead = (id: number) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: "Converted" } : l))
    );
  };

  const removeLead = (id: number) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-800">My Leads</h2>
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-3 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          {/* Filter by status */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 bg-white"
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
          </select>
          {/* View toggle */}
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg ${
              viewMode === "grid" ? "bg-indigo-100 text-indigo-600" : "text-gray-500"
            }`}
          >
            <Grid size={18} />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg ${
              viewMode === "list" ? "bg-indigo-100 text-indigo-600" : "text-gray-500"
            }`}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {/* Leads List */}
      {filteredLeads.length === 0 ? (
        <p className="text-gray-500">No leads found.</p>
      ) : (
        <div
          className={`grid gap-6 ${
            viewMode === "grid" ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
          }`}
        >
          {filteredLeads.map((lead) => (
            <motion.div
              key={lead.id}
              layout
              className="bg-white p-5 rounded-2xl shadow-md flex items-center gap-4 hover:shadow-lg transition"
            >
              <img
                src={lead.avatar}
                alt={lead.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-indigo-100"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-gray-800">{lead.name}</h3>
                <p className="text-sm text-gray-500">{lead.email}</p>
                <p className="text-sm text-gray-500">{lead.interest}</p>
                <span
                  className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                    lead.status === "New"
                      ? "bg-blue-100 text-blue-700"
                      : lead.status === "Contacted"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {lead.status}
                </span>
              </div>
              {/* Actions */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setSelectedLead(lead)}
                  className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg"
                >
                  <Eye size={18} />
                </button>
                <button
                  onClick={() => alert(`Calling ${lead.name}`)}
                  className="p-2 text-green-500 hover:bg-green-50 rounded-lg"
                >
                  <Phone size={18} />
                </button>
                {lead.status !== "Converted" && (
                  <button
                    onClick={() => convertLead(lead.id)}
                    className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg"
                  >
                    <CheckCircle size={18} />
                  </button>
                )}
                <button
                  onClick={() => removeLead(lead.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Lead Details Modal */}
      <AnimatePresence>
        {selectedLead && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-lg relative"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              <button
                onClick={() => setSelectedLead(null)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
              <div className="flex items-center gap-4">
                <img
                  src={selectedLead.avatar}
                  alt={selectedLead.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-indigo-200"
                />
                <div>
                  <h3 className="text-xl font-bold">{selectedLead.name}</h3>
                  <p className="text-gray-600">{selectedLead.email}</p>
                  <p className="text-gray-600">{selectedLead.phone}</p>
                </div>
              </div>
              <div className="mt-4">
                <p>
                  <strong>Interested In:</strong> {selectedLead.interest}
                </p>
                <p>
                  <strong>Status:</strong> {selectedLead.status}
                </p>
              </div>
              <div className="mt-6 flex gap-3">
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700">
                  Send Email
                </button>
                <button className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200">
                  Call Lead
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AgentLeads;
