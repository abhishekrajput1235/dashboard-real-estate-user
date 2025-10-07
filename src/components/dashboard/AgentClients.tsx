import React, { useState } from "react";
import { Search, Grid, List, Mail, Phone, Eye, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Dummy data (replace with API later)
const clientsData = [
  {
    id: 1,
    name: "Arjun Sharma",
    email: "arjun.sharma@example.com",
    phone: "+91 98765 43210",
    properties: 3,
    status: "Active",
    avatar: "https://i.pravatar.cc/150?img=32",
  },
  {
    id: 2,
    name: "Priya Mehta",
    email: "priya.mehta@example.com",
    phone: "+91 91234 56789",
    properties: 1,
    status: "Pending",
    avatar: "https://i.pravatar.cc/150?img=48",
  },
  {
    id: 3,
    name: "Ravi Patel",
    email: "ravi.patel@example.com",
    phone: "+91 99876 54321",
    properties: 5,
    status: "Premium",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
];

const AgentClients: React.FC = () => {
  const [clients, setClients] = useState(clientsData);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClient, setSelectedClient] = useState<any | null>(null);

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const removeClient = (id: number) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-800">My Clients</h2>
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-3 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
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

      {/* Clients List */}
      {filteredClients.length === 0 ? (
        <p className="text-gray-500">No clients found.</p>
      ) : (
        <div
          className={`grid gap-6 ${
            viewMode === "grid" ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
          }`}
        >
          {filteredClients.map((client) => (
            <motion.div
              key={client.id}
              layout
              className="bg-white p-5 rounded-2xl shadow-md flex items-center gap-4 hover:shadow-lg transition"
            >
              <img
                src={client.avatar}
                alt={client.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-indigo-100"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-gray-800">{client.name}</h3>
                <p className="text-sm text-gray-500">{client.email}</p>
                <p className="text-sm text-gray-500">{client.phone}</p>
                <span
                  className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                    client.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : client.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-purple-100 text-purple-700"
                  }`}
                >
                  {client.status}
                </span>
              </div>
              {/* Actions */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setSelectedClient(client)}
                  className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg"
                >
                  <Eye size={18} />
                </button>
                <button
                  onClick={() => alert(`Messaging ${client.name}`)}
                  className="p-2 text-green-500 hover:bg-green-50 rounded-lg"
                >
                  <Mail size={18} />
                </button>
                <button
                  onClick={() => removeClient(client.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Client Details Modal */}
      <AnimatePresence>
        {selectedClient && (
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
                onClick={() => setSelectedClient(null)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
              <div className="flex items-center gap-4">
                <img
                  src={selectedClient.avatar}
                  alt={selectedClient.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-indigo-200"
                />
                <div>
                  <h3 className="text-xl font-bold">{selectedClient.name}</h3>
                  <p className="text-gray-600">{selectedClient.email}</p>
                  <p className="text-gray-600">{selectedClient.phone}</p>
                </div>
              </div>
              <div className="mt-4">
                <p>
                  <strong>Properties Booked:</strong> {selectedClient.properties}
                </p>
                <p>
                  <strong>Status:</strong> {selectedClient.status}
                </p>
              </div>
              <div className="mt-6 flex gap-3">
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700">
                  Send Message
                </button>
                <button className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200">
                  Call
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AgentClients;
