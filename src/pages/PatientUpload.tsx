/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useAuth } from "@/src/context/AuthContext";
import FileUpload from "@/src/components/FileUpload";
import DashboardCard from "@/src/components/DashboardCard";
import { RecordType } from "@/src/types";
import { storage, db } from "@/src/lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PatientUpload() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleUpload = async (file: File, type: RecordType) => {
    if (!currentUser) return;

    const fileId = Math.random().toString(36).substring(7);
    const storageRef = ref(storage, `records/${currentUser.uid}/${fileId}_${file.name}`);
    
    // 1. Upload to Storage
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);

    // 2. Save metadata to Firestore
    await addDoc(collection(db, "records"), {
      patientId: currentUser.uid,
      fileURL: downloadURL,
      fileName: file.name,
      type,
      createdAt: serverTimestamp(),
    });

    // Wait a bit then redirect
    setTimeout(() => {
      navigate("/patient/timeline");
    }, 1500);
  };

  return (
    <div className="px-4">
      <DashboardCard title="Upload Medical Record" icon={<Upload size={20} />}>
        <FileUpload onUpload={handleUpload} />
      </DashboardCard>
    </div>
  );
}
