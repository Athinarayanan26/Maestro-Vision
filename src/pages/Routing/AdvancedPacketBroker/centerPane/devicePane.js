import React, { useState, useEffect } from 'react';
import { Stack, TextField, Card, Grid } from '@mui/material';
import { getDevicesData } from '../../../../store/actions';
import { useSelector, useDispatch } from 'react-redux';
const DevicePane = () => {
  const dispatch = useDispatch();
  const deviceLists = useSelector(
    (state) => state.DevicesListData.getDevicesData
  );
  const [filteredDeviceList, setFilteredDeviceList] = useState([]);
  useEffect(() => {
    dispatch(getDevicesData());
  }, [dispatch]);

  const Nodes = [
    { id: '172.27.1.1' },
    { id: '172.27.1.2' },
    { id: '172.27.1.3' },
    { id: '172.27.1.4' },
    { id: '172.27.1.5' },
    { id: '172.27.1.6' },
    { id: '172.27.1.7' },
    { id: '172.27.1.8' },
    { id: '172.27.1.9' },
    { id: '172.27.1.10' },
    { id: '172.27.1.11' },
    { id: '172.27.1.12' },
    { id: '172.27.1.13' },
    { id: '172.27.1.14' },
    { id: '172.27.1.15' },
    { id: '172.27.1.16' },
    { id: '172.27.1.17' },
    { id: '172.27.1.18' },
    { id: '172.27.1.19' },
    { id: '172.27.1.119' },
    { id: '172.27.1.192' },
    { id: '172.27.1.193' },
    { id: '172.27.1.195' },
    { id: '172.27.1.195' },
    { id: '172.27.1.196' },
    { id: '172.27.1.197' },
  ];
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const handleNodeSelection = (nodeId) => {
    setSelectedNodeId(nodeId);
    setIsOpen(true);
  };
  const handleBackButton = () => {
    setSelectedNodeId(null);
    setIsOpen(false);
  };
  return (
    <div>
      <div style={{ position: 'sticky' }}>
        {isOpen ? (
          <div>
            <button onClick={handleBackButton} style={{ color: 'white', padding: '5px 10px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Back</button>
            <input type="text" placeholder="Search..." style={{ padding: '5px 10px', border: 'none', borderRadius: '5px', cursor: 'text' }} />
          </div>
        ) : (
          <input type="text" placeholder="Search..." style={{ padding: '5px 10px', border: 'none', borderRadius: '5px', cursor: 'text' }} />
        )}
      </div>
      <div style={{
        overflow: 'auto',
        maxHeight: '100vh',
        minHeight: '100vh',
        flexDirection: 'column',
        gap: '8px',
        position: 'relative',
        scrollbarWidth: 'thin',
        scrollbarColor: 'darkgray white',
        scrollbarTrackColor: 'white',
        scrollbarThumbColor: 'darkgray',
        scrollbarThumbRadius: '4px',
        scrollbarThumbBorder: '2px solid white',
        padding: '6px',
        borderRadius: '5px',
      }}>

        {isOpen ? (
          Nodes.map((node, index) => {
            return (
              <div key={index}>

                <Grid
                  item
                  xs="auto" sm="auto" md="auto"
                  direction="column"
                >
                  <Card style={{ backgroundColor: '1px solid #686D76', padding: '7px' }}>
                    {node.id}
                  </Card>
                </Grid>
              </div>
            );
          })
        ) : (

          Nodes.map((node, index) => {
            return (
              <div key={index}>

                <Grid
                  item
                  xs="auto" sm="auto" md="auto"
                  direction="column"
                  justifyContent="center"
                  alignItems="flex-start"
                >
                  <Card onClick={() => handleNodeSelection(node.id)} style={{ backgroundColor: selectedNodeId === node.id ? '#e0e0e0' : 'white', border: selectedNodeId === node.id ? '1px solid blue' : '1px solid #686D76', padding: '7px' }}>
                    {node.id}
                  </Card>
                </Grid>
              </div>
            );
          })
        )}
      </div>
    </div>

  );
};

export default DevicePane;

