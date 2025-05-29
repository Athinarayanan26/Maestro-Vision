import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { isEmpty } from "lodash";
import { useSelector, shallowEqual } from "react-redux";

const AdvancedPacketBrokerContext = createContext();

export const AdvancedPacketBrokerProvider = ({ children }) => {
  const [events, setEvents] = useState("");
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
  const [deviceId, setDeviceId] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showMapConfig, setShowMapConfig] = useState(false);
  const [showRuleConfig, setShowRuleConfig] = useState(false);
  const [showStatsConfig, setShowStatsConfig] = useState(false);
  const [ConfTab, setConfTab] = useState("MapConf");
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);
  const [cardHeaderTab, setCardHeaderTab] = useState("1");
  const [collapseConfigPane, setCollapseConfigPane] = useState(false);
  const [collapseInterface, setCollapseInterface] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [Rulepopover, setRulepopover] = useState(false);
  const [removeInterfaceDuplicates, setRemoveInterfaceDuplicates] =
    useState(false);
  const [MapIdList, setMapIdList] = useState([]);
  const [RuleIdList, setRuleIdList] = useState([]);
  const [Mapselected, setMapselected] = useState(null);
  const [RuleSelected, setRuleSelected] = useState(null);
  const [ConfigModal, setConfigModal] = useState(false);
  const [SearchedMapData, setSearchedMapData] = useState([]);
  const [globalSearchModal, setglobalSearchModal] = useState(false);
  const [selectedDeviceOSVersion, setSelectedDeviceOSVersion] = useState(null);
  const [editGroupData, setEditGroupData] = useState(null);
  const [MapNodeINandOut, setMapNodeINandOut] = useState({});
  const [NewMapNodeINandOut, setNewMapNodeINandOut] = useState({});
  const [IndexTab, setIndexTab] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [deviceSearchTerm, setDeviceSearchTerm] = useState("");
  const [expandedDevices, setExpandedDevices] = useState({});
  const itemsPerPage = 20;
  const mapList = useSelector(
    (state) => state.PacketProker_reducer?.mapList || [],
    shallowEqual
  );
  const ruleList = useSelector(
    (state) => state.PacketProker_reducer?.ruleList || [],
    shallowEqual
  );
  const ExistingMapIds = useMemo(
    () => mapList.map((map) => map?.mapId),
    [mapList]
  );
  const ExistingRuleIds = useMemo(
    () => ruleList.map((rule) => rule?.ruleId),
    [ruleList]
  );
  const { mapCount, fromCount, toCount } = useMemo(() => {
    if (!selectedDevice) {
      return { mapCount: 0, fromCount: 0, toCount: 0 };
    }
    const mapCount = mapList?.length || 0;
    const fromCount =
      mapList?.reduce(
        (acc, map) => acc + (map.from ? map.from.split(",").length : 0),
        0
      ) || 0;
    const toCount =
      mapList?.reduce(
        (acc, map) => acc + (map.to ? map.to.split(",").length : 0),
        0
      ) || 0;
    return { mapCount, fromCount, toCount };
  }, [mapList, selectedDevice]);
  const contextValue = useMemo(
    () => ({
      events,
      setEvents,
      MapId,
      setMapId,
      isAdmin,
      setIsAdmin,
      Rulepopover,
      setRulepopover,
      selectedDevice,
      setSelectedDevice,
      selectedGroup,
      setSelectedGroup,
      setSelectedAction,
      selectedAction,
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
      MapIdList,
      setMapIdList,
      Mapselected,
      setMapselected,
      RuleSelected,
      setRuleSelected,
      showStatsConfig,
      setShowStatsConfig,
      RuleIdList,
      setRuleIdList,
      ConfTab,
      setConfTab,
      IndexTab,
      setIndexTab,
      ConfigModal,
      setConfigModal,
      SearchedMapData,
      setSearchedMapData,
      globalSearchModal,
      setglobalSearchModal,
      selectedDeviceOSVersion,
      setSelectedDeviceOSVersion,
      editGroupData,
      setEditGroupData,
      mapCount,
      fromCount,
      toCount,
      MapNodeINandOut,
      setMapNodeINandOut,
      NewMapNodeINandOut,
      setNewMapNodeINandOut,
      currentPage,
      setCurrentPage,
      totalPages,
      setTotalPages,
      itemsPerPage,
      expandedDevices,
      setExpandedDevices,
      searchTerm,
      setSearchTerm,
      deviceSearchTerm,
      setDeviceSearchTerm,
    }),
    [
      MapId,
      isAdmin,
      selectedDevice,
      selectedGroup,
      draggedNodeData,
      selectedInterface,
      allNodes,
      allEdges,
      selectedMap,
      droppedNode,
      EditMap,
      deletenode,
      MapData,
      deviceId,
      mapCreateMap,
      newMapData,
      editRuleData,
      showMapConfig,
      showRuleConfig,
      cardHeaderTab,
      collapseConfigPane,
      collapseInterface,
      isLoading,
      removeInterfaceDuplicates,
      MapIdList,
      Mapselected,
      RuleSelected,
      showStatsConfig,
      RuleIdList,
      ConfTab,
      IndexTab,
      ConfigModal,
      SearchedMapData,
      globalSearchModal,
      selectedDeviceOSVersion,
      editGroupData,
      fromCount,
      toCount,
      MapNodeINandOut,
      NewMapNodeINandOut,
      events,
      mapCount,
      fromCount,
      toCount,
      currentPage,
      totalPages,
      itemsPerPage,
      expandedDevices,
      searchTerm,
      deviceSearchTerm,
    ]
  );

  const memoizedUserSelector = useCallback(
    (state) => ({
      user: state.Profile.user,
      success: state.Profile.success,
      error: state.Profile.error,
    }),
    []
  );

  const { user } = useSelector(memoizedUserSelector, shallowEqual);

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

  const memoizedUsersDataListSelector = useCallback(
    (state) => ({
      usersDataList: state.Users.usersDataList,
    }),
    []
  );

  const { usersDataList } = useSelector(
    memoizedUsersDataListSelector,
    shallowEqual
  );

  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
  const sessionUsername = sessionstoragedata?.username;
  const currentUser = useMemo(
    () => usersDataList.find((user) => user.username === sessionUsername),
    [usersDataList, sessionUsername]
  );
  const Admin = currentUser && currentUser.roles.includes("ROLE_ADMIN");

  useEffect(() => {
    setIsAdmin(Admin);
    setMapIdList(ExistingMapIds);
    setRuleIdList(ExistingRuleIds);
  }, [Admin, ExistingMapIds, ExistingRuleIds]);

  return (
    <AdvancedPacketBrokerContext.Provider value={contextValue}>
      {children}
    </AdvancedPacketBrokerContext.Provider>
  );
};

export const useAdvancedPacketBroker = () =>
  useContext(AdvancedPacketBrokerContext);
