import React from 'react';
import { Handle, Position } from 'react-flow-renderer';

const ImageNode = ({ data }) => {
  return (
    <div
      style={{
        textAlign: 'center',
        width: '80px', 
        position: 'relative', 
        padding: '5px 0', 
      }}
    >
      <div style={{ position: 'relative' }}>
        <img
          src={data.image}
          alt={data.label}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'block',
            margin: '0 auto',
          }}
        />

        {/* Top Handle - Positioned closer to the image */}
        <Handle
          type="target"
          position={Position.Top}
          style={{
            background: '#555',
            width: '0px', 
            height: '0px',
            top: '0px', 
            left: '50%',
            transform: 'translateX(-50%)', 
            position: 'absolute',
          }}
        />

        {/* Bottom Handle - Positioned closer to the image */}
        <Handle
          type="source"
          position={Position.Bottom}
          style={{
            background: '#555',
            width: '0px', 
            height: '0px',
            bottom: '0px',
            left: '50%',
            transform: 'translateX(-50%)', 
            position: 'absolute',
          }}
        />
      </div>

      {/* Node Label */}
      <div style={{ 
        position: 'absolute',
        left: '-90px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '100px', 
        textAlign: 'right',
        fontSize: '12px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }}>
        {data.label}
      </div>    
      </div>
  );
};

export default ImageNode;
