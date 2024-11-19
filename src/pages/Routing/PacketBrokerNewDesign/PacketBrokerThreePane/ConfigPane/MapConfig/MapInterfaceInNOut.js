import React, {  useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ColumnChart} from "../../../../../Charts/ColumnCharts";
import { Row, Col } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { getDeviceStatsInfoAction } from "../../../../../../store/actions";
const MapInterfaceStats = (props) => {
  const { EditMap, deviceId} = useAdvancedPacketBroker();
  const portChannelData = useSelector((state) => state?.Interface_reducer?.interfaceData?.portChannelDTOList);
  const dispatch = useDispatch();

useEffect(() => {
    if (deviceId) {
        dispatch(getDeviceStatsInfoAction(deviceId));
    }
}, [dispatch, deviceId]);

const devicestatsdata = useSelector(
  (state) => state.DevicesListData.devicestatsdata
);


const updateInterfaceListWithMemberPorts = (toInterfaces,portChannelData) => {
  const updatedInterfaces = toInterfaces.map((iface) => {
    // Check if the interface name matches a port channel
    const matchingPortChannel = portChannelData?.find(
      (pc) => pc.name === iface
    );
    // If a matching port channel is found, replace interface with memberPorts
    if (matchingPortChannel) {
      return matchingPortChannel.memberPorts;
    }
    // Otherwise, return the original interface (no changes)
    return iface;
  });
  // Flatten the updated interface list to ensure it doesn't have nested arrays
  return updatedInterfaces.flat();
};

// Count interfaces in "from" and "to"
const fromCount = EditMap && EditMap.from ? EditMap.from.split(',') : [];
const toCount = updateInterfaceListWithMemberPorts(EditMap && EditMap.to ? EditMap.to.split(',') : [],portChannelData)
const mapid = EditMap?.mapId;

function getInterfaceStats(EditMap, devicestatsdata) {
  const fromInterfaces = EditMap && EditMap.from ? EditMap.from.split(',') : [];
  const toPortChannelInterface = portChannelData && portChannelData != undefined ? portChannelData.map((portChannel)=>{return portChannel.memberPorts }) : [];
  
  //const toInterfaces = EditMap && EditMap.to ? EditMap.to.split(',') : [];
  const toInterfaces = updateInterfaceListWithMemberPorts(EditMap && EditMap.to ? EditMap.to.split(',') : [],portChannelData)
  const allInterfaces = [...fromInterfaces, ...toInterfaces];

  const stats = devicestatsdata?.interfaceStatistics?.filter(stat =>
      allInterfaces.includes(stat.interfaceName)
  );

  return stats;
}

const statistics = getInterfaceStats(EditMap, devicestatsdata);



const filteredData = Array.isArray(statistics)
  ? statistics.map(({ interfaceName, counter }) => ({
      interfaceName,
      packetIn: counter?.packetIn || 0,
      packetOut: counter?.packetOut || 0,
  }))
  : [];


// Filter interfaceName and packetIn (2 times)
const packetInData = Array.isArray(filteredData)
  ? filteredData.map(({ interfaceName, packetIn }) => ({
      x: fromCount.includes(interfaceName) ? interfaceName : "",
      y: packetIn,
  }))
  : [];

// Filter interfaceName and packetOut (3 times)
const packetOutData = Array.isArray(filteredData)
  ? filteredData.map(({ interfaceName, packetOut }) => ({
      x: toCount.includes(interfaceName) ? interfaceName : "",
      y: packetOut,
  }))
  : [];

const finalfilteredData = [...packetInData.filter(item => item.x !== ""), ...packetOutData.filter(item => item.x !== "")];
  return (
    <React.Fragment>
      <Row>
        <Col md={12}>
        <div className="chart-container" style={{ width: '100%' }}>
            {EditMap != undefined ? <>
                <ColumnChart mapid={mapid} packetIn={packetInData} packetOut={packetOutData} filterdata={finalfilteredData} incount={fromCount.length} outcount={toCount.length}/>
        
            </>: <>
            <p>No data found.</p>
            </>}
       </div>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default MapInterfaceStats;
