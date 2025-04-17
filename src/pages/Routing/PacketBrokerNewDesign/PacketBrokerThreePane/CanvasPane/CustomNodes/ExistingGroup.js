import React, { useCallback, memo, useState, useEffect, useRef } from "react";
import {
  Handle,
  Position,
  getIncomers,
  getOutgoers,
  useNodeId,
  useConnection,
  NodeToolbar,
} from "@xyflow/react";
import { Spinner } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { toast } from "react-toastify";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  UPDATE_MAP,
  DELETE_MAP,
  UPDATE_INGRESS_GROUP_CONFIG_DATA,
} from "../../../../../../helpers/url_helper";
import { getMapByDeviceIDData } from "../../../../../../store/actions";
import { ReactComponent as Blue } from "../../../../../../assets/images/packetbroker/blue.svg";
import "../../styles/rulePopover.css";
import {
  getGroupData,
  getIngressStatsData,
  getRule2actionData,
  getIngressConfigData,
} from "../../../../../../store/AdvancedPacketBroker/action";

function ExistingGroup({ data, isConnectable }) {
  const {
    events,
    setEvents,
    setEditMap,
    EditMap,
    deviceId,
    allNodes,
    allEdges,
    isAdmin,
    setCollapseConfigPane,
    setConfTab,
    collapseConfigPane,
    setConfigModal,
    MapNodeINandOut,
    selectedGroup,
    setSelectedGroup,
    setMapNodeINandOut,
  } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const nodeId = useNodeId();
  const [loading, setLoading] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const [isDeleted, setIsDeleted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [showEditIcon, setShowEditIcon] = useState(false);
  const [isDeleteDisabled, setIsDeleteDisabled] = useState(false);
  const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
  const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
  const incomerNode = incomers.map((incomer) => incomer.data.label).join(",");
  const outgoerNode = outgoers.map((outgoer) => outgoer.data.label).join(",");

  const prevIncomersRef = useRef();
  const prevOutgoersRef = useRef();

  useConnection((connection) => {
    if (connection.target === nodeId || connection.source === nodeId) {
      setShowEditIcon(true);
    }
  });

  const { pro_getacldata, pro_getinterfaceconfig, pro_getrule2actiondata } =
    useSelector((state) => ({
      pro_getgroupdata: state.AdvancedPP_reducer.pro_getgroupdata,
      pro_getinterfaceconfig: state.AdvancedPP_reducer.pro_getinterfaceconfig,
      pro_getrule2actiondata: state.AdvancedPP_reducer.pro_getrule2actiondata,
      pro_getacldata: state?.AdvancedPP_reducer?.pro_getacldata,
      pro_getingressstatsdata:
        state?.AdvancedPP_reducer?.pro_getingressstatsdata,
    }));

  useEffect(() => {
    if (deviceId) {
      dispatch(getGroupData({ deviceId: deviceId }));
      dispatch(getRule2actionData({ deviceId: deviceId }));
      dispatch(getIngressConfigData({ deviceId: deviceId }));
      dispatch(getIngressStatsData({ deviceId: deviceId }));
    }
  }, [dispatch, deviceId]);

  const findRuleList = (groupid) => {
    return pro_getacldata["aclGroups"] !== undefined &&
      pro_getacldata["aclGroups"]["group_" + groupid] !== undefined &&
      pro_getacldata["aclGroups"]["group_" + groupid]["rules"] !== undefined
      ? pro_getacldata["aclGroups"]["group_" + groupid]["rules"].length
      : {};
  };
  const interfaceParams =
    !Array.isArray(pro_getinterfaceconfig) &&
    Object.keys(pro_getinterfaceconfig["Interface Id"]).length !== 0
      ? pro_getinterfaceconfig["Interface Id"]
      : { "Interface Id": {} };

  const inputData =
    !Array.isArray(pro_getrule2actiondata.Id) &&
    pro_getrule2actiondata.Id !== undefined &&
    pro_getrule2actiondata.Id !== null &&
    Object.keys(pro_getrule2actiondata).length > 0
      ? pro_getrule2actiondata
      : {};

  const result = {};

  // Step 1: Process each ID to create result object
  if (Object.keys(inputData).length > 0) {
    Object.keys(inputData.Id || {}).forEach((id) => {
      const rules = inputData.Id[id]["Ingress Config"]["Rule To Action"];

      Object.keys(rules).forEach((group) => {
        const to = rules[group];

        if (result[id]) {
          result[id].from += `,${id}`;
        } else {
          result[id] = {
            from: id,
            to: to,
            group: group,
          };
        }
      });
    });
  }

  // Step 2: Dynamically merge entries with the same "to" and "group" values
  const mergedEntries = {};
  let mapCounter = 1;

  if (Object.keys(pro_getrule2actiondata).length > 0) {
    Object.keys(result).forEach((id) => {
      const { to, group } = result[id];

      const key = `${to}-${group}`;
      if (mergedEntries[key]) {
        mergedEntries[key].from += `,${id}`;
      } else {
        mergedEntries[key] = {
          from: id,
          to: to,
          group: group,
        };
      }
    });
  }

  const filteredIngressEgress = {};
  Object.keys(mergedEntries).forEach((key, index) => {
    filteredIngressEgress[`group${index + 1}`] = mergedEntries[key];
  });
  const groupList = !Array.isArray(result) ? result : {};
  const transformToNewNodes = (groupList) => {
    const newNodes = [];
    let xPosition = 0;
    let yPosition = 0;
    Object.keys(groupList).forEach((groupKey) => {
      const group = groupList[groupKey]["group"];
      const groupName = group;
      const rules = group.rules;
      // Create a new node for each group
      const newNode = {
        id: `f${Math.floor(Math.random() * 10000)}`,
        type: "existingFilter",
        position: {
          x: xPosition,
          y: yPosition,
        },
        data: {
          label: "Group " + groupName,
          mapData: {
            id: `group/${Math.floor(Math.random() * 10000)}`,
            arangoId: `group/${Math.floor(Math.random() * 10000)}`,
            deviceId: deviceId,
            "Group ID": groupName,
            from: groupList[groupKey]["from"],
            to: String("Action" + groupList[groupKey]["to"]),
            ruleIdList: findRuleList(groupName),
          },
          modeofcreation: "Group",
        },
        selected: false,
        deletable: false,
        selectable: true,
        draggable: false,
        connectable: true,
        targetPosition: "left",
        sourcePosition: "right",
        measured: {
          width: 86,
          height: 101,
        },
        style: {
          zIndex: 1,
        },
      };

      // Add the node to the array
      newNodes.push(newNode);

      // Update positions for next node
      yPosition += 220; // Increment y-position for the next group
    });

    return newNodes;
  };

  // Transform the data
  const transformedNodes = transformToNewNodes(groupList);

  const transformedData = transformedNodes.map((item) => ({
    id: `759${Math.floor(Math.random() * 1000)}`, // generating a unique id, can be adjusted as needed
    arangoId: item.data.mapData.arangoId,
    deviceId: item.data.mapData.deviceId,
    mapId: `group/${Math.floor(Math.random() * 1000)}`, // mapId generation can be customized
    from: item.data.mapData.from,
    to: item.data.mapData.to,
    pushVlan: null,
    description: null,
    isCLI: true,
    ruleIdList: [item.data.mapData["Group ID"]], // group ID as ruleIdList
  }));

  const currentMap = transformedData.find(
    (map) => map.mapId === data.mapData.mapId
  );

  const [ExistingFromNode, setExistingFromNode] = useState(currentMap?.from);
  const [ExistingToNode, setExistingToNode] = useState(currentMap?.to);

  useEffect(() => {
    if (
      JSON.stringify(incomers) !== JSON.stringify(prevIncomersRef.current) ||
      JSON.stringify(outgoers) !== JSON.stringify(prevOutgoersRef.current)
    ) {
      setMapNodeINandOut((prevState) => {
        const newState = { ...prevState };
        if (newState[data.label]) {
          newState[data.label] = {
            incomers: [
              ...new Set([...incomers.map((incomer) => incomer.data.label)]),
            ],
            outgoers: [
              ...new Set([...outgoers.map((outgoer) => outgoer.data.label)]),
            ],
          };
        } else {
          newState[data.label] = {
            incomers: incomers.map((incomer) => incomer.data.label),
            outgoers: outgoers.map((outgoer) => outgoer.data.label),
          };
        }
        return newState;
      });

      prevIncomersRef.current = incomers;
      prevOutgoersRef.current = outgoers;
      setShowEditIcon(true);
    }
  }, [data.label, incomers, outgoers, setMapNodeINandOut]);

  const HandleSelectNode = useCallback(
    (event) => {
      event.stopPropagation();
      setEditMap(data?.mapData);
    },
    [data, setEditMap]
  );

  const handleEditClick = useCallback(
    (event) => {
      event.stopPropagation();
      setEditMap(data?.mapData);
      setConfTab("GroupConfig");
      setSelectedGroup(() => incomerNode.replace("IG", "group_"));
      setConfigModal(true);
    },
    [data, setEditMap, setConfigModal]
  );

  const handleStats = useCallback(
    (event) => {
      setCollapseConfigPane(!collapseConfigPane);
      setEditMap(data?.mapData);
      setConfTab("Statistics");
      setConfigModal(true);
      event.stopPropagation();
    },
    [setConfTab, setCollapseConfigPane]
  );

  const handleUpdateFilter = useCallback(async () => {
    if (incomerNode && outgoerNode && isAdmin) {
      const createMapDragDrop = {
        deviceId: deviceId,
        from: incomerNode,
        to: outgoerNode,
        mapId: data?.mapData?.mapId,
        description: data?.mapData?.description || "",
        isUpdate: true,
      };
      const apiUrl = UPDATE_MAP;
      try {
        setLoading(true);

        const response = await axios.post(apiUrl, createMapDragDrop);
        if (response.statusCode === 200) {
          setLoading(false);
          toast.success(`Group ${data?.mapData?.mapId} updated successfully`, {
            autoClose: 3000,
          });
          dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
          setShowEditIcon(false);
        } else {
          setLoading(false);
          const errorMessage = JSON.parse(response.message).errval;
          toast.error(
            `Failed to update group ${data?.mapData?.mapId}: ${errorMessage}`,
            { autoClose: 3000 }
          );
        }
      } catch (error) {
        setLoading(false);
        toast.error(
          `Failed to update group ${data?.mapData?.mapId} ${error.message}`,
          { autoClose: 3000 }
        );
      }
    }
  }, [nodeId, allNodes, allEdges, dispatch, deviceId]);

  useEffect(() => {
    if (events === "click") {
      setEvents("");
      if (incomerNode !== ExistingFromNode || outgoerNode !== ExistingToNode) {
        handleUpdateFilter();
      }
    }
  }, [incomerNode, ExistingFromNode, outgoerNode, ExistingToNode]);

  const handleDeleteFilter = async (event) => {
    let ingressId = data?.mapData?.from.replace("group_", "IG");
    let list =
      pro_getrule2actiondata.Id[ingressId]?.["Ingress Config"]?.[
        "Rule To Action"
      ];
    let updatedListAction = {};
    if (list) {
      updatedListAction = Object.keys(list).reduce((acc, key) => {
        acc[key] = 0;
        return acc;
      }, {});
    }
    const payload = {
      deviceId: deviceId,
      isUpdate: true,
      "Ingress Id": {
        [ingressId]: {
          "Ingress Config": {
            "Rule To Action": updatedListAction,
          },
        },
      },
    };

    try {
      const response = await axios.post(
        UPDATE_INGRESS_GROUP_CONFIG_DATA,
        payload
      );
      if (response?.status === 200) {
        toast.success(
          response?.data?.message || "Configuration updated successfully"
        );
        dispatch(getRule2actionData({ deviceId: deviceId }));

        dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
      } else {
        toast.error(
          response?.data?.message || "Failed to update configuration"
        );
      }
    } catch (error) {
      toast.error("An error occurred while updating configuration");
    }
  };

  useEffect(() => {
    if (data?.mapData?.mapId === EditMap?.mapId) {
      setPopoverOpen(true);
    } else {
      setPopoverOpen(false);
    }
  }, [data?.mapData?.mapId, EditMap?.mapId]);

  return (
    <>
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
      />
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
      />
      <div>
        <div
          className="col text-center align-items-center justify-content-center tp40"
          id={`Popover-${nodeId}`}
          onClick={HandleSelectNode}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          {loading && <Spinner size="sm" color="primary" />}

          <Blue className="filterImagesvg" />

          {isAdmin && (
            <nav className="nav editfilterconfig">
              <ul className="nav__menu">
                <li className="nav__menu-item ">
                  <a>
                    <i className="ri-more-2-fill optionIcon"></i>
                  </a>
                  <ul className="nav__submenu">
                    <li
                      className="nav__submenu-item "
                      onClick={handleEditClick}
                    >
                      <a>
                        <i className="ri-pencil-fill"></i> Edit
                      </a>
                    </li>
                    {/* <li className="nav__submenu-item ">
                      <a>
                        <i className="ri-pencil-fill"></i> Action
                      </a>
                    </li> */}
                    <li className="nav__submenu-item " onClick={handleStats}>
                      <a>
                        <i className="ri-line-chart-fill"></i> Stats
                      </a>
                    </li>
                    <li
                      className={`nav__submenu-item ${
                        isDeleteDisabled ? "disabled" : ""
                      }`}
                      onClick={handleDeleteFilter}
                    >
                      <a>
                        <i className="ri-delete-bin-5-fill"></i> Delete
                      </a>
                    </li>
                  </ul>
                </li>
              </ul>
            </nav>
          )}
        </div>

        {showTooltip && (
          <div
            style={{
              position: "absolute",
              zIndex: 5,
              backgroundColor: "#dfdbdb",
              borderRadius: "0.5rem",
              padding: "0.5rem",
              left: "-50%",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              width: "max-content",
              maxWidth: "400px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-10px",
                left: "50%",
                marginLeft: "-10px",
                borderWidth: "0 10px 10px",
                borderStyle: "solid",
                borderColor: "transparent transparent #d5cece",
              }}
            ></div>
            <div>
              {Object.entries(data.mapData)
                .filter(
                  ([key]) =>
                    ![
                      "id",
                      "arangoId",
                      "deviceId",
                      "isCLI",
                      "pushVlan",
                    ].includes(key)
                )
                .map(([key, value]) => (
                  <div
                    key={key}
                    style={{
                      marginBottom: "0.5rem",
                      fontSize: "0.9rem",
                      wordBreak: "break-all",
                    }}
                  >
                    <strong>{key}:</strong> {JSON.stringify(value)}
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
      {!showTooltip && (
        <NodeToolbar isVisible={true} position={Position.Bottom} offset={0}>
          <strong>
            <span htmlFor="text" style={{ fontSize: "0.9em" }}>
              {data.label}
            </span>
          </strong>
        </NodeToolbar>
      )}
    </>
  );
}

export default memo(ExistingGroup);
