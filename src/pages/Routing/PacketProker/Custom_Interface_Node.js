import { useCallback } from "react";
import { Handle, Position, NodeToolbar } from "reactflow";
import { FaFlag, FaServer } from "react-icons/fa";
import { BsCheckCircle } from "react-icons/bs";
import { CgArrowLongRightL } from "react-icons/cg";
import { BsFillCaretUpSquareFill } from "react-icons/bs";

import "../PacketProker/App.css";
import newtworkTap from "../../../assets/images/nw-taps.png";

const leftHandleStyle = { left: -5, top: 40, backgroundColor: "#b911e3" };
const rightHandleStyle = { right: -5, top: 40, backgroundColor: "#b911e3" };

function CustomInterfaceNode({ data, isConnectable }) {
  const onChange = useCallback((evt) => {
    console.log(evt.target.value);
  }, []);

  return (
    <>
      <Handle
        type="target"
        position={Position.Left}
        style={leftHandleStyle}
        isConnectable={isConnectable}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={rightHandleStyle}
        isConnectable={isConnectable}
      />
      <div
        className="container border border-dark rounded-3 custom-node-background d-flex align-items-center justify-content-between p-2"
        style={{ minWidth: "12vw" }}
      >
        <div>
          {data.operationStatus.toLowerCase() === "up" ? (
            <BsFillCaretUpSquareFill
              className="fs-2"
              style={{ color: "green" }}
            />
          ) : (
            <BsFillCaretUpSquareFill
              className="fs-2"
              style={{ color: "red" }}
            />
          )}
        </div>
        <span htmlFor="text" className="ps-2">
          {data.label}
        </span>
        <div className="d-flex align-items-center flex-column justify-content-between">
          <BsCheckCircle />
          123
          <img src={newtworkTap} width={90} height={50} />
        </div>
        <div className="d-flex flex-column align-items-center">
          <CgArrowLongRightL />
          {data.size.split("_")[1]}
        </div>
      </div>
    </>
  );
}

export default CustomInterfaceNode;
