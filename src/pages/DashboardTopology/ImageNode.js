import React from 'react';
import { Handle, Position } from 'react-flow-renderer';

const ImageNode = ({ data }) => {
  return (
    <div
      style={{
        textAlign: 'center',
        width: '80px', // Adjust width to fit the image and handles
        position: 'relative', // Enable relative positioning for child elements
        padding: '5px 0', // Adjust padding to avoid overlaps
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
            width: '0px', // Handle size
            height: '0px', // Handle size
            top: '0px', // Bring it closer to the image
            left: '50%',
            transform: 'translateX(-50%)', // Center horizontally
            position: 'absolute',
          }}
        />

        {/* Bottom Handle - Positioned closer to the image */}
        <Handle
          type="source"
          position={Position.Bottom}
          style={{
            background: '#555',
            width: '0px', // Handle size
            height: '0px', // Handle size
            bottom: '0px', // Move it closer to the image
            left: '50%',
            transform: 'translateX(-50%)', // Center horizontally
            position: 'absolute',
          }}
        />
      </div>

      {/* Node Label */}
      <div style={{ marginTop: '5px', fontSize: '12px' }}>{data.label}</div>
    </div>
  );
};

export default ImageNode;
