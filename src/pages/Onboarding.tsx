/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useNavigate } from "react-router-dom";
import { useAuth } from "@/src/context/AuthContext";
import OnboardingForm from "@/src/components/OnboardingForm";
import { UserRole } from "@/src/types";

export default function Onboarding() {
  const { userProfile, updateProfile } = useAuth();
  const navigate = useNavigate();

  if (!userProfile) return null;

  const handleComplete = async (data: any) => {
    await updateProfile(data);
    navigate(userProfile.role === UserRole.PATIENT ? "/patient/dashboard" : "/doctor/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <OnboardingForm 
        role={userProfile.role} 
        email={userProfile.email} 
        initialName={userProfile.name}
        onComplete={handleComplete} 
      />
    </div>
  );
}
