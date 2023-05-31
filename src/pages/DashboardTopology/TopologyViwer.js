import React, { Fragment, useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { connect, useDispatch, useSelector } from "react-redux";
import Graph from "react-graph-vis";
import "vis-network/styles/vis-network.css";
import "./TopologyViewer.css";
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
    let interval = setInterval(() => {
      dispatch(getEdgesData());
      dispatch(getNodesData());
    }, 2000);
    return () => {
      clearInterval(interval);
    };
  }, [dispatch]);

  const nodesData = useSelector(
    (state) => state.TopologyViewerData.getNodesData
  );

  const edgesData = useSelector(
    (state) => state.TopologyViewerData.getEdgesData
  );

  // const graph = {edges: [], nodes: []};

  // if (nodesData.length > 0 && edgesData.length > 0) {
  //   graph.edges = edgesData
  //   graph.nodes = nodesData
  // }

  const graph = {
    nodes:
      nodesData.length > 0 && typeof nodesData != "string" ? nodesData : [],
    edges: Object.keys(edgesData).length > 0 ? edgesData : [],
  };

  console.log("GRAPH DATA", graph);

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
      // shadow: true,
      smooth: {
        enabled: true,
        type: "curvedCW",
        roundness: 0.65,
      },
    },
    // layout: {
    //   randomSeed: 100,
    //   improvedLayout: false,
    //   clusterThreshold: 350,
    //   hierarchical: {
    //     enabled: false,
    //     levelSeparation: 50,
    //     nodeSpacing: 300,
    //     treeSpacing: 500,
    //     blockShifting: true,
    //     edgeMinimization: true,
    //     parentCentralization: true,
    //     direction: "LR", // UD, DU, LR, RL
    //     sortMethod: "directed", // hubsize, directed
    //     shakeTowards: "roots", // roots, leaves
    //   },
    // },
    // physics: {
    //   enabled: true,
    //   barnesHut: {
    //     theta: 0.5,
    //     gravitationalConstant: -2000,
    //     centralGravity: 0.3,
    //     springLength: 95,
    //     springConstant: 0.04,
    //     damping: 0.09,
    //     avoidOverlap: 0.9,
    //   },
    //   forceAtlas2Based: {
    //     theta: 0.5,
    //     gravitationalConstant: -50,
    //     centralGravity: 0.01,
    //     springConstant: 0.08,
    //     springLength: 100,
    //     damping: 0.4,
    //     avoidOverlap: 1,
    //   },
    //   repulsion: {
    //     centralGravity: 0,
    //     springLength: 500,
    //     springConstant: 0.1,
    //     nodeDistance: 100,
    //     damping: 0.09,
    //   },
    //   hierarchicalRepulsion: {
    //     centralGravity: 0.0,
    //     springLength: 100,
    //     springConstant: 0.01,
    //     nodeDistance: 120,
    //     damping: 0.09,
    //     avoidOverlap: 0.9,
    //   },
    //   maxVelocity: 50,
    //   minVelocity: 0.1,
    //   solver: "hierarchicalRepulsion",
    //   stabilization: {
    //     enabled: true,
    //     iterations: 1000,
    //     updateInterval: 100,
    //     onlyDynamicEdges: false,
    //     fit: true,
    //   },
    //   timestep: 0.5,
    //   adaptiveTimestep: true,
    //   wind: { x: 0, y: 0 },
    // },
    interaction: {
      hover: true,
      tooltipDelay: 300,
      hoverConnectedEdges: true,
      navigationButtons: false,
      keyboard: true,
    },
    height: "650",
    minZoomLevel: 0,
    maxZoomLevel: 0,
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
        setContextMenuOption([
          "Configure Interface",
          "Configure DPB",
          "Configure xConnect",
        ]);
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

  const handleClick = (n) => {
    console.log(n.target.textContent);
    setContext(false);
    switch (n.target.textContent) {
      case "Configure DPB":
        history("/routing/packetproker");
        break;
      case "Configure Interface":
        history("/routing/interface");
        break;
      case "Configure xConnect":
        history("/layer/xConnect");
        break;

      default:
        break;
    }
    console.log(selectedNodeId.current);
    // history("/routing/packetproker");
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

      {nodesData?.length > 0 || edgesData?.length > 0 ? (
        <Graph
          graph={graph}
          options={options}
          events={event}
          getNetwork={(network) => {
            console.log(network);
            //  if you want access to vis.js network api you can set the state in a parent component using this property
          }}
        />
      ) : (
        ""
      )}
    </Fragment>
  );
};

function mapStateToProps(state) {
  return { globalState: state };
}
export default connect(mapStateToProps)(Topologydata);
