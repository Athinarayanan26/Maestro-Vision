import React, { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { Table } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { Spinner, Input, UncontrolledPopover, PopoverBody } from "reactstrap";
import { useParams } from "react-router-dom";
import { GET_INTERFACE_INTFINFO } from "../../../../helpers/url_helper";
import NoData from "../NoData";

const InterfaceStatus = forwardRef((props, ref) => {
  const [interfaceData, setInterfaceData] = useState({});
  const [loading, setLoading] = useState(false);
  const deviceId = useParams().id;
  const [filters, setFilters] = useState({
    interfaceName: '',
    identifier: '',
    temperature: '', 
    txPower: '',
    rxPower: '',
    vendorSN: '',
    vendorName: '',
    vendorRev: '',
    dateCode: '',
    bitRate: '',
    portType: '',
    duplex: '',
    linkStatus: '',
    speed: '',
    mtu: ''
  });
  const [activeFilter, setActiveFilter] = useState(null);

  const fetchInterfaceInfo = async () => {
    setLoading(true);
    try {
      const response = await axios.post(GET_INTERFACE_INTFINFO, {
        deviceId: deviceId
      });
      if (response) {
        setInterfaceData(response["Interface Id"] || {});
      }
    } catch (error) {
      console.error("Error fetching interface info:", error);
      toast.error("Failed to fetch interface info");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterfaceInfo();
  }, []);

  useImperativeHandle(ref, () => ({
    fetchInterfaceInfo
  }));

  const sortInterfaces = (a, b) => {
    const aMatch = a.match(/\d+/g);
    const bMatch = b.match(/\d+/g);

    if (!aMatch || !bMatch) return a.localeCompare(b);

    const aNumbers = aMatch.map(Number);
    const bNumbers = bMatch.map(Number);

    for (let i = 0; i < Math.min(aNumbers.length, bNumbers.length); i++) {
      if (aNumbers[i] !== bNumbers[i]) {
        return aNumbers[i] - bNumbers[i];
      }
    }
    return a.localeCompare(b);
  };

  const renderFilterButton = (columnName, filterKey) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
      <span>{columnName}</span>
      <button
        id={`filter-${filterKey}`}
        style={{
          background: 'none',
          border: 'none',
          padding: '2px',
          cursor: 'pointer',
          color: filters[filterKey] ? '#0d6efd' : '#666'
        }}
        onClick={() => setActiveFilter(prev => prev === filterKey ? null : filterKey)}
      >
        <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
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
              setFilters(prev => ({
                ...prev,
                [filterKey]: value
              }));
            }}
            autoFocus
          />
        </PopoverBody>
      </UncontrolledPopover>
    </div>
  );

  const filteredData = Object.entries(interfaceData).filter(([interfaceName, data]) => {
    return Object.entries(filters).every(([key, filterValue]) => {
      if (!filterValue) return true;
      
      const value = key === 'interfaceName' ? interfaceName :
        data?.["Module Info"]?.[key] || data?.["Port Info"]?.[key] || data?.[key] || '';
      
      return value.toString().toLowerCase().includes(filterValue.toLowerCase());
    });
  });

  return (
    <div style={{ position: "relative" }}>
      <div style={{ height: "calc(100vh - 200px)", overflowY: "auto", overflowX: "auto" }}>
        <Table
          bordered
          style={{ position: "relative" }}
        >
          <thead style={{
            position: "sticky",
            top: 0,
            backgroundColor: "#fff",
            zIndex: 2,
            boxShadow: "0 2px 2px -1px rgba(0, 0, 0, 0.1)"
          }}>
            <tr>
              <th style={{ 
                position: "sticky", 
                left: 0,
                zIndex: 3,
                backgroundColor: "#fff",
                width: '100px',
                boxShadow: "2px 0 2px -1px rgba(0, 0, 0, 0.1)"
              }}>{renderFilterButton('Interface', 'interfaceName')}</th>
              <th style={{ width: '150px', minWidth: '150px' }}>{renderFilterButton('Identifier', 'identifier')}</th>
              <th style={{ width: '100px', minWidth: '100px' }}>{renderFilterButton('Temperature', 'temperature')}</th>
              <th style={{ width: '150px', minWidth: '150px' }}>{renderFilterButton('Tx Power (1/2/3/4)', 'txPower')}</th>
              <th style={{ width: '150px', minWidth: '150px' }}>{renderFilterButton('Rx Power (1/2/3/4)', 'rxPower')}</th>
              <th style={{ width: '120px', minWidth: '120px' }}>{renderFilterButton('Vendor SN', 'vendorSN')}</th>
              <th style={{ width: '120px', minWidth: '120px' }}>{renderFilterButton('Vendor Name', 'vendorName')}</th>
              <th style={{ width: '100px', minWidth: '100px' }}>{renderFilterButton('Vendor Rev', 'vendorRev')}</th>
              <th style={{ width: '100px', minWidth: '100px' }}>{renderFilterButton('Date Code', 'dateCode')}</th>
              <th style={{ width: '100px', minWidth: '100px' }}>{renderFilterButton('Bit Rate', 'bitRate')}</th>
              <th style={{ width: '100px', minWidth: '100px' }}>{renderFilterButton('Port Type', 'portType')}</th>
              <th style={{ width: '100px', minWidth: '100px' }}>{renderFilterButton('Duplex', 'duplex')}</th>
              <th style={{ width: '100px', minWidth: '100px' }}>{renderFilterButton('Link Status', 'linkStatus')}</th>
              <th style={{ width: '100px', minWidth: '100px' }}>{renderFilterButton('Speed', 'speed')}</th>
              <th style={{ width: '100px', minWidth: '100px' }}>{renderFilterButton('MTU', 'mtu')}</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="15" className="text-center">
                  <Spinner size="sm" />
                </td>
              </tr>
            ) : Object.keys(interfaceData).length === 0 ? (
              <tr>
                <td colSpan="15" className="text-center">
                  <NoData />
                </td>
              </tr>
            ) : (
              filteredData
                .sort(([a], [b]) => sortInterfaces(a, b))
                .map(([interfaceName, data]) => (
                  <tr key={interfaceName}>
                    <td style={{
                      position: "sticky",
                      left: 0,
                      backgroundColor: "#fff",
                      zIndex: 1,
                      boxShadow: "2px 0 2px -1px rgba(0, 0, 0, 0.1)"
                    }}><div className="text-center">{interfaceName}</div></td>
                    <td><div className="text-center">{data?.["Module Info"]?.Identifier || ""}</div></td>
                    <td><div className="text-center">{data?.["Module Info"]?.Temperature || ""}</div></td>
                    <td>
                      <div className="text-center">
                        {`${data?.["Module Info"]?.["Tx Power1"] || "0"}/${data?.["Module Info"]?.["Tx Power2"] || "0"}/${data?.["Module Info"]?.["Tx Power3"] || "0"}/${data?.["Module Info"]?.["Tx Power4"] || "0"}`}
                      </div>
                    </td>
                    <td>
                      <div className="text-center">
                        {`${data?.["Module Info"]?.["Rx Power1"] || "0"}/${data?.["Module Info"]?.["Rx Power2"] || "0"}/${data?.["Module Info"]?.["Rx Power3"] || "0"}/${data?.["Module Info"]?.["Rx Power4"] || "0"}`}
                      </div>
                    </td>
                    <td><div className="text-center">{data?.["Module Info"]?.["Vendor SN"] || ""}</div></td>
                    <td><div className="text-center">{data?.["Module Info"]?.["Vendor Name"] || ""}</div></td>
                    <td><div className="text-center">{data?.["Module Info"]?.["Vendor Rev"] || ""}</div></td>
                    <td><div className="text-center">{data?.["Module Info"]?.["Date Code"] || ""}</div></td>
                    <td><div className="text-center">{data?.["Module Info"]?.["Bit Rate"] || ""}</div></td>
                    <td><div className="text-center">{data?.["Port Type"] || ""}</div></td>
                    <td><div className="text-center">{data?.["Port Info"]?.Duplex || ""}</div></td>
                    <td><div className="text-center">{data?.["Port Info"]?.["Link Status"] || ""}</div></td>
                    <td><div className="text-center">{data?.["Port Info"]?.Speed || ""}</div></td>
                    <td><div className="text-center">{data?.["Port Info"]?.Mtu || ""}</div></td>
                  </tr>
                ))
            )}
          </tbody>
        </Table>
      </div>
    </div>
  );
});

InterfaceStatus.displayName = 'InterfaceStatus';

export default InterfaceStatus;
