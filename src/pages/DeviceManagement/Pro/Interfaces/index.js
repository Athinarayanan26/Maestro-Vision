
import React, { useState, useEffect } from "react";
import { Tabs, Tab, Box, Typography } from '@mui/material';
import InterfaceConfigs from './InterfaceConfigs';
import InterfaceStats from './InterfaceStats';
import ElagIndex from './Elag/Elagindex';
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
    </Box>
  );
}

export default Statistics;