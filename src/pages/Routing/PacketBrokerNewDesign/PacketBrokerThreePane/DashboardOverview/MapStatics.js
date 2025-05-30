import React, { useState, useEffect } from "react";
import { useAdvancedPacketBroker } from "../Context/Context";
import { getRuleStatData } from "../../../../../store/actions";
import { useSelector, useDispatch } from "react-redux";
import { BasicColumn2, StatisticsChart } from "../../../../Charts/ColumnCharts";
import { UncontrolledTooltip } from "reactstrap";
import { Row, Col } from "reactstrap";

const MapRuleStatics = (props) => {
  const { EditMap, deviceId, selectedDeviceOSVersion } =
    useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const [mode, setMode] = useState("select");
  const [status, setStatus] = useState("select");
  const [statnumber, setStatnumber] = useState(5);
  const [statid, setStatId] = useState("");

  const maprulestats = useSelector(
    (state) => state.PacketProker_reducer.maprulestats
  );

  useEffect(() => {
    const fetchData = () => {
      if (!deviceId) return;

      if (status === "select") {
        dispatch(
          getRuleStatData({
            deviceId: deviceId,
            mapId: EditMap?.mapId,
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
            mapId: EditMap?.mapId,
            ruleList: sortedruleidlist,
          })
        );
      }
    };
    if (selectedDeviceOSVersion !== "OCTEONTX") {
      fetchData();
    }
    if (EditMap?.mapId) {
      const intervalId = setInterval(fetchData, 30000);
      return () => {
        clearInterval(intervalId);
      };
    }
  }, [status, statnumber, statid, deviceId, EditMap?.mapId]);

  const handleModeChange = (event) => {
    const newMode = event.target.value;
    setStatus(newMode);
    if (newMode === "select") {
      //setRuleIdsInput("");
    } else if (newMode === "search") {
      //setTopN(5);
    }
  };

  const applystatgraph = (data) => {
    if (status === "select") {
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap?.mapId,
          count: statnumber,
        })
      );
    } else {
      const ruleidlist =
        statid.trim() !== "" ? statid.split(",").map(Number) : [];
      const sortedruleidlist = ruleidlist.sort(function (a, b) {
        return a - b;
      });
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap?.mapId,
          ruleList: sortedruleidlist,
        })
      );
    }
  };

  const statData = [];
  const statLabel = [];
  if (maprulestats != undefined) {
    Object.values(maprulestats).map((values, index) => {
      statData.push(parseInt(values.counters));
      statLabel.push("Rule " + values.ruleId);
    });
  }
  return (
    <React.Fragment>
      <Row className="mt-2">
        <Col md={4} className="d-flex justify-content-center">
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
              autoComplete="off"
              id="numberoftoprules"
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
              style={{ padding: "0px 5px", height: "38px" }}
              min="1"
              className="form-control w-100"
              onInput={(event) => setStatnumber(event.target.value)}
              disabled={status === "search"} // Disable if mode is 'search'
            />
          </label>
        </Col>

        <Col
          md={8}
          className="d-flex justify-content-center"
          style={{ padding: "0px" }}
        >
          <label htmlFor="ruleidsepbycomma" className="radio-label w-100">
            <input
              autoComplete="off"
              type="radio"
              id="ruleidsepbycomma"
              value="search"
              style={{ marginRight: "0px" }}
              checked={status === "search"}
              onChange={handleModeChange}
            />
            <UncontrolledTooltip placement="bottom" target="ruleidsepbycomma">
              Enter Rule id separate by ( , )
            </UncontrolledTooltip>
            <input
              autoComplete="off"
              id="ruleidsepbycomma"
              type="text"
              value={statid}
              placeholder="Enter Rule id"
              className="form-control flex-grow-1 mx-2"
              onInput={(event) => setStatId(event.target.value)}
              disabled={status === "select"}
            />
            <button
              className="btn btn-success create-map-btn"
              onClick={applystatgraph}
            >
              <i className="ri-refresh-line"></i>
            </button>
          </label>
        </Col>
      </Row>
      <Row className="mt-2 w-100">
        <Col
          md={12}
          className="d-flex justify-content-center align-items-center"
        >
          {status === "select" ? (
            <span className="radio-label w-100 text-center">
              <p style={{ fontSize: "14px", margin: "0 auto" }}>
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
              <p style={{ fontSize: "14px", margin: "0 auto" }}>
                Stats of Specified Rules (
                {statLabel
                  .map((label) => label.replace("Rule ", ""))
                  .join(", ")}
                )
              </p>
            </span>
          )}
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

export default MapRuleStatics;
