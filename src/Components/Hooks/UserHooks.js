import { useEffect, useState } from "react";
import { getLoggedinUser } from "../../helpers/api_helper";

const useProfile = () => {
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const session = getLoggedinUser();
    if (session) {
      setUserProfile(session);
      setToken(session.token || null);
      setLoading(false);
    } else {
      setUserProfile(null);
      setToken(null);
      setLoading(true);
    }
  }, []);

  const userRole = userProfile?.roles || [];
  const isAdmin = userRole.includes("ROLE_ADMIN");

  return { userProfile, isAdmin, userRole, loading, token };
};

export { useProfile };
