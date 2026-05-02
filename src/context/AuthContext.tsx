/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  signInWithPopup,
  GoogleAuthProvider,
  User as FirebaseUser
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "@/src/lib/firebase";
import { UserProfile, UserRole } from "@/src/types";

interface AuthContextType {
  currentUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (email: string, pass: string, role: UserRole, name: string) => Promise<void>;
  signInWithGoogle: (role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Fetch profile
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserProfile({ id: user.uid, ...docSnap.data() } as UserProfile);
        } else {
          // If user exists in Auth but not in Firestore, they might be mid-signup or Google first-timer
          setUserProfile(null);
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email, pass);
  };

  const signup = async (email: string, pass: string, role: UserRole, name: string) => {
    const res = await createUserWithEmailAndPassword(auth, email, pass);
    const userId = res.user.uid;
    
    // Create initial profile
    const profile: Partial<UserProfile> = {
      id: userId,
      email,
      name,
      role,
      onboarded: false,
    };
    
    await setDoc(doc(db, "users", userId), profile);
    setUserProfile(profile as UserProfile);
  };

  const signInWithGoogle = async (role: UserRole) => {
    const provider = new GoogleAuthProvider();
    const res = await signInWithPopup(auth, provider);
    const user = res.user;

    // Check if user profile exists
    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);
    
    if (!docSnap.exists()) {
      // Create profile for new Google user
      const profile: Partial<UserProfile> = {
        id: user.uid,
        email: user.email || "",
        name: user.displayName || "",
        role,
        onboarded: false,
      };
      await setDoc(docRef, profile);
      setUserProfile(profile as UserProfile);
    } else {
      setUserProfile({ id: user.uid, ...docSnap.data() } as UserProfile);
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const updateProfile = async (data: Partial<UserProfile>) => {
    if (!currentUser) return;
    const docRef = doc(db, "users", currentUser.uid);
    await updateDoc(docRef, data);
    setUserProfile((prev) => prev ? { ...prev, ...data } : null);
  };

  const value = {
    currentUser,
    userProfile,
    loading,
    login,
    signup,
    signInWithGoogle,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
