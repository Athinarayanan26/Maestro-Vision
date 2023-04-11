import React, { useEffect } from "react";

//redux
import { useSelector, useDispatch } from "react-redux";

// actions
import { getDemoData } from "../../store/demo/action";

import TestData from "./TestData.json";
import ReactNetworkTopology, {
  HostNode,
  NodeType,
} from "../../../node_modules/react-network-topology/dist/lib";

import '../DashboardTopology/TopologyViewer.css'

console.log(TestData);
console.log(NodeType);



const TopologyViewer = (props) => {
  const dispatch = useDispatch();
  const { demoData } = useSelector((state) => ({
    demoData: state.Demo.demoData,
  }));

  /*
  get data
  */
  useEffect(() => {
    dispatch(getDemoData());
  }, [dispatch]);

  // your API's response data will be in demoData variable.
  console.log(demoData);

  const links = [];
const nodeList = [];

TestData.map((node, index) => {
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

console.log(nodeList, links);

  const nodes = nodeList.map((node) => {
    console.log(node);
    const n = new HostNode(node.name, Number(node.seq), node.nodeType);
    n.setNodeType(node.nodeType);
    return n;
  });

  console.log(nodes);
  console.log(links);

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
