import React from 'react';
import { useConnection } from '@xyflow/react';

const ConnectionLine = ({ fromX, fromY, toX, toY }) => {
  const { startHandle } = useConnection();

  return (
    <g>
      <path
        fill="none"
        stroke={'#000'}
        strokeWidth={2}
        className="animated"
        d={`M${fromX},${fromY} C ${fromX},${(fromY + toY) / 2} ${toX},${(fromY + toY) / 2} ${toX},${toY}`}
      />
      <circle
        cx={toX}
        cy={toY}
        fill="#f1e6e6"
        r={4}
        stroke={'#000'}
        strokeWidth={2}
      />
    </g>
  );
};

export default ConnectionLine;
