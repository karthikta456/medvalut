/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardCard from "@/src/components/DashboardCard";
import { Search, UserSearch, QrCode } from "lucide-react";

export default function DoctorDashboard() {
  const [patientId, setPatientId] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (patientId.trim()) {
      navigate(`/doctor/patient/${patientId.trim()}`);
    }
  };

  return (
    <div className="px-4 max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2 py-8">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Doctor Portal</h1>
        <p className="text-gray-500 font-medium">Securely access patient records with authorization</p>
      </div>

      <DashboardCard title="Find Patient" icon={<UserSearch size={22} />}>
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Patient ID</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                required
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                placeholder="Enter patient ID or scan QR"
                className="w-full pl-12 pr-4 py-5 bg-gray-50 border-gray-100 border rounded-3xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none text-lg font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-3xl shadow-xl shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            <Search size={20} />
            <span>View Patient Records</span>
          </button>
        </form>
      </DashboardCard>

      <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100 flex items-center gap-6">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
          <QrCode size={32} />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-gray-900 mb-1">QR Access Enabled</h4>
          <p className="text-sm text-gray-600 leading-relaxed">Scan a patient's MedVault QR code to instantly jump to their verified medical timeline and profile.</p>
        </div>
      </div>
    </div>
  );
}
