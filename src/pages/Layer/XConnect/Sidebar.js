import { DragEvent, useEffect, useState } from "react";

import styles from "./dnd.module.css";
import { getInterfaceData } from "../../../store/Interfaces/action";
import { useSelector, useDispatch } from "react-redux";
import { BsFillCaretUpSquareFill } from "react-icons/bs";

import { useNavigate, useParams } from "react-router-dom";

const onDragStart = (event, nodeType) => {
  console.log(nodeType);
  nodeType.draggable = false;
  event.dataTransfer.setData("application/reactflow", JSON.stringify(nodeType));
  event.dataTransfer.effectAllowed = "move";
};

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
        // setInterfacesList((c) => c.concat(interfaces));
        // const temp = initNodes;
        // temp.push(interfaces);
        // // setInitNodes(temp);
        // setNodes(temp);
      });
      setInterfacesList(interfaceDataSet);
    } else {
      // setNodes([]);
    }
  };

  useEffect(() => {
    console.log(Object.is(props.removingNode, null));
  
   
  
    if (!Object.is(props.removingNode, null)) {

     
      // setInterfacesList(interfaceList)
      setInterfacesList((interfaceList) => {
        interfaceList.interfaceList?.forEach((element, index) => {
          if(element.id === props?.removingNode?.id) {
            element[index] = props?.removingNode
          }
      });        
      console.log(interfaceList);
        console.log(interfaceList.interfaceList?.find(interfac => interfac?.id === props?.removingNode?.id));
        return interfaceList; // Return the current interfaceList without any changes
      });
    }
  }, [props.removingNode]);

  return (
    <aside className={styles.aside}>
      <div className={styles.description}>
        You can drag these nodes to the pane on the left.
      </div>
      {interfaceList?.interfaceList?.length > 0 &&
        interfaceList?.interfaceList?.map((node) => (
          <div
            className="react-flow__node-input"
            key={node.id}
            style={{borderColor: node?.draggable ? 'black' : 'red'}}
            onDragStart={(event) => onDragStart(event, node)}
            draggable={node.draggable}
          >
            {node.operationStatus?.toString().toLowerCase() === "up" ? (
              <BsFillCaretUpSquareFill
                className="fs-2"
                style={{ color: "green" }}
              />
            ) : (
              <BsFillCaretUpSquareFill
                className="fs-2"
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
