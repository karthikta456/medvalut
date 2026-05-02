/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { doc, getDoc, collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "@/src/lib/firebase";
import { UserProfile, MedicalRecord } from "@/src/types";
import DashboardCard from "@/src/components/DashboardCard";
import TimelineList from "@/src/components/TimelineList";
import { User, Clock, ShieldAlert, ArrowLeft, Loader2, Heart, Droplets } from "lucide-react";

export default function DoctorPatientView() {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<UserProfile | null>(null);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      if (!id) return;
      setLoading(true);
      setError(null);

      try {
        // 1. Fetch Patient Profile
        const userPath = `users/${id}`;
        let patientDoc;
        try {
          patientDoc = await getDoc(doc(db, "users", id));
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, userPath);
          return;
        }
        
        if (!patientDoc.exists()) {
          setError("Patient not found");
          return;
        }

        const patientData = { id: patientDoc.id, ...patientDoc.data() } as UserProfile;
        
        // Check Sharing Status
        if (!patientData.sharingEnabled) {
          setError("Access Denied: Patient has disabled data sharing.");
          setPatient(patientData);
          return;
        }

        setPatient(patientData);

        // 2. Fetch Records
        const recordsPath = "records";
        const q = query(
          collection(db, recordsPath),
          where("patientId", "==", id),
          orderBy("createdAt", "desc")
        );

        try {
          const recordsSnap = await getDocs(q);
          const recordsData = recordsSnap.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as MedicalRecord[];

          setRecords(recordsData);
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, recordsPath);
        }
      } catch (err: any) {
        console.error("Error fetching patient data:", err);
        setError("Failed to load patient records");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="animate-spin text-blue-600" size={48} />
        <p className="font-bold text-gray-500">Retrieving Secure Records...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 max-w-md mx-auto py-12">
        <div className="bg-white rounded-3xl p-8 border border-red-100 shadow-xl shadow-red-50 text-center space-y-6">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto">
            <ShieldAlert size={40} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-gray-900">Access Restricted</h2>
            <p className="text-gray-500 font-medium leading-relaxed">{error}</p>
          </div>
          <Link
            to="/doctor/dashboard"
            className="flex items-center justify-center gap-2 text-blue-600 font-bold hover:underline"
          >
            <ArrowLeft size={18} />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/doctor/dashboard" className="p-2 bg-white rounded-xl shadow-sm text-gray-500 hover:text-blue-600 transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <span className="font-bold text-gray-400 text-xs uppercase tracking-widest">Medical Record View</span>
        <div className="w-10" /> {/* Spacer */}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Patient Summary */}
        <DashboardCard title="Patient Profile" icon={<User size={20} />} className="md:col-span-1">
          {patient && (
            <div className="space-y-6">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-2">
                  <Heart size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{patient.name}</h3>
                <p className="text-sm font-medium text-gray-500">{patient.email}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-gray-50 rounded-2xl flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Age</span>
                  <span className="font-bold text-gray-900">{patient.age} yrs</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-2xl flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Blood Group</span>
                  <div className="flex items-center gap-1">
                    <Droplets size={14} className="text-red-500" />
                    <span className="font-bold text-gray-900">{patient.bloodGroup}</span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-2xl flex flex-col gap-1">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Address</span>
                <span className="text-sm font-medium text-gray-700 leading-relaxed">{patient.address}</span>
              </div>
            </div>
          )}
        </DashboardCard>

        {/* Records Timeline */}
        <DashboardCard title="Medical Timeline" icon={<Clock size={20} />} className="md:col-span-2">
          <TimelineList records={records} />
        </DashboardCard>
      </div>
    </div>
  );
}
