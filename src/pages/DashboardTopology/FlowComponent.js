import React from 'react';
import { ReactFlow } from '@xyflow/react';
import { MiniMap, Controls, Background } from '@xyflow/react';
const nodes = [
  {
    id: 'nodes/10.200.10.251',
    data: { label: '10.200.10.251' },
    position: { x: 100, y: 100 },
    style: { width: 50, height: 50 },
    title: "Device: 10.200.10.251\nOS: 10.200.10.251\nVendor: Edgecore\nMAC Address: 3C:2C:99:67:58:C8\nModel: x86_64-accton_as7712_32x-r0"
  },
  {
    id: 'nodes/10.200.10.195',
    data: { label: '10.200.10.195' },
    position: { x: 300, y: 100 },
    style: { width: 50, height: 50 },
    title: "Device: 10.200.10.195\nOS: 10.200.10.195\nVendor: Micas\nMAC Address: 74:90:1F:00:31:D4\nModel: x86_64-micas_m2-w6510-48v8c-r0"
  },
];

const edges = [
  {
    id: 'edge-1',
    source: 'nodes/10.200.10.251',
    target: 'nodes/10.200.10.195',
    label: 'eth0 | eth0',
  },
  // Add more edges here as necessary
];

const FlowComponent = () => {
  const handleMouseEnter = (event, node) => {
    const title = node.title;
    const tooltip = document.createElement('div');
    tooltip.innerHTML = title;
    tooltip.style.position = 'absolute';
    tooltip.style.background = 'white';
    tooltip.style.border = '1px solid black';
    tooltip.style.padding = '5px';
    tooltip.style.zIndex = 10;
    document.body.appendChild(tooltip);

    const { clientX: mouseX, clientY: mouseY } = event;
    tooltip.style.left = `${mouseX + 10}px`;
    tooltip.style.top = `${mouseY + 10}px`;

    node.tooltip = tooltip;
  };

  const handleMouseLeave = (node) => {
    if (node.tooltip) {
      document.body.removeChild(node.tooltip);
      node.tooltip = null;
    }
  };

  return (
    <div style={{ height: '500px' }}>
      <ReactFlow
        elements={[...nodes, ...edges]}
        onElementMouseEnter={(event, element) => {
          if (element.data) {
            handleMouseEnter(event, element.data);
          } else if (element.source || element.target) {
            handleMouseEnter(event, element);
          }
        }}
        onElementMouseLeave={(event, element) => {
          if (element.data) {
            handleMouseLeave(element.data);
          } else if (element.source || element.target) {
            handleMouseLeave(element);
          }
        }}
      >
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
};

export default FlowComponent;
