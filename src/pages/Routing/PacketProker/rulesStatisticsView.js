import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getRuleStatData } from "../../../store/PacketProker/action";
import { useSelector, useDispatch } from "react-redux";
import { CustomDataLabel } from "../../Charts/BarCharts";
import { useAdvancedPacketBroker } from "../PacketBrokerNewDesign/PacketBrokerThreePane/Context/Context";
const HorizontalBarChart = (props) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const osVersion = useParams().osVersion;
  // const { selectedDeviceOSVersion } = useAdvancedPacketBroker();
  const [mode, setMode] = useState("select");

  // set rule id

  const [status, setStatus] = useState("select");
  const [statnumber, setStatnumber] = useState(5);
  const [statid, setStatId] = useState("");

  const maprulestats = useSelector(
    (state) => state.PacketProker_reducer.maprulestats
  );

  useEffect(() => {
    if (osVersion !== "OCTEONTX") {
      dispatch(
        getRuleStatData({
          deviceId: deviceIpAddress,
          mapId: props.MapId,
          count: statnumber,
        })
      );
    }
  }, [dispatch]);
  const handleModeChange = (event) => {
    const newMode = event.target.value;
    setStatus(newMode);
    if (newMode === "select") {
      //setRuleIdsInput("");
    } else if (newMode === "search") {
      //setTopN(5);
    }
  };
  var sortedruleidlist = [];
  const applystatgraph = (data) => {
    if (status === "select") {
      dispatch(
        getRuleStatData({
          deviceId: deviceIpAddress,
          mapId: props.MapId,
          count: statnumber,
        })
      );
    } else {
      const ruleidlist =
        statid.trim() !== "" ? statid.split(",").map(Number) : [];
      sortedruleidlist = ruleidlist.sort(function (a, b) {
        return a - b;
      });
      dispatch(
        getRuleStatData({
          deviceId: deviceIpAddress,
          mapId: props.MapId,
          ruleList: sortedruleidlist,
        })
      );
    }
  };
  useEffect(() => {
    const fetchData = () => {
      if (status === "select") {
        dispatch(
          getRuleStatData({
            deviceId: deviceIpAddress,
            mapId: props.MapId,
            count: statnumber,
          })
        );
      } else {
        const tempidlist =
          statid.trim() !== "" ? statid.split(",").map(Number) : [];
        sortedruleidlist = tempidlist.sort(function (a, b) {
          return a - b;
        });
        dispatch(
          getRuleStatData({
            deviceId: deviceIpAddress,
            mapId: props.MapId,
            ruleList: tempidlist,
          })
        );
      }
    };
    fetchData();
    const intervalId = setInterval(fetchData, 30000);
    return () => {
      clearInterval(intervalId);
    };
  }, [status, statnumber, statid]);

  const statData = [];
  const statLabel = [];
  if (maprulestats != undefined) {
    Object.values(maprulestats).map((values, index) => {
      statData.push(parseInt(values.counters));
      statLabel.push("Rule " + values.ruleId);
    });
  }
  // *************************************
  return (
    <>
      <div className="row">
        <div className="col-2">
          <div
            className="option-container"
            style={{ textAlign: "right", marginTop: "8px" }}
          >
            <div className="option">
              <label className="option-label">Select Options:</label>
            </div>
          </div>
        </div>
        <div className="col-3">
          <div className="option">
            <label className="radio-label">
              <input
                type="radio"
                value="select"
                checked={status === "select"}
                onChange={handleModeChange}
              />
              <input
                name="select"
                type="number"
                value={statnumber}
                placeholder="Enter Count"
                min="1"
                style={{ maxWidth: "500px" }}
                className="form-control"
                onInput={(event) => setStatnumber(event.target.value)}
                onFocus={(e) =>
                  e.target.addEventListener(
                    "wheel",
                    function (e) {
                      e.preventDefault();
                    },
                    { passive: false }
                  )
                }
                disabled={status === "search"} // Disable if mode is 'search'
              />
            </label>
          </div>
        </div>
        <div className="col-3">
          <div className="option">
            <label className="radio-label">
              <input
                type="radio"
                value="search"
                checked={status === "search"}
                onChange={handleModeChange}
              />
              <input
                name="search"
                type="text"
                value={statid}
                style={{ maxWidth: "500px" }}
                placeholder="Enter Rule id separate by ( , )"
                className="form-control"
                onInput={(event) => setStatId(event.target.value)}
                disabled={status === "select"} // Disable if mode is 'select'
              />
            </label>
          </div>
        </div>
        <div className="col-4">
          <button
            className="btn btn-success create-map-btn"
            style={{
              width: "auto",
              minWidth: "100px",
              marginRight: "10px",
            }}
            onClick={applystatgraph}
          >
            Apply
          </button>
        </div>
      </div>
      <div className="d-flex justify-content-center">
        {mode === "select" ? (
          <span className="radio-label" style={{ marginRight: "10px" }}>
            <b>Top {isNaN(statnumber) ? "" : statnumber} Active Flows</b>
          </span>
        ) : mode === "search" ? (
          <span className="radio-label" style={{ marginRight: "10px" }}>
            <b>Stats of Specified Rules</b>
          </span>
        ) : null}
      </div>
      {/* <div className='col'>
        <div className="input-section">{renderInput()}</div></div> */}
      <div className="chart-container">
        <CustomDataLabel
          data={statData}
          label={statLabel}
          dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
        />
      </div>
    </>
  );
};

export default HorizontalBarChart;
