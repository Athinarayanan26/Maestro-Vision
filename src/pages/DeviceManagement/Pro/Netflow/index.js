import React, { useState, useRef } from "react";
import { Tabs, Tab, Box, Typography } from '@mui/material';
import { Button, Spinner, UncontrolledTooltip } from "reactstrap";
import Netflowconfig from './Netflowconfig';
import Netflowstats from './Netflowstats';
import { RiRefreshLine } from "react-icons/ri";
import './VerticalTabs.css';

const TabPanel = React.memo(function TabPanel(props) {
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
});

// Main Netflow component
const Netflow = () => {
  const [value, setValue] = useState(0);
  const configRef = useRef();
  const statsRef = useRef();
  const [isSaving, setIsSaving] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [isReloading, setIsReloading] = useState(false);
  const [hasConfigChanges, setHasConfigChanges] = useState(false);
  const [hasStatsSelected, setHasStatsSelected] = useState(false);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleSave = async () => {
    if (configRef.current) {
      setIsSaving(true);
      await configRef.current.handleSave();
      setIsSaving(false);
    }
  };

  const handleClear = async () => {
    if (statsRef.current) {
      setIsClearing(true);
      await statsRef.current.handleClearStats();
      setIsClearing(false);
    }
  };

  const handleReload = async () => {
    setIsReloading(true);
    try {
      if (value === 0 && configRef.current) {
        await configRef.current.fetchData();
      } else if (value === 1 && statsRef.current) {
        await statsRef.current.fetchData();
      }
    } finally {
      setIsReloading(false);
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <div className="d-flex justify-content-between align-items-center">
        <Tabs value={value} onChange={handleChange}>
          <Tab label="Configuration" />
          <Tab label="Statistics" />
        </Tabs>

        <div>
          <Button
            color="secondary"
            className="me-2"
            id="reloadNetflowStatsData"
            onClick={handleReload}
            disabled={isReloading}
          >
            {isReloading ? <Spinner size="sm" /> : <RiRefreshLine />}
          </Button>
          <UncontrolledTooltip target="reloadNetflowStatsData">
            Reload Data
          </UncontrolledTooltip>

          {value === 0 && (
            <Button
              color="primary"
              id="saveConfig"
              onClick={handleSave}
              disabled={isSaving || !hasConfigChanges}
            >
              {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line" />}
            </Button>
          )}
          {value === 1 && (
            <Button
              color="danger" 
              id="clearStats"
              onClick={handleClear}
              disabled={isClearing || !hasStatsSelected}
            >
              {isClearing ? <Spinner size="sm" /> : <i className="ri-delete-bin-line" />}
            </Button>
          )}
        </div>
      </div>

      <TabPanel value={value} index={0}>
        <Netflowconfig 
          ref={configRef} 
          onConfigChange={(hasChanges) => setHasConfigChanges(hasChanges)}
        />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Netflowstats 
          ref={statsRef}
          onSelectionChange={(hasSelected) => setHasStatsSelected(hasSelected)}
        />
      </TabPanel>
    </Box>
  );
};

Netflow.displayName = 'Netflow';
export default Netflow;
