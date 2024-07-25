import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { getDeviceStatsInfoAction } from '../../../../../../store/actions';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { TbMobiledata } from "react-icons/tb";
import { useReactFlow } from '@xyflow/react';
function CounterDataPopover({ counters }) {
    const { deviceId } = useAdvancedPacketBroker();
    const dispatch = useDispatch();
    const [show, setShow] = useState(false);
    const MINUTE_MS = 15000;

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
      {/* Trigger element */}
      <TbMobiledata style={{ color: 'blue', cursor: 'pointer', fontSize: '18px' }} />

      {/* Popover content */}
      {show && (
        <div style={{
          position: 'absolute',
          backgroundColor: 'white',
          borderRadius: '4px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          padding: '8px',
          marginTop: '8px',
          zIndex: 9999,
        }}>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {countersArray.map(({ key, value }, index) => (
              <li key={index} style={{ fontSize: '12px', color: '#333' }}>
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

// {countersArray.map((stats, index) => (
//     <ul key={index} style={{ listStyleType: 'none', padding: 0 }}>
//             <li  style={{ fontSize: '12px', color: '#333' }}>
//                packetIn: {stats?.packetIn}
//             </li>
//             <li  style={{ fontSize: '12px', color: '#333' }}>
//             packetInDiscard: {stats?.packetInDiscard}
//             </li>
//             <li  style={{ fontSize: '12px', color: '#333' }}>
//             packetInError: {stats?.packetInError}
//             </li>
//             <li  style={{ fontSize: '12px', color: '#333' }}>
//                 packetOut: {stats.packetOut}
//             </li>
//             <li  style={{ fontSize: '12px', color: '#333' }}>
//             packetOutDiscard: {stats?.packetOutDiscard}
//             </li>
//             <li key={index} style={{ fontSize: '12px', color: '#333' }}>
//             packetOutError: {stats?.packetOutError}
//             </li>
       
//     </ul>
//      ))}