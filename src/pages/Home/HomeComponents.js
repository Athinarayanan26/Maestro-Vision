import React, { useEffect, useState } from "react";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { SimplePie } from "../Charts/PieCharts";
import { Link } from "react-router-dom";
import TopologyViewer from "./TopologyViewer";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Row,
  UncontrolledTooltip,
} from "reactstrap";
import { Basic, Stacked } from "../Charts/BarCharts";
import { getDashboardData } from "../../store/actions";
import { useDispatch, useSelector } from "react-redux";
import "../Home/HomeStyle.css";
import { getUserData } from "../../store/user/action";
const HomeComponents = (props) => {
  const [isFullScreenMode, setIsFullScreenMode] = useState(true);
  const dispatch = useDispatch();
  const [error, setError] = useState(null);
  useEffect(() => {
    dispatch(getDashboardData());
  }, []);
  useEffect(() => {
    let interval = setInterval(() => {
      dispatch(getDashboardData());
    }, 5000);
    return () => {
      clearInterval(interval);
    };
  }, []);
  useEffect(() => {

    const fetchData = async () => {
      try {
        await dispatch(getUserData());
        setError(null); // Clear the error if successful
      } catch (error) {
        setError(error); // Set the error state if an error occurs
      }
    };
    fetchData();
  }, [dispatch]);
  const dashboardData1 = useSelector(
    (state) => state?.Dashboard_reducer?.dashboardData
  );

  const dashboardData={
    "deviceCount": 2,
    "transponderCount": 0,
    "deviceStatus": {
        "reachableCount": 0,
        "notReachableCount": 2,
        "reachableDevices": [],
        "notReachableDevices": [
            "10.200.10.184",
            "10.200.10.185"
        ]
    },
    "transponderStatus": {},
    "osDistribution": {
        "SONIC": 2
    },
    "hardwareDistribution": {
        "Edgecore": 1
    },
    "uptime": {
        "lessThanDay": {
            "10.200.10.184": "up 6 days, 18 hours, 3 minutes"
        },
        "days": {},
        "weeks": {},
        "months": {}
    },
    "cpuUtilization": {
        "10.200.10.184": 0
    },
    "memoryUtilization": {
        "10.200.10.184": 13
    },
    "pingDelay": {},
    "transponderSnr": {},
    "transceiverCount": 5
}
  const toggleFullscreen = () => {
    let document = window.document;
    document.body.classList.add("fullscreen-enable");

    if (
      !document.fullscreenElement &&
      !document.mozFullScreenElement &&
      !document.webkitFullscreenElement
    ) {
      // current working methods
      setIsFullScreenMode(false);
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      } else if (document.documentElement.mozRequestFullScreen) {
        document.documentElement.mozRequestFullScreen();
      } else if (document.documentElement.webkitRequestFullscreen) {
        document.documentElement.webkitRequestFullscreen();
      }
    } else {
      setIsFullScreenMode(true);
      if (document.cancelFullScreen) {
        document.cancelFullScreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
      } else if (document.webkitCancelFullScreen) {
        document.webkitCancelFullScreen();
      }
    }

    // handle fullscreen exit
    const exitHandler = () => {
      if (
        !document.webkitIsFullScreen &&
        !document.mozFullScreen &&
        !document.msFullscreenElement
      )
        document.body.classList.remove("fullscreen-enable");
    };
    document.addEventListener("fullscreenchange", exitHandler);
    document.addEventListener("webkitfullscreenchange", exitHandler);
    document.addEventListener("mozfullscreenchange", exitHandler);
  };
  return (
    <>
      {Object.keys(dashboardData).length > 0 ? (
        <Container fluid>
          <Row>
          <Col lg={12}>
              <Card className="border border-3 rounded-3">
                <CardHeader className="border-0 ">
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Topology Viewer{" "}
                      <i className="ri-information-line" id="topologyViewer"></i>
                    </span>
                    {/* <i className="ri-fullscreen-fill fs-4"></i> */}
                    
                  </div>
                </CardHeader>

                <UncontrolledTooltip
                  innerClassName="tooltip-style"
                  placement="bottom"
                  target="topologyViewer"
                >
                  Topology with device connection details{" "}
                </UncontrolledTooltip>
                <CardBody>
                <TopologyViewer/>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      ) : (
        ""
      )}
    </>
  );
};

export default HomeComponents;
