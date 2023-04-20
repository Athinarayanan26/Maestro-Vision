import React, { Fragment, useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { connect, useDispatch, useSelector } from "react-redux";
import Graph from "react-graph-vis";
import "vis-network/styles/vis-network.css";
import { getNodesData, getEdgesData } from "../../store/TopologyViewer/action";
import RightContext from "../Routing/PacketProker/RightContext";

const Topologydata = ({ globalState }) => {
  const history = useNavigate();
  const dispatch = useDispatch();
  const selectedNodeId = useRef(null);
  const [node, setNode] = useState([]);
  const [open, setOpen] = useState(false);
  const [contextMenuOption, setContextMenuOption] = useState([]);
  const [context, setContext] = useState(false);
  const [xYPosistion, setXyPosistion] = React.useState({ x: 0, y: 0 });

  useEffect(() => {
    dispatch(getNodesData());
    dispatch(getEdgesData());
  }, [dispatch]);

  const nodesData = useSelector(
    (state) => state.TopologyViewerData.getNodesData
  );

  const edgesData = useSelector(
    (state) => state.TopologyViewerData.getEdgesData
  );

  const graph = {
    nodes: nodesData && Object.keys(nodesData).length != 0 ? nodesData : [],
    edges: edgesData && Object.keys(edgesData).length != 0 ? edgesData : [],
  };

  const options = {
    layout: {
      hierarchical: true,
    },
    edges: {
      color: "#000000",
    },
    edges: {
      // arrows: 'from, to',
      color: "red",
      font: "12px arial #ff0000",
      scaling: {
        label: true,
      },
      shadow: true,
      smooth: {
        enabled: true,
        type: "curvedCW",
        roundness: 0.5,
      },
    },
    layout: {
      randomSeed: 100,
      improvedLayout: false,
      clusterThreshold: 350,
      hierarchical: {
        enabled: false,
        levelSeparation: 50,
        nodeSpacing: 300,
        treeSpacing: 500,
        blockShifting: true,
        edgeMinimization: true,
        parentCentralization: true,
        direction: "LR", // UD, DU, LR, RL
        sortMethod: "directed", // hubsize, directed
        shakeTowards: "roots", // roots, leaves
      },
    },
    physics: {
      enabled: true,
      barnesHut: {
        theta: 0.5,
        gravitationalConstant: -2000,
        centralGravity: 0.3,
        springLength: 95,
        springConstant: 0.04,
        damping: 0.09,
        avoidOverlap: 0.9,
      },
      forceAtlas2Based: {
        theta: 0.5,
        gravitationalConstant: -50,
        centralGravity: 0.01,
        springConstant: 0.08,
        springLength: 100,
        damping: 0.4,
        avoidOverlap: 1,
      },
      repulsion: {
        centralGravity: 0,
        springLength: 500,
        springConstant: 0.1,
        nodeDistance: 100,
        damping: 0.09,
      },
      hierarchicalRepulsion: {
        centralGravity: 0.0,
        springLength: 100,
        springConstant: 0.01,
        nodeDistance: 120,
        damping: 0.09,
        avoidOverlap: 0.9,
      },
      maxVelocity: 50,
      minVelocity: 0.1,
      solver: "hierarchicalRepulsion",
      stabilization: {
        enabled: true,
        iterations: 1000,
        updateInterval: 100,
        onlyDynamicEdges: false,
        fit: true,
      },
      timestep: 0.5,
      adaptiveTimestep: true,
      wind: { x: 0, y: 0 },
    },
    interaction: {
      hover: true,
      tooltipDelay: 300,
      hoverConnectedEdges: true,
      navigationButtons: true,
      keyboard: true,
    },
    height: 650,
  };
  var selectedNode = {};
  const event = {
    click: function (event) {
      if (!this.getNodeAt(event.pointer.DOM)) {
        setContext(false);
      }
      console.log("Testing", event);
      // var { nodes, edges } = event;

      // const nodeid = nodes[0].split("/");

      // //console.log(vertices_get_all_data[1])

      // Object.entries(nodesData).map((item) => {
      //   Object.values(item).map((values) => {
      //     if (values["id"] == nodes) {
      //       setNode({ values });
      //       setOpen(true);
      //       console.log(node);
      //     }
      //   });
      // });

      //setNode(nodeid[1])
    },
    oncontext: function (event) {
      event.event.preventDefault();
      const positionChange = {
        x: event.event.pageX,
        y: event.event.pageY,
      };
      selectedNodeId.current = this.getNodeAt(event.pointer.DOM);
      if (this.getNodeAt(event.pointer.DOM)) {
        setXyPosistion(positionChange);
        setContext(true);
        setContextMenuOption(["Configure Interface", "Configure DPB"]);
      } else {
        setContext(false);
      }
    },
  };
  var vertices = [];
  var vervalue = [];
  var result = [];
  if (Object.keys(node).length > 0) {
    vertices = [];
    vervalue = [];
    result = [];
    Object.keys(node).map((item) => {
      console.log(item);
      result.push(Object.entries(node[item]));
      Object.entries(node[item]).map((key, value) => {
        console.log(key[0], key[1]);
        vertices.push(key[0]);
        vervalue.push(key[1]);
      });
    });
  }
  const handleClose = () => {
    setOpen(false);
  };

  const graph1 = {
    nodes: [
      {
        id: "nodes/172.26.1.149",

        _key: "172.26.1.149",

        _id: "nodes/172.26.1.149",

        image: "https://cdn-icons-png.flaticon.com/512/2729/2729125.png",

        imagePadding: null,

        shape: "image",

        label: "172.26.1.149",

        size: 30,

        vendorName: "SONIC",
        title: `172.26.1.149
        - SONIC
        - Learn CSS
        - Learn JavaScript
        Use freeCodeCamp to learn all the above and much, much more !
        `,
      },

      {
        id: "nodes/172.26.1.129",

        _key: "172.26.1.129",

        _id: "nodes/172.26.1.129",

        image: "https://cdn-icons-png.flaticon.com/512/2729/2729125.png",

        imagePadding: null,

        shape: "image",

        label: "172.26.1.129",

        size: 30,

        vendorName: "SONIC",
      },

      {
        id: "nodes/172.26.1.179",

        _key: "172.26.1.179",

        _id: "nodes/172.26.1.179",

        image: "https://cdn-icons-png.flaticon.com/512/2729/2729125.png",

        imagePadding: null,

        shape: "image",

        label: "172.26.1.179",

        size: 30,

        vendorName: "SONIC",
      },

      {
        id: "nodes/172.26.1.128",

        _key: "172.26.1.128",

        _id: "nodes/172.26.1.128",

        image: "https://cdn-icons-png.flaticon.com/512/2729/2729125.png",

        imagePadding: null,

        shape: "image",

        label: "172.26.1.128",

        size: 30,

        vendorName: "SONIC",
      },

      {
        id: "nodes/172.26.1.181",

        _key: "172.26.1.181",

        _id: "nodes/172.26.1.181",

        image: "https://cdn-icons-png.flaticon.com/512/2729/2729125.png",

        imagePadding: null,

        shape: "image",

        label: "172.26.1.181",

        size: 30,

        vendorName: "SONIC",
      },

      {
        id: "nodes/172.26.1.127",

        _key: "172.26.1.127",

        _id: "nodes/172.26.1.127",

        image: "https://cdn-icons-png.flaticon.com/512/2729/2729125.png",

        imagePadding: null,

        shape: "image",

        label: "172.26.1.127",

        size: 30,

        vendorName: "SONIC",
      },

      {
        id: "nodes/192.168.122.180",

        _key: "192.168.122.180",

        _id: "nodes/192.168.122.180",

        image: "https://cdn-icons-png.flaticon.com/512/2729/2729125.png",

        imagePadding: null,

        shape: "image",

        label: "192.168.122.180",

        size: 30,

        vendorName: "SONIC",
      },
    ],
    edges: [
      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.181",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.181",

        _id: "links/172.26.1.181",

        _key: "172.26.1.181",
        title: "nodes/172.26.1.129 | nodes/172.26.1.181",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.127",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.127",

        _id: "links/172.26.1.127",

        _key: "172.26.1.127",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.128",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.128",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.181",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.181",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/192.168.122.180",

        _from: "nodes/172.26.1.129",

        _to: "nodes/192.168.122.180",

        _id: "links/enp7s0",

        _key: "enp7s0",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.127",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.127",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.181",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.181",

        _id: "links/Ethernet2",

        _key: "Ethernet2",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.128",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.128",

        _id: "links/Ethernet4",

        _key: "Ethernet4",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.127",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.127",

        _id: "links/Ethernet48",

        _key: "Ethernet48",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.127",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.127",

        _id: "links/Ethernet49",

        _key: "Ethernet49",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.127",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.127",

        _id: "links/Ethernet50",

        _key: "Ethernet50",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.127",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.127",

        _id: "links/Ethernet51",

        _key: "Ethernet51",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.179",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.179",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.129",

        to: "nodes/172.26.1.149",

        _from: "nodes/172.26.1.129",

        _to: "nodes/172.26.1.149",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.181",

        to: "nodes/172.26.1.128",

        _from: "nodes/172.26.1.181",

        _to: "nodes/172.26.1.128",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.181",

        to: "nodes/192.168.122.180",

        _from: "nodes/172.26.1.181",

        _to: "nodes/192.168.122.180",

        _id: "links/enp7s0",

        _key: "enp7s0",
      },

      {
        id: null,

        from: "nodes/172.26.1.181",

        to: "nodes/172.26.1.129",

        _from: "nodes/172.26.1.181",

        _to: "nodes/172.26.1.129",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.181",

        to: "nodes/172.26.1.127",

        _from: "nodes/172.26.1.181",

        _to: "nodes/172.26.1.127",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.181",

        to: "nodes/172.26.1.129",

        _from: "nodes/172.26.1.181",

        _to: "nodes/172.26.1.129",

        _id: "links/Ethernet2",

        _key: "Ethernet2",
      },

      {
        id: null,

        from: "nodes/172.26.1.181",

        to: "nodes/172.26.1.127",

        _from: "nodes/172.26.1.181",

        _to: "nodes/172.26.1.127",

        _id: "links/Ethernet4",

        _key: "Ethernet4",
      },

      {
        id: null,

        from: "nodes/172.26.1.181",

        to: "nodes/172.26.1.128",

        _from: "nodes/172.26.1.181",

        _to: "nodes/172.26.1.128",

        _id: "links/Ethernet48",

        _key: "Ethernet48",
      },

      {
        id: null,

        from: "nodes/172.26.1.181",

        to: "nodes/172.26.1.128",

        _from: "nodes/172.26.1.181",

        _to: "nodes/172.26.1.128",

        _id: "links/Ethernet60",

        _key: "Ethernet60",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/192.168.122.180",

        _from: "nodes/172.26.1.127",

        _to: "nodes/192.168.122.180",

        _id: "links/enp7s0",

        _key: "enp7s0",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/172.26.1.129",

        _from: "nodes/172.26.1.127",

        _to: "nodes/172.26.1.129",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/172.26.1.128",

        _from: "nodes/172.26.1.127",

        _to: "nodes/172.26.1.128",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/172.26.1.181",

        _from: "nodes/172.26.1.127",

        _to: "nodes/172.26.1.181",

        _id: "links/eth0",

        _key: "eth0",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/172.26.1.181",

        _from: "nodes/172.26.1.127",

        _to: "nodes/172.26.1.181",

        _id: "links/Ethernet4",

        _key: "Ethernet4",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/172.26.1.128",

        _from: "nodes/172.26.1.127",

        _to: "nodes/172.26.1.128",

        _id: "links/Ethernet6",

        _key: "Ethernet6",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/172.26.1.129",

        _from: "nodes/172.26.1.127",

        _to: "nodes/172.26.1.129",

        _id: "links/Ethernet48",

        _key: "Ethernet48",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/172.26.1.129",

        _from: "nodes/172.26.1.127",

        _to: "nodes/172.26.1.129",

        _id: "links/Ethernet49",

        _key: "Ethernet49",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/172.26.1.129",

        _from: "nodes/172.26.1.127",

        _to: "nodes/172.26.1.129",

        _id: "links/Ethernet50",

        _key: "Ethernet50",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/172.26.1.129",

        _from: "nodes/172.26.1.127",

        _to: "nodes/172.26.1.129",

        _id: "links/Ethernet51",

        _key: "Ethernet51",
      },

      {
        id: null,

        from: "nodes/172.26.1.127",

        to: "nodes/172.26.1.129",

        _from: "nodes/172.26.1.127",

        _to: "nodes/172.26.1.129",

        _id: "links/Ethernet48",

        _key: "Ethernet48",
      },
    ],
  };

  let draftEdges = [];
  graph1.edges.forEach((edge) => {
    let identity = `${edge._id}${edge._key}${edge.to.split(".").reverse()[0]}${
      edge.from.split(".").reverse()[0]
    }`;
    if (draftEdges.find((a) => a.identity == identity)) {
      draftEdges.find((a) => a.identity == identity).arrows = "from, to";
    } else {
      edge.identity = `${edge._id}${edge._key}${
        edge.from.split(".").reverse()[0]
      }${edge.to.split(".").reverse()[0]}`;
      draftEdges.push(edge);
    }
  });
  graph1.edges = draftEdges;

  const handleClick = (n) => {
    console.log(n.target.textContent);
    setContext(false);
    console.log(selectedNodeId.current);
    history("/routing/packetproker");
    // history("/routing/packetproker" + selectedNodeId.current);
  };

  return (
    <Fragment>
      <RightContext
        context={context}
        setContext={setContext}
        xYPosistion={xYPosistion}
        setXyPosistion={setXyPosistion}
        handleClick={handleClick}
        contextMenuOption={contextMenuOption}
      />
      <Graph
        graph={graph1}
        options={options}
        events={event}
        getNetwork={(network) => {
          //  if you want access to vis.js network api you can set the state in a parent component using this property
        }}
      />
    </Fragment>
  );
};

function mapStateToProps(state) {
  return { globalState: state };
}
export default connect(mapStateToProps)(Topologydata);
