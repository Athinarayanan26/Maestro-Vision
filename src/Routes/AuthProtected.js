import React, { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useProfile } from "../Components/Hooks/UserHooks";
import { setAuthorization } from "../helpers/api_helper";
import { logoutUser } from "../store/actions";
import { authProtectedRoutes } from "./allRoutes";
import ROUTES from "./routePaths";

const AuthProtected = ({ children }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { userProfile, loading, token } = useProfile();

  // Set authorization or logout when profile is ready
  useEffect(() => {
    if (!loading) {
      if (userProfile && token) {
        setAuthorization(token);
      } else {
        dispatch(logoutUser());
      }
    }
  }, [loading, userProfile, token, dispatch]);

  // While loading, don't render anything yet (optional: loading spinner)
  if (loading) {
    return null;
  }

  // If not authenticated, redirect to login
  if (!userProfile || !token) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
  }

  // Role-based access control
  const currentPath = location.pathname;
  const route = authProtectedRoutes?.find((r) => r.path === currentPath);

  if (route?.roles?.length > 0) {
    const userRoles = Array.isArray(userProfile.roles)
      ? userProfile.roles
      : [userProfile.roles];
    const hasAccess = route.roles.some((role) => userRoles.includes(role));
    if (!hasAccess) {
      return <Navigate to={ROUTES.DASHBOARD} replace />;
    }
  }

  // If all checks pass, render children
  return <>{children}</>;
};

export default AuthProtected;
