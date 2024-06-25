import React from 'react';
import { Button, Box, ButtonGroup } from '@mui/material';
import { FaChevronUp, FaChevronDown } from 'react-icons/fa';
import { LuZoomOut, LuZoomIn } from "react-icons/lu";
import { MdFitScreen } from "react-icons/md";
import Popper from '@mui/material/Popper';
const ToolsPane = ({ toggleFirst, isFirstCollapsed, toggleCenterBottom, isCenterBottomCollapsed }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;

  return (
    <div style={{ display: 'flex', width: '5%', height: '100vh' }}>
      <ButtonGroup
        orientation="vertical"
        aria-label="Vertical button group"
        variant="text"
      >
        <Button key="three"><LuZoomOut /> </Button>
        <Button key="three"> <LuZoomIn /></Button>
        <Button key="three"><MdFitScreen /></Button>
        <Button aria-describedby={id} type="button" onClick={handleClick}>
          Toggle
        </Button>

        <Popper
          placement="left"
          disablePortal={false}
          modifiers={[
            {
              name: 'flip',
              enabled: true,
              options: {
                altBoundary: true,
                rootBoundary: 'document',
                padding: 8,
              },
            },
            {
              name: 'preventOverflow',
              enabled: true,
              options: {
                altAxis: true,
                altBoundary: true,
                tether: true,
                rootBoundary: 'document',
                padding: 8,
              },
            },

          ]}
          id={id} open={open} anchorEl={anchorEl}
        >

          <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
            The content of the Popper.
          </Box>
        </Popper>
      </ButtonGroup>
    </div>
  );
};

export default ToolsPane;
