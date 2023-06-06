import { DragEvent, useEffect, useState } from "react";

import styles from "./dnd.module.css";
import { getInterfaceData } from "../../../store/Interfaces/action";
import { useSelector, useDispatch } from "react-redux";
import { BsFillCaretUpSquareFill } from "react-icons/bs";

import { useNavigate, useParams } from "react-router-dom";

const Sidebar = (props) => {
  console.log(props);
  const deviceIpAddress = useParams().id;
  const deviceName = useParams().osVersion;
  const [interfaceList, setInterfacesList] = useState([]);
  console.log(
    "🚀 ~ file: Sidebar.js:21 ~ Sidebar ~ interfaceList:",
    interfaceList
  );
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getInterfaceData(deviceIpAddress));
  }, []);

  const interfaceDataSet = useSelector(
    (state) => state.Interface_reducer.interfaceData
  );

  const onDragStart = (event, nodeType) => {
    console.log(nodeType);
    nodeType.draggable = true;
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(nodeType)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  useEffect(() => {
    console.log(interfaceDataSet, props.plottingNode);
    if (props.plottingNode && props.plottingNode.length > 0) {
      console.log("PLOTTED NODES");
      let plottingNodeId = [];
      let fn = [];
      props.plottingNode.map((node) => plottingNodeId.push(node.id));
      console.log(plottingNodeId);
      fn = interfaceList.filter((word) => !plottingNodeId.includes(word.id));
      console.log("🚀 ~ file: Sidebar.js:47 ~ useEffect ~ fn:", fn);
      setInterfacesList(fn);
      // setInterfacesList((interfaceList) => {
      //   interfaceList?.filter((element) => {
      //     element.id.includes(!plottingNodeId);
      //   });
      //   console.log(interfaceList);
      //   return interfaceList; // Return the current interfaceList without any changes
      // });
    } else {
      console.log("UN-PLOTTED NODES");
      postFn();
    }
  }, [interfaceDataSet, props.plottingNode]);

  const postFn = () => {
    // if (interfaceCoOrdinateDataSet.message != "") console.log(deviceName);
    if (deviceName == "goldstone") {
      (interfaceDataSet.interfaceList || []).map((interfaces, index) => {
        interfaces["id"] = `E${index}`;
        interfaces.type = "customInterfaceNode";
        interfaces.position = { x: 80, y: index * 75 + 75 };
        interfaces.data = {
          label: interfaces.name,
          size: interfaces.port_speed,
          operationStatus: interfaces.operation_status,
          deviceId: deviceIpAddress,
        };
        interfaces.selectable = true;
        interfaces.draggable = false;
      });
      setInterfacesList(interfaceDataSet.interfaceList);
    } else {
      // setNodes([]);
    }
  };

  useEffect(() => {
    if (Object.keys(props.removingNode).length > 0) {
      setInterfacesList((interfaceList) => {
        interfaceList?.filter((element, index) => {
          console.log(
            element.id,
            props.removingNode.id,
            element.id === props?.removingNode?.id
          );
          if (element.id === props?.removingNode?.id) {
            console.log(element);
            element.draggable = false;
          }
        });
        console.log(interfaceList);
        return interfaceList; // Return the current interfaceList without any changes
      });
    }
  }, [props.removingNode]);

  return (
    <aside className={styles.aside}>
      {/* <div className={styles.description}>
        You can drag these nodes to the pane on the left.
      </div> */}
      {interfaceList?.length > 0 &&
        interfaceList?.map((node) => (
          <div
            className="react-flow__node-input"
            key={node.id}
            onDragStart={(event) => onDragStart(event, node)}
            draggable
            hidden={node.draggable}
          >
            {node.operationStatus?.toString().toLowerCase() === "up" ? (
              <BsFillCaretUpSquareFill
                className="fs-5"
                style={{ color: "green" }}
              />
            ) : (
              <BsFillCaretUpSquareFill
                className="fs-5"
                style={{ color: "red" }}
              />
            )}{" "}
            {node.name}
          </div>
        ))}
      {/* <div className="react-flow__node-input" onDragStart={(event: DragEvent) => onDragStart(event, 'input')} draggable>
        Input Node
      </div> */}
      {/* <div
        className="react-flow__node-default"
        onDragStart={(event) => onDragStart(event, "default")}
        draggable
      >
        Default Node
      </div>
      <div
        className="react-flow__node-output"
        onDragStart={(event) => onDragStart(event, "output")}
        draggable
      >
        Output Node
      </div> */}
    </aside>
  );
};

export default Sidebar;
