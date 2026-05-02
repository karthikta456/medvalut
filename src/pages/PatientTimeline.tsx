/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useAuth } from "@/src/context/AuthContext";
import TimelineList from "@/src/components/TimelineList";
import DashboardCard from "@/src/components/DashboardCard";
import { Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "@/src/lib/firebase";
import { MedicalRecord } from "@/src/types";

export default function PatientTimeline() {
  const { currentUser } = useAuth();
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;

    const path = "records";
    const q = query(
      collection(db, path),
      where("patientId", "==", currentUser.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const recordsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MedicalRecord[];
      setRecords(recordsData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
      setLoading(false);
    });

    return unsubscribe;
  }, [currentUser]);

  return (
    <div className="px-4">
      <DashboardCard title="Medical History" icon={<Clock size={20} />}>
        <TimelineList records={records} isLoading={loading} />
      </DashboardCard>
    </div>
  );
}
