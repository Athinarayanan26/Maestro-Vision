import React, {
  forwardRef,
  useImperativeHandle,
  useState,
  useEffect,
} from "react";
import { Table } from "react-bootstrap";
import { Spinner, Input, UncontrolledPopover, PopoverBody } from "reactstrap";
import { useParams } from "react-router-dom";
import NoData from "../NoData";
import { getInterfacesInitInfoData } from "../../../../store/AdvancedPacketBroker/action";
import { useDispatch, useSelector } from "react-redux";

const InterfaceStatus = forwardRef((props, ref) => {
  const dispatch = useDispatch();
  const deviceId = useParams().id;
  const [filters, setFilters] = useState({
    interfaceName: "",
    identifier: "",
    temperature: "",
    txPower: "",
    rxPower: "",
    vendorSN: "",
    vendorName: "",
    vendorRev: "",
    dateCode: "",
    bitRate: "",
    portType: "",
    duplex: "",
    linkStatus: "",
    speed: "",
    mtu: "",
  });
  const [activeFilter, setActiveFilter] = useState(null);

  const { pro_getinterfaceinitinfo, pro_getinterfaceinitinfoLoading } =
    useSelector((state) => {
      const reducer = state?.AdvancedPP_reducer || {};
      return {
        pro_getinterfaceinitinfoLoading:
          reducer.pro_getinterfaceinitinfoLoading,
        pro_getinterfaceinitinfo:
          reducer.pro_getinterfaceinitinfo?.["Interface Id"] || {},
      };
    });

  const fetchInterfaceInfo = async () => {
    dispatch(getInterfacesInitInfoData({ deviceId }));
  };

  useEffect(() => {
    fetchInterfaceInfo();
  }, []);

  useImperativeHandle(ref, () => ({
    fetchInterfaceInfo,
  }));

  const sortInterfaces = (a, b) => {
    const aMatch = a.match(/([a-zA-Z]+)(\d+)/);
    const bMatch = b.match(/([a-zA-Z]+)(\d+)/);

    if (!aMatch || !bMatch) return a.localeCompare(b);

    const prefixComparison = aMatch[1].localeCompare(bMatch[1]);
    if (prefixComparison !== 0) return prefixComparison;

    return parseInt(aMatch[2]) - parseInt(bMatch[2]);
  };

  const renderFilterButton = (columnName, filterKey) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "4px",
      }}
    >
      <span>{columnName}</span>
      <button
        id={`filter-${filterKey}`}
        style={{
          background: "none",
          border: "none",
          padding: "2px",
          cursor: "pointer",
          color: filters[filterKey] ? "#0d6efd" : "#666",
        }}
        onClick={() =>
          setActiveFilter((prev) => (prev === filterKey ? null : filterKey))
        }
      >
        <i className="ri-filter-line" style={{ fontSize: "14px" }}></i>
      </button>
      <UncontrolledPopover
        placement="right"
        target={`filter-${filterKey}`}
        isOpen={activeFilter === filterKey}
        toggle={() => setActiveFilter(null)}
        trigger="legacy"
      >
        <PopoverBody>
          <Input
            type="text"
            placeholder={`Filter ${columnName}...`}
            value={filters[filterKey]}
            onChange={(e) => {
              const value = e.target.value;
              setFilters((prev) => ({
                ...prev,
                [filterKey]: value,
              }));
            }}
            autoFocus
          />
        </PopoverBody>
      </UncontrolledPopover>
    </div>
  );

  const filteredData = Object.entries(pro_getinterfaceinitinfo).filter(
    ([interfaceName, data]) => {
      return Object.entries(filters).every(([key, filterValue]) => {
        if (!filterValue) return true;

        const value =
          key === "interfaceName"
            ? interfaceName
            : data?.["Module Info"]?.[key] ||
              data?.["Port Info"]?.[key] ||
              data?.[key] ||
              "";

        return value
          .toString()
          .toLowerCase()
          .includes(filterValue.toLowerCase());
      });
    }
  );

  const renderModuleInfoTable = () => (
    <Table bordered striped style={{ position: "relative" }}>
      <thead
        style={{
          position: "sticky",
          top: 0,
          backgroundColor: "#fff",
          zIndex: 2,
          boxShadow: "0 2px 2px -1px rgba(0, 0, 0, 0.1)",
        }}
      >
        <tr>
          <th
            style={{
              position: "sticky",
              left: 0,
              zIndex: 3,
              backgroundColor: "#fff",
              width: "100px",
              boxShadow: "2px 0 2px -1px rgba(0, 0, 0, 0.1)",
            }}
          >
            {renderFilterButton("Interface", "interfaceName")}
          </th>
          <th style={{ width: "150px", minWidth: "150px" }}>
            {renderFilterButton("Identifier", "identifier")}
          </th>
          <th style={{ width: "100px", minWidth: "100px" }}>
            {renderFilterButton("Temperature", "temperature")}
          </th>
          <th style={{ width: "150px", minWidth: "150px" }}>
            {renderFilterButton("Tx Power (1/2/3/4)", "txPower")}
          </th>
          <th style={{ width: "150px", minWidth: "150px" }}>
            {renderFilterButton("Rx Power (1/2/3/4)", "rxPower")}
          </th>
          <th style={{ width: "120px", minWidth: "120px" }}>
            {renderFilterButton("Vendor SN", "vendorSN")}
          </th>
          <th style={{ width: "120px", minWidth: "120px" }}>
            {renderFilterButton("Vendor Name", "vendorName")}
          </th>
          <th style={{ width: "100px", minWidth: "100px" }}>
            {renderFilterButton("Vendor Rev", "vendorRev")}
          </th>
          <th style={{ width: "100px", minWidth: "100px" }}>
            {renderFilterButton("Date Code", "dateCode")}
          </th>
          <th style={{ width: "90px", minWidth: "90px" }}>
            {renderFilterButton("Bit Rate", "bitRate")}
          </th>
        </tr>
      </thead>
      <tbody>
        {pro_getinterfaceinitinfoLoading ? (
          <tr>
            <td colSpan="10" className="text-center">
              <Spinner size="sm" />
            </td>
          </tr>
        ) : Object.keys(pro_getinterfaceinitinfo).length === 0 ? (
          <tr>
            <td colSpan="10" className="text-center">
              <NoData />
            </td>
          </tr>
        ) : (
          filteredData
            .sort(([a], [b]) => sortInterfaces(a, b))
            .map(([interfaceName, data]) => (
              <tr key={`module-${interfaceName}`}>
                <td
                  style={{
                    position: "sticky",
                    left: 0,
                    backgroundColor: "#fff",
                    zIndex: 1,
                    boxShadow: "2px 0 2px -1px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <div className="text-center">{interfaceName}</div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Module Info"]?.Identifier || ""}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Module Info"]?.Temperature || ""}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {`${data?.["Module Info"]?.["Tx Power1"] || "0"}/${
                      data?.["Module Info"]?.["Tx Power2"] || "0"
                    }/${data?.["Module Info"]?.["Tx Power3"] || "0"}/${
                      data?.["Module Info"]?.["Tx Power4"] || "0"
                    }`}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {`${data?.["Module Info"]?.["Rx Power1"] || "0"}/${
                      data?.["Module Info"]?.["Rx Power2"] || "0"
                    }/${data?.["Module Info"]?.["Rx Power3"] || "0"}/${
                      data?.["Module Info"]?.["Rx Power4"] || "0"
                    }`}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Module Info"]?.["Vendor SN"] || ""}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Module Info"]?.["Vendor Name"] || ""}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Module Info"]?.["Vendor Rev"] || ""}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Module Info"]?.["Date Code"] || ""}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Module Info"]?.["Bit Rate"] || ""}
                  </div>
                </td>
              </tr>
            ))
        )}
      </tbody>
    </Table>
  );

  const renderPortInfoTable = () => (
    <Table bordered striped style={{ position: "relative" }}>
      <thead
        style={{
          position: "sticky",
          top: 0,
          backgroundColor: "#fff",
          zIndex: 2,
          boxShadow: "0 2px 2px -1px rgba(0, 0, 0, 0.1)",
        }}
      >
        <tr>
          <th
            style={{
              position: "sticky",
              left: 0,
              zIndex: 3,
              backgroundColor: "#fff",
              width: "100px",
              boxShadow: "2px 0 2px -1px rgba(0, 0, 0, 0.1)",
            }}
          >
            {renderFilterButton("Interface", "interfaceName")}
          </th>
          <th style={{ width: "100px", minWidth: "100px" }}>
            {renderFilterButton("Port Type", "portType")}
          </th>
          <th style={{ width: "100px", minWidth: "100px" }}>
            {renderFilterButton("Duplex", "duplex")}
          </th>
          <th style={{ width: "100px", minWidth: "100px" }}>
            {renderFilterButton("Link Status", "linkStatus")}
          </th>
          <th style={{ width: "100px", minWidth: "100px" }}>
            {renderFilterButton("Speed", "speed")}
          </th>
          <th style={{ width: "100px", minWidth: "100px" }}>
            {renderFilterButton("MTU", "mtu")}
          </th>
        </tr>
      </thead>
      <tbody>
        {pro_getinterfaceinitinfoLoading ? (
          <tr>
            <td colSpan="6" className="text-center">
              <Spinner size="sm" />
            </td>
          </tr>
        ) : Object.keys(pro_getinterfaceinitinfo).length === 0 ? (
          <tr>
            <td colSpan="6" className="text-center">
              <NoData />
            </td>
          </tr>
        ) : (
          filteredData
            .sort(([a], [b]) => sortInterfaces(a, b))
            .map(([interfaceName, data]) => (
              <tr key={`port-${interfaceName}`}>
                <td
                  style={{
                    position: "sticky",
                    left: 0,
                    backgroundColor: "#fff",
                    zIndex: 1,
                    boxShadow: "2px 0 2px -1px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <div className="text-center">{interfaceName}</div>
                </td>
                <td>
                  <div className="text-center">{data?.["Port Type"] || ""}</div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Port Info"]?.Duplex || ""}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Port Info"]?.["Link Status"] || ""}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Port Info"]?.Speed || ""}
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    {data?.["Port Info"]?.Mtu || ""}
                  </div>
                </td>
              </tr>
            ))
        )}
      </tbody>
    </Table>
  );

  return (
    <div style={{ position: "relative" }}>
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ marginBottom: "40px" }}>
          <h5>Port Information :</h5>
          <div
            style={{
              height: "calc(120vh - 220px)",
              overflowY: "auto",
              overflowX: "auto",
              border: "1px solid #dee2e6",
              borderRadius: "4px",
            }}
          >
            {renderPortInfoTable()}
          </div>
        </div>

        <h5>Module Information :</h5>
        <div
          style={{
            height: "calc(120vh - 220px)",
            overflowY: "auto",
            overflowX: "auto",
            border: "1px solid #dee2e6",
            borderRadius: "4px",
          }}
        >
          {renderModuleInfoTable()}
        </div>
      </div>
    </div>
  );
});

InterfaceStatus.displayName = "InterfaceStatus";

export default InterfaceStatus;
