import React, { Fragment, useState, useEffect } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import Graph from "react-graph-vis";
import "vis-network/styles/vis-network.css";
import { getNodesData, getEdgesData } from "../../store/TopologyViewer/action";


const Topologydata = ({globalState}) => {
  const dispatch = useDispatch();
  const [node, setNode] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
      dispatch(getNodesData());
      dispatch(getEdgesData());
  }, [dispatch]);
  
  const nodesData  = useSelector(
    (state) => state.TopologyViewerData.getNodesData
  );

  const edgesData = useSelector((state) => state.TopologyViewerData.getEdgesData);

  console.log(nodesData, " ", edgesData);

  const graph = {
    nodes:
      nodesData && Object.keys(nodesData).length != 0  ? nodesData : [],
    edges:
    edgesData && Object.keys(edgesData).length != 0 ? edgesData : [],
  };

  console.log("graph", graph);
  const options = {
    layout: {
      hierarchical: true,
    },
    edges: {
      color: "#000000",
    },
    height: "500px",
  };
  var selectedNode = {};
  const event = {
    click: function (event) {
      var { nodes, edges } = event;

      const nodeid = nodes[0].split("/");

      //console.log(vertices_get_all_data[1])

      Object.entries(nodesData).map((item) => {
        Object.values(item).map((values) => {
          if (values["id"] == nodes) {
            setNode({ values });
            setOpen(true);
            console.log(node);
          }
        });
      });

      //setNode(nodeid[1])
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


  return (
    <Fragment>
      <Graph
        graph={graph}
        options={options}
        events={event}
        getNetwork={network => {
          //  if you want access to vis.js network api you can set the state in a parent component using this property
        }}
      />
    </Fragment>
  );
};

function mapStateToProps(state) {
  return { globalState: state }
  }
  export default connect(mapStateToProps)(Topologydata)
