import { useCallback } from "react";
import { Handle, Position, NodeToolbar } from "reactflow";
import { FaFlag, FaServer } from "react-icons/fa";
import { BsCheckCircle } from "react-icons/bs";
import { CgArrowLongRightL } from "react-icons/cg";
import "../XConnect/App.css";
import newtworkTap from "../../../assets/images/nw-taps.png";
import "react-tooltip/dist/react-tooltip.css";
import { Tooltip } from "react-tooltip";

const leftHandleStyle = { left: -5, top: 20, backgroundColor: "#b911e3" };
const rightHandleStyle = { right: -5, top: 20, backgroundColor: "#b911e3" };

function CustomFilterNode({ data, isConnectable }) {
  const onChange = useCallback((evt) => {
    console.log(evt.target.value);
  }, []);

  return (
    <>
      <Handle
        type="target"
        id="a"
        className="backup"
        position={Position.Left}
        isConnectable={isConnectable}
      />
      <Handle
        type="source"
        id="a"
        className="backup"
        position={Position.Right}
        isConnectable={isConnectable}
      />
      <Handle
        type="target"
        id="b"
        className="primary"
        position={Position.Left}
        style={leftHandleStyle}
        isConnectable={isConnectable}
      />
      <Handle
        id="b"
        type="source"
        className="primary"
        style={rightHandleStyle}
        position={Position.Right}
        isConnectable={isConnectable}
      />
      <div className="container border border-dark w-100 rounded-3 custom-node-background d-flex justify-content-between p-2">
        <div className="row">
          <div className="col d-flex flex-column justify-content-around">
            <FaFlag />
            <FaServer />
          </div>
          {/* <div className="col d-flex align-items-center">
            <span htmlFor="text">{data.label}</span>
          </div> */}
          <div className="col d-flex align-items-center flex-column justify-content-between">
            <BsCheckCircle />
            <img src={newtworkTap} width={90} height={50} />
          </div>
          <div className="col d-flex flex-column align-items-center">
            <CgArrowLongRightL />
            {data.size}
          </div>
        </div>
      </div>
      <Tooltip anchorSelect=".primary" content="Primary" />
      <Tooltip anchorSelect=".backup" place="bottom" content="Backup" />
    </>
  );
}

export default CustomFilterNode;
