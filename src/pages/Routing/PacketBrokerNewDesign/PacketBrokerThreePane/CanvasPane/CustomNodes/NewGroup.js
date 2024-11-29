import React, { useCallback, memo, useState, useEffect, useRef } from "react";
import { Handle, Position, useNodeId, getIncomers, getOutgoers, NodeToolbar } from "@xyflow/react";
import { Button, Input, Spinner } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { getMapByDeviceIDData } from "../../../../../../store/actions";
import { getAclConfigData } from "../../../../../../store/actions";
import { CLEAR_INGRESS_GROUP_STATS } from "../../../../../../helpers/url_helper";
import axios from 'axios';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import '../../styles/reactflow.css';

function NewGroup({ data, isConnectable }) {
  console.log('data', data);
  const { setEditMap, allNodes, allEdges, setDeleteNode, selectedDevice } = useAdvancedPacketBroker();
  const { pro_getacldata } = useSelector((state) => ({
    pro_getacldata: state?.AdvancedPP_reducer?.pro_getacldata?.aclGroups,
  }));
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState('');

  const handleEditClick = useCallback((event) => {
    event.stopPropagation();
    setEditMap(data?.mapData);
  }, [data, setEditMap]);

  const nodeId = useNodeId();
  console.log('nodeId', nodeId);
  console.log('selectedGroup', selectedGroup);
  const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
  const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
  const incomerNode = incomers?.map((incomer) => incomer?.data?.name).join(',');
  const outgoerNode = outgoers?.map((outgoer) => outgoer?.data?.name).join(',');

  console.log('incomerNode', incomerNode);
  console.log('outgoerNode', outgoerNode);

  useEffect(() => {
    dispatch(getAclConfigData(selectedDevice));
  }, [dispatch, selectedDevice]);

  const handleCreateFilter = useCallback(async (event) => {
    event.stopPropagation();
          const payload = {
        deviceId: selectedDevice,
        isUpdate: true,
        [`${incomerNode}/Ingress Config/Rule To Action`]: { [`${selectedGroup.replace('group_', '')}`]: parseInt(outgoerNode.replace('Action ', '')) }
      };

      const apiUrl = CLEAR_INGRESS_GROUP_STATS;
      try {
        setIsLoading(true);
        const response = await axios.post(apiUrl, payload);
        if (response?.statusCode === 200) {
          toast.success("Creation successful", {
            position: toast.POSITION.TOP_RIGHT,
            autoClose: 3000,
            toastId: "createMapSuccess",
            pauseOnFocusLoss: false
          });
          dispatch(getMapByDeviceIDData({ deviceId: selectedDevice }));
          setSelectedGroup('');
        } else {
          toast.error(response?.message || "Creation failed", {
            position: toast.POSITION.TOP_RIGHT,
            autoClose: 3000,
            toastId: "createMapError",
            pauseOnFocusLoss: false
          });
        }
      } catch (error) {
        toast.error(error?.message || "An error occurred", {
          position: toast.POSITION.TOP_RIGHT,
          autoClose: 3000,
          toastId: "createMapError",
          pauseOnFocusLoss: false
        });
      } finally {
        setIsLoading(false);
      }
  }, [nodeId, allNodes, allEdges, dispatch, selectedDevice, selectedGroup]);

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
        <Button
          outline
          className="mapcreatebtn"
          onClick={handleCreateFilter}
          disabled={isLoading}
        >
          {isLoading ? <Spinner size="sm" /> : <i className="ri-check-line" style={{ fontSize: '1em' }} />}
        </Button>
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
          type="select"
          value={selectedGroup}
          onChange={(e) => setSelectedGroup(e.target.value)}
          disabled={isLoading}
        >
          <option value="">Select ACL Group</option>
          {pro_getacldata && Object.keys(pro_getacldata).map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </Input>
      </div>
    </>
  );
}

export default memo(NewGroup);