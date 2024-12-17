import React from 'react';
import { Tooltip } from 'reactstrap';

const CustomTooltip = ({ id, text }) => {
  const [tooltipOpen, setTooltipOpen] = React.useState(false);

  const toggle = () => setTooltipOpen(!tooltipOpen);

  if (!id || !text) return null;

  return (
    <>
      <style>
        {`
          .custom-tooltip {
            opacity: 1 !important;
          }

          .custom-tooltip .tooltip-inner {
            background-color: #4a4a4a !important;
            color: #ffffff;
            border-radius: 8px;
            padding: 8px 12px;
            font-size: 12px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
            max-width: 200px;
            transition: opacity 0.2s ease-in-out;
          }

          .custom-tooltip .tooltip-arrow::before {
            border-top-color: #4a4a4a !important;
          }

          .custom-tooltip.bs-tooltip-top .tooltip-arrow {
            bottom: -4px;
          }
        `}
      </style>
      <Tooltip
        isOpen={tooltipOpen}
        target={id}
        toggle={toggle}
        placement="top"
        trigger="hover"
        delay={{ show: 200, hide: 100 }}
        className="custom-tooltip"
      >
        {text}
      </Tooltip>
    </>
  );
};

export default CustomTooltip;