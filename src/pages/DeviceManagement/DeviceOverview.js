import React, { useState,useRef } from "react";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { BasicLineCharts } from "../Charts/LineCharts";
import { LineColumnArea } from "../Charts/MixedCharts";
import { MarketplaceChart } from "../Charts/MarketLineCharts";
import CountUp from "react-countup";
import { Link } from "react-router-dom";
import ReactApexChart from "react-apexcharts";

import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Row,
  Table,
} from "reactstrap";

const SimplePie = ({ data, labels }) => {
  const chartOptions = {
    labels: labels.map((label, index) => `${label}: ${data[index]}`),
    colors: ["#f46a6a", "#34c38f", "#f54040"],
    legend: {
      show: true,
      position: "right",
      fontSize: "14px",
      fontFamily: "Arial, sans-serif",
      fontWeight: 600,
      formatter: function (seriesName, opts) {
        const seriesIndex = opts.seriesIndex;
        const totalCount = data.reduce((a, b) => a + b, 0);
        const percentage = ((data[seriesIndex] / totalCount) * 100).toFixed(2);
        return `<span style="color: ${opts.w.globals.colors[seriesIndex]}">${percentage}% (${data[seriesIndex]})</span>`;
      },
      itemMargin: {
        vertical: 5,
      },
      markers: {
        width: 10,
        height: 10,
        radius: 2,
      },
      onItemClick: {
        toggleDataSeries: false,
      },
      title: {
        text: "Legend Title",
        style: {
          fontSize: "16px",
          fontFamily: "Arial, sans-serif",
          fontWeight: 600,
          color: "#333333",
        },
      },
    },
tooltip: {
      enabled: true,
      y: {
        formatter: (value) => `${labels[value - 1]}`,
        title: {
          formatter: (seriesName) => seriesName,
        },
      },
      style: {
        fontSize: "14px",
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        background: "#ffffff",
        padding: "8px",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: false,
            name: {
              fontSize: "14px",
              fontFamily: "Arial, sans-serif",
              fontWeight: 400,
            },
            value: {
              show: false,
            },
            total: {
              show: false,
              label: "Total",
              fontSize: "16px",
              fontFamily: "Arial, sans-serif",
              fontWeight: 600,
              formatter: (w) => {
                return `${w.globals.seriesTotals.reduce((a, b) => a + b, 0)}`;
              },
            },
          },
        },
      },
    },
    chart: {
      //background: "linear-gradient(135deg, #f46a6a, #34c38f, #f54040)",
      foreColor: "#ffffff",
      dropShadow: {
        enabled: true,
        blur: 5,
        left: 2,
        top: 2,
        opacity: 0.5,
      },
    },
    stroke: {
      show: true,
      width: 2,
      colors: "transparent",
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: "100%",
          },
          legend: {
            show: false,
          },
        },
      },
    ],
  };

  return <ReactApexChart options={chartOptions} series={data} type="donut" height={300} />;
};



const RadialChart = ({ data, labels }) => {
  const chartOptions = {
    labels,
    colors: ['#f46a6a', '#34c38f', '#f54040'],
    // colors: ["#34c38f", "#f46a6a"],
    legend: {
      position: 'bottom',
    },
    tooltip: {
      enabled: true,
      y: {
        formatter: (value) => labels[value - 1],
      },
    },
  };

  return <ReactApexChart options={chartOptions} series={data} type="radialBar" height={300} />;
};


