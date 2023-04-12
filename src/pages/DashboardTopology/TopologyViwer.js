import React, { useEffect, useState } from "react";

//redux
import { useSelector, useDispatch } from "react-redux";

// actions
import { getDemoData } from "../../store/demo/action";

import { getNodesData, getEdgesData } from "../../store/TopologyViewer/action";

import TestData from "./TestData.json";
import ReactNetworkTopology, {
  HostNode,
  NodeType,
} from "../../../node_modules/react-network-topology/dist/lib";

import '../DashboardTopology/TopologyViewer.css'

const TopologyViewer = (props) => {
  let [interfacesList, setInterfaceList] = useState([]);
  const dispatch = useDispatch();
  const { demoData } = useSelector((state) => ({
    demoData: state.Demo.demoData,
  }));

  const fetchInterfaces = async () => {
    const response = await fetch('http://localhost:8081/device/interface_edge');
    interfacesList = await response.json();
    setInterfaceList(interfacesList);
};

  /*
  get data
  */
  useEffect(() => {
    console.log('Calling');
    dispatch(getNodesData())
    dispatch(getEdgesData())
  }, [dispatch]);

  // your API's response data will be in demoData variable.

  const links = [];
const nodeList = [];

interfacesList.map((node, index) => {
  if (index === 0) {
    nodeList.push({
      name: node.from.name,
      id: Number(node.from.id),
      "nodeType": NodeType.NODE_SWITCH,
      seq: index,
    });
  } else {
    nodeList.push({
      name: node.to.name,
      id: Number(node.to.id),
      "nodeType": NodeType.NODE_EDGE,
      seq: index,
    });
  }
});

nodeList.map((node, index) => {
  console.log(nodeList, node);
if (index > 0)
  links.push({
    source: nodeList[0].seq,
    target: node.seq,
    distance: 90,
  });
})

  const nodes = nodeList.map((node) => {
    console.log(node);
    const n = new HostNode(node.name, Number(node.seq), node.nodeType);
    n.setNodeType(node.nodeType);
    return n;
  });

  return (
    <div>
      Topology viewer
      <div style={{width:100, height:100}}>
        <ReactNetworkTopology
          nodes={nodes}
          links={links}
          width={1024}
          height={800}
          id={"network"}
          onClick={(node) => console.log("Node clicked : " + node)}
        />
      </div>
    </div>
  );
};

export default TopologyViewer;
