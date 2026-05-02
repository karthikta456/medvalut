/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import PatientDashboard from "./pages/PatientDashboard";
import PatientUpload from "./pages/PatientUpload";
import PatientTimeline from "./pages/PatientTimeline";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorPatientView from "./pages/DoctorPatientView";
import { UserRole } from "./types";

function ProtectedRoute({ children, role }: { children: ReactNode, role?: UserRole }) {
  const { currentUser, userProfile, loading } = useAuth();

  if (loading) return null;
  if (!currentUser) return <Navigate to="/login" />;
  
  if (userProfile && !userProfile.onboarded) {
    if (window.location.pathname !== "/onboarding") {
      return <Navigate to="/onboarding" />;
    }
  }

  if (role && userProfile?.role !== role) {
    return <Navigate to={userProfile?.role === UserRole.PATIENT ? "/patient/dashboard" : "/doctor/dashboard"} />;
  }

  return <>{children}</>;
}

function AppContent() {
  const { userProfile, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Navbar user={userProfile} onLogout={logout} />
      <main className="max-w-7xl mx-auto py-8">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
          
          {/* Patient Routes */}
          <Route path="/patient/dashboard" element={<ProtectedRoute role={UserRole.PATIENT}><PatientDashboard /></ProtectedRoute>} />
          <Route path="/patient/upload" element={<ProtectedRoute role={UserRole.PATIENT}><PatientUpload /></ProtectedRoute>} />
          <Route path="/patient/timeline" element={<ProtectedRoute role={UserRole.PATIENT}><PatientTimeline /></ProtectedRoute>} />
          
          {/* Doctor Routes */}
          <Route path="/doctor/dashboard" element={<ProtectedRoute role={UserRole.DOCTOR}><DoctorDashboard /></ProtectedRoute>} />
          <Route path="/doctor/patient/:id" element={<ProtectedRoute role={UserRole.DOCTOR}><DoctorPatientView /></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}
