import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Download, Upload, Calendar, User, FileText, CheckCircle } from "lucide-react";

function AnnexureIV({ formData, setFormData }) {
  const [trackingEntries, setTrackingEntries] = useState([
    { id: 1, data: {} },
    { id: 2, data: {} },
    { id: 3, data: {} },
    { id: 4, data: {} },
    { id: 5, data: {} }
  ]);

  const columns = [
    { key: "srNo", label: "Sr. No", width: "w-12", type: "number" },
    { key: "description", label: "Description", width: "w-32", type: "textarea" },
    { key: "plant", label: "Plant", width: "w-24", type: "text" },
    { key: "initiator", label: "Initiator", width: "w-24", type: "text" },
    { key: "startDate", label: "Start Date", width: "w-28", type: "date" },
    { key: "closingDate", label: "Closing Date", width: "w-28", type: "date" },
    { key: "categoryOfChange", label: "Category of Change (Tech., / Facility)", width: "w-32", type: "select", options: ["Technical", "Facility"] },
    { key: "typeOfChange", label: "Type of Change (Temporary / permanent)", width: "w-32", type: "select", options: ["Temporary", "Permanent"] },
    { key: "kindOfChange", label: "Kind of Change (Capex / Revenue)", width: "w-32", type: "select", options: ["Capex", "Revenue"] },
    { key: "phaAssessment", label: "PHA / Risk Assessment point compliance", width: "w-36", type: "select", options: ["Yes", "No", "N/A"] },
    { key: "observationIdentified", label: "Nos. of Observation Identified", width: "w-32", type: "number" },
    { key: "observationClosed", label: "Nos. of Observation Closed", width: "w-32", type: "number" },
    { key: "percentCompliance", label: "% Compliance", width: "w-24", type: "number" },
    { key: "pidUpdated", label: "P & ID Updated", width: "w-24", type: "select", options: ["Yes", "No", "N/A"] },
    { key: "operatingProcedure", label: "Operating Procedure Updated", width: "w-32", type: "select", options: ["Yes", "No", "N/A"] },
    { key: "trainingImparted", label: "Training Imparted", width: "w-28", type: "select", options: ["Yes", "No", "N/A"] },
    { key: "mocStatus", label: "MOC Status (Open / closed)", width: "w-32", type: "select", options: ["Open", "Closed"] },
    { key: "remarks", label: "Remarks", width: "w-32", type: "textarea" }
  ];

  const handleCellChange = (rowId, columnKey, value) => {
    setTrackingEntries(prev => prev.map(entry => 
      entry.id === rowId 
        ? { ...entry, data: { ...entry.data, [columnKey]: value } }
        : entry
    ));
    
    // Update formData as well
    setFormData(prev => ({
      ...prev,
      annexure4: {
        ...prev.annexure4,
        trackingEntries: trackingEntries
      }
    }));
  };

  const addNewEntry = () => {
    const newId = Math.max(...trackingEntries.map(e => e.id)) + 1;
    setTrackingEntries(prev => [...prev, { id: newId, data: {} }]);
  };

  const removeEntry = (rowId) => {
    setTrackingEntries(prev => prev.filter(entry => entry.id !== rowId));
  };

  const calculateCompletion = (entry) => {
    const totalFields = columns.length;
    const filledFields = Object.keys(entry.data).length;
    return Math.round((filledFields / totalFields) * 100);
  };

  const renderCell = (entry, column) => {
    const value = entry.data[column.key] || "";
    
    switch (column.type) {
      case "textarea":
        return (
          <textarea
            value={value}
            onChange={(e) => handleCellChange(entry.id, column.key, e.target.value)}
            className="w-full h-16 px-2 py-1 text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
            placeholder={`Enter ${column.label.toLowerCase()}`}
          />
        );
      
      case "select":
        return (
          <select
            value={value}
            onChange={(e) => handleCellChange(entry.id, column.key, e.target.value)}
            className="w-full px-2 py-1 text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Select</option>
            {column.options?.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      
      case "date":
        return (
          <input
            type="date"
            value={value}
            onChange={(e) => handleCellChange(entry.id, column.key, e.target.value)}
            className="w-full px-2 py-1 text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        );
      
      case "number":
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleCellChange(entry.id, column.key, e.target.value)}
            className="w-full px-2 py-1 text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="0"
          />
        );
      
      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleCellChange(entry.id, column.key, e.target.value)}
            className="w-full px-2 py-1 text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder={`Enter ${column.label.toLowerCase()}`}
          />
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="text-center border-b border-gray-200 pb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Annexure IV</h2>
        <p className="text-lg text-purple-600 font-medium italic">MOC Tracking Sheet</p>
        <div className="mt-4">
          <h3 className="text-xl font-semibold text-gray-800">Change of Management Tracking Sheet</h3>
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-gray-900">Tracking Entries: {trackingEntries.length}</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-600">
                {trackingEntries.filter(entry => Object.keys(entry.data).length > 5).length} Active
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={addNewEntry}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>Add Entry</span>
            </motion.button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
              <Upload className="w-4 h-4" />
              <span>Import</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tracking Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">MOC Tracking Matrix</h3>
          <p className="text-sm text-gray-600 mt-1">Track and monitor all changes throughout their lifecycle</p>
        </div>
        
        <div className="overflow-x-auto">
          <div className="min-w-max">
            {/* Table Header */}
            <div className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
              <div className="flex">
                <div className="w-8 px-2 py-3 text-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                </div>
                {columns.map((column) => (
                  <div
                    key={column.key}
                    className={`${column.width} px-3 py-3 text-xs font-medium text-gray-700 border-r border-gray-200 last:border-r-0`}
                  >
                    <div className="flex flex-col space-y-1">
                      <span className="leading-tight">{column.label}</span>
                      {column.type === 'select' && (
                        <span className="text-gray-500 text-xs">
                          ({column.options?.join(' / ')})
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                <div className="w-20 px-3 py-3 text-xs font-medium text-gray-700 text-center">
                  Actions
                </div>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-gray-100">
              {trackingEntries.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="w-8 px-2 py-3 text-center border-r border-gray-200">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                    />
                  </div>
                  
                  {columns.map((column) => (
                    <div
                      key={column.key}
                      className={`${column.width} px-3 py-3 border-r border-gray-200 last:border-r-0 relative`}
                    >
                      {column.key === 'srNo' ? (
                        <div className="flex items-center justify-center">
                          <span className="w-6 h-6 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center text-xs font-semibold">
                            {index + 1}
                          </span>
                        </div>
                      ) : (
                        renderCell(entry, column)
                      )}
                      
                      {/* Completion indicator */}
                      {entry.data[column.key] && column.key !== 'srNo' && (
                        <div className="absolute top-1 right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      )}
                    </div>
                  ))}
                  
                  <div className="w-20 px-3 py-3 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <div className="text-xs text-gray-500 mb-1">
                        {calculateCompletion(entry)}%
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeEntry(entry.id)}
                        className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                        title="Remove entry"
                      >
                        <Trash2 className="w-3 h-3" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Entries</p>
              <p className="text-2xl font-bold text-gray-900">{trackingEntries.length}</p>
            </div>
            <FileText className="w-8 h-8 text-purple-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Open Changes</p>
              <p className="text-2xl font-bold text-orange-600">
                {trackingEntries.filter(entry => entry.data.mocStatus === 'Open').length}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-orange-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Closed Changes</p>
              <p className="text-2xl font-bold text-green-600">
                {trackingEntries.filter(entry => entry.data.mocStatus === 'Closed').length}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Completion</p>
              <p className="text-2xl font-bold text-blue-600">
                {Math.round(
                  trackingEntries.reduce((sum, entry) => sum + calculateCompletion(entry), 0) / 
                  trackingEntries.length
                ) || 0}%
              </p>
            </div>
            <User className="w-8 h-8 text-blue-500" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default AnnexureIV;