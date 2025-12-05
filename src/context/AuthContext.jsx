
import { createContext, useContext, useEffect, useState, useMemo } from "react";
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    signInWithPopup,
    GoogleAuthProvider,
    updateProfile,
    sendPasswordResetEmail,
    setPersistence,
    browserLocalPersistence,
} from "firebase/auth";

import { auth, googleProvider } from "../lib/firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        setPersistence(auth, browserLocalPersistence).catch(() => { });
    }, []);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (u) => {
            setUser(u || null);
            setInitializing(false);
        });
        return () => unsub();
    }, []);

    const register = async (name, email, password, photoURL) => {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, {
            displayName: name || "",
            photoURL: photoURL || "",
        });
        setUser({ ...auth.currentUser });
        return cred.user;
    };

    const login = (email, password) => signInWithEmailAndPassword(auth, email, password);

    const loginWithGoogle = () => {
        const provider = googleProvider || new GoogleAuthProvider();
        return signInWithPopup(auth, provider);
    };

    const logout = () => signOut(auth);

    const updateUser = async (name, photoURL) => {
        if (!auth.currentUser) return;
        await updateProfile(auth.currentUser, {
            displayName: name || "",
            photoURL: photoURL || "",
        });
        setUser({ ...auth.currentUser });
    };

    const sendReset = (email) => sendPasswordResetEmail(auth, email);

    const value = useMemo(
        () => ({ user, initializing, register, login, loginWithGoogle, logout, updateUser, sendReset }),
        [user, initializing]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
