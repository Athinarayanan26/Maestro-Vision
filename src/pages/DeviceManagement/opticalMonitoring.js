


import { Card, CardBody, CardHeader, Col, Container, Row, Table } from "reactstrap";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { BasicLineCharts, ChartSyncingArea } from "../Charts/LineCharts";
import OpticalMonitoringPiu from "./opticalManagementPiu";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getOpticalMonitorData } from "../../store/OpticalManagement/action";
import { useParams } from 'react-router-dom';
import { getDashboardData } from "../../store/actions";
import { Basic } from "../Charts/BarCharts";
import Loader from "../../Components/Common/Loader";
import { LineChart } from "../Charts/ChartsJs";
import moment from "moment";
import { Line } from 'react-chartjs-2';
import { fromByteArray } from 'base64-js';
import { MarketplaceChart } from "../Charts/MarketLineCharts";
import FilterJSON from "../../common/FilterJSON";








function OpticalMonitoring() {

    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const [streamHour, setStreamHour] = useState("");

    console.log("streamHour", streamHour);


    useEffect(() => {
        dispatch(getOpticalMonitorData(deviceIpAddress, parseInt(streamHour)))
        let interval = setInterval(() => {
            dispatch(getOpticalMonitorData(
                deviceIpAddress, parseInt(streamHour)))
            dispatch(getDashboardData());
        }, 5000);
        return () => {
            clearInterval(interval);
        };

    }, [deviceIpAddress]);

    const selectStreamTime = (event) => {
        setStreamHour(event.target.value);
        dispatch(getOpticalMonitorData(
            deviceIpAddress, event.target.value))
    };





    // const transponderList = [
    //     {
    //         "piuName": "piu1",
    //         "currentPreFecBer": "Oi7xnA==",
    //         "currentSnr": "17.200001",
    //         "timestamp": "2023-05-30T03:53:05.402058100Z"
    //     },
    //     {
    //         "piuName": "piu2",
    //         "currentPreFecBer": "OjAu0A==",
    //         "currentSnr": "17.0",
    //         "timestamp": "2023-05-30T03:53:35.353373400Z"
    //     },
    //     {
    //         "piuName": "piu3",
    //         "currentPreFecBer": "Oi5r+g==",
    //         "currentSnr": "17.4",
    //         "timestamp": "2023-05-30T03:54:05.578796200Z"
    //     },
    //     {
    //         "piuName": "piu4",
    //         "currentPreFecBer": "OimR+Q==",
    //         "currentSnr": "16.9",
    //         "timestamp": "2023-05-30T03:54:36.709814200Z"
    //     },
    //     {
    //         "piuName": "piu1",
    //         "currentPreFecBer": "Oi1UAQ==",
    //         "currentSnr": "17.200001",
    //         "timestamp": "2023-05-30T03:55:05.491651300Z"
    //     },
    //     {
    //         "piuName": "piu2",
    //         "currentPreFecBer": "Oi5hBg==",
    //         "currentSnr": "17.200001",
    //         "timestamp": "2023-05-30T03:56:05.718936900Z"
    //     },
    //     {
    //         "piuName": "piu3",
    //         "currentPreFecBer": "OisSgg==",
    //         "currentSnr": "17.200001",
    //         "timestamp": "2023-05-30T03:56:40.320658200Z"
    //     },
    //     {
    //         "piuName": "piu4",
    //         "currentPreFecBer": "Oi3NLA==",
    //         "currentSnr": "17.4",
    //         "timestamp": "2023-05-30T03:57:05.210206500Z"
    //     },
    //     {
    //         "piuName": "piu1",
    //         "currentPreFecBer": "Oi4jqw==",
    //         "currentSnr": "17.1",
    //         "timestamp": "2023-05-30T03:57:35.655544300Z"
    //     },
    //     {
    //         "piuName": "piu2",
    //         "currentPreFecBer": "OjCzhA==",
    //         "currentSnr": "17.299999",
    //         "timestamp": "2023-05-30T03:58:11.850504600Z"
    //     },
    //     {
    //         "piuName": "piu3",
    //         "currentPreFecBer": "OinCSQ==",
    //         "currentSnr": "17.0",
    //         "timestamp": "2023-05-30T03:58:37.570453100Z"
    //     },
    //     {
    //         "piuName": "piu4",
    //         "currentPreFecBer": "Oi/RXA==",
    //         "currentSnr": "17.0",
    //         "timestamp": "2023-05-30T03:59:09.021799500Z"
    //     },
    //     {
    //         "piuName": "piu1",
    //         "currentPreFecBer": "OiR1Pg==",
    //         "currentSnr": "17.0",
    //         "timestamp": "2023-05-30T03:59:35.387503100Z"
    //     },
    //     {
    //         "piuName": "piu2",
    //         "currentPreFecBer": "OiWP/A==",
    //         "currentSnr": "17.700001",
    //         "timestamp": "2023-05-30T04:00:05.187743400Z"
    //     },
    //     {
    //         "piuName": "piu3",
    //         "currentPreFecBer": "OiqgDA==",
    //         "currentSnr": "17.4",
    //         "timestamp": "2023-05-30T04:00:38.089854500Z"
    //     },
    //     {
    //         "piuName": "piu4",
    //         "currentPreFecBer": "OiUq/Q==",
    //         "currentSnr": "17.0",
    //         "timestamp": "2023-05-30T04:01:05.479885400Z"
    //     },
    //     {
    //         "piuName": "piu1",
    //         "currentPreFecBer": "OiDoWQ==",
    //         "currentSnr": "17.299999",
    //         "timestamp": "2023-05-30T04:01:38.064080200Z"
    //     },
    //     {
    //         "piuName": "piu2",
    //         "currentPreFecBer": "OieAjw==",
    //         "currentSnr": "17.200001",
    //         "timestamp": "2023-05-30T04:02:05.340641200Z"
    //     },
    //     {
    //         "piuName": "piu3",
    //         "currentPreFecBer": "OilLFA==",
    //         "currentSnr": "17.200001",
    //         "timestamp": "2023-05-30T04:02:35.373985400Z"
    //     },
    //     {
    //         "piuName": "piu4",
    //         "currentPreFecBer": "OiRi0g==",
    //         "currentSnr": "17.4",
    //         "timestamp": "2023-05-30T04:03:05.442688300Z"
    //     },
    //     {
    //         "piuName": "piu1",
    //         "currentPreFecBer": "OjAS6w==",
    //         "currentSnr": "17.5",
    //         "timestamp": "2023-05-30T04:03:35.411281600Z"
    //     },
    //     {
    //         "piuName": "piu2",
    //         "currentPreFecBer": "Oi4q7g==",
    //         "currentSnr": "17.299999",
    //         "timestamp": "2023-05-30T04:04:05.453994600Z"
    //     }
    // ]


    const transponderList = useSelector(
        (state) => state?.OpticalMonitor_reducer?.opticalMonitorData?.transponderList
    );
    const getRandomColor = (piuName) => {
        const predefinedColors = {
            piu1: '#FF0000', // Red
            piu2: '#00FF00', // Green
            piu3: '#0000FF', // Blue
            piu4: '#FF00FF', // Magenta
            piu5: '#FFFF00', // Yellow
            piu6: '#00FFFF', // Cyan
            piu7: '#FFA500', // Orange
            piu8: '#800080', // Purple
        };

        if (Object.prototype.hasOwnProperty.call(predefinedColors, piuName)) {
            return predefinedColors[piuName];
        } else {
            const letters = '0123456789ABCDEF';
            let color = '#';
            for (let i = 0; i < 6; i++) {
                color += letters[Math.floor(Math.random() * 16)];
            }
            return color;
        }
    };

    const formattedLabels = transponderList?.map(transponder =>
        moment(transponder.timestamp).format('HH:mm:ss')
    );


    const groupedData = [];
   
    transponderList?.forEach(transponder => {
       groupedData.push({
            name: transponder.piuName,
            data: transponder.currentSnr,
          });
    });

        // Create datasets for Chart.js
    const datasets = Object.values(groupedData)?.map(data => ({
        label: data.label,
        data: data.data,
        fill: false,
        borderColor: getRandomColor(),
    }));
    console.log("🚀 ~ file: opticalMonitoring.js:249 ~ datasets ~ datasets:", datasets)
    

    const transponderSnrLiveStream = FilterJSON(groupedData);
    return (
        <Container fluid>
            <Row className="Row-margin">
                <OpticalMonitoringPiu />
            </Row>

            <Row className="mt-4"> {/* Add mt-4 class for top margin */}
                <Col
                    lg={12}
                    className="align-self-end  text-right"
                    style={{ textAlign: "right !important" }}
                >
                    <div
                        class="btn-group text-right float-right"
                        role="group"
                        aria-label="Basic radio toggle button group"
                        onChange={selectStreamTime}
                        style={{ textAlign: "right !important" }}
                    >
                        <input
                            type="radio"
                            class="btn-check"
                            name="streamHour"
                            id="btnradio_1"
                            value="1"
                            checked={streamHour === "1"}
                        />
                        <label class="btn btn-sm btn-outline-success" for="btnradio_1">
                            1Hr
                        </label>

                        <input
                            type="radio"
                            class="btn-check"
                            name="streamHour"
                            id="btnradio_2"
                            value="2"
                            checked={streamHour === "2"}
                        />
                        <label class="btn btn-sm btn-outline-success" for="btnradio_2">
                            2Hr
                        </label>

                        <input
                            type="radio"
                            class="btn-check"
                            name="streamHour"
                            id="btnradio_3"
                            value="4"
                            checked={streamHour === "4"}
                        />
                        <label class="btn btn-sm btn-outline-success" for="btnradio_3">
                            4Hr
                        </label>

                        <input
                            type="radio"
                            class="btn-check"
                            name="streamHour"
                            id="btnradio_4"
                            value="6"
                            checked={streamHour === "6"}
                        />
                        <label class="btn btn-sm btn-outline-success" for="btnradio_4">
                            6Hr
                        </label>

                        <input
                            type="radio"
                            class="btn-check"
                            name="streamHour"
                            id="btnradio_5"
                            value="12"
                            checked={streamHour === "12"}
                        />
                        <label class="btn btn-sm btn-outline-success" for="btnradio_5">
                            12Hr
                        </label>

                        <input
                            type="radio"
                            class="btn-check"
                            name="streamHour"
                            id="btnradio_6"
                            value="24"
                            checked={streamHour === "24"}
                        />
                        <label class="btn btn-sm btn-outline-success" for="btnradio_6">
                            24Hr
                        </label>
                    </div>
                </Col>
                <Col lg={6}>
                    <Card>
                        <CardHeader>
                            <div className="d-flex justify-content-between">
                                <span className="card-title mb-0 ">
                                    <strong>
                                        Transponder SNR{" "}
                                    </strong>

                                    <i class="ri-information-line"></i>
                                </span>
                            </div>{" "}
                        </CardHeader>
                        <CardBody>

                        <MarketplaceChart
                  data={transponderSnrLiveStream}
                  label={formattedLabels}
                  title="FAN Usage (%)"
                  dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
                />

                            {/* <Line
                                data={{
                                    labels: formattedLabels,
                                    datasets: datasets,
                                }}
                            /> */}


                        </CardBody>
                    </Card>

                </Col>
                <Col lg={6}>
                    {/* <Card>
                        <CardHeader>
                            <h4 className="card-title mb-1">PIU</h4>
                        </CardHeader>
                        <CardBody>
                            <div>
                                <BasicLineCharts
            data={thermal_usage}
            dataColors={["--vz-primary", "--vz-warning", "--vz-danger", "--vz-success"]}
          />
                            </div>
                        </CardBody>
                    </Card> */}

                </Col>
            </Row>

        </Container>
    )
}

export default OpticalMonitoring;