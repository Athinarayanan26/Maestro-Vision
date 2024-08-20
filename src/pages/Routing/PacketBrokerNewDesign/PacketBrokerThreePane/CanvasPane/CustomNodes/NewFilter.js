import React, { useCallback, memo, useState, useEffect } from "react";
import { Handle, Position, useNodeId, getIncomers, getOutgoers, NodeToolbar, useReactFlow } from "@xyflow/react";
import { Card, Button, Input, FormFeedback } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { getMapByDeviceIDData } from "../../../../../../store/actions";
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../../../helpers/url_helper";
import axios from 'axios';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import '../../styles/reactflow.css';

function NewFilter({ data, isConnectable }) {
  const { setEditMap, EditMap, allNodes, allEdges, setDeleteNode, deviceId , isAdmin } = useAdvancedPacketBroker();
  const mapList = useSelector((state) => state.PacketProker_reducer?.mapList);
  const MapIds = mapList?.map((map) => map?.mapId);
  const dispatch = useDispatch();
  const [mapIdInput, setMapIdInput] = useState('');
  const [isDuplicateId, setIsDuplicateId] = useState(false);
  const [hasConnections, setHasConnections] = useState(false);
  const handleEditClick = useCallback((event) => {
    event.stopPropagation();
    setEditMap(data?.mapData);
  }, [data, setEditMap]);
  const isSelected = EditMap?.mapId === data?.mapData?.mapId;
  const nodeId = useNodeId();

  useEffect(() => {
    const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
    const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
    setHasConnections(incomers.length > 0 && outgoers.length > 0);
  }, [nodeId, allNodes, allEdges]);

  const handleCreateFilter = useCallback(async (event) => {
    event.stopPropagation();
    if (!Number.isInteger(parseInt(mapIdInput))) {
      toast.error("Map ID must be an integer.");
      return;
    }
    if (isDuplicateId) {
      toast.error("Map ID already exists.");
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

      const apiUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
      try {
        const response = await axios.post(apiUrl, createMapformData);
        if (response.statusCode === 200) {
          toast.success(`map ${mapIdInput} created successfully`);
          dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
          setMapIdInput('');
        } else {
          toast.error(response.message);
        }
      } catch (error) {
        toast.error(error.message);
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
        {mapIdInput && !isDuplicateId && hasConnections && (
          <Button
            outline
            className="mapcreatebtn"
            onClick={handleCreateFilter}
          >
            <i className="ri-check-line" style={{ fontSize: '1em' }} />
          </Button>
        )}
      </NodeToolbar>
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        style={{ opacity: 5, height: '100%' , backgroundColor: '#e0d9d9', borderRadius: '10px'  , top: '50%' , width: '5%', left: '-4%'}}
      />
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
        style={{ opacity: 5, height: '100%', backgroundColor: '#e0d9d9' , borderRadius: '10px' ,  top: '50%' , width: '5%', right: '-4%'}}
      />
          <div  onClick={handleEditClick}  >
            <Input
            id="MapID"
            autoComplete="off"
              type="number"
              value={mapIdInput}
              onChange={handleMapIdInputChange}
              placeholder="Enter Map ID"
              invalid={isDuplicateId}
            />
            <input type="radio"  id="select-map-id" className="form-check-input position-absolute top-0 start-10 translate-middle text-danger" checked={isSelected} onChange={() => { }} style={{ opacity: 0 }} />

            {isDuplicateId && <FormFeedback>Map ID already exists!</FormFeedback>}
          </div>
        
    </>
  );
}

export default memo(NewFilter);