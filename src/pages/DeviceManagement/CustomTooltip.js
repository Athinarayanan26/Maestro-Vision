import React from 'react';
import { Tooltip } from 'reactstrap';

const CustomTooltip = ({ target, data }) => {
  const [tooltipOpen, setTooltipOpen] = React.useState(false);

  const toggle = () => setTooltipOpen(!tooltipOpen);

  if (!data) return null;

  return (
    <Tooltip
      isOpen={tooltipOpen}
      target={target}
      toggle={toggle}
      placement="top"
      trigger="hover"
    >
      {data}
    </Tooltip>
  );
};

export default CustomTooltip;
