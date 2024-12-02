import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ColumnChart } from "../../../../../Charts/ColumnCharts";
import { Row, Col } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { getDeviceStatsInfoAction } from "../../../../../../store/actions";
import { getIngressStatsData } from "../../../../../../store/AdvancedPacketBroker/action";

const MapInterfaceStats = (props) => {
  const { EditMap, deviceId, selectedDeviceOSVersion } = useAdvancedPacketBroker();
  const portChannelData = useSelector((state) => state?.Interface_reducer?.interfaceData?.portChannelDTOList);
  const dispatch = useDispatch();


  const { pro_getingressstatsdata } = useSelector((state) => ({
    pro_getingressstatsdata: state?.AdvancedPP_reducer?.pro_getingressstatsdata,
  }));

  useEffect(() => {
    if (deviceId) {
      if (selectedDeviceOSVersion === "OCTEONTX") {
        dispatch(getIngressStatsData({ "deviceId": deviceId }))
      } else {
        dispatch(getDeviceStatsInfoAction(deviceId));
      }
    }
  }, [dispatch, deviceId]);

  const devicestatsdata = useSelector(
    (state) => state.DevicesListData.devicestatsdata
  );



  const updateInterfaceListWithMemberPorts = (toInterfaces, portChannelData) => {
    const updatedInterfaces = toInterfaces.map((iface) => {
      if (selectedDeviceOSVersion !== "OCTEONTX"){
        const matchingPortChannel = portChannelData?.find(
          (pc) => pc.name === iface
        );
        if (matchingPortChannel) {
          return matchingPortChannel.memberPorts;
        }
        return iface;
      }else{
        console.log("Octeontx tool port stats")
      }

    });
    return updatedInterfaces.flat();
  };


  const fromCount = EditMap && EditMap.from ? EditMap.from.split(',') : [];
  const toCount = selectedDeviceOSVersion !== "OCTEONTX" ? updateInterfaceListWithMemberPorts(EditMap && EditMap.to ? EditMap.to.split(',') : [], portChannelData) : updateInterfaceListWithMemberPorts(EditMap && EditMap.to ? EditMap.to.split(',') : [], [])
  const mapid = selectedDeviceOSVersion === "SONIC" ? EditMap?.mapId : (EditMap !== null && EditMap !== undefined ? EditMap["Group ID"] : []) 


  console.log(fromCount)
  console.log(toCount)
  console.log(mapid)


  function getInterfaceStats(EditMap, devicestats) {
    const fromInterfaces = EditMap && EditMap.from ? EditMap.from.split(',') : [];
    const toPortChannelInterface = portChannelData && portChannelData != undefined ? portChannelData.map((portChannel) => { return portChannel.memberPorts }) : [];

    //const toInterfaces = EditMap && EditMap.to ? EditMap.to.split(',') : [];
    const toInterfaces = updateInterfaceListWithMemberPorts(EditMap && EditMap.to ? EditMap.to.split(',') : [], portChannelData)
    const allInterfaces = [...fromInterfaces, ...toInterfaces];
    const oncteontxstats = {}
    const stats = selectedDeviceOSVersion !== "OCTEONTX" ? devicestats?.interfaceStatistics?.filter(stat => allInterfaces.includes(stat.interfaceName)) : devicestats["Id"] && typeof devicestats["Id"] === 'object'
      ? Object.keys(devicestats["Id"])
        .filter(key => allInterfaces.includes(key))
        .map(key =>  {
          oncteontxstats['interfaceName']=key
          oncteontxstats['counter']=devicestats["Id"][key]
          return oncteontxstats;
        })
      : "";
    return stats;
  }

  const statistics = getInterfaceStats(EditMap, selectedDeviceOSVersion !== "OCTEONTX" ? devicestatsdata : pro_getingressstatsdata);



  const filteredData = Array.isArray(statistics)
    ? selectedDeviceOSVersion !== "OCTEONTX" ? statistics.map(({ interfaceName, counter }) => ({
      interfaceName,
      packetIn: counter?.packetIn || 0,
      packetOut: counter?.packetOut || 0,
    })) : statistics.map(({ interfaceName, counter }) => ({
      interfaceName, packetIn: counter['In Packets'] || 0, packetOut: counter['Out Packets'] || 0,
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
              <ColumnChart mapid={mapid} packetIn={packetInData} packetOut={packetOutData} filterdata={finalfilteredData} incount={fromCount.length} outcount={toCount.length} />

            </> : <>
              <p>No data found.</p>
            </>}
          </div>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default MapInterfaceStats;
