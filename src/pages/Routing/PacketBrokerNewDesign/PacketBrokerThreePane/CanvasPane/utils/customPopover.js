import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { getDeviceStatsInfoAction } from '../../../../../../store/actions';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { TbMobiledata } from "react-icons/tb";
import { useReactFlow } from '@xyflow/react';
function CounterDataPopover({ counters }) {
    const [show, setShow] = useState(false);

    // useEffect(() => {
    //     if (show) {
    //         dispatch(getDeviceStatsInfoAction(deviceId));
    //         let interval = setInterval(() => {
    //             dispatch(getDeviceStatsInfoAction(deviceId));
    //         }, MINUTE_MS);
    //         return () => {
    //             clearInterval(interval);
    //         };
    //     }
    // }, [dispatch, show]);

  const handleMouseOver = () => setShow(true);
  const handleMouseOut = () => setShow(false);

  const countersArray = Object.entries(counters || {}).map(([key, value]) => ({ key, value }));

  return (
    <div onMouseEnter={handleMouseOver} onMouseLeave={handleMouseOut}>
      <TbMobiledata className='trafficstatpopup' />
      {show && (
        <div className='trafficonhover'>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {countersArray.map(({ key, value }, index) => (
                <li key={index} style={{ fontSize: '12px', color: '#333' ,  }}>
                {key}: {value}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CounterDataPopover;