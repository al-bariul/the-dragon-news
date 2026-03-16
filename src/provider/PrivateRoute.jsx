import React, { use } from "react";
import { AuthenticationContext } from "./AuthProvider";
import { Navigate, useLocation } from "react-router";
import Loading from "../pages/Loading";

const PrivateRoute = ({ children }) => {
  const location = useLocation();
  //   return (
  //     <div>
  //        <h2>This is from private route</h2>
  //        {children}
  //     </div>
  //   );

  const { user, loading } = use(AuthenticationContext);
  //   console.log(user);

  //   If user logged in then:
  //   return children;

  //   If user does not logged in then:
  //   Navigate

  if (loading) {
    return <Loading></Loading>;
  }

  //   If user and user email exits
  if (user && user?.email) {
    return children;
  }
  return <Navigate state={location.pathname} to={"/auth/login"}></Navigate>;
};

export default PrivateRoute;
