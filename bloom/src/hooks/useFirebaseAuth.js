import { useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase";

export function useFirebaseAuth() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const register = async (name, email, password) => {
    setAuthError("");
    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      if (name) {
        await updateProfile(credential.user, { displayName: name });
        setUser({ ...credential.user, displayName: name });
      }
      return true;
    } catch (err) {
      setAuthError(formatFirebaseError(err.code));
      return false;
    }
  };

  const login = async (email, password) => {
    setAuthError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return true;
    } catch (err) {
      setAuthError(formatFirebaseError(err.code));
      return false;
    }
  };

  const logout = async () => {
    setAuthError("");
    await signOut(auth);
  };

  return {
    user,
    authLoading,
    authError,
    setAuthError,
    register,
    login,
    logout,
  };
}

function formatFirebaseError(code) {
  switch (code) {
    case "auth/email-already-in-use":
      return "An account with this email already exists.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Invalid email or password.";
    default:
      return "Authentication failed. Please try again.";
  }
}