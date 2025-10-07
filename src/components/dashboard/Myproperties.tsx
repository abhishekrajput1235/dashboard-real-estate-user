import React from "react";
import {
  Home,
  FileText,
  Calendar,
  MapPin,
  Download,
  Eye,
  FolderOpen,
  Building2,
} from "lucide-react";

const MyProperties: React.FC = () => {
  const boughtProjects = [
    {
      id: 1,
      name: "Sunrise Residency",
      location: "Bangalore, Whitefield",
      purchaseDate: "2023-12-20",
      price: "₹75,00,000",
      status: "Registered",
      image:
        "https://images.pexels.com/photos/259600/pexels-photo-259600.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 2,
      name: "Green Valley Apartments",
      location: "Pune, Hinjewadi",
      purchaseDate: "2022-09-12",
      price: "₹58,00,000",
      status: "Under Construction",
      image:
        "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  const documents = [
    {
      id: 1,
      title: "Sale Deed",
      fileType: "PDF",
      uploaded: "2023-12-25",
      url: "/documents/sale-deed.pdf",
    },
    {
      id: 2,
      title: "Property Tax Receipt",
      fileType: "PDF",
      uploaded: "2024-01-10",
      url: "/documents/property-tax.pdf",
    },
    {
      id: 3,
      title: "Loan Agreement",
      fileType: "DOCX",
      uploaded: "2023-12-28",
      url: "/documents/loan-agreement.docx",
    },
    {
      id: 4,
      title: "Possession Letter",
      fileType: "PDF",
      uploaded: "2024-02-05",
      url: "/documents/possession-letter.pdf",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Home className="h-8 w-8" />
          <h1 className="text-3xl font-bold">My Properties</h1>
        </div>
        <p className="text-blue-100">
          View your purchased projects and securely access related documents
        </p>
      </div>

      {/* Bought Projects */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Purchased Projects</h2>
          <p className="text-gray-600 mt-1">Your property investments</p>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {boughtProjects.map((project) => (
            <div
              key={project.id}
              className="border border-gray-200 rounded-xl overflow-hidden hover:border-blue-300 transition-all duration-300 group"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1 flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-blue-600" />
                  {project.name}
                </h3>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  {project.location}
                </p>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  Purchased on{" "}
                  {new Date(project.purchaseDate).toLocaleDateString()}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold text-gray-900">
                    {project.price}
                  </span>
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      project.status === "Registered"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Documents Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Documents</h2>
            <p className="text-gray-600 mt-1">
              Access, view, and download property-related documents
            </p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition">
            <FolderOpen className="h-4 w-4" />
            Upload Document
          </button>
        </div>

        <div className="p-6 space-y-4">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-6 w-6 text-blue-600" />
                <div>
                  <h4 className="font-medium text-gray-900">{doc.title}</h4>
                  <p className="text-sm text-gray-600">
                    {doc.fileType} • Uploaded on{" "}
                    {new Date(doc.uploaded).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                {/* View Button */}
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  <Eye className="h-4 w-4" />
                  View
                </a>
                {/* Download Button */}
                <a
                  href={doc.url}
                  download
                  className="flex items-center gap-1 text-green-600 hover:text-green-800 text-sm font-medium"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyProperties;
