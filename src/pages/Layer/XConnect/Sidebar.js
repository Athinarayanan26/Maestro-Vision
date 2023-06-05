import { DragEvent, useEffect } from "react";

import styles from "./dnd.module.css";
import { getInterfaceData } from "../../../store/Interfaces/action";
import { useSelector, useDispatch } from "react-redux";
import { BsFillCaretUpSquareFill } from "react-icons/bs";

import { useNavigate, useParams } from "react-router-dom";

const onDragStart = (event, nodeType) => {
  nodeType.draggable = false;
  event.dataTransfer.setData("application/reactflow", JSON.stringify(nodeType));
  event.dataTransfer.effectAllowed = "move";
};

const Sidebar = () => {
  const deviceIpAddress = useParams().id;
  const deviceName = useParams().osVersion;

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getInterfaceData(deviceIpAddress));
  }, []);

  const interfaceDataSet = useSelector(
    (state) => state.Interface_reducer.interfaceData
  );

  useEffect(() => {
    postFn();
  }, [interfaceDataSet]);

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
        interfaces.draggable = true;
        // const temp = initNodes;
        // temp.push(interfaces);
        // // setInitNodes(temp);
        // setNodes(temp);
      });
    } else {
      // setNodes([]);
    }
  };
  
  return (
    <aside className={styles.aside}>
      <div className={styles.description}>
        You can drag these nodes to the pane on the left.
      </div>
      {(interfaceDataSet?.interfaceList || []).map((node) => (
        <div
          className="react-flow__node-input"
          key={node}
          onDragStart={(event) => onDragStart(event, node)}
          draggable={node.draggable}
        >
          {node?.operationStatus?.toString().toLowerCase() === "up" ? (
            <BsFillCaretUpSquareFill
              className="fs-2"
              style={{ color: "green" }}
            />
          ) : (
            <BsFillCaretUpSquareFill
              className="fs-2"
              style={{ color: "red" }}
            />
          )} {" "}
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
