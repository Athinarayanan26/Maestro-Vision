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
      <polyline
        cx={toX}
        cy={toY}
        fill="#0c0202"
         strokeLinecap="round"
        strokeLinejoin="round"
        r={4}
        stroke={'#000'}
        strokeWidth={2}
        points="-5,-4 0,0 -5,4 -5,-4"
      />
    </g>
  );
};

export default ConnectionLine;
