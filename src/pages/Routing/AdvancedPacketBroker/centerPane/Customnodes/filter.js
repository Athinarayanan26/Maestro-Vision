import React, { useCallback } from "react";
import { Handle, Position } from "reactflow";

const leftHandleStyle = { left: -5, top: 60, backgroundColor: "#d8d8df" };
const rightHandleStyle = { right: -5, top: 60, backgroundColor: "#d8d8df" };

function CustomFilterNode({ data, isConnectable, onCreateMap }) {
  const shouldConnect = useCallback((params) => {
    const sourceType = params.source?.type;
    const targetType = params.target?.type;
  }, []);

  return (
    <>
      <Handle
        type="target"
        position={Position.Left}
        style={leftHandleStyle}
        isConnectable={(params) => shouldConnect(params)}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={rightHandleStyle}
        isConnectable={(params) => shouldConnect(params)}
      />
      <div className="border border-1 rounded-3 custom-node-background d-flex justify-content-between p-2">
        <div className="row" style={{ width: "10vw", height: "100px" }}>
          <div className="col d-flex flex-column justify-content-between align-items-center">
            <span className="pb-1 text-info fw-bold">
              {data?.label || "Filter"}
            </span>
           
          </div>
        </div>
      </div>
    </>
  );
}

export default CustomFilterNode;