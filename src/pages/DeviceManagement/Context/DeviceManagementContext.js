import React, { createContext, useState, useContext, useEffect, useMemo, useCallback } from 'react';
import { isEmpty } from 'lodash';
import { useSelector, shallowEqual } from 'react-redux';
const DeviceManagementContext = createContext();

export const DeviceManagementProvider = ({ children }) => {
  const [devices, setDevices] = useState([]);
  const [hostname, setHostname] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const memoizedUserSelector = useCallback((state) => ({
    user: state.Profile.user,
    success: state.Profile.success,
    error: state.Profile.error,
  }), []);

  const { user } = useSelector(memoizedUserSelector, shallowEqual);

  const memoizedUsersDataListSelector = useCallback((state) => ({
    usersDataList: state.Users.usersDataList,
  }), []);

  const { usersDataList } = useSelector(memoizedUsersDataListSelector, shallowEqual);

  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
  const sessionUsername = sessionstoragedata?.username;

  const currentUser = useMemo(() => usersDataList.find(
    (user) => user.username === sessionUsername
  ), [usersDataList, sessionUsername]);
console.log('currentUser', currentUser);
  useEffect(() => {
    if (sessionStorage.getItem("authUser")) {
      const obj = JSON.parse(sessionStorage.getItem("authUser"));
      if (!isEmpty(user)) {
        obj.data.username = user.username;
        sessionStorage.removeItem("authUser");
        sessionStorage.setItem("authUser", JSON.stringify(obj));
      }
    }
  }, [user]);
  const Admin = currentUser && currentUser.roles.includes("ROLE_ADMIN");

  useEffect(() => {
    setIsAdmin(Admin);
  }, [Admin]);

  const contextValue = useMemo(() => ({
    devices,
    setDevices,
    hostname,
    setHostname,
    currentUser,
    isAdmin
  }), [
    devices,
    setDevices,
    hostname,
    setHostname,
    currentUser,
    isAdmin
  ]);

  return (
    <DeviceManagementContext.Provider value={contextValue}>
      {children}
    </DeviceManagementContext.Provider>
  );
};

export const useDeviceManagement = () => useContext(DeviceManagementContext); 