import React, { useState, useEffect } from "react";
import {
  Badge,
  Col,
  Row,
  UncontrolledTooltip,
  Table,
  Spinner
} from "reactstrap";
import axios from "axios";
import { useParams } from "react-router-dom";
import {
  buttonStyles,
  tableStyles,
  layoutStyles,
  iconStyles,
  deviceComponentStyles,
  getActiveTabStyle
} from './CommonStyle';
import { GET_CLI_USER_BY_ID } from '../../../helpers/url_helper';

// Add this custom style for badges based on tab styles
const getBadgeStyle = (isAdmin) => ({
  ...getActiveTabStyle(true), // Using true to always get the active style as base
  height: '24px', // Smaller height for badges
  padding: '0 12px',
  display: 'inline-flex',
  alignItems: 'center',
  fontSize: '12px',
  background: isAdmin ? '#fff7e6' : '#e6f3ff',
  border: `1px solid ${isAdmin ? '#f59e0b' : '#0d6efd'}`,
  color: isAdmin ? '#f59e0b' : '#0d6efd',
  cursor: 'default' // Override cursor pointer from tab style
});

const UserMGNT = () => {
  document.title = "MV-NMS | User Management";
  const deviceIpAddress = useParams().id;
  const [userDataList, setUserDataList] = useState([]);
  const [loading, setLoading] = useState(false);
  function uniqueByName(data, key) {
    return [...new Map(data.map(x => [key(x), x])).values()];
  }

  const fetchUserData = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_CLI_USER_BY_ID, {
        deviceId: deviceIpAddress
      });

      if (response) { 
        const uniquUser = uniqueByName(response, it => it.username);
        setUserDataList(response);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [deviceIpAddress]);

  const [admins, users] = [
    userDataList?.filter((user) => user.roles === "ROLE_ADMIN"),
    userDataList?.filter((user) => user.roles === "ROLE_USER"),
  ];

  const handleRefresh = () => {
    fetchUserData();
  };

  return (
    <React.Fragment>
      <Row className="mb-3 mt-2 pb-1">
        <Col xs={12}>
          <div style={layoutStyles.toolbar}>
            <div className="flex-grow-1">
              <h4 className="fs-18 mb-1">
                <Badge 
                  color=""  // Remove color prop as we're using custom style
                  style={getBadgeStyle(true)} 
                  id="reachabledevice"
                >
                  <span>Admin</span> {" : "} {admins?.length}
                </Badge>
                <UncontrolledTooltip placement="bottom" target="reachabledevice">
                  Admin
                </UncontrolledTooltip>
                &nbsp;
                <Badge 
                  color="" // Remove color prop as we're using custom style
                  style={getBadgeStyle(false)} 
                  id="unreachabledevices"
                >
                  <span>User</span> {" : "} {users?.length}
                </Badge>
                <UncontrolledTooltip placement="bottom" target="unreachabledevices">
                  User
                </UncontrolledTooltip>
              </h4>
            </div>
            <div className="mt-3 mt-lg-0">
              <div className="d-flex gap-2">
                <button
                  type="button"
                  style={{ ...buttonStyles.iconButton, ...buttonStyles.refreshButton }}
                  onClick={handleRefresh}
                  id="tooltipBottom"
                  disabled={loading}
                >
                  {loading ? (
                   <Spinner/>
                  ) : (
                    <i className="ri-refresh-line" style={iconStyles.base} />
                  )}
                </button>
                <UncontrolledTooltip placement="bottom" target="tooltipBottom">
                  Refresh
                </UncontrolledTooltip>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      <Table responsive bordered hover>
        <thead style={tableStyles.stickyHeader}>
          <tr>
            <th scope="col" style={{ ...tableStyles.headerCell, width: "25%", position: "sticky", left: 0, zIndex: 2 }}>Username</th>
            <th scope="col" style={{ ...tableStyles.headerCell, width: "25%" }}>Email</th>
            <th scope="col" style={{ ...tableStyles.headerCell, width: "20%" }}>Phone Number</th>
            <th scope="col" style={{ ...tableStyles.headerCell, width: "20%" }}>Role</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan="5" className="text-center">
                <div className="d-flex justify-content-center p-3">
                <Spinner/>
                </div>
              </td>
            </tr>
          ) : userDataList?.length > 0 ? (
            userDataList.map((user, index) => (
              <tr key={index} className="align-middle">
                <td style={{ ...tableStyles.stickyLeftCell, position: "sticky", left: 0, background: "white", textAlign: "center" }}>{user.username}</td>
                <td style={{ textAlign: "center" }}>{user.email || ''}</td>
                <td style={{ textAlign: "center" }}>{user.phoneNumber || ''}</td>
                <td style={{ textAlign: "center" }}>
                  <Badge 
                    color="" 
                    style={getBadgeStyle(user.roles === "ROLE_ADMIN")}
                  >
                    {user.roles.substring(5)}
                  </Badge>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </Table>

    </React.Fragment>
  );
};

export default UserMGNT;
