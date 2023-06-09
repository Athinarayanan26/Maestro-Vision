import { useCallback } from "react";
import { Handle, Position, NodeToolbar } from "reactflow";
import { FaFlag, FaServer } from "react-icons/fa";
import { BsCheckCircle } from "react-icons/bs";
import { CgArrowLongRightL } from "react-icons/cg";
import "../XConnect/App.css";
import newtworkTap from "../../../assets/images/nw-taps.png";
import crossConnect from "../../../assets/images/x-connect-wb.png";
import "react-tooltip/dist/react-tooltip.css";
import { Tooltip } from "react-tooltip";

const leftHandleStyle = { left: -5, top: 40, backgroundColor: "#b911e3" };
const rightHandleStyle = { right: -5, top: 40, backgroundColor: "#b911e3" };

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
      <div className="border border-0 rounded-3 custom-node-background d-flex justify-content-between p-2">
        <div className="row" style={{ width: "12vw" }}>
          <div className="col d-flex align-items-center flex-column justify-content-between">
            {data?.mapName.length > 0 ? (
              <>
                <span className="text-dark">
                  {data?.mapName.length > 15
                    ? data?.mapName.slice(0, 15) + "..."
                    : data?.mapName}
                </span>
                <img src={crossConnect} style={{ width: "11vw" }} height={70} />
              </>
            ) : (
              <img src={crossConnect} style={{ width: "11vw" }} height={70} />
            )}
          </div>
        </div>
      </div>
      <Tooltip anchorSelect=".primary" content="Primary" />
      <Tooltip anchorSelect=".backup" place="bottom" content="Backup" />
    </>
  );
}

export default CustomFilterNode;
