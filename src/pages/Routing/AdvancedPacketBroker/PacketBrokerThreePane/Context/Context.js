import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';
import { isEmpty } from 'lodash';
import { useSelector } from 'react-redux';
const AdvancedPacketBrokerContext = createContext();
export const AdvancedPacketBrokerProvider = ({ children }) => {
  const [draggedNodeData, setDraggedNodeData] = useState(null);
  const [selectedInterface, setSelectedInterface] = useState(null);
  const [allNodes, setAllNodes] = useState([]);
  const [allEdges, setAllEdges] = useState([]);
  const [selectedMap, setSelectedMap] = useState(null);
  const [droppedNode, setDroppedNode] = useState(null);
  const [deletenode, setDeleteNode] = useState(null);
  const [EditMap, setEditMap] = useState(null);
  const [MapId, setMapId] = useState(null);
  const [MapData, setMapData] = useState(null);
  const [mapCreateMap, setCreateMap] = useState(null);
  const [newMapData, setNewMapData] = useState({});
  const [editRuleData, setEditRuleData] = useState(null);
  const [deviceId, setDeviceId] = useState(process.env.REACT_APP_DEVICE_IP);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showMapConfig, setShowMapConfig] = useState(false);
  const [showRuleConfig, setShowRuleConfig] = useState(false);
  const [cardHeaderTab, setCardHeaderTab] = useState("1");
  const [selectedDevice, setSelectedDevice] = useState(process.env.REACT_APP_DEVICE_IP);
  const [collapseConfigPane, setCollapseConfigPane] = useState(false);
  const [collapseInterface, setCollapseInterface] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [Rulepopover, setRulepopover] = useState(false);
  const [removeInterfaceDuplicates, setRemoveInterfaceDuplicates] = useState(false);
  const contextValue = useMemo(() => ({
    MapId,
    setMapId,
    isAdmin,
    setIsAdmin,
    Rulepopover,
    setRulepopover,
    selectedDevice,
    setSelectedDevice,
    draggedNodeData,
    setDraggedNodeData,
    selectedInterface,
    setSelectedInterface,
    allNodes,
    setAllNodes,
    allEdges,
    setAllEdges,
    selectedMap,
    setSelectedMap,
    droppedNode,
    setDroppedNode,
    setEditMap,
    EditMap,
    deletenode,
    setDeleteNode,
    MapData,
    setMapData,
    deviceId,
    setDeviceId,
    mapCreateMap,
    setCreateMap,
    newMapData,
    setNewMapData,
    editRuleData,
    setEditRuleData,
    showMapConfig,
    setShowMapConfig,
    showRuleConfig,
    setShowRuleConfig,
    cardHeaderTab,
    setCardHeaderTab,
    collapseConfigPane,
    setCollapseConfigPane,
    collapseInterface,
    setCollapseInterface,
    isLoading,
    setIsLoading,
    removeInterfaceDuplicates,
    setRemoveInterfaceDuplicates,
  }), [MapId, isAdmin, selectedDevice, draggedNodeData, selectedInterface, allNodes, allEdges, selectedMap, droppedNode, EditMap, deletenode, MapData, deviceId, mapCreateMap, newMapData, editRuleData, showMapConfig, showRuleConfig, cardHeaderTab, collapseConfigPane, collapseInterface, isLoading, removeInterfaceDuplicates]);

  const { user } = useSelector((state) => ({
    user: state.Profile.user,
    success: state.Profile.success,
    error: state.Profile.error,
  }), (prev, next) => JSON.stringify(prev) === JSON.stringify(next));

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
  const { usersDataList } = useSelector((state) => ({
    usersDataList: state.Users.usersDataList,
  }), (prev, next) => JSON.stringify(prev) === JSON.stringify(next));

  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
  const sessionUsername = sessionstoragedata.username;
  const currentUser = usersDataList.find(
    (user) => user.username === sessionUsername
  );
  const Admin = currentUser && currentUser.roles.includes("ROLE_ADMIN");
 // const Admin = false
 useEffect(() => {
    setIsAdmin(Admin);
  }, [Admin]);
  return (
    <AdvancedPacketBrokerContext.Provider value={contextValue}>
      {children}
    </AdvancedPacketBrokerContext.Provider>
  );
};

export const useAdvancedPacketBroker = () => useContext(AdvancedPacketBrokerContext);