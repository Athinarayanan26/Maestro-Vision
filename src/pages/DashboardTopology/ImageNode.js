import React from 'react';
import { Handle, Position } from '@xyflow/react';

const ImageNode = ({ data }) => {
  
  return (
    <div
      style={{
        textAlign: 'center',
        width: '100px', 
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
            bottom: '1px',
            left: '50%',
            transform: 'translateX(-50%)', 
            position: 'absolute',
          }}
        />
      </div>

      {/* Node Label */}
      <div style={{ 
        marginTop: '5px', 
        fontSize: '12px',
        textAlign: 'center',
        width: '100%', // Set width to 100% of the container
      }}>
        {data.hostname} <span style={{ color: 'grey', fontWeight: '200' ,fontSize:'9px'}}>({data.device})</span>
      </div>    
      </div>
  );
};

export default ImageNode;