const BarChart = ({ data, labels }) => {
  const chartOptions = {
    xaxis: {
      categories: labels,
      axisBorder: { show: true },
      axisTicks: { show: true },
    },
    
    plotOptions: {
      bar: {
        horizontal: false,
      },
    },
    colors: ['#f46a6a', '#34c38f', '#f54040'],
    // colors: ["#34c38f", "#f46a6a"],
    legend: {
      position: 'bottom',
    },
    tooltip: {
      y: {
        formatter: (value) => labels[value - 1],
      },
    },
  };

  const series = [
    {
      name: 'Data',
      data: data,
    },
  ];

  return <ReactApexChart options={chartOptions} series={series} type="bar" height={300} />;
};
  const PSU_INFO = [
    {
      id: 1,
      cardColor: "primary",
      label: "PSU1",
      badge: "ri-arrow-right-up-line",
      badgeClass: "success",
      status: "RUNNING",
      color: "green",
    },
    {
      id: 2,
      cardColor: "secondary",
      label: "PSU2",
      badge: "ri-arrow-right-down-line",
      badgeClass: "danger",
      status: "UNPLUGGED-OR-FAILED",
      color: "red",
    },
  ];
  const PIU_INFO = [
    {
      id: 1,
      name: "piu1",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
      color: "red",
    },
    {
      id: 2,
      name: "piu2",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
    },
    {
      id: 3,
      name: "piu3",
      piutype: "DCO",
      cfp2presence: "PRESENT",
      status: "PRESENT",

    },
    {
      id: 4,
      name: "piu4",
      piutype: "DCO",
      cfp2presence: "UNPLUGGED",
      status: "PRESENT",

    },
    {
      id: 5,
      name: "piu5",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",

    },
    {
      id: 6,
      name: "piu6",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",

    },
    {
      id: 7,
      name: "piu7",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",

    },
    {
      id: 8,
      name: "piu8",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
    },
  ];
  const PSU_INFORMATION = [
    {
      id: 1,
      name: "port0",
      vendor: "Edgecore",
      presence: "PRESENT",
    },
    {
      id: 2,
      name: "port1",
      vendor: "FINISAR CORP.",
      presence: "PRESENT",
    },
    {
      id: 3,
      name: "port3",
      vendor: "",
      presence: "UNPLUGGED",
    },
    {
      id: 4,
      name: "port4",
      vendor: "",
      presence: "UNPLUGGED",
    },
    {
      id: 5,
      name: "port5",
      vendor: "",
      presence: "UNPLUGGED",
    },
    {
      id: 6,
      name: "port6",
      vendor: "",
      presence: "UNPLUGGED",
    },
    {
      id: 7,
      name: "port7",
      vendor: "",
      presence: "UNPLUGGED",
    },
    {
      id: 8,
      name: "port8",
      vendor: "",
      presence: "UNPLUGGED",
    },
    {
      id: 9,
      name: "port9",
      vendor: "",
      presence: "UNPLUGGED",
    },
    {
      id: 10,
      name: "port10",
      vendor: "",
      presence: "UNPLUGGED",
    },
    {
      id: 11,
      name: "port11",
      vendor: "",
      presence: "UNPLUGGED",
    },
    {
      id: 12,
      name: "port12",
      vendor: "",
      presence: "UNPLUGGED",
    },
  ];
  const SYSTEM_INFORMATION = {
    mac: "e0:01:a6:aa:c1:f0",
    manufacturer: "Accton",
    vendor: "Edgecore",
    manufacture_date: "07/28/2022 08:37:13",
    country_code: "TW",
    mac_range: "131",
    serial_number: "771624SC2226035",
    platform_name: "x86_64-accton_as7716_24xc-r0",
    diag_version: "0.0.0.23",
    onie_version: "2020.11.00.06",
    product_name: "7716-24SC-O-AC-F",
    label_revision: "R01D",
  };
  
