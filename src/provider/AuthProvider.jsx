import React, { createContext, useEffect, useState } from "react";
import app from "../Firebase/Firebase.config";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signOut,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
// 1st step: Create the context
// We will use it different places that's why export it
export const AuthenticationContext = createContext();

const auth = getAuth(app);

const AuthProvider = ({ children }) => {
  //   We can share value using the AuthenticationContext
  // Let's consider a user alreay login
  /*
  const [user, setUser] = useState({
    name: "fzs",
    email: "fzs@gmail.com",
});
*/

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  //   console.log(user);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  //   implementing observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  //   Implementing sign out
  const logOut = () => {
    return signOut(auth);
  };

  //   Implementing log in
  const logIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData);
  };

  // To share the user or the name, email. We need an object
  const authData = {
    // property (user) : value (user). value user is coming from the useState
    user: user,
    setUser: setUser,

    // Sharing createUser data
    createUser: createUser,

    // SignOut of LogOUt
    logOut,

    // Log In
    logIn,

    loading,
    setLoading,
    updateUser,
  };

  //2nd step: Return the AuthenticationContext
  // To use the object from somewhere value={object_name}
  return (
    <AuthenticationContext value={authData}>
      {/* Those who will be inside the AuthenticationContext can use the value */}

      {/* children = RouterProvider */}
      {/* Writing children here mean sharing value to all the children */}
      {children}
    </AuthenticationContext>
  );
};

export default AuthProvider;
