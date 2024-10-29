import { React, useEffect, useState } from "react";
import Loader from "../../Components/Common/Loader";
import { useDispatch, useSelector } from "react-redux";
import { Row, Container, Card, Col } from "react-bootstrap";
import { getAlarmsData } from "../../store/TopologyLogs/action";
const TopologyLogs = (props) => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | Events";
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [popupVisible, setPopupVisible] = useState(false);
  const [selectedDetails, setSelectedDetails] = useState([]);
  const tableHeaders = ["Timestamp", "Device ", "Event Type", "Description"];

  useEffect(() => {
    dispatch(getAlarmsData());
  }, []);

  const AlarmsLogData = useSelector((state) => {
    return state.TopologyLogsData?.getAlarmsData;
  });

  useEffect(() => {
    if (AlarmsLogData?.length > 0) {
      setLoading(false);
    }
  }, [AlarmsLogData]);


  if (!AlarmsLogData) return null;

  const logstabledata = Object.values(AlarmsLogData).map((data, index) => {
    const createddata = data.createdDate;
    return (
      <tr key={index} className="hover-effect">
        <td align="left">{createddata}</td>
        <td align="left">{data.deviceId}</td>
        <td align="left" width="50px">{data.alarmType}</td>
        <td align="left">
          <i className={data?.description?.includes("successfully") ? "ri-check-fill success-icon fs-22" : "ri-close-fill failure-icon fs-22"}></i>
          <p style={{ marginLeft: '20px' }}>{data?.description}</p>

        </td>
        <td align="left">{data?.result}</td>
        <td align="left">
          <button className="btn btn-sm btn-success edit-item-btn tooltipbutton">Details</button>
          <div className="tooltip">
            <p><b>Device: </b> {data.deviceId}</p>
            <p><b>Date: </b> {data.createdDate}</p>
            <p><b>Description: </b> {data.description}</p>
            <p><b>Type: </b> {data.alarmType}   </p>
            <p><b>Request: </b> {data.details}    </p>
          </div>

        </td>
      </tr>
    );
  });



  const showDetails = (deviceId,createdDate,description,alarmType,details) => {
    setSelectedDetails((prevDetails) => [...prevDetails, {deviceId,createdDate,description,alarmType,details}]);
    setPopupVisible(true);
  };

  const closePopup = () => {
    setPopupVisible(false);
    setSelectedDetails('');
  };
console.log(AlarmsLogData)
  return (
    <>
        <Container fluid>
        <Row>
          <Col lg={12} style={{ paddingTop: '50px' }}>
            <Card>
              <div>
                <table
                  className="table align-left"
                  id="customerTable"
                >
                  <thead>
                    <tr>
                      <th>Device ID</th>
                      <th>Alarm Type</th>
                      <th>Created Date</th>
                      <th>Description</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.values(AlarmsLogData).map((item, index) => (
                      <tr key={index}>
                        <td>{item.deviceId}</td>
                        <td>{item.alarmType}</td>
                        <td>{new Date(item.createdDate).toLocaleString()}</td>
                        <td align="left">
                          <i className={item?.description?.includes("successfully") ? "ri-check-fill success-icon fs-22" : "ri-close-fill failure-icon fs-22"}></i>
                          <p style={{ marginLeft: '20px' }}>{item?.description}</p>

                        </td>
                        <td>
                          <button className="btn btn-sm btn-success edit-item-btn" onClick={() => showDetails(item.deviceId,item.createdDate,item.description,item.alarmType,item.details)}>Show Details</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {popupVisible && (
                  <div style={overlayStyle} onClick={closePopup}>
                    <div style={popupStyle} onClick={e => e.stopPropagation()}>
                      
                        {selectedDetails?.map((item, index) => (
                        <table className=""  key={index}>    
                        <h4>{item.alarmType.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, char => char.toUpperCase())}</h4>
                        <tr><td><b>Device: </b>&nbsp; </td><td>{item.deviceId}</td></tr>
                        <tr><td><b>Date: </b>&nbsp; </td><td> {item.createdDate}</td></tr>
                        <tr><td><b>Description: </b>&nbsp; </td><td> {item.description}</td></tr>
                        <tr><td><b>Type: </b>&nbsp;  </td><td>{item.alarmType}  </td> </tr>
                        <tr><td><b>Request: </b>&nbsp; </td><td> {item.details}  </td>  </tr>
                      </table>
                    ))}
                      <button className="btn btn-sm btn-info mt-1" onClick={closePopup}>Close</button>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};



const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000
};

const popupStyle = {
  backgroundColor: 'white',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  zIndex: 1001
};

export default TopologyLogs;
