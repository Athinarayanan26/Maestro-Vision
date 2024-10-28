import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Row,
  UncontrolledTooltip,
  Placeholder,
} from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { getInterfaceData } from "../../../store/Interfaces/action";
import { Modals } from "../../Layer/XConnect/Modal";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import "../XConnect/App.css";
import PortUP from "../../../assets/images/device/image (8).png";
import PortDOWN from "../../../assets/images/device/image (9).png";
import PortRED from "../../../assets/images/device/image (7).png";
import QSPF from "../../../assets/images/device/qspf.png";
import { useParams } from "react-router-dom";
import { SimplePie } from "../../Charts/PieCharts";
import { toast } from 'react-toastify';

const Interface = (props) => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "DPB-NMS" + " | Interface";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const deviceVersion = useParams().osVersion;
  const [goldstonemodalProps, setGoldstoneModalProps] = useState();
  const [modalProps, setModalProps] = useState({ section: "" });
  const [interfaceData, setInterfaceData] = useState([]);
  const [interfaceDataSearch, setInterfaceDataSearch] = useState([]);
  const [piuInterfaceData, setPiuInterfaceData] = useState([]);
  const [portChannelData, setportChannelData] = useState([]);
  const [portchannelSearch, setPortchannelDataSearch] = useState([]);
  const [rightColumn, setRightColumn] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState({});
  const [deviceID, setDeviceID] = useState(deviceIpAddress);
  const [showDeviceSelection, setShowDeviceSelection] = useState(true);
  const [searchValue, setSearchValue] = useState("");


  // redux data
  const interfaceDataSet = useSelector(
    (state) => state.Interface_reducer?.interfaceData
  );
  const InterfaceDataLoading = useSelector(
    (state) => state.Interface_reducer?.InterfaceDataLoading
  );



  const upCount = interfaceDataSet?.interfaceList?.filter(
    (interfaces) => interfaces?.operationStatus?.toLowerCase() === "up"
  )?.length;

  const downCount = interfaceDataSet?.interfaceList?.filter(
    (interfaces) => interfaces?.operationStatus?.toLowerCase() === "down"
  )?.length;


  const speeds = interfaceDataSet?.interfaceList?.map((interfaces) =>
    interfaces?.speed?.toLowerCase()
  );

  const speedCounts = speeds?.reduce((acc, speed) => {
    acc[speed] = (acc[speed] || 0) + 1;
    return acc;
  }, {});

  const toggleRightColumn = () => {
    setRightColumn(!rightColumn);
  };

  const chosenDeviceInfo = (event, deviceInfo) => {
    setInterfaceData([]);
    setShowDeviceSelection(false);
    setDeviceInfo(deviceInfo);
    dispatch(getInterfaceData(deviceIpAddress));
  };

  useEffect(() => {
    dispatch(getInterfaceData(deviceIpAddress));
  }, [deviceIpAddress, showModal]);

  useEffect(() => {
    setInterfaceData(interfaceDataSet?.interfaceList);
    setInterfaceDataSearch(interfaceDataSet?.interfaceList);
    setPiuInterfaceData(interfaceDataSet?.piuList);
    setportChannelData(interfaceDataSet?.portChannelDTOList);
    setPortchannelDataSearch(interfaceDataSet?.portChannelDTOList);

    // Apply search filter if there's a search value
    if (searchValue) {
      searchByDeviceId(searchValue);
    }
  }, [interfaceDataSet, showModal]);

  const [interfaceNodes, ups, downs] = [
    interfaceDataSet?.interfaceList?.length + interfaceDataSet?.piuList?.length,
    interfaceDataSet?.interfaceList?.filter(
      (interfaces) => interfaces.operation_status?.toLowerCase() === "up"
    ),
    interfaceDataSet?.interfaceList?.filter(
      (interfaces) => interfaces.operation_status?.toLowerCase() === "down"
    ),
  ];

  const searchByDeviceId = (val) => {
    setSearchValue(val);
    if (!val) {
      setInterfaceData(interfaceDataSearch);
      setportChannelData(portchannelSearch);
    } else {
      val = val.toLowerCase();
      setInterfaceData(
        interfaceDataSearch?.filter((device) =>
          device.name.toLowerCase().includes(val)
        )
      );
      setportChannelData(
        portchannelSearch?.filter((device) =>
          device.name.toLowerCase().includes(val)
        )
      );
    }
  };

  const NoInterface =
    !interfaceDataSet?.interfaceList ||
    interfaceDataSet.interfaceList.length === 0;

  // Ensure speedCounts is defined and has values
  const hasSpeedCounts = speedCounts && Object.keys(speedCounts).length > 0;

  return (
    <React.Fragment>
      <ToastContainer />
      <div>

        <>
          <Row className="mb-3 pb-1">
            <Col xs={12}>
              <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                <div className="flex-grow-1">
                 
                </div>
                <div className="mt-3 mt-lg-0">
                  <form action="#">
                    <Row className="g-3 mb-0 align-items-center">
                     
                      <div className="col-auto"></div>
                      <div className="col-auto">
                        <Col className="col-sm">
                          <div className="d-flex justify-content-sm-end">
                            <div className="search-box ms-2">
                              <input
                                type="text"
                                className="form-control search"
                                placeholder="Search Interface Name"
                                id="searchdevicelist"
                                value={searchValue}
                                onChange={(e) =>
                                  searchByDeviceId(e.target.value)
                                }
                              />
                              <i className="ri-search-line search-icon"></i>
                            </div>
                          </div>
                          <UncontrolledTooltip
                            placement="bottom"
                            target="searchdevicelist"
                          >
                            Give Interface Name to search
                          </UncontrolledTooltip>
                        </Col>
                      </div>
                      <div className="col-auto">
                        <button
                          type="button"
                          className="btn btn-primary btn-icon waves-effect waves-light layout-rightside-btn"
                          onClick={() => {
                            dispatch(getInterfaceData(deviceIpAddress));
                            setSearchValue("");
                          }}
                          id="tooltipBottom"
                        >
                          <i className="ri-refresh-line"></i>
                        </button>
                        <UncontrolledTooltip
                          placement="bottom"
                          target="tooltipBottom"
                        >
                          Refresh
                        </UncontrolledTooltip>
                      </div>
                    </Row>
                  </form>
                </div>
              </div>
            </Col>
          </Row>
   
        </>
 
        <>
          {deviceVersion === "goldstone" && (
            <>
              {piuInterfaceData && piuInterfaceData?.length !== 0 && (
                <div className="mb-5">
                  <h1 style={{ paddingLeft: "15px" }}>
                    <b>Transponder</b>
                  </h1>
                  {/* Other transponder content */}
                </div>
              )}
              <div
                className="d-flex flex-wrap gap-3 justify-content-around px-2"
                style={{ minWidth: "218px !important" }}
              >
                {InterfaceDataLoading ? (
                  [...Array(4)].map((_, index) => (
                    <Placeholder key={index} animation="glow" className="m-2">
                      <Placeholder style={{ width: '110px', height: '70px' }} />
                    </Placeholder>
                  ))
                ) : (
                  (piuInterfaceData || []).map((piu) => {
                    return (
                      <div
                        key={piu?.name}
                        className="border border-dark rounded-3 d-flex align-items-center p-2 interfaces-list"
                        // style={{
                        //   backgroundColor: '#ffffff',
                        //   transition: 'background-color 0.3s ease',
                        //   ':hover': {
                        //     backgroundColor: 'red',
                        //   }
                        // }}
                        onClick={() => {
                          setGoldstoneModalProps(piu);
                          setModalProps({ section: deviceVersion });
                          setDeviceID(deviceIpAddress);
                          setShowModal(true);
                        }}
                      >
                        <span className="ps-2">
                        <b>{/* <h5>{piu?.name}</h5> */}</b>
                        </span>
                        <div className="d-flex align-items-center flex-column justify-content-between">
                        <img src={QSPF} width={110} height={70}  style={{cursor:"pointer"}} />
                          <div className="text-center">
                            <h5>{piu?.name}</h5>
                          {/* <p className="mb-0">&nbsp;</p> */}
                        </div>
                        </div>
                      </div>
                    );
                  })
                )}
                <hr />
              </div>
            </>
          )}
         
         
          {interfaceData && (
  <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
    {/* Main section - 15 columns for first 30 ports */}
    <div 
      style={{
        paddingRight: '25px', 
        paddingLeft: '25px',
        display: 'grid',
        gap: '12px',
        gridTemplateColumns: 'repeat(15, 1fr)',
      }}
    >
      {[
        ...interfaceData
          .filter(interfaces => interfaces?.name?.startsWith("Ethernet"))
          .slice(0, 30),
      ].map((interfaces, index) => {
        let gridColumnStart;
        
        if (index < 5) gridColumnStart = index + 1;
        else if (index >= 5 && index < 10) gridColumnStart = index + 2;
        else if (index >= 10 && index < 15) gridColumnStart = index + 3;
        else if (index >= 15 && index < 20) gridColumnStart = (index - 15) + 1;
        else if (index >= 20 && index < 25) gridColumnStart = (index - 15) + 2;
        else if (index >= 25 && index < 30) gridColumnStart = (index - 15) + 3;

        const isFirstRow = index < 15;

        return (
          <div
            key={interfaces.name}
            onClick={() => {
              if (interfaces?.isLicensed == true) {
                dispatch(getInterfaceData(deviceIpAddress));
                setGoldstoneModalProps(interfaces);
                setModalProps({ section: deviceVersion });
                setDeviceID(deviceIpAddress);
                setShowModal(true);
              } else {
                toast.warning("License Required.", {
                  autoClose: 1000
                });
              }
            }}
            style={{
              gridColumn: `${gridColumnStart} / span 1`,
              margin: '10px',
              opacity: interfaces?.isLicensed ? 1 : 0.2,
              cursor: 'pointer'
            }}
          >
            <div className="d-flex flex-column align-items-center justify-content-between" 
                 style={{ width: '10px', height: '40px' }}>
              {isFirstRow && (
                <div className="text-center">
                  <p className="mb-1" style={{ fontSize: '7px' }}>
                    <strong>{interfaces?.name}</strong>
                  </p>
                </div>
              )}
              <div className="d-flex align-items-center justify-content-center" style={{ flex: 0 }}>
              <img
                 src={
                   interfaces?.adminStatus === true && interfaces?.operationStatus === "up"
                     ? PortUP
                     : interfaces?.adminStatus === false && interfaces?.operationStatus === "down"
                     ? PortRED
                     : interfaces?.adminStatus === true && interfaces?.operationStatus === "down"
                     ? PortRED
                     : PortDOWN
                 }
                 width={35}
                 height={35}
                 alt={`Port ${interfaces?.operationStatus}`}
                 style={isFirstRow ? { transform: 'rotate(180deg)' } : {}}
               />
              </div>
              {!isFirstRow && (
                <div className="text-center">
                  <p className="mb-0 mt-1" style={{ fontSize: '7px' }}>
                    <strong>{interfaces?.name}</strong>
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>

    {/* Right section - 2 columns for last 2 Ethernet ports and port channels */}
    <div 
      style={{ 
        paddingRight: '10px',
        paddingLeft: '25px',
        display: 'grid',
        gap: '10px',
        gridTemplateColumns: '1fr 30px 1fr', // Changed to add gap between columns
      }}
    >
      {/* Last 2 Ethernet ports */}
      {interfaceData
        .filter(interfaces => interfaces?.name?.startsWith("Ethernet"))
        .slice(30, 32)
        .map((interfaces, index) => {
          const gridColumnStart = index === 0 ? 1 : 3; 
          return (
            <div
              key={interfaces.name}
              onClick={() => {
                if (interfaces?.isLicensed == true) {
                  dispatch(getInterfaceData(deviceIpAddress));
                  setGoldstoneModalProps(interfaces);
                  setModalProps({ section: deviceVersion });
                  setDeviceID(deviceIpAddress);
                  setShowModal(true);
                } else {
                  toast.warning("License Required.", {
                    autoClose: 1000
                  });
                }
              }}
              style={{
                gridColumn: `${gridColumnStart} / span 1`,
                margin: '10px',
                opacity: interfaces?.isLicensed ? 1 : 0.2,
                cursor: 'pointer'
              }}
            >
              <div className="d-flex flex-column align-items-center justify-content-between" 
                   style={{ width: '10px', height: '40px' }}>
                <div className="text-center">
                  <p className="mb-1" style={{ fontSize: '7px' }}>
                    <strong>{interfaces?.name}</strong>
                  </p>
                </div>
                <div className="d-flex align-items-center justify-content-center" style={{ flex: 0 }}>
                  <img
                     src={
                      interfaces?.adminStatus === true && interfaces?.operationStatus === "up"
                        ? PortUP
                        : interfaces?.adminStatus === false && interfaces?.operationStatus === "down"
                        ? PortRED
                        : interfaces?.adminStatus === true && interfaces?.operationStatus === "down"
                        ? PortRED
                        : PortDOWN
                    }                    
                    width={35}
                    height={35}
                    alt={`Port ${interfaces?.operationStatus}`}
                    style={{ transform: 'rotate(180deg)' }}
                  />
                </div>
              </div>
            </div>
          );
        })}

      {/* Port Channels */}
      {(portChannelData || []).map((portchannel, index) => {
       const gridColumnStart = index === 0 ? 1 : 3; 
        return (
          <div
            key={portchannel.name}
            onClick={() => {
              setGoldstoneModalProps(portchannel);
              setModalProps({ portchannel, section: "portchannel" });
              setDeviceID(deviceIpAddress);
              setShowModal(true);
            }}
            style={{
              gridColumn: `${gridColumnStart} / span 1`,
              margin: '10px',
              gridRow: '2',
              cursor: 'pointer'
            }}
          >
            <div className="d-flex flex-column align-items-center justify-content-between" 
                 style={{ width: '10px', height: '40px' }}>
              <div className="d-flex align-items-center justify-content-center" style={{ flex: 0 }}>
                <img
                  src={portchannel?.adminStatus?.toLowerCase() === "up" ? PortUP : PortDOWN}
                  width={35}
                  height={35}
                  alt={`Port ${portchannel?.adminStatus}`}
                />
              </div>
              <div className="text-center">
                <p className="mb-0 mt-1" style={{ fontSize: '7px' }}>
                  <strong>{portchannel?.name}</strong>
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
)}
 <div className="mb-12">
            <>
              {!NoInterface && (
                <Row>
                  <Col lg={6}>
                    <Card className="border border-3 rounded-3">
                      <CardHeader>
                        <div className="d-flex justify-content-between">
                          <span className="card-title mb-0">
                            Interface OperationStatus{" "}
                            <i
                              className="ri-information-line"
                              id="hardwareDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody className="d-flex justify-content-center align-items-center">
                        {InterfaceDataLoading ? (
                          <Placeholder animation="glow">
                            <Placeholder className="rounded-circle" style={{height: '200px', width: '200px'}} />
                          </Placeholder>
                        ) : (
                          <SimplePie
                            dataColors='["--vz-success", "--vz-danger"]'
                            label={["Up", "Down"]}
                            value={[upCount, downCount]}
                          />
                        )}
                      </CardBody>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="hardwareDistribution"
                        innerClassName="tooltip-style"
                      >
                        Interface Status
                      </UncontrolledTooltip>
                    </Card>
                  </Col>

                  <Col lg={6}>
                    <Card className="border border-3 rounded-3">
                      <CardHeader>
                        <div className="d-flex justify-content-between">
                          <span className="card-title mb-0">
                            Speed Distribution{" "}
                            <i
                              className="ri-information-line"
                              id="speedDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody className="d-flex justify-content-center align-items-center">
                        {InterfaceDataLoading ? (
                          <Placeholder animation="glow">
                            <Placeholder className="rounded-circle" style={{ height: '200px', width: '200px' }} />
                          </Placeholder>
                        ) : hasSpeedCounts ? (
                          <SimplePie
                            dataColors='["--vz-info", "--vz-success", "--vz-warning", "--vz-danger"]'
                            label={Object.keys(speedCounts)}
                            value={Object.values(speedCounts)}
                          />
                        ) : (
                          <p>No data available</p>
                        )}
                      </CardBody>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="speedDistribution"
                        innerClassName="tooltip-style"
                      >
                        Distribution of hardware speeds
                      </UncontrolledTooltip>
                    </Card>
                  </Col>
                </Row>
              )}
            </>
          </div>

          <Modals
            showModal={showModal}
            setShowModal={setShowModal}
            modalProps={modalProps}
            goldstonemodalProps={goldstonemodalProps}
            deviceID={deviceID}
            // configuringMap={configuringMap}
            // configuringRule={configuringRule}
          />
        </>
     
      </div>
      <div>
        <>
   
        </>

        <>
      
       

          <Modals
            showModal={showModal}
            setShowModal={setShowModal}
            modalProps={modalProps}
            goldstonemodalProps={goldstonemodalProps}
            deviceID={deviceID}
          />
        </>
      </div>
    </React.Fragment>
  );
};

export default Interface;

