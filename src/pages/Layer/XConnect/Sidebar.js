import { DragEvent, useEffect } from "react";

import styles from "./dnd.module.css";
import { getInterfaceData } from "../../../store/Interfaces/action";
import { useSelector, useDispatch } from "react-redux";
import { BsFillCaretUpSquareFill } from "react-icons/bs";

import { useNavigate, useParams } from "react-router-dom";

const onDragStart = (event, nodeType) => {
  event.dataTransfer.setData("application/reactflow", nodeType);
  event.dataTransfer.effectAllowed = "move";
};
const dbNodes = [
  {
    id: "e1",
    type: "input",
    position: {
      x: 50,
      y: 50,
    },
    data: {
      label: "Ethernet 1",
      size: "10G SFP+",
    },
    selectable: true,
    width: 311,
    height: 81,
  },
  {
    id: "e2",
    type: "input",
    position: {
      x: 50,
      y: 150,
    },
    data: {
      label: "Ethernet 2",
      size: "10G SFP+",
    },
    width: 314,
    height: 81,
  },
  {
    id: "e3",
    type: "input",
    position: {
      x: 50,
      y: 250,
    },
    data: {
      label: "Ethernet 3",
      size: "10G SFP+",
    },
    width: 314,
    height: 81,
  },
  {
    id: "e4",
    type: "input",
    position: {
      x: 50,
      y: 350,
    },
    data: {
      label: "Ethernet 4",
      size: "10G SFP+",
    },
    width: 315,
    height: 81,
  },
  {
    id: "e5",
    type: "input",
    position: {
      x: 10,
      y: 30,
    },
    data: {
      label: "Ethernet 5",
      size: "10G SFP+",
      oldPosition: {
        x: 50,
        y: 450,
      },
    },
    width: 315,
    height: 81,
    selected: true,
    parentNode: "p24",
    extent: "parent",
    expandParent: true,
  },
  {
    id: "e6",
    type: "input",
    position: {
      x: 639,
      y: 630,
    },
    data: {
      label: "Ethernet 6",
      size: "10G SFP+",
    },
    width: 315,
    height: 81,
    selected: false,
    positionAbsolute: {
      x: 639,
      y: 630,
    },
    dragging: false,
  },
  {
    id: "e7",
    type: "input",
    position: {
      x: 10,
      y: 120,
    },
    data: {
      label: "Ethernet 7",
      size: "10G SFP+",
      oldPosition: {
        x: 50,
        y: 550,
      },
    },
    width: 314,
    height: 81,
    selected: true,
    parentNode: "p24",
    extent: "parent",
    expandParent: true,
  },
  {
    id: "e8",
    type: "input",
    position: {
      x: 10,
      y: 210,
    },
    data: {
      label: "Ethernet 8",
      size: "10G SFP+",
      oldPosition: {
        x: 50,
        y: 650,
      },
    },
    width: 315,
    height: 81,
    selected: true,
    parentNode: "p24",
    extent: "parent",
    expandParent: true,
  },
  {
    id: "f4",
    position: {
      x: 694,
      y: 368,
    },
    data: {
      label: "Filter Map Id : f4",
      mappedPorts: {
        from: ["e2", "e3"],
        to: [
          {
            toolPortGroup: ["e5", "e7", "e8"],
          },
        ],
      },
    },
    type: "input",
    connectable: true,
    width: 306,
    height: 81,
    selected: false,
    positionAbsolute: {
      x: 694,
      y: 468,
    },
    dragging: false,
  },
  {
    id: "f103",
    position: {
      x: 714,
      y: 175,
    },
    data: {
      label: "Filter Map Id : f103",
      mappedPorts: {
        from: ["e4"],
        to: ["e6"],
      },
    },
    type: "input",
    connectable: true,
    width: 318,
    height: 81,
    selected: false,
    positionAbsolute: {
      x: 714,
      y: 275,
    },
    dragging: false,
  },
  {
    id: "f13",
    position: {
      x: 529,
      y: -2,
    },
    data: {
      label: "Filter Map Id : f13",
      mappedPorts: {
        from: ["e1"],
        to: [],
      },
    },
    type: "input",
    connectable: true,
    width: 310,
    height: 81,
    selected: false,
    positionAbsolute: {
      x: 529,
      y: 98,
    },
    dragging: false,
  },
];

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
          onDragStart={(event) => onDragStart(event, "Ethernet")}
          draggable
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
