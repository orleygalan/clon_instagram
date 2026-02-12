import { onAuthStateChanged } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../config/firebaseSDK";

const AuthContext = createContext();

export default function AuthProvaider({ children }) {
  const [userInfo, setUserInfo] = useState(null);

 useEffect(() =>{
   const unsubcribe = onAuthStateChanged(auth, (user) => {
    if (user) {
      setUserInfo(user);
    } else {
      setUserInfo(null);
    }
  });
  return ()=> unsubcribe()
 }, [])

  return (
    <>
      <AuthContext.Provider value={{userInfo}}>{children}</AuthContext.Provider>
    </>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
