import React, { useEffect, useState } from "react";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { SimplePie } from "../Charts/PieCharts";
import { Link } from "react-router-dom";
import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";
import TopologyViewer from "../DashboardTopology/TopologyViwer";
import { Basic, Stacked } from "../Charts/BarCharts";
import { getDashboardData } from "../../store/actions";
import { useDispatch, useSelector } from "react-redux";

const HomeComponents = (props) => {
  const [isFullScreenMode, setIsFullScreenMode] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getDashboardData());
  }, []);

  const dashboardData = useSelector(
    (state) => state?.Dashboard_reducer?.dashboardData
  );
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
            <Col lg={4}>
              <Col lg={8}>
                <Card className="bg-info rounded-3">
                  <CardBody>
                    <div className="text-light fs-2 fw-bold gap-1 d-flex align-items-center">
                      <span>{dashboardData?.deviceCount}</span>
                      <i class="ri-device-line fs-3"></i>
                    </div>
                    <h4 className="card-title mb-0 text-light fs-4 gap-1">
                      Devices <i class="ri-information-fill fs-5"></i>
                    </h4>
                  </CardBody>
                </Card>
              </Col>
            </Col>

            <Col lg={8}>
              <Col lg={4}>
                <Card className="bg-info rounded-3">
                  <CardBody>
                    <div className="text-light fs-2 fw-bold gap-1 d-flex align-items-center">
                      <span>{dashboardData?.transponderCount}</span>
                      <i class="ri-device-line fs-3"></i>
                    </div>
                    <h4 className="card-title mb-0 text-light fs-4 gap-1">
                      Transponders <i class="ri-information-fill fs-5"></i>
                    </h4>
                  </CardBody>
                </Card>
              </Col>
            </Col>

            <Col lg={4}>
              <Card className="border border-3 rounded-3">
                <CardHeader className="border-1 border-m3 rounded-3">
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Device Status <i class="ri-information-line"></i>
                    </span>
                    <button
                      onClick={toggleFullscreen}
                      type="button"
                      className="btn btn-icon btn-topbar btn-ghost-secondary rounded-circle"
                      id="fullscreenmode"
                    >
                      <i
                        className={
                          // isFullScreenMode
                          //   ?
                          "bx bx-fullscreen fs-22"
                          // : "bx bx-exit-fullscreen fs-22"
                        }
                      ></i>
                    </button>
                  </div>{" "}
                </CardHeader>
                <CardBody>
                  <SimplePie
                    dataColors='["--vz-primary", "--vz-success"]'
                    value={[
                      dashboardData?.deviceStatus?.reachableCount,
                      dashboardData?.deviceStatus?.notReachableCount,
                    ]}
                    label={["Reachable", "Not Reachable"]}
                  />
                </CardBody>
              </Card>
            </Col>

            <Col lg={4}>
              <Card className="border border-3 rounded-3">
                <CardHeader>
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Transponder Status <i class="ri-information-line"></i>
                    </span>
                    <i class="ri-fullscreen-fill fs-4"></i>
                  </div>{" "}
                </CardHeader>
                <CardBody>
                  <SimplePie
                    dataColors='["--vz-primary", "--vz-success"]'
                    value={[
                      dashboardData?.transponderStatus?.true,
                      dashboardData?.transponderStatus?.false,
                    ]}
                    label={["Ready", "Not Ready"]}
                  />
                </CardBody>
              </Card>
            </Col>

            <Col lg={4}>
              <Card className="border border-3 rounded-3">
                <CardHeader>
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Transponder SNR(low to high){" "}
                      <i class="ri-information-line"></i>
                    </span>
                    <i class="ri-fullscreen-fill fs-4"></i>
                  </div>{" "}
                </CardHeader>
                <CardBody>
                  <Basic dataColors='["--vz-primary", "--vz-success"]' />
                </CardBody>
              </Card>
            </Col>

            <Col lg={4}>
              <Card className="border border-3 rounded-3">
                <CardHeader>
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Top 5 device by CPU utilization{" "}
                      <i class="ri-information-line"></i>
                    </span>
                    <i class="ri-fullscreen-fill fs-4"></i>
                  </div>{" "}
                </CardHeader>
                <CardBody>
                  <Basic
                    dataColors='["--vz-primary", "--vz-success"]'
                    // plottingData={{
                    //   deviceIds: dashboardData ? Object.keys(dashboardData?.cpuUtilization) : [], time: dashboardData ? Object.values(dashboardData?.cpuUtilization) : [],
                    // }}
                    label={Object.keys(dashboardData?.cpuUtilization)}
                    value={Object.values(dashboardData?.cpuUtilization)}
                  />
                </CardBody>
              </Card>
            </Col>

            <Col lg={4}>
              <Card className="border border-3 rounded-3">
                <CardHeader>
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Top 5 device by Memory utilization{" "}
                      <i class="ri-information-line"></i>
                    </span>
                    <i class="ri-fullscreen-fill fs-4"></i>
                  </div>{" "}
                </CardHeader>
                <CardBody>
                  <Basic
                    dataColors='["--vz-primary", "--vz-success"]'
                    label={Object.keys(dashboardData?.memoryUtilization)}
                    value={Object.values(dashboardData?.memoryUtilization)}
                    // plottingData={{
                    //     deviceIds: dashboardData ? Object.keys(dashboardData?.memoryUtilization) : [], time: dashboardData ? Object.values(dashboardData?.memoryUtilization) : [],
                    //   }}
                  />
                </CardBody>
              </Card>
            </Col>

            <Col lg={4}>
              <Card className="border border-3 rounded-3">
                <CardHeader className="border-1 border-m3 rounded-3">
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Uptime <i class="ri-information-line"></i>
                    </span>
                    <i class="ri-fullscreen-fill fs-4"></i>
                  </div>
                </CardHeader>
                <CardBody className="bg-light rounded-3">
                  <Stacked
                    dataColors='["--vz-primary", "--vz-success"]'
                    label={["< Day", "> Day", "> week", "> Month"]}
                    value={[
                      Object.keys(dashboardData?.uptime?.days).length,
                      Object.keys(dashboardData?.uptime?.lessThanDay).length,
                      Object.keys(dashboardData?.uptime?.months).length,
                      Object.keys(dashboardData?.uptime?.weeks).length,
                    ]}
                  />
                </CardBody>
              </Card>
            </Col>

            <Col lg={4}>
              <Card className="border border-3 rounded-3">
                <CardHeader>
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      OS Distribution <i class="ri-information-line"></i>
                    </span>
                    <i class="ri-fullscreen-fill fs-4"></i>
                  </div>{" "}
                </CardHeader>
                <CardBody>
                  <SimplePie
                    dataColors='["--vz-primary", "--vz-success"]'
                    label={Object.keys(dashboardData?.osDistribution)}
                    value={Object.values(dashboardData?.osDistribution)}
                  />
                </CardBody>
              </Card>
            </Col>

            <Col lg={4}>
              <Card className="border border-3 rounded-3">
                <CardHeader>
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Hardware Distribution <i class="ri-information-line"></i>
                    </span>
                    <i class="ri-fullscreen-fill fs-4"></i>
                  </div>{" "}
                </CardHeader>
                <CardBody>
                  <SimplePie
                    dataColors='["--vz-primary", "--vz-success"]'
                    label={Object.keys(dashboardData?.hardwareDistribution)}
                    value={Object.values(dashboardData?.hardwareDistribution)}
                  />
                </CardBody>
              </Card>
            </Col>

            <Col lg={4}>
              <Card className="border border-3 rounded-3">
                <CardHeader>
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Top 5 device by Ping Delay{" "}
                      <i class="ri-information-line"></i>
                    </span>
                    <i class="ri-fullscreen-fill fs-4"></i>
                  </div>{" "}
                </CardHeader>
                <CardBody>
                  <Basic
                    dataColors='["--vz-primary", "--vz-success"]'
                    label={Object.keys(dashboardData?.pingDelay)}
                    value={Object.values(dashboardData?.pingDelay)}
                    // plottingData={{
                    //     deviceIds: dashboardData ? Object.keys(dashboardData?.pingDelay) : [], time: dashboardData ? Object.values(dashboardData?.pingDelay) : [],
                    //   }}
                  />
                </CardBody>
              </Card>
            </Col>

            <Col lg={12}>
              <Card className="border border-3 rounded-3">
                <CardHeader className="border-0 ">
                  <div className="d-flex justify-content-between">
                    <span className="card-title mb-0">
                      Topology Viewer <i class="ri-information-line"></i>
                    </span>
                    <i class="ri-fullscreen-fill fs-4"></i>
                  </div>
                </CardHeader>
                <CardBody>{/* <TopologyViewer /> */}</CardBody>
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
