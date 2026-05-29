"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  User as FirebaseUser,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { auth, db } from "@/lib/firebase/config";

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  profession: string;
  experienceLevel: "beginner" | "intermediate" | "advanced";
  role: "user" | "admin";
  completedTopics: string[];
  bookmarks: Array<{
    topicId: string;
    title: string;
    module: string;
    slug: string;
    savedAt: string;
  }>;
  createdAt: string;
}

interface AuthContextType {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  loading: boolean;
  isFirebaseConfigured: boolean;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (
    email: string,
    password: string,
    name: string,
    profession: string,
    experienceLevel: "beginner" | "intermediate" | "advanced"
  ) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  toggleBookmark: (topicId: string, title: string, module: string, slug: string) => Promise<void>;
  toggleCompletedTopic: (topicId: string) => Promise<void>;
  isBookmarked: (topicId: string) => boolean;
  isTopicCompleted: (topicId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Check if Firebase is configured
  const isFirebaseConfigured =
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== undefined &&
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== "your-api-key-here" &&
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== "";

  // Helper for mock profile local sync
  const syncMockProfile = (mockProfile: UserProfile) => {
    localStorage.setItem("mechmaster_mock_profile", JSON.stringify(mockProfile));
    setProfile(mockProfile);
  };

  useEffect(() => {
    if (!isFirebaseConfigured) {
      console.warn("Firebase is not configured. Falling back to local storage mock auth.");
      // Load mock session if it exists
      const mockSession = localStorage.getItem("mechmaster_mock_session");
      const mockProf = localStorage.getItem("mechmaster_mock_profile");
      
      if (mockSession && mockProf) {
        setUser(JSON.parse(mockSession) as any);
        setProfile(JSON.parse(mockProf) as any);
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        // Fetch Firestore profile
        try {
          const userDocRef = doc(db, "users", firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);
          
          if (userDoc.exists()) {
            setProfile(userDoc.data() as UserProfile);
          } else {
            // Create user document if it does not exist (e.g., social login)
            const newProfile: UserProfile = {
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || "Engineering User",
              email: firebaseUser.email || "",
              profession: "Design Engineer",
              experienceLevel: "beginner",
              role: "user",
              completedTopics: [],
              bookmarks: [],
              createdAt: new Date().toISOString(),
            };
            await setDoc(userDocRef, newProfile);
            setProfile(newProfile);
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [isFirebaseConfigured]);

  const loginWithEmail = async (email: string, password: string) => {
    if (!isFirebaseConfigured) {
      // Mock login
      const mockUser = {
        uid: "mock-uid-123",
        email,
        displayName: "Demo Engineer",
        emailVerified: true,
      };
      const mockProf: UserProfile = {
        uid: "mock-uid-123",
        name: "Demo Engineer",
        email,
        profession: "Senior Mechanical Designer",
        experienceLevel: "intermediate",
        role: "user",
        completedTopics: ["what-is-gdandt", "flatness"],
        bookmarks: [],
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("mechmaster_mock_session", JSON.stringify(mockUser));
      syncMockProfile(mockProf);
      setUser(mockUser as any);
      return;
    }
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signupWithEmail = async (
    email: string,
    password: string,
    name: string,
    profession: string,
    experienceLevel: "beginner" | "intermediate" | "advanced"
  ) => {
    if (!isFirebaseConfigured) {
      // Mock signup
      const mockUser = {
        uid: "mock-uid-123",
        email,
        displayName: name,
        emailVerified: true,
      };
      const mockProf: UserProfile = {
        uid: "mock-uid-123",
        name,
        email,
        profession,
        experienceLevel,
        role: "user",
        completedTopics: [],
        bookmarks: [],
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("mechmaster_mock_session", JSON.stringify(mockUser));
      syncMockProfile(mockProf);
      setUser(mockUser as any);
      return;
    }

    const credentials = await createUserWithEmailAndPassword(auth, email, password);
    const newProfile: UserProfile = {
      uid: credentials.user.uid,
      name,
      email,
      profession,
      experienceLevel,
      role: "user",
      completedTopics: [],
      bookmarks: [],
      createdAt: new Date().toISOString(),
    };
    await setDoc(doc(db, "users", credentials.user.uid), newProfile);
    setProfile(newProfile);
  };

  const loginWithGoogle = async () => {
    if (!isFirebaseConfigured) {
      // Mock Google login
      await loginWithEmail("google-demo@mechmaster.org", "password");
      return;
    }
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const logout = async () => {
    if (!isFirebaseConfigured) {
      localStorage.removeItem("mechmaster_mock_session");
      localStorage.removeItem("mechmaster_mock_profile");
      setUser(null);
      setProfile(null);
      return;
    }
    await signOut(auth);
  };

  const toggleBookmark = async (topicId: string, title: string, module: string, slug: string) => {
    if (!user || !profile) return;

    const isBooked = profile.bookmarks.some((b) => b.topicId === topicId);
    const updatedBookmarks = isBooked
      ? profile.bookmarks.filter((b) => b.topicId !== topicId)
      : [...profile.bookmarks, { topicId, title, module, slug, savedAt: new Date().toISOString() }];

    const updatedProfile = { ...profile, bookmarks: updatedBookmarks };

    if (!isFirebaseConfigured) {
      syncMockProfile(updatedProfile);
      return;
    }

    const userDocRef = doc(db, "users", user.uid);
    if (isBooked) {
      await updateDoc(userDocRef, {
        bookmarks: arrayRemove(profile.bookmarks.find((b) => b.topicId === topicId)),
      });
    } else {
      const newBookmark = { topicId, title, module, slug, savedAt: new Date().toISOString() };
      await updateDoc(userDocRef, {
        bookmarks: arrayUnion(newBookmark),
      });
    }
    setProfile(updatedProfile);
  };

  const toggleCompletedTopic = async (topicId: string) => {
    if (!user || !profile) return;

    const isCompleted = profile.completedTopics.includes(topicId);
    const updatedCompleted = isCompleted
      ? profile.completedTopics.filter((id) => id !== topicId)
      : [...profile.completedTopics, topicId];

    const updatedProfile = { ...profile, completedTopics: updatedCompleted };

    if (!isFirebaseConfigured) {
      syncMockProfile(updatedProfile);
      return;
    }

    const userDocRef = doc(db, "users", user.uid);
    await updateDoc(userDocRef, {
      completedTopics: updatedCompleted,
    });
    setProfile(updatedProfile);
  };

  const isBookmarked = (topicId: string) => {
    return profile?.bookmarks.some((b) => b.topicId === topicId) || false;
  };

  const isTopicCompleted = (topicId: string) => {
    return profile?.completedTopics.includes(topicId) || false;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isFirebaseConfigured,
        loginWithEmail,
        signupWithEmail,
        loginWithGoogle,
        logout,
        toggleBookmark,
        toggleCompletedTopic,
        isBookmarked,
        isTopicCompleted,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
