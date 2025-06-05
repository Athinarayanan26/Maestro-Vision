import { useEffect, useState } from "react";
import { getLoggedInUser } from "../../helpers/backend_helper";

const useProfile = () => {
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const session = getLoggedInUser();
    if (session) {
      setUserProfile(session);
      setToken(session.token || null);
    } else {
      setUserProfile(null);
      setToken(null);
    }
    setLoading(false); // ✅ Always stop loading after session check
  }, []);

  const userRole = Array.isArray(userProfile?.roles)
    ? userProfile.roles
    : userProfile?.roles
    ? [userProfile.roles]
    : [];

  const isAdmin = userRole.includes("ROLE_ADMIN");

  return { userProfile, isAdmin, userRole, loading, token };
};

export { useProfile };
