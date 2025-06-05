import React, { useState, useEffect, useCallback } from "react";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { getRuleStatData } from "../../../../../../store/actions";
import { useSelector, useDispatch } from "react-redux";
import { BasicColumn2 } from "../../../../../Charts/ColumnCharts";
import { UncontrolledTooltip } from "reactstrap";
import { Row, Col } from "reactstrap";

const HorizontalBarChart = () => {
  const { EditMap, deviceId, ConfTab, selectedDeviceOSVersion } =
    useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const [status, setStatus] = useState("select");
  const [statnumber, setStatnumber] = useState(5);
  const [statid, setStatId] = useState("");

  const maprulestats = useSelector(
    (state) => state.PacketProker_reducer.maprulestats
  );

  const fetchData = useCallback(() => {
    if (ConfTab !== "Statistics" || !deviceId || !EditMap?.mapId) return;

    if (status === "select") {
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap.mapId,
          count: statnumber,
        })
      );
    } else {
      const ruleidlist =
        statid.trim() !== "" ? statid.split(",").map(Number) : [];
      const sortedruleidlist = ruleidlist.sort((a, b) => a - b);
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap.mapId,
          ruleList: sortedruleidlist,
        })
      );
    }
  }, [ConfTab, status, statnumber, statid, deviceId, EditMap?.mapId, dispatch]);

  useEffect(() => {
    if (ConfTab === "Statistics" && selectedDeviceOSVersion !== "OCTEONTX") {
      fetchData();
      const intervalId = setInterval(fetchData, 30000);
      return () => clearInterval(intervalId);
    }
  }, [ConfTab, fetchData]);

  const handleModeChange = (event) => {
    setStatus(event.target.value);
  };

  const applystatgraph = () => {
    fetchData();
  };

  const statData = [];
  const statLabel = [];
  if (maprulestats !== undefined) {
    Object.values(maprulestats).forEach((values) => {
      statData.push(parseInt(values.counters));
      statLabel.push("Rule " + values.ruleId);
    });
  }

  return (
    <React.Fragment>
      <Row>
        <Col md={3} className="d-flex justify-content-center">
          <label htmlFor="numberoftoprules" className="radio-label w-100">
            <input
              autoComplete="off"
              id="numberoftoprules"
              type="radio"
              value="select"
              checked={status === "select"}
              onChange={handleModeChange}
            />
            <UncontrolledTooltip placement="bottom" target="numberoftoprules">
              Enter number of top rules
            </UncontrolledTooltip>
            <input
              id="toprules"
              autoComplete="off"
              type="number"
              onFocus={(e) =>
                e.target.addEventListener(
                  "wheel",
                  function (e) {
                    e.preventDefault();
                  },
                  { passive: false }
                )
              }
              value={statnumber}
              placeholder="Enter Count"
              min="1"
              className="form-control w-100"
              onInput={(event) => setStatnumber(event.target.value)}
              disabled={status === "search"}
            />
          </label>
        </Col>
        <Col
          md={3}
          className="d-flex justify-content-center align-items-center"
        >
          {status === "select" ? (
            <span className="radio-label w-100 text-center">
              <p style={{ fontSize: "14px", margin: 0 }}>
                Map {EditMap?.mapId}: Top {isNaN(statnumber) ? "" : statnumber}{" "}
                Active Flows (
                {statLabel
                  .map((label) => label.replace("Rule ", ""))
                  .join(", ")}
                )
              </p>
            </span>
          ) : (
            <span className="radio-label w-100 text-center">
              <p style={{ fontSize: "14px", margin: 0 }}>
                Stats of Specified Rules (
                {statLabel
                  .map((label) => label.replace("Rule ", ""))
                  .join(", ")}
                )
              </p>
            </span>
          )}
        </Col>
        <Col md={6} className="d-flex justify-content-center">
          <label
            htmlFor="ruleidsepbycomma"
            className="radio-label w-100 d-flex align-items-center"
          >
            <input
              autoComplete="off"
              id="ruleidsepbycomma"
              type="radio"
              value="search"
              checked={status === "search"}
              onChange={handleModeChange}
            />
            <UncontrolledTooltip placement="bottom" target="ruleidsepbycomma">
              Enter Rule id separate by ( , )
            </UncontrolledTooltip>
            <input
              id="search"
              autoComplete="off"
              type="text"
              value={statid}
              placeholder="Enter Rule id separate by ( , )"
              className="form-control flex-grow-1 mx-2"
              onInput={(event) => setStatId(event.target.value)}
              disabled={status === "select"}
            />
            <button
              className="btn btn-success create-map-btn"
              onClick={applystatgraph}
            >
              Apply
            </button>
          </label>
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <div className="chart-container" style={{ width: "100%" }}>
            <BasicColumn2
              data={statData}
              label={statLabel}
              dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
            />
          </div>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default HorizontalBarChart;
