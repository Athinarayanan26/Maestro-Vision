
import React, { useState, useEffect } from "react";
import { Tabs, Tab, Box, Typography } from '@mui/material';
import InterfaceConfigs from './InterfaceConfigs';
import InterfaceStats from './InterfaceStats';
import ElagIndex from './Elag/Elagindex';
import TCPReassIndex from './TCP_Reass/TCPReassIndex';
import TCP_ENCPindex from './TCPENCAP/TCP_ENCPindex';
import TCPIPIndex from './TCPIP_Stack/TCPIPIndex';
import IPReass from './IPReassembly/IPReass';
import SIP from './SIP/SIP';
import './VerticalTabs.css';
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}
function Statistics(props) {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
    return (
      <Box sx={{ width: '100%' }}>
      <Tabs value={value} onChange={handleChange} aria-label="horizontal tabs example">
        <Tab label="Configuration" />
        <Tab label="Statistics" />
        <Tab label="ELAG" />
        <Tab label="TCP Reassembly" />
        <Tab label="TCP Encapsulation" />
        <Tab label="TCP/IP Stack" />
        <Tab label="IP Reassembly" />
        <Tab label="SIP" />
      </Tabs>
      <TabPanel value={value} index={0}>
        <InterfaceConfigs/>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <InterfaceStats/>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <ElagIndex/>
      </TabPanel>
      <TabPanel value={value} index={3}>
        <TCPReassIndex/>
      </TabPanel>
      <TabPanel value={value} index={4}>
        <TCP_ENCPindex/>
      </TabPanel>
      <TabPanel value={value} index={5}>
        <TCPIPIndex/>  
      </TabPanel>
      <TabPanel value={value} index={6}>
        <IPReass/>  
      </TabPanel>
      <TabPanel value={value} index={7}>
        <SIP/>
      </TabPanel>
    </Box>
  );
}

export default Statistics;