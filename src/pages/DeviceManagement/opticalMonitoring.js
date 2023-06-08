import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Row
} from "reactstrap";
import OpticalMonitoringPiu from "./opticalManagementPiu";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getOpticalMonitorData } from "../../store/OpticalManagement/action";
import { useParams } from "react-router-dom";
import { getDashboardData } from "../../store/actions";
import moment from "moment";
import { MarketplaceChart } from "../Charts/MarketLineCharts";
import FilterJSON from "../../common/FilterJSON";
import DynamicGraph from "./dynamicgraph";
import Select from 'react-select';


function OpticalMonitoring() {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [streamHour, setStreamHour] = useState("");
  const [selectedFields, setSelectedFields] = useState([]); // Selected fields
  const transponderList = useSelector((state) => state?.OpticalMonitor_reducer?.opticalMonitorData?.transponderList);

  useEffect(() => {
    dispatch(getOpticalMonitorData(deviceIpAddress, parseInt(streamHour)));
    let interval = setInterval(() => {
      dispatch(getOpticalMonitorData(deviceIpAddress, parseInt(streamHour)));
      dispatch(getDashboardData());
    }, 5000);
    return () => {
      clearInterval(interval);
    };
  }, [deviceIpAddress]);


  const selectStreamTime = (event) => {
    setStreamHour(event.target.value);
    dispatch(getOpticalMonitorData(deviceIpAddress, event.target.value));
  };

  const formattedLabels = [];

  transponderList?.map((transponder) =>
    formattedLabels.push(moment(transponder.timestamp).format("HH:mm:ss"))
  );

  const groupedData = [];

  transponderList?.forEach((transponder) => {
    groupedData.push({
      name: transponder.piuName,
      data: transponder.currentSnr,
    });
  });

  const transponderSnrLiveStream = FilterJSON(groupedData);

  let power = [];
  let Temperature = [];
  let OutputPower = [];

  transponderList?.forEach((transponder) => {
    power.push({ name: transponder.piuName, data: transponder.power });
    Temperature.push({ name: transponder.piuName, data: transponder.temp });
    OutputPower.push({ name: transponder.piuName, data: transponder.outputPower });
  });

  const transponderPowerLiveStream = FilterJSON(power);
  const transponderTemperatureLiveStream = FilterJSON(Temperature);
  const transponderOutputPowerLiveStream = FilterJSON(OutputPower);

  const data = {
    power: transponderPowerLiveStream,
    Temperature: transponderTemperatureLiveStream,
    OutputPower: transponderOutputPowerLiveStream
  };

  const handleFieldChange = (selectedOptions) => {
    const selectedValues = selectedOptions.map((option) => option.value);
    setSelectedFields(selectedValues);
  };

  const fieldOptions = Object.keys(data).map((field) => ({
    value: field,
    label: field,
  }));

  return (
    <Container fluid>
      <Row className="Row-margin">
        <OpticalMonitoringPiu />
      </Row>
      <label className="mt-2" style={{ fontSize: "20px" }}>Historical monitoring</label>
      <Row className="mt-1">
        {" "}
        {/* Add mt-4 class for top margin */}



        <Col lg={8} >
          <div className="container" >
            <Select
              className="select-container"
              options={fieldOptions}
              value={fieldOptions.filter((option) =>
                selectedFields.includes(option.value)
              )}
              isMulti
              closeMenuOnSelect={false}
              onChange={handleFieldChange}
              placeholder="Select PIU Parameter for graph"

            />
          </div>
        </Col>
        <Col lg={2}>
          <div
            class="btn-group text-right float-right"
            role="group"
            aria-label="Basic radio toggle button group"
            onChange={selectStreamTime}
            style={{ textAlign: "right !important", height: "45px" }}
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
      </Row>
      <div>

        <div className="row">
          {selectedFields.map((field, index) => (
            <div className='col-4' key={index}>
              <Card className="mt-4">
                <CardHeader style={{ color: "#0ab39c" }}>{field}</CardHeader>
                <CardBody>
                  <MarketplaceChart

                    data={data[field]}
                    label={formattedLabels}
                    title={field}
                    dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
                  />
                </CardBody>

              </Card>
            </div>
          ))}
        </div>
      </div>
      <Row>
        <Col lg={12}>
          <Card>
            <CardHeader>
              <div className="d-flex justify-content-between">
                <span className="card-title mb-0 ">
                  <strong>Transponder SNR </strong>

                  <i class="ri-information-line"></i>
                </span>
              </div>{" "}
            </CardHeader>
            <CardBody>
              <MarketplaceChart
                data={transponderSnrLiveStream}
                label={formattedLabels}
                title="SNR Value"
                dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
              />
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default OpticalMonitoring;
