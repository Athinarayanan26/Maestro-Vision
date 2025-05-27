import React, { useEffect } from "react";
import { Navigate, useLocation, matchPath } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useProfile } from "../Components/Hooks/UserHooks";
import { setAuthorization } from "../helpers/api_helper";
import { logoutUser } from "../store/actions";
import { authProtectedRoutes } from "./allRoutes";
import ROUTES from "./routePaths";
import Loader from "../Components/Common/Loader";

const AuthProtected = ({ children }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { userProfile, loading, token } = useProfile();
  const user = useSelector((state) => state.Login.user);
  console.log("user", user);

  // Set token or logout based on profile info
  useEffect(() => {
    if (!loading) {
      if (userProfile && token) {
        setAuthorization(token);
      } else {
        dispatch(logoutUser());
      }
    }
  }, [loading, userProfile, token, dispatch]);

  // Optional: show loading UI
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 vw-100">
        <Loader />
      </div>
    );
  }

  // If not authenticated, redirect to login
  if (!userProfile || !token) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
  }

  // Role-based access check
  const currentPath = location.pathname;
  const route = authProtectedRoutes?.find((r) =>
    matchPath({ path: r.path, end: true }, currentPath)
  );

  if (route?.roles?.length > 0) {
    const userRoles = Array.isArray(userProfile?.roles)
      ? userProfile.roles
      : userProfile?.roles
      ? [userProfile.roles]
      : [];

    const hasAccess = route.roles.some((role) => userRoles.includes(role));
    if (!hasAccess) {
      return <Navigate to={ROUTES.DASHBOARD} replace />;
    }
  }

  // All checks passed — render protected content
  return <>{children}</>;
};

export default AuthProtected;
