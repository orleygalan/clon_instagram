import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthProvaider";

export default function Provider({children}) {
  const { userInfo } = useAuth();

  const location = useLocation();

  if (!userInfo) {
    // return <Navigate to='/login' state={{from : location.pathname}} />;
  }

  return children;
}
