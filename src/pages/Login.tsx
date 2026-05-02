/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useNavigate } from "react-router-dom";
import { useAuth } from "@/src/context/AuthContext";
import AuthForm from "@/src/components/AuthForm";
import { UserRole } from "@/src/types";
import { useEffect } from "react";

export default function Login() {
  const { login, signup, signInWithGoogle, currentUser, userProfile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser && userProfile) {
      if (!userProfile.onboarded) {
        navigate("/onboarding");
      } else {
        navigate(userProfile.role === UserRole.PATIENT ? "/patient/dashboard" : "/doctor/dashboard");
      }
    }
  }, [currentUser, userProfile, navigate]);

  const handleAuth = async (email: string, pass: string, role: UserRole, isLogin: boolean, name?: string) => {
    if (isLogin) {
      await login(email, pass);
    } else {
      if (!name) throw new Error("Name is required for signup");
      await signup(email, pass, role, name);
    }
  };

  const handleGoogleAuth = async (role: UserRole) => {
    await signInWithGoogle(role);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <AuthForm 
        onAuth={handleAuth} 
        onGoogleAuth={handleGoogleAuth} 
      />
    </div>
  );
}
