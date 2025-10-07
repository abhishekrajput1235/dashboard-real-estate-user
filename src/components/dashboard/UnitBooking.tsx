import React, { useState } from "react";
import { motion } from "framer-motion";
import { Share2, ShoppingCart, X } from "lucide-react";

// Sample floor plan image (replace with actual project map)
import floorPlan from "../../assets/floorplan.jpg";

type Unit = {
  id: number;
  name: string;
  type: string;
  price: number;
  status: "Available" | "Booked";
  x: string; // % position on image
  y: string; // % position on image
};

const units: Unit[] = [
  { id: 1, name: "Unit A1", type: "2BHK", price: 4500000, status: "Available", x: "20%", y: "30%" },
  { id: 2, name: "Unit A2", type: "3BHK", price: 6000000, status: "Booked", x: "45%", y: "35%" },
  { id: 3, name: "Unit B1", type: "Penthouse", price: 12000000, status: "Available", x: "70%", y: "50%" },
];

const UnitBookings: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white">
        <h1 className="text-3xl font-bold">Unit Bookings</h1>
        <p className="text-indigo-100">Click on a unit in the floor plan to view details and book</p>
      </div>

      {/* Project Map with clickable slots */}
      <div className="relative bg-gray-100 rounded-2xl overflow-hidden shadow-md">
        <img src={floorPlan} alt="Project Floor Plan" className="w-full object-cover" />

        {units.map((unit) => (
          <button
            key={unit.id}
            className={`absolute w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold cursor-pointer
              ${unit.status === "Available" ? "bg-green-500 border-white text-white" : "bg-red-500 border-white text-white"}`}
            style={{ left: unit.x, top: unit.y, transform: "translate(-50%, -50%)" }}
            onClick={() => setSelectedUnit(unit)}
          >
            {unit.id}
          </button>
        ))}
      </div>

      {/* Modal for Unit Details */}
      {selectedUnit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative bg-white rounded-2xl p-8 w-full max-w-lg shadow-xl"
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
              onClick={() => setSelectedUnit(null)}
            >
              <X className="h-6 w-6" />
            </button>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedUnit.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{selectedUnit.type}</p>
            <p className="text-lg font-semibold text-blue-600 mb-6">
              Price: ₹ {selectedUnit.price.toLocaleString()}
            </p>
            <span
              className={`inline-block mb-6 px-3 py-1 text-xs font-medium rounded-full ${
                selectedUnit.status === "Available"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {selectedUnit.status}
            </span>

            <div className="flex gap-4">
              <button
                disabled={selectedUnit.status === "Booked"}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition
                  ${
                    selectedUnit.status === "Booked"
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
              >
                <ShoppingCart className="h-4 w-4" /> Book Now
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                <Share2 className="h-4 w-4" /> Share
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default UnitBookings;
