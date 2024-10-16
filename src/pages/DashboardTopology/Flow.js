import React from 'react';
import ReactFlow, { MiniMap, Controls, Background } from 'react-flow-renderer';

const nodeData = [
    {
        id: 'node1',
        data: {
            image: 'https://w7.pngwing.com/pngs/252/1006/png-transparent-computer-mouse-optical-mouse-computer-icons-gateway-business-computer-mouse-blue-computer-network-electronics.png',
            label: '10.200.10.234'
        },
        position: { x: 0, y: 0 },
        type: 'default'
    },
    {
        id: 'node2',
        data: {
            image: 'https://w7.pngwing.com/pngs/252/1006/png-transparent-computer-mouse-optical-mouse-computer-icons-gateway-business-computer-mouse-blue-computer-network-electronics.png',
            label: '10.200.10.251'
        },
        position: { x: 200, y: 0 },
        type: 'default'
    },
    {
        id: 'node3',
        data: {
            image: 'https://w7.pngwing.com/pngs/252/1006/png-transparent-computer-mouse-optical-mouse-computer-icons-gateway-business-computer-mouse-blue-computer-network-electronics.png',
            label: '10.200.10.195'
        },
        position: { x: 400, y: 0 },
        type: 'default'
    },
    {
        id: 'node4',
        data: {
            image: 'https://w7.pngwing.com/pngs/252/1006/png-transparent-computer-mouse-optical-mouse-computer-icons-gateway-business-computer-mouse-blue-computer-network-electronics.png',
            label: '10.200.10.253'
        },
        position: { x: 0, y: 150 },
        type: 'default'
    },
];

const edgeData = [
    {
        id: 'edge1',
        source: 'node2',
        target: 'node4',
        label: 'Connection 1',
    },
    {
        id: 'edge2',
        source: 'node2',
        target: 'node3',
        label: 'Connection 2',
    },
];

const nodeTypes = {
    imageNode: ({ data }) => (
        <div style={{ textAlign: 'center', border: '1px solid #777', borderRadius: '5px', padding: '5px' }}>
            <img src={data.image} alt={data.label} style={{ width: 50, height: 50 }} />
            <div>{data.label}</div>
        </div>
    ),
};

const Flow = () => {
    return (
        <ReactFlow
            nodes={nodeData}
            edges={edgeData}
            nodeTypes={nodeTypes}
            fitView
            style={{ width: '100%', height: '100vh' }}
        >
            <MiniMap />
            <Controls />
            <Background />
        </ReactFlow>
    );
};

export default Flow;
