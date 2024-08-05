import React from 'react';
import { useStore } from '@xyflow/react';

const transformSelector = (state) => state.transform;

export default function Sidebar({ nodes, setNodes }) {
  const transform = useStore(transformSelector);

  return (
    <aside>
      {nodes
        .filter(node => node.type === 'newFilter')
        .map((node) => (
          <div key={node.id}>
            Node {node.id} - x: {node.position.x.toFixed(2)}, y:{' '}
            {node.position.y.toFixed(2)}
          </div>
        ))}
    </aside>
  );
}
