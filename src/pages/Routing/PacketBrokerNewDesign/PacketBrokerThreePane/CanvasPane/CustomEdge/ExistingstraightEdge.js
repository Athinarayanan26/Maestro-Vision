import React, { useState } from 'react';
import {
  BaseEdge,
  EdgeLabelRenderer,
  useReactFlow,
  getStraightPath
} from '@xyflow/react';
import { FaRegTrashAlt } from "react-icons/fa";
import { TbMobiledata } from "react-icons/tb";
import CounterDataPopover from '../utils/customPopover';
export default function ExistingstraightEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}) {
  const counters = data?.counter;
  const { setEdges } = useReactFlow();

  const [edgePath, labelX, labelY] = getStraightPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });


  return (
    <>
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={style} />
      {data?.data?.label && data.data.label.toLowerCase().startsWith('eth') && (
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 12,
            pointerEvents: 'all',
            zIndex:1099,
          }}
          className="nodrag nopan"
        >
          <div style={{ zIndex: 1000 }}>
            <CounterDataPopover counters={counters} />
          </div>
        </div>
      </EdgeLabelRenderer>
      )}
    </>
  );
}