const DeviceOverview = (props) => {

//piu pie chart
  const piuStatusLabels = {};
  PIU_INFO.forEach((piu) => {
    if (!piuStatusLabels[piu.status]) {
      piuStatusLabels[piu.status] = [];
    }
    piuStatusLabels[piu.status].push(piu.name);
  });
  const piuData = Object.values(piuStatusLabels).map((names) => names.length);
  const piuLabels = Object.keys(piuStatusLabels).map(
    (status) => `${piuStatusLabels[status].join(", ")}`
  );
//psu pie chart
  const psuStatusLabels = {};
  PSU_INFO.forEach((psu) => {
    if (!psuStatusLabels[psu.status]) {
      psuStatusLabels[psu.status] = [];
  }
  psuStatusLabels[psu.status].push(psu.label);
});
const psuData = Object.values(psuStatusLabels).map((label) => label.length);
  const psuLabels = Object.keys(psuStatusLabels).map(
    (status) => `${psuStatusLabels[status].join(", ")}`
  );
//psu information pie chart
  const psuInfoStatusLabels = {};
  PSU_INFORMATION.forEach((psu_info) => {
    if (!psuInfoStatusLabels[psu_info.presence]) {
      psuInfoStatusLabels[psu_info.presence] = [];
  }
  psuInfoStatusLabels[psu_info.presence].push(psu_info.name);
});
const psuInfoData = Object.values(psuInfoStatusLabels).map((name) => name.length);
  const psuinfoLabels = Object.keys(psuInfoStatusLabels).map(
    (presence) => `${psuInfoStatusLabels[presence].join(", ")}`
  );
//console logs
  console.log("PSU INFORMATION",psuinfoLabels);
  console.log("PSU Labels:", psuLabels);
  console.log("PIU Labels:", piuLabels);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
      }}
    >
      <Card className="border border-3 rounded-3">
        <CardHeader>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span className="card-title mb-0">
              System Information{" "}
              <i className="ri-information-line"></i>
            </span>
            <i className="ri-fullscreen-fill fs-4"></i>
          </div>
        </CardHeader>
        <CardBody>
          <Table className="align-middle table-nowrap mb-0">
                <tbody>
                  <tr>
                    <td>MAC</td>
                    <td>{SYSTEM_INFORMATION.mac}</td>
                    <td>Manufacture Date</td>
                    <td>{SYSTEM_INFORMATION.manufacture_date}</td>
                    <td>Mac Range</td>
                    <td>{SYSTEM_INFORMATION.mac_range}</td>
                    <td>Port Number</td>
                    <td>{/* Add your own value */}</td>
                  </tr>
                  <tr>
                    <td>Manufacturer</td>
                    <td>{SYSTEM_INFORMATION.manufacturer}</td>
                    <td>Onie Version</td>
                    <td>{SYSTEM_INFORMATION.onie_version}</td>
                    <td>Product Name</td>
                    <td>{SYSTEM_INFORMATION.product_name}</td>
                    <td>Serial Number</td>
                    <td>{SYSTEM_INFORMATION.serial_number}</td>
                  </tr>
                  <tr>
                    <td>Platform Name</td>
                    <td>{SYSTEM_INFORMATION.platform_name}</td>
                    <td>Country Code</td>
                    <td>{SYSTEM_INFORMATION.country_code}</td>
                    <td>Diag Version</td>
                    <td>{SYSTEM_INFORMATION.diag_version}</td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>Vendor</td>
                    <td>{SYSTEM_INFORMATION.vendor}</td>
                    <td>Label Revision</td>
                    <td>{SYSTEM_INFORMATION.label_revision}</td>
                  </tr>
                </tbody>
              </Table>
        </CardBody>
      </Card>

      <div
        style={{
          display: "flex",
          flexGrow: 1,
          gap: "10px",
        }}
      >
        <Card className="border border-3 rounded-3" style={{ width: "40%" }}>
          <CardHeader>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="card-title mb-0">
                Transceiver (QSFP){" "}
                <i className="ri-information-line"></i>
              </span>
              <i className="ri-fullscreen-fill fs-4"></i>
            </div>
          </CardHeader>
          <CardBody>
            <SimplePie data={psuInfoData} labels={psuinfoLabels} />
          </CardBody>
        </Card>

        <Card className="border border-3 rounded-3" style={{ width: "30%" }}>
          <CardHeader>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="card-title mb-0">
                PIU Information{" "}
                <i className="ri-information-line"></i>
              </span>
              <i className="ri-fullscreen-fill fs-4"></i>
            </div>
          </CardHeader>
          <CardBody>
            <SimplePie data={piuData} labels={piuLabels} />
          </CardBody>
        </Card>

        <Card className="border border-3 rounded-3" style={{ width: "30%" }}>
          <CardHeader>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="card-title mb-0">
                PSU Information{" "}
                <i className="ri-information-line"></i>
              </span>
              <i className="ri-fullscreen-fill fs-4"></i>
            </div>
          </CardHeader>
          <CardBody>
            <SimplePie data={psuData} labels={psuLabels} />
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default DeviceOverview;
