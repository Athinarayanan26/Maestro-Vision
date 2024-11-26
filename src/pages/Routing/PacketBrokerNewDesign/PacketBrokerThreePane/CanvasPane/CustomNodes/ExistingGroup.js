import React, { useCallback, memo, useState, useEffect, useRef } from "react";
import { Handle, Position, getIncomers, getOutgoers, useNodeId, useConnection , NodeToolbar } from "@xyflow/react";
import { Spinner } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { toast } from 'react-toastify';
import axios from "axios";
import { useDispatch, useSelector } from 'react-redux';
import { UPDATE_MAP, DELETE_MAP } from "../../../../../../helpers/url_helper";
import { getOverviewData } from "../../../../../../store/actions";
import { getMapByDeviceIDData } from "../../../../../../store/actions";
import { ReactComponent as Blue } from '../../../../../../assets/images/packetbroker/blue.svg';
import '../../styles/rulePopover.css';

function ExistingGroup({ data, isConnectable }) {
  const mapList = [
    {
        "id": "f3205",
        "type": "existingFilter",
        "position": {
            "x": 0,
            "y": 0
        },
        "data": {
            "label": "Group 9",
            "mapData": {
                "id": "map/2286",
                "arangoId": "map/3333",
                "deviceId": "10.200.10.190",
                "mapId": "group_9",
                "from": "IG48, IG49",
                "pushVlan": null,
                "description": "",
                "isCLI": false,
                "ruleIdList": [
                    "2"
                ]
            },
            "modeofcreation": "Map"
        },
        "selected": false,
        "deletable": false,
        "selectable": true,
        "draggable": false,
        "connectable": true,
        "targetPosition": "left",
        "sourcePosition": "right",
        "measured": {
            "width": 86,
            "height": 101
        },
        "style": {
            "zIndex": 1
        }
    },
    {
        "id": "f7787",
        "type": "existingFilter",
        "position": {
            "x": 0,
            "y": 220
        },
        "data": {
            "label": "Group 8",
            "mapData": {
                "id": "map/438",
                "arangoId": "map/1273",
                "deviceId": "10.200.10.190",
                "mapId": "group_8",
                "from": "",
                "pushVlan": null,
                "description": "",
                "isCLI": false,
                "ruleIdList": []
            },
            "modeofcreation": "Map"
        },
        "selected": false,
        "deletable": false,
        "selectable": true,
        "draggable": false,
        "connectable": true,
        "targetPosition": "left",
        "sourcePosition": "right",
        "measured": {
            "width": 86,
            "height": 101
        },
        "style": {
            "zIndex": 1
        }
    },
    {
        "id": "f9290",
        "type": "existingFilter",
        "position": {
            "x": 0,
            "y": 440
        },
        "data": {
            "label": "Group 39",
            "mapData": {
                "id": "map/3489",
                "arangoId": "map/4248",
                "deviceId": "10.200.10.190",
                "mapId": "group_39",
                "from": "",
                "pushVlan": null,
                "description": "",
                "isCLI": false,
                "ruleIdList": []
            },
            "modeofcreation": "Map"
        },
        "selected": false,
        "deletable": false,
        "selectable": true,
        "draggable": false,
        "connectable": true,
        "targetPosition": "left",
        "sourcePosition": "right",
        "measured": {
            "width": 86,
            "height": 101
        },
        "style": {
            "zIndex": 1
        }
    },
    {
        "id": "f3474",
        "type": "existingFilter",
        "position": {
            "x": 0,
            "y": 660
        },
        "data": {
            "label": "Group 5",
            "mapData": {
                "id": "map/3422",
                "arangoId": "map/5156",
                "deviceId": "10.200.10.190",
                "mapId": "group_5",
                "from": "",
                "pushVlan": null,
                "description": "",
                "isCLI": false,
                "ruleIdList": []
            },
            "modeofcreation": "Map"
        },
        "selected": false,
        "deletable": false,
        "selectable": true,
        "draggable": false,
        "connectable": true,
        "targetPosition": "left",
        "sourcePosition": "right",
        "measured": {
            "width": 86,
            "height": 101
        },
        "style": {
            "zIndex": 1
        }
    },
    {
        "id": "f3862",
        "type": "existingFilter",
        "position": {
            "x": 0,
            "y": 880
        },
        "data": {
            "label": "Group 4",
            "mapData": {
                "id": "map/1119",
                "arangoId": "map/7764",
                "deviceId": "10.200.10.190",
                "mapId": "group_4",
                "from": "",
                "pushVlan": null,
                "description": "",
                "isCLI": false,
                "ruleIdList": []
            },
            "modeofcreation": "Map"
        },
        "selected": false,
        "deletable": false,
        "selectable": true,
        "draggable": false,
        "connectable": true,
        "targetPosition": "left",
        "sourcePosition": "right",
        "measured": {
            "width": 86,
            "height": 101
        },
        "style": {
            "zIndex": 1
        }
    }
]
  const currentMap = mapList.find(map => map.mapId === data.mapData.mapId);
  
  const { events,setEvents,setEditMap, EditMap, deviceId, allNodes, allEdges, isAdmin, setCollapseConfigPane, setConfTab, collapseConfigPane, setConfigModal, MapNodeINandOut, setMapNodeINandOut , currentPage , setCurrentPage , totalPages , setTotalPages , itemsPerPage } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const nodeId = useNodeId();
  const [loading, setLoading] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [ExistingFromNode, setExistingFromNode] = useState(currentMap?.from);
  const [ExistingToNode, setExistingToNode] = useState(currentMap?.to);
  const [isDeleted, setIsDeleted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [showEditIcon, setShowEditIcon] = useState(false);
  const [isDeleteDisabled, setIsDeleteDisabled] = useState(false);
  const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
  const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
  const incomerNode = incomers.map((incomer) => incomer.data.label).join(',');
  const outgoerNode = outgoers.map((outgoer) => outgoer.data.label).join(',');

  const prevIncomersRef = useRef();
  const prevOutgoersRef = useRef();

  useConnection((connection) => {
    if (connection.target === nodeId || connection.source === nodeId) {
      setShowEditIcon(true);
    }
  });

  useEffect(() => {
    if (
      JSON.stringify(incomers) !== JSON.stringify(prevIncomersRef.current) ||
      JSON.stringify(outgoers) !== JSON.stringify(prevOutgoersRef.current)
    ) {
      setMapNodeINandOut(prevState => {
        const newState = { ...prevState };
        if (newState[data.label]) {
          newState[data.label] = {
            incomers: [...new Set([...incomers.map(incomer => incomer.data.label)])],
            outgoers: [...new Set([...outgoers.map(outgoer => outgoer.data.label)])]
          };
        } else {
          newState[data.label] = {
            incomers: incomers.map(incomer => incomer.data.label),
            outgoers: outgoers.map(outgoer => outgoer.data.label)
          };
        }
        return newState;
      });

      prevIncomersRef.current = incomers;
      prevOutgoersRef.current = outgoers;
      setShowEditIcon(true);
    }
  }, [data.label, incomers, outgoers, setMapNodeINandOut]);

  const HandleSelectNode = useCallback((event) => {
    event.stopPropagation();
    setEditMap(data?.mapData);
  }, [data, setEditMap]);

  const handleEditClick = useCallback((event) => {
    event.stopPropagation();
    setEditMap(data?.mapData);
    setConfTab('MapConf');
    setConfigModal(true);
  }, [data, setEditMap, setConfigModal]);

  const handleStats = useCallback((event) => {
    setCollapseConfigPane(!collapseConfigPane)
    setEditMap(data?.mapData);
    setConfTab('Statistics');
    setConfigModal(true);
    event.stopPropagation();
  }, [setConfTab, setCollapseConfigPane]);

  const handleUpdateFilter = useCallback(async () => {
    if (incomerNode && outgoerNode && isAdmin) {
      const createMapDragDrop = {
        deviceId: deviceId,
        from: incomerNode,
        to: outgoerNode,
        mapId: data?.mapData?.mapId,
        description: data?.mapData?.description || '',
        isUpdate: true
      };
      const apiUrl = UPDATE_MAP;
      try {
        setLoading(true);

        const response = await axios.post(apiUrl, createMapDragDrop);
        if (response.statusCode === 200) {
          setLoading(false);
          toast.success(`Map ${data?.mapData?.mapId} updated successfully`, { autoClose: 3000 });
          dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
          setShowEditIcon(false);
        } else {
          setLoading(false);
          const errorMessage = JSON.parse(response.message).errval;
          toast.error(`Failed to update map ${data?.mapData?.mapId}: ${errorMessage}`, { autoClose: 3000 });
        }
      } catch (error) {
        setLoading(false);
        toast.error(`Failed to update map ${data?.mapData?.mapId} ${error.message}`, { autoClose: 3000 });
      }
    }
  }, [nodeId, allNodes, allEdges, dispatch, deviceId]);


  useEffect(() => {

    if(events === 'click'){
      setEvents('');
      if (incomerNode !== ExistingFromNode || outgoerNode !== ExistingToNode) {
    
        handleUpdateFilter();
      }
    }
  }, [incomerNode,ExistingFromNode,outgoerNode,ExistingToNode]);

  const handleDeleteFilter = useCallback(async (event) => {
    const requestBody = {
      mapId: data?.mapData?.mapId,
      deviceId: deviceId
    };

    try {
      setLoading(true);
      const response = await axios.delete(
        DELETE_MAP,
        {
          data: requestBody,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      
      if (response?.statusCode === 200) {
        setLoading(false);
        setIsDeleted(true); 
        setIsDeleteDisabled(true);
        toast.success(`Map ${data?.mapData?.mapId} deletion successful`, { toastId: 'deleteSuccess', pauseOnFocusLoss: false  , autoClose: 3000 });
        dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
      } else {
        setLoading(false);
        toast.error(`Map ${data?.mapData?.mapId} deletion failed: ${response.message}`, { toastId: 'deleteError', pauseOnFocusLoss: false  , autoClose: 3000 });
      }
    } catch (error) {
      setLoading(false);
      toast.error(`Map ${data?.mapData?.mapId} deletion failed: ${error.message}`, { toastId: 'deleteError', pauseOnFocusLoss: false  , autoClose: 3000 });
    }
  }, [data, deviceId, dispatch]);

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

        <div className="col text-center align-items-center justify-content-center tp40" id={`Popover-${nodeId}`}
          onClick={HandleSelectNode}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}>
          {loading && <Spinner size="sm" color="primary" />}

          <Blue className="filterImagesvg" />
         
          {isAdmin && (
          <nav className="nav editfilterconfig">
            <ul className="nav__menu">
              <li className="nav__menu-item ">
                <a><i className="ri-more-2-fill optionIcon"></i></a>
                <ul className="nav__submenu">
                  <li className="nav__submenu-item " onClick={handleEditClick}>
                    <a><i className="ri-pencil-fill"></i> Edit</a>
                  </li>
                  <li className="nav__submenu-item " onClick={handleStats}>
                    <a><i className="ri-line-chart-fill"></i> Stats</a>
                  </li>
                  {/* <li className={`nav__submenu-item ${isDeleteDisabled ? 'disabled' : ''}`} onClick={isDeleteDisabled ? null : handleDeleteFilter}>
                    <a><i className="ri-delete-bin-5-fill"></i> Delete</a>
                  </li> */}
                </ul>
              </li>
            </ul>
          </nav>
        )}
        </div>

        {showTooltip && (
          <div style={{
            position: 'absolute',
            zIndex: 9999,
            backgroundColor: '#dfdbdb',
            borderRadius: '0.5rem',
            padding: '0.5rem',
            left: '-50%',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            width: 'max-content',
            maxWidth: '400px'  
          }}>
            <div style={{
              position: 'absolute',
              top: '-10px',
              left: '50%',
              marginLeft: '-10px',
              borderWidth: '0 10px 10px',
              borderStyle: 'solid',
              borderColor: 'transparent transparent #d5cece'
            }}></div>
            <div>
              {Object.entries(data.mapData)
                .filter(([key]) => !['id', 'arangoId', 'deviceId', 'isCLI', 'pushVlan'].includes(key))
                .map(([key, value]) => (
                  <div key={key} style={{
                    marginBottom: '0.5rem',
                    fontSize: '0.9rem',
                    wordBreak: 'break-all' 
                  }}>
                    <strong>{key}:</strong> {JSON.stringify(value)}
                  </div>
                ))
              }
            </div>
          </div>
        )}
      </div>
      {!showTooltip && (
        <NodeToolbar
          isVisible={true}
          position={Position.Bottom}
          offset={0}
        >
          <strong><span htmlFor="text" style={{ fontSize: '0.9em' }}>{data.label}</span></strong>
        </NodeToolbar>
      )}
    </>
  );
}

export default memo(ExistingGroup);