import React from 'react';
import ReactFlow, { MiniMap, Controls, Background } from 'react-flow-renderer';

// Define the nodes in a tree structure
const nodeData = [
    {
        id: '1',
        data: { label: 'Root Node' },
        position: { x: 250, y: 0 },
        type: 'default',
    },
    {
        id: '2',
        data: { label: 'Child Node 1' },
        position: { x: 150, y: 100 },
        type: 'default',
    },
    {
        id: '3',
        data: { label: 'Child Node 2' },
        position: { x: 350, y: 100 },
        type: 'default',
    },
    {
        id: '4',
        data: { label: 'Child Node 1.1' },
        position: { x: 100, y: 200 },
        type: 'default',
    },
    {
        id: '5',
        data: { label: 'Child Node 1.2' },
        position: { x: 200, y: 200 },
        type: 'default',
    },
    {
        id: '6',
        data: { label: 'Child Node 2.1' },
        position: { x: 300, y: 200 },
        type: 'default',
    },
];

// Define the edges connecting the nodes
const edgeData = [
    { id: 'e1', source: '1', target: '2' },
    { id: 'e2', source: '1', target: '3' },
    { id: 'e3', source: '2', target: '4' },
    { id: 'e4', source: '2', target: '5' },
    { id: 'e5', source: '3', target: '6' },
];

// Tree Component
const Tree = () => {
    return (
        <ReactFlow
            nodes={nodeData}
            edges={edgeData}
            fitView
            style={{ width: '100%', height: '100vh' }}
        >
            <MiniMap />
            <Controls />
            <Background />
        </ReactFlow>
    );
};

export default Tree;
