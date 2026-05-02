/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useAuth } from "@/src/context/AuthContext";
import DashboardCard from "@/src/components/DashboardCard";
import QRCodeDisplay from "@/src/components/QRCodeDisplay";
import ToggleSwitch from "@/src/components/ToggleSwitch";
import { User, QrCode, Shield, Upload, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function PatientDashboard() {
  const { userProfile, updateProfile } = useAuth();

  if (!userProfile) return null;

  return (
    <div className="px-4 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Info */}
        <DashboardCard title="My Profile" icon={<User size={20} />} delay={0.1}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-gray-50 rounded-2xl">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Age</p>
                <p className="font-bold text-gray-900">{userProfile.age} yrs</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-2xl">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Blood Group</p>
                <p className="font-bold text-blue-600">{userProfile.bloodGroup}</p>
              </div>
            </div>
            <div className="p-3 bg-gray-50 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Address</p>
              <p className="text-sm font-medium text-gray-700 leading-relaxed">{userProfile.address}</p>
            </div>
          </div>
        </DashboardCard>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Link to="/patient/upload" className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-3 group hover:border-blue-200 transition-all">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
              <Upload size={24} />
            </div>
            <span className="font-bold text-sm text-gray-900">Upload Record</span>
          </Link>
          <Link to="/patient/timeline" className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-3 group hover:border-blue-200 transition-all">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-all">
              <Clock size={24} />
            </div>
            <span className="font-bold text-sm text-gray-900">View Timeline</span>
          </Link>
        </div>

        {/* Privacy Control */}
        <DashboardCard title="Access Privacy" icon={<Shield size={20} />} delay={0.2} className="md:col-span-2">
          <ToggleSwitch 
            enabled={!!userProfile.sharingEnabled} 
            onToggle={(val) => updateProfile({ sharingEnabled: val })}
          />
        </DashboardCard>

        {/* QR Code */}
        <DashboardCard title="Sharing QR Code" icon={<QrCode size={20} />} delay={0.3} className="md:col-span-2">
          <QRCodeDisplay patientId={userProfile.id} patientName={userProfile.name} />
        </DashboardCard>
      </div>
    </div>
  );
}
