import React, { useCallback, memo, useState, useEffect, useRef } from "react";
import { Handle, Position, useNodeId, getIncomers, getOutgoers, NodeToolbar } from "@xyflow/react";
import { Button, Input, FormFeedback, Spinner } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { getMapByDeviceIDData , getOverviewData} from "../../../../../../store/actions";
import { CREATE_MAP } from "../../../../../../helpers/url_helper";
import axios from 'axios';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import '../../styles/reactflow.css';

function NewGroup({ data, isConnectable }) {
  const { setEditMap, EditMap, allNodes,setAllNodes, allEdges, setDeleteNode, deviceId, isAdmin, setNewMapNodeINandOut } = useAdvancedPacketBroker();
  const mapList = useSelector((state) => state.PacketProker_reducer?.mapList);
  const MapIds = mapList?.map((map) => map?.mapId);
  const dispatch = useDispatch();
  const [mapIdInput, setMapIdInput] = useState('');
  const [isDuplicateId, setIsDuplicateId] = useState(false);
  const [hasConnections, setHasConnections] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleEditClick = useCallback((event) => {
    event.stopPropagation();
    setEditMap(data?.mapData);
  }, [data, setEditMap]);
  const nodeId = useNodeId();
  const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
  const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
  const prevIncomersRef = useRef();
  const prevOutgoersRef = useRef();
  useEffect(() => {
    if (
      JSON.stringify(incomers) !== JSON.stringify(prevIncomersRef.current) ||
      JSON.stringify(outgoers) !== JSON.stringify(prevOutgoersRef.current)
    ) {
      setNewMapNodeINandOut(prevState => {
        const newState = { ...prevState };
        if (newState[nodeId]) {
          newState[nodeId] = {
            id: nodeId,
            incomers: [...new Set([...incomers.map(incomer => incomer.data.label)])],
            outgoers: [...new Set([...outgoers.map(outgoer => outgoer.data.label)])]
          };
        } else {
          newState[nodeId] = {
            id: nodeId,
            incomers: incomers.map(incomer => incomer.data.label),
            outgoers: outgoers.map(outgoer => outgoer.data.label)
          };
        }
        return newState;
      });

      prevIncomersRef.current = incomers;
      prevOutgoersRef.current = outgoers;
    }
  }, [nodeId, incomers, outgoers, setNewMapNodeINandOut]);

  useEffect(() => {
    const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
    const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
    setHasConnections(incomers.length > 0 && outgoers.length > 0);
  //   setAllNodes([
  //     {
  //         "id": "f55",
  //         "type": "existingFilter",
  //         "position": {
  //             "x": 470,
  //             "y": 0
  //         },
  //         "data": {
  //             "label": "25",
  //             "mapData": {
  //                 "id": "2320",
  //                 "arangoId": "map/2320",
  //                 "deviceId": "10.200.10.131",
  //                 "mapId": "25",
  //                 "from": "Ethernet0",
  //                 "to": "Ethernet8",
  //                 "pushVlan": null,
  //                 "description": "",
  //                 "isCLI": false,
  //                 "ruleIdList": [
  //                     "2",
  //                     "1"
  //                 ]
  //             },
  //             "modeofcreation": "Map"
  //         },
  //         "selected": false,
  //         "deletable": false,
  //         "selectable": true,
  //         "draggable": false,
  //         "connectable": true,
  //         "targetPosition": "left",
  //         "sourcePosition": "right",
  //         "measured": {
  //             "width": 86,
  //             "height": 101
  //         }
  //     }
  // ])
  }, [nodeId, allNodes, allEdges]);

  const handleCreateFilter = useCallback(async (event) => {
    event.stopPropagation();
    if (!Number.isInteger(parseInt(mapIdInput))) {
      toast.error("Action ID must be an integer.", {
        position: toast.POSITION.TOP_RIGHT,
        autoClose: 3000,
        toastId: "createMapError",
      });
      return;
    }
    if (isDuplicateId) {
      toast.error("Action ID already exists.", {
        position: toast.POSITION.TOP_RIGHT,
        autoClose: 3000,
        toastId: "createMapError",
      });
      return;
    }
    const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
    const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
    const incomerNode = incomers?.map((incomer) => incomer?.data?.label).join(',');
    const outgoerNode = outgoers?.map((outgoer) => outgoer?.data?.label).join(',');

    if (incomerNode && outgoerNode) {
      const createMapformData = {
        deviceId: deviceId,
        from: incomerNode,
        to: outgoerNode,
        mapId: mapIdInput,
        description: "",
        isUpdate: false
      };
      console.log(createMapformData)
      return;
      const apiUrl = CREATE_MAP;
      try {
        setIsLoading(true);
        const response = await axios.post(apiUrl, createMapformData);
        if (response.statusCode === 200) {
          toast.success(`Action ${mapIdInput} created successfully` , {
            position: toast.POSITION.TOP_RIGHT,
            autoClose: 3000,
            toastId: "createMapSuccess",
          });
          dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
          setMapIdInput('');
        } else {
          toast.error(response.message , {
            position: toast.POSITION.TOP_RIGHT,
            autoClose: 3000,
            toastId: "createMapError",
          });
        }
      } catch (error) {
        toast.error(error.message , {
          position: toast.POSITION.TOP_RIGHT,
          autoClose: 3000,
          toastId: "createMapError",
        });
      } finally {
        setIsLoading(false);
      }
    }
  }, [nodeId, allNodes, allEdges, dispatch, deviceId, mapIdInput, isDuplicateId]);

  const handleMapIdInputChange = (e) => {
    const newMapId = e.target.value;
    setMapIdInput(newMapId);
    setIsDuplicateId(MapIds.includes(newMapId));
  };

  const handleDelete = (event) => {
    event.stopPropagation();
    setDeleteNode(nodeId);
  };

  return (
    <>
      <NodeToolbar isVisible>
        <Button
          className="mapcreatecancelbtn"
          outline
          onClick={handleDelete}
        >
          <i className="ri-close-fill" style={{ fontSize: '1em' }} />
        </Button>&nbsp;
        {/* {mapIdInput && !isDuplicateId && hasConnections && ( */}
          <Button
            outline
            className="mapcreatebtn"
            onClick={handleCreateFilter}
            disabled={isLoading}
          >
            {isLoading ? <Spinner size="sm" /> : <i className="ri-check-line" style={{ fontSize: '1em' }} />}
          </Button>
         {/* )} */}
      </NodeToolbar>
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

      <div onClick={handleEditClick}>
        <Input
          id="MapID"
          autoComplete="off"
          type="number"
          value={mapIdInput}
          onChange={handleMapIdInputChange}
          placeholder="Enter Action ID"
          invalid={isDuplicateId}
          disabled={isLoading}
          onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
        />
        {isDuplicateId && <FormFeedback>Map already exists!</FormFeedback>}
      </div>
    </>
  );
}

export default memo(NewGroup);