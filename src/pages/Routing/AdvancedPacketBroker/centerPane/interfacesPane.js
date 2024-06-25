import React, { useState  } from 'react';
import './style.css';
import { Grid, Card, Skeleton } from '@mui/material';

export default function InterfacesPane() {
  const [isNodesAvilable, setIsNodesAvailable] = useState(false);
  const [nodeState, setNodesState] = useState("interface");
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const interfaces = [
    { id: 'Ethernet1' },
    { id: 'Ethernet2' },
    { id: 'Ethernet3' },
    { id: 'Ethernet4' },
    { id: 'Ethernet5' },
    { id: 'Ethernet6' },
    { id: 'Ethernet7' },
    { id: 'Ethernet8' },
    { id: 'Ethernet9' },
    { id: 'Ethernet10' },
    { id: 'Ethernet11' },
    { id: 'Ethernet12' },
    { id: 'Ethernet13' },
    { id: 'Ethernet14' },
    { id: 'Ethernet15' },
    { id: 'Ethernet16' },
    { id: 'Ethernet17' },
    { id: 'Ethernet18' },
    { id: 'Ethernet19' },
    { id: 'Ethernet20' },
    { id: 'Ethernet21' },
    { id: 'Ethernet22' },
    { id: 'Ethernet23' },
    { id: 'Ethernet24' },
    { id: 'Ethernet25' },
    { id: 'Ethernet26' },
    { id: 'Ethernet27' },
    { id: 'Ethernet28' },
    { id: 'Ethernet29' },
  ];
  const renderSkeletons = () => {
    const skeletons = [];
    for (let i = 0; i < 35; i++) {
      skeletons.push(
        <Skeleton key={i} variant="rounded" id='AvailableInterfacesSkeleton' />
      );
    }
    return skeletons;
  };
  const renderInterface = () => (
    <Grid
      container
      direction="row"
      justifyContent="center"
      alignItems="flex-end"
      spacing={{ xs: 1, md: 1 }}
      style={{ overflowY: 'auto', maxHeight: '10vh', minHeight: '100vh' }}
    >
      {interfaces.map((eth , index) => (
        <Grid
          item
          xs="auto" sm="auto" md="auto"
          key={index}
          direction="column"
          justifyContent="center"
          alignItems="flex-start"
          onDragStart={(event) => onDragStart(event, 'input')}
          draggable
        >
          <Card style={{ backgroundColor: 'lightblue', padding: '7px', margin: '5px' }}>
            {eth}
          </Card>
        </Grid>
      ))}
    </Grid>
  );
  const renderPortchannel = () => (
    <Grid
      container
      direction="row"
      justifyContent="center"
      alignItems="flex-end"
      spacing={{ xs: 1, md: 1 }}
      style={{ overflowY: 'auto', maxHeight: '10vh', minHeight: '100vh' }}
    >
      {Devices.map((number) => (
        <Grid
          item
          xs="auto" sm="auto" md="auto"
          key={number}
          direction="column"
          justifyContent="center"
          alignItems="flex-start"
          onDragStart={(event) => onDragStart(event, 'input')}
          draggable
        >
          <Card style={{ backgroundColor: 'lightblue', padding: '7px', margin: '5px' }}>
            {number}
          </Card>
        </Grid>
      ))}
    </Grid>
  );
  console.log(nodeState);

  return (
    <>
      {nodeState === 'interface' && renderInterface()}
      {nodeState === 'skeleton' && renderSkeletons()}
      {nodeState === 'portchannel' && renderPortchannel()}
    </>
  );
};

