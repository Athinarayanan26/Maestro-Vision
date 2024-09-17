import React from 'react';

// Custom Node Component that displays an image
const ImageNode = ({ data }) => {
  return (
    <div style={{

      textAlign: 'center'
    }}>
      <img 
        src={data.image} 
        alt={data.label} 
        style={{ width: '80px', height: '80px', borderRadius: '50%' }} 
      />
      <div>{data.label}</div>
    </div>
  );
};

export default ImageNode;
