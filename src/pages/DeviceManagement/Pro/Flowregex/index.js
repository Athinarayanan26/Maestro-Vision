import React, { useState, useEffect } from "react";
import { Tabs, Tab, Box, Typography } from '@mui/material';
import FlowregexConfig from "./FlowregexConfig"
import Flowregexstats from "./Flowregexstats"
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
function Flowregex() {
    const [value, setValue] = useState(0);

    const handleChange = (event, newValue) => {
      setValue(newValue);
    };
  return (
  <>
      <Box sx={{ width: '100%' }}>
      <Tabs value={value} onChange={handleChange} aria-label="horizontal tabs example">
        <Tab label="Configuration" />
        <Tab label="Statistics" />
      </Tabs>
      <TabPanel value={value} index={0}>
        <FlowregexConfig/>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Flowregexstats/>
      </TabPanel>
    </Box>
  </>
  );
}

export default Flowregex;