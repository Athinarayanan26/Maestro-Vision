import React from 'react';
import { useConnection } from '@xyflow/react';

const ConnectionLine = ({ fromX, fromY, toX, toY }) => {
  const arrowSize = 10;
  const angle = Math.atan2(toY - fromY, toX - fromX);

  return (
    <g>
      <path
        fill="none"
        stroke={'#000'}
        strokeWidth={2}
        d={`M${fromX},${fromY} C ${fromX},${(fromY + toY) / 2} ${toX},${(fromY + toY) / 2} ${toX},${toY}`}
      />
      <path
        d={`M${toX},${toY} L${toX - arrowSize * Math.cos(angle - Math.PI / 6)},${toY - arrowSize * Math.sin(angle - Math.PI / 6)} L${toX - arrowSize * Math.cos(angle + Math.PI / 6)},${toY - arrowSize * Math.sin(angle + Math.PI / 6)} Z`}
        fill="#000"
        stroke={'#000'}
        strokeWidth={2}
      />
    </g>
  );
};

export default ConnectionLine;
