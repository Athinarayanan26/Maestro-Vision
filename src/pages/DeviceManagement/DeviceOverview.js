import React from "react";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { BasicLineCharts } from "../Charts/LineCharts";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Row,
  Table,
} from "reactstrap";

const DeviceOverview = (props) => {
  const deviceoverview_info = [
    {
      _class: "com.gsnms.scheduler.entity.DevicesEntity",
      deviceId: "10.101.102.217",
      interfaceResult:
        '{"rpc-reply":{"xmlns":"urn:ietf:params:xml:ns:netconf:base:1.0","data":{"interfaces":{"xmlns":"http://goldstone.net/yang/goldstone-interfaces","interface":[{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port1"}},"name":"Ethernet1_1","state":{"admin-status":"UP","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":92,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":26308,"in-octets":25364,"in-multicast-pkts":80,"in-errors":0,"in-discards":80,"in-unicast-pkts":0,"out-errors":0},"oper-status":"UP","name":"Ethernet1_1","lanes":"65,66,67,68","alias":"QSFP28E1-1"},"config":{"admin-status":"UP","name":"Ethernet1_1"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port2"}},"name":"Ethernet2_1","state":{"admin-status":"UP","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":92,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":26308,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"UP","name":"Ethernet2_1","lanes":"69,70,71,72","alias":"QSFP28E2-5"},"config":{"admin-status":"UP","name":"Ethernet2_1"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":0,"module":"piu3"}},"name":"Ethernet21_1","state":{"admin-status":"UP","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":3,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":278,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet21_1","lanes":"53,54,55,56","alias":"PIU3-E1-81"},"config":{"admin-status":"UP","name":"Ethernet21_1"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":1,"module":"piu3"}},"name":"Ethernet22_1","state":{"admin-status":"UP","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":6,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":773,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet22_1","lanes":"49,50,51,52","alias":"PIU3-E2-85"},"config":{"admin-status":"UP","name":"Ethernet22_1"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port9"}},"name":"Ethernet9_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet9_1","lanes":"113,114,115,116","alias":"QSFP28E9-33"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port4"}},"name":"Ethernet4_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet4_1","lanes":"77,78,79,80","alias":"QSFP28E4-13"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":1,"module":"piu8"}},"name":"Ethernet32_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet32_1","lanes":"25,26,27,28","alias":"PIU8-E2-125"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":1,"module":"piu7"}},"name":"Ethernet30_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet30_1","lanes":"17,18,19,20","alias":"PIU7-E2-117"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port3"}},"name":"Ethernet3_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet3_1","lanes":"73,74,75,76","alias":"QSFP28E3-9"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port13"}},"name":"Ethernet13_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet13_1","lanes":"81,82,83,84","alias":"QSFP28E13-49"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":0,"module":"piu4"}},"name":"Ethernet23_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet23_1","lanes":"61,62,63,64","alias":"PIU4-E1-89"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":0,"module":"piu7"}},"name":"Ethernet29_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet29_1","lanes":"21,22,23,24","alias":"PIU7-E1-113"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port12"}},"name":"Ethernet12_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet12_1","lanes":"125,126,127,128","alias":"QSFP28E12-45"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":0,"module":"piu5"}},"name":"Ethernet25_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet25_1","lanes":"5,6,7,8","alias":"PIU5-E1-97"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":1,"module":"piu6"}},"name":"Ethernet28_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet28_1","lanes":"9,10,11,12","alias":"PIU6-E2-109"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port10"}},"name":"Ethernet10_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet10_1","lanes":"117,118,119,120","alias":"QSFP28E10-37"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":0,"module":"piu8"}},"name":"Ethernet31_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet31_1","lanes":"29,30,31,32","alias":"PIU8-E1-121"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":0,"module":"piu2"}},"name":"Ethernet19_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet19_1","lanes":"45,46,47,48","alias":"PIU2-E1-73"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port14"}},"name":"Ethernet14_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet14_1","lanes":"85,86,87,88","alias":"QSFP28E14-53"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port5"}},"name":"Ethernet5_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet5_1","lanes":"93,94,95,96","alias":"QSFP28E5-17"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":1,"module":"piu1"}},"name":"Ethernet18_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet18_1","lanes":"33,34,35,36","alias":"PIU1-E2-69"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port16"}},"name":"Ethernet16_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet16_1","lanes":"97,98,99,100","alias":"QSFP28E16-61"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":1,"module":"piu2"}},"name":"Ethernet20_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet20_1","lanes":"41,42,43,44","alias":"PIU2-E2-77"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":1,"module":"piu5"}},"name":"Ethernet26_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet26_1","lanes":"1,2,3,4","alias":"PIU5-E2-101"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":0,"module":"piu1"}},"name":"Ethernet17_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet17_1","lanes":"37,38,39,40","alias":"PIU1-E1-65"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port8"}},"name":"Ethernet8_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet8_1","lanes":"109,110,111,112","alias":"QSFP28E8-29"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":0,"module":"piu6"}},"name":"Ethernet27_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet27_1","lanes":"13,14,15,16","alias":"PIU6-E1-105"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","transponder":{"host-interface":1,"module":"piu4"}},"name":"Ethernet24_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet24_1","lanes":"57,58,59,60","alias":"PIU4-E2-93"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port15"}},"name":"Ethernet15_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet15_1","lanes":"89,90,91,92","alias":"QSFP28E15-57"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port7"}},"name":"Ethernet7_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet7_1","lanes":"105,106,107,108","alias":"QSFP28E7-25"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port11"}},"name":"Ethernet11_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet11_1","lanes":"121,122,123,124","alias":"QSFP28E11-41"}},{"ethernet":{"auto-negotiate":{"state":{"enabled":false}},"state":{"fec":"NONE","interface-type":"CR4","speed":"SPEED_100G","mtu":9100}},"component-connection":{"xmlns":"http://goldstone.net/yang/component-connection","platform":{"component":"port6"}},"name":"Ethernet6_1","state":{"admin-status":"DOWN","counters":{"in-unknown-protos":0,"out-broadcast-pkts":0,"out-multicast-pkts":0,"out-discards":0,"in-broadcast-pkts":0,"out-unicast-pkts":0,"out-octets":0,"in-octets":0,"in-multicast-pkts":0,"in-errors":0,"in-discards":0,"in-unicast-pkts":0,"out-errors":0},"oper-status":"DOWN","name":"Ethernet6_1","lanes":"101,102,103,104","alias":"QSFP28E6-21"}}]}},"message-id":2}}',
      interfaces: [
        {
          name: "Ethernet1_1",
          port_speed: "SPEED_100G",
          operation_status: "UP",
          admin_status: "UP",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet2_1",
          port_speed: "SPEED_100G",
          operation_status: "UP",
          admin_status: "UP",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet21_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "UP",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet22_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "UP",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet9_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet4_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet32_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet30_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet3_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet13_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet23_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet29_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet12_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet25_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet28_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet10_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet31_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet19_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet14_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet5_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet18_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet16_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet20_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet26_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet17_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet8_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet27_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet24_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet15_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet7_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet11_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
        {
          name: "Ethernet6_1",
          port_speed: "SPEED_100G",
          operation_status: "DOWN",
          admin_status: "DOWN",
          deviceId: "10.101.102.217",
          _class: "com.gsnms.scheduler.dto.DeviceInterfaceDTO",
        },
      ],
      lldp: [],
      osVersion: "goldstone",
      password: "x1",
      piuResult: [
        {
          name: "piu3",
          adminStatus: true,
          berPeriod: "",
          ch1Frequency: "191150000000000",
          netifyLoopbackType: "none",
          modulationFormat: "dp-16-qam",
          outputPower: "0.0",
          prbsType: "none",
          pulseShaping: false,
          txDisable: false,
          txLaserFrequency: "193500000000000",
          hostIf: [
            {
              name: 0,
              state: {
                "rx-pcs-alarm": "illegal-alignment-marker",
                "loopback-type": "none",
                "signal-rate": "100-gbe",
                index: 0,
                "tx-pcs-alarm": "remote-fault",
                "fec-type": "rs",
              },
            },
            {
              name: 1,
              state: {
                "rx-pcs-alarm": "illegal-alignment-marker",
                "loopback-type": "none",
                "signal-rate": "100-gbe",
                index: 1,
                "tx-pcs-alarm": "remote-fault",
                "fec-type": "rs",
              },
            },
          ],
          _class: "com.gsnms.scheduler.dto.PIUResponseDTO",
        },
      ],
      previousOsVersion: "goldstone",
      status: "Reachable",
      systemInfo: [
        {
          name: "THERMAL SENSOR1",
          thermal: {
            state: {
              thresholds: {
                warning: 45000,
                error: 55000,
                shutdown: 60000,
              },
              temperature: 38000,
              status: "PRESENT",
            },
          },
          state: {
            description: "CPU Core",
            type: "THERMAL",
          },
        },
        {
          name: "THERMAL SENSOR2",
          thermal: {
            state: {
              thresholds: {
                warning: 45000,
                error: 55000,
                shutdown: 60000,
              },
              temperature: 26500,
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis Thermal Sensor 1",
            type: "THERMAL",
          },
        },
        {
          name: "THERMAL SENSOR3",
          thermal: {
            state: {
              thresholds: {
                warning: 45000,
                error: 55000,
                shutdown: 60000,
              },
              temperature: 27500,
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis Thermal Sensor 2",
            type: "THERMAL",
          },
        },
        {
          name: "THERMAL SENSOR4",
          thermal: {
            state: {
              thresholds: {
                warning: 45000,
                error: 55000,
                shutdown: 60000,
              },
              temperature: 27000,
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis Thermal Sensor 3",
            type: "THERMAL",
          },
        },
        {
          name: "THERMAL SENSOR5",
          thermal: {
            state: {
              thresholds: {
                warning: 45000,
                error: 55000,
                shutdown: 60000,
              },
              temperature: 32500,
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis Thermal Sensor 4",
            type: "THERMAL",
          },
        },
        {
          name: "THERMAL SENSOR6",
          thermal: {
            state: {
              thresholds: {
                warning: 45000,
                error: 55000,
                shutdown: 60000,
              },
              temperature: 40000,
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis Thermal Sensor 5",
            type: "THERMAL",
          },
        },
        {
          name: "THERMAL SENSOR7",
          thermal: {
            state: {
              thresholds: {
                warning: 45000,
                error: 55000,
                shutdown: 60000,
              },
              temperature: 27500,
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis Thermal Sensor 6",
            type: "THERMAL",
          },
        },
        {
          name: "THERMAL SENSOR8",
          thermal: {
            state: {
              thresholds: {
                warning: 45000,
                error: 55000,
                shutdown: 60000,
              },
              temperature: 31000,
              status: "PRESENT",
            },
          },
          state: {
            description: "PSU-1 Thermal Sensor 1",
            type: "THERMAL",
          },
        },
        {
          fan: {
            state: {
              percentage: 12,
              rpm: 2304,
              direction: "F2B",
              "fan-state": "PRESENT",
              status: "RUNNING",
            },
          },
          name: "FAN5",
          state: {
            description: "PSU 1 - Fan 1",
            type: "FAN",
          },
        },
        {
          fan: {
            state: {
              percentage: 53,
              rpm: 9637,
              direction: "F2B",
              "fan-state": "PRESENT",
              status: "RUNNING",
            },
          },
          name: "FAN1",
          state: {
            description: "Chassis Fan - 1",
            type: "FAN",
          },
        },
        {
          fan: {
            state: {
              percentage: 52,
              rpm: 9390,
              direction: "F2B",
              "fan-state": "PRESENT",
              status: "RUNNING",
            },
          },
          name: "FAN2",
          state: {
            description: "Chassis Fan - 2",
            type: "FAN",
          },
        },
        {
          fan: {
            state: {
              percentage: 53,
              rpm: 9637,
              direction: "F2B",
              "fan-state": "PRESENT",
              status: "RUNNING",
            },
          },
          name: "FAN3",
          state: {
            description: "Chassis Fan - 3",
            type: "FAN",
          },
        },
        {
          fan: {
            state: {
              percentage: 53,
              rpm: 9637,
              direction: "F2B",
              "fan-state": "PRESENT",
              status: "RUNNING",
            },
          },
          name: "FAN4",
          state: {
            description: "Chassis Fan - 4",
            type: "FAN",
          },
        },
        {
          psu: {
            state: {
              "output-voltage": 12062,
              "output-current": 21250,
              "output-power": 256000,
              "input-voltage": 223000,
              "input-current": 1187,
              "psu-state": "PRESENT",
              "input-power": 274000,
              serial: "FSF050A01610GB",
              model: "R1CA2122A",
              status: "RUNNING",
            },
          },
          name: "PSU1",
          state: {
            description: "PSU-1",
            type: "PSU",
          },
        },
        {
          psu: {
            state: {
              "output-voltage": 65535,
              "output-current": 65535,
              "output-power": 65535,
              "input-voltage": 65535,
              "input-current": 65535,
              "psu-state": "PRESENT",
              "input-power": 65535,
              serial: "FSF050A01610GB",
              model: "R1CA2122A",
              status: "UNPLUGGED-OR-FAILED",
            },
          },
          name: "PSU2",
          state: {
            description: "PSU-2",
            type: "PSU",
          },
        },
        {
          name: "LED1",
          led: {
            state: {
              mode: "AUTO",
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis LED 1 (PSU1 LED)",
            type: "LED",
          },
        },
        {
          name: "LED2",
          led: {
            state: {
              mode: "AUTO",
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis LED 2 (PSU2 LED)",
            type: "LED",
          },
        },
        {
          name: "LED3",
          led: {
            state: {
              mode: "AUTO",
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis LED 3 (FAN LED)",
            type: "LED",
          },
        },
        {
          name: "LED4",
          led: {
            state: {
              mode: "OFF",
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis LED 4 (DIAG LED)",
            type: "LED",
          },
        },
        {
          name: "LED5",
          led: {
            state: {
              mode: "OFF",
              status: "PRESENT",
            },
          },
          state: {
            description: "Chassis LED 5 (LOC LED)",
            type: "LED",
          },
        },
        {
          name: "SYS",
          state: {
            description: "System Information",
            type: "SYS",
          },
          sys: {
            state: {
              "onie-info": {
                "manufacture-date": "07/28/2022 08:51:41",
                "country-code": "TW",
                "mac-range": 131,
                "serial-number": "771624SC2226044",
                "platform-name": "x86_64-accton_as7716_24xc-r0",
                mac: "e0:01:a6:aa:c6:94",
                "diag-version": "0.0.0.23",
                manufacturer: "Accton",
                "onie-version": "2020.11.00.06",
                "part-number": "FP3ZZ7624004A",
                vendor: "Edgecore",
                "product-name": "7716-24SC-O-AC-F",
                "label-revision": "R01D",
              },
            },
          },
        },
        {
          name: "piu1",
          state: {
            type: "PIU",
          },
          piu: {
            state: {
              "piu-type": "UNKNOWN",
              "cfp2-presence": "UNPLUGGED",
              status: "UNPLUGGED",
            },
          },
        },
        {
          name: "piu2",
          state: {
            type: "PIU",
          },
          piu: {
            state: {
              "piu-type": "UNKNOWN",
              "cfp2-presence": "UNPLUGGED",
              status: "UNPLUGGED",
            },
          },
        },
        {
          name: "piu3",
          state: {
            type: "PIU",
          },
          piu: {
            state: {
              "piu-type": "DCO",
              "cfp2-presence": "PRESENT",
              status: "PRESENT",
            },
          },
        },
        {
          name: "piu4",
          state: {
            type: "PIU",
          },
          piu: {
            state: {
              "piu-type": "DCO",
              "cfp2-presence": "UNPLUGGED",
              status: "PRESENT",
            },
          },
        },
        {
          name: "piu5",
          state: {
            type: "PIU",
          },
          piu: {
            state: {
              "piu-type": "UNKNOWN",
              "cfp2-presence": "UNPLUGGED",
              status: "UNPLUGGED",
            },
          },
        },
        {
          name: "piu6",
          state: {
            type: "PIU",
          },
          piu: {
            state: {
              "piu-type": "UNKNOWN",
              "cfp2-presence": "UNPLUGGED",
              status: "UNPLUGGED",
            },
          },
        },
        {
          name: "piu7",
          state: {
            type: "PIU",
          },
          piu: {
            state: {
              "piu-type": "UNKNOWN",
              "cfp2-presence": "UNPLUGGED",
              status: "UNPLUGGED",
            },
          },
        },
        {
          name: "piu8",
          state: {
            type: "PIU",
          },
          piu: {
            state: {
              "piu-type": "UNKNOWN",
              "cfp2-presence": "UNPLUGGED",
              status: "UNPLUGGED",
            },
          },
        },
        {
          transceiver: {
            state: {
              "rx-power1": "-0.75",
              "tx-power4": "0.0",
              "sff-module-type": "SFF_MODULE_TYPE_100G_AOC",
              "rx-power3": "-1.02",
              "form-factor": "QSFP28",
              "rx-power2": "-1.01",
              "rx-power4": "-1.31",
              "tx-power2": "0.0",
              "tx-power3": "0.0",
              "tx-power1": "0.0",
              "rx-los1": false,
              "rx-los2": false,
              "rx-los3": false,
              "rx-los4": false,
              serial: "J11820005026",
              vendor: "Edgecore",
              model: "ET7402-100AOC-3M",
              presence: "PRESENT",
            },
          },
          name: "port0",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              "rx-power1": "1.46",
              "tx-power4": "1.07",
              "sff-module-type": "SFF_MODULE_TYPE_100G_BASE_LR4",
              "rx-power3": "1.99",
              "form-factor": "QSFP28",
              "rx-power2": "0.78",
              "rx-power4": "1.69",
              "tx-power2": "1.93",
              "tx-power3": "1.55",
              "tx-power1": "2.28",
              "rx-los1": false,
              "rx-los2": false,
              "rx-los3": false,
              "rx-los4": false,
              serial: "U22AQ28",
              vendor: "FINISAR CORP.",
              model: "FTLC1154RDPL",
              presence: "PRESENT",
            },
          },
          name: "port1",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port2",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port3",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port4",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port5",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port6",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port7",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port8",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port9",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port10",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port11",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port12",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port13",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port14",
          state: {
            type: "TRANSCEIVER",
          },
        },
        {
          transceiver: {
            state: {
              presence: "UNPLUGGED",
            },
          },
          name: "port15",
          state: {
            type: "TRANSCEIVER",
          },
        },
      ],
      username: "root",
    },
  ];

  const system_information = [];
  const fan_information = [];
  const thermal_information = [];
  const psu_information = [];
  const piu_information = [];
  const transceiver_information = [];
  const led_information = [];

  const cpu_information = [];
  const memory_information = [];

  if (deviceoverview_info != undefined) {
    Object.values(deviceoverview_info[0]["systemInfo"]).map((info, index) => {
      if (info["state"]["type"] == "THERMAL") {
        console.log(info["state"]["type"]);
        console.log(info["state"]["description"]);
        console.log(info);
        thermal_information.push(info);
      } else if (info["state"]["type"] == "FAN") {
        console.log(info["state"]["type"]);
        console.log(info["state"]["description"]);
        console.log(info);
        fan_information.push(info);
      } else if (info["state"]["type"] == "PSU") {
        console.log(info["state"]["type"]);
        console.log(info["state"]["description"]);
        console.log(info);
        psu_information.push(info);
      } else if (info["state"]["type"] == "LED") {
        console.log(info["state"]["type"]);
        console.log(info["state"]["description"]);
        console.log(info);
        led_information.push(info);
      } else if (info["state"]["type"] == "SYS") {
        console.log(info["state"]["type"]);
        console.log(info["state"]["description"]);
        console.log(info);
        system_information.push(info);
      } else if (info["state"]["type"] == "PIU") {
        console.log(info["state"]["type"]);
        console.log(info);
        piu_information.push(info);
      } else if (info["state"]["type"] == "TRANSCEIVER") {
        console.log(info["state"]["type"]);
        console.log(info);
        transceiver_information.push(info);
      }
      console.log("***");
    });
  }

  // CPU Usage

  const cpu_usage = [
    {
      name: "CPU Usange",
      data: [40, 40, 45, 50, 50, 50, 60],
    },
  ];

  // Memory Usage

  const memory_usage = [
    {
      name: "Used",
      data: [30, 40, 30, 30, 40, 40, 40],
    },
    {
      name: "Free",
      data: [70, 60, 70, 70, 60, 60, 60],
    },
    {
      name: "Total",
      data: [100, 100, 100, 100, 100, 100, 100],
    },
  ];
  // FAN Usage

  const fan_usage = [
    {
      name: "Speed",
      data: [30, 40, 30, 30, 40, 40, 40],
    },
  ];

  // Thermal Usage

  const thermal_usage = [
    {
      name: "Warning",
      data: [45000, 45000, 45000, 45000, 45000, 45000, 45000],
    },
    {
      name: "Error",
      data: [55000, 55000, 55000, 55000, 55000, 55000, 55000],
    },
    {
      name: "Shutdown",
      data: [60000, 60000, 60000, 60000, 60000, 60000, 60000],
    },
    {
      name: "Temperature",
      data: [38000, 26500, 27500, 27000, 32500, 40000, 27500],
    },
  ];

  // PSU

  const psu_value = [
    {
      psu: {
        state: {
          "output-voltage": 12062,
          "output-current": 21250,
          "output-power": 256000,
          "input-voltage": 223000,
          "input-current": 1187,
          "psu-state": "PRESENT",
          "input-power": 274000,
          serial: "FSF050A01610GB",
          model: "R1CA2122A",
          status: "RUNNING",
        },
      },
      name: "PSU1",
      state: {
        description: "PSU-1",
        type: "PSU",
      },
    },
    {
      psu: {
        state: {
          "output-voltage": 65535,
          "output-current": 65535,
          "output-power": 65535,
          "input-voltage": 65535,
          "input-current": 65535,
          "psu-state": "PRESENT",
          "input-power": 65535,
          serial: "FSF050A01610GB",
          model: "R1CA2122A",
          status: "UNPLUGGED-OR-FAILED",
        },
      },
      name: "PSU2",
      state: {
        description: "PSU-2",
        type: "PSU",
      },
    },
  ];

  return (
    <>
      <Container fluid>
        <Row>
          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">CPU Usage</h4>
              </CardHeader>
              <CardBody>
                <SplineAreaChart
                  data={cpu_usage}
                  dataColors='["--vz-primary", "--vz-success"]'
                />
              </CardBody>
            </Card>
          </Col>
          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Memory Usage</h4>
              </CardHeader>
              <CardBody>
                <SplineAreaChart
                  data={memory_usage}
                  dataColors='["--vz-primary", "--vz-success"]'
                />
              </CardBody>
            </Card>
          </Col>
          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">FAN Usage</h4>
              </CardHeader>
              <CardBody>
                <SplineAreaChart
                  data={fan_usage}
                  dataColors='["--vz-primary", "--vz-success"]'
                />
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Thermal</h4>
              </CardHeader>
              <CardBody>
                <div>
                  <BasicLineCharts
                    data={thermal_usage}
                    dataColors='["--vz-primary","--vz-warning","--vz-danger","--vz-success"]'
                  />
                </div>
              </CardBody>
            </Card>
          </Col>

          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">PIU</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">ID</th>
                        <th scope="col">name</th>
                        <th scope="col">piu-type</th>
                        <th scope="col">cfp2-presence</th>
                        <th scope="col">status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="fw-medium">1</td>
                        <td>piu1</td>
                        <td>UNKNOWN</td>
                        <td>UNPLUGGED</td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">1</td>
                        <td>piu2</td>
                        <td>UNKNOWN</td>
                        <td>UNPLUGGED</td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">1</td>
                        <td>piu3</td>
                        <td>DCO</td>
                        <td>PRESENT</td>
                        <td>
                          <span className="badge bg-success">PRESENT</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">1</td>
                        <td>piu4</td>
                        <td>DCO</td>
                        <td>UNPLUGGED</td>
                        <td>
                          <span className="badge bg-success">PRESENT</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">1</td>
                        <td>piu5</td>
                        <td>UNKNOWN</td>
                        <td>UNPLUGGED</td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">1</td>
                        <td>piu6</td>
                        <td>UNKNOWN</td>
                        <td>UNPLUGGED</td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">1</td>
                        <td>piu7</td>
                        <td>UNKNOWN</td>
                        <td>UNPLUGGED</td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">8</td>
                        <td>piu8</td>
                        <td>UNKNOWN</td>
                        <td>-UNPLUGGED</td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Transceiver</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">ID</th>
                        <th scope="col">name</th>
                        <th scope="col">rx-power1</th>
                        <th scope="col">tx-power4</th>
                        <th scope="col">sff-module-type</th>
                        <th scope="col">rx-power3</th>
                        <th scope="col">form-factor</th>
                        <th scope="col">rx-power2</th>
                        <th scope="col">rx-power4</th>
                        <th scope="col">tx-power2</th>
                        <th scope="col">tx-power3</th>
                        <th scope="col">tx-power1</th>
                        <th scope="col">rx-los1</th>
                        <th scope="col">rx-los2</th>
                        <th scope="col">rx-los3</th>
                        <th scope="col">rx-los4</th>
                        <th scope="col">serial</th>
                        <th scope="col">vendor</th>
                        <th scope="col">model</th>
                        <th scope="col">presence</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="fw-medium">1</td>
                        <td>port0</td>
                        <td>-0.75</td>
                        <td>0.0</td>
                        <td>SFF_MODULE_TYPE_100G_AOC</td>
                        <td>-1.02</td>
                        <td>QSFP28</td>
                        <td>-1.01</td>
                        <td>-1.31</td>
                        <td>0.0</td>
                        <td>0.0</td>
                        <td>0.0</td>
                        <td>false</td>
                        <td>false</td>
                        <td>false</td>
                        <td>false</td>
                        <td>J11820005026</td>
                        <td>Edgecore</td>
                        <td>ET7402-100AOC-3M</td>
                        <td>
                          <span className="badge bg-success">PRESENT</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">2</td>
                        <td>port1</td>
                        <td>1.46</td>
                        <td>1.07</td>
                        <td>SFF_MODULE_TYPE_100G_BASE_LR4</td>
                        <td>1.99</td>
                        <td>QSFP28</td>
                        <td>0.78</td>
                        <td>1.69</td>
                        <td>1.93</td>
                        <td>1.55</td>
                        <td>2.28</td>
                        <td>false</td>
                        <td>false</td>
                        <td>false</td>
                        <td>false</td>
                        <td>U22AQ28</td>
                        <td>FINISAR CORP.</td>
                        <td>FTLC1154RDPL</td>
                        <td>
                          <span className="badge bg-success">PRESENT</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">3</td>
                        <td>port3</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">4</td>
                        <td>port4</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">5</td>
                        <td>port5</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">6</td>
                        <td>port6</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">7</td>
                        <td>port7</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">8</td>
                        <td>port8</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">9</td>
                        <td>port9</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">10</td>
                        <td>port10</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">11</td>
                        <td>port11</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">12</td>
                        <td>port12</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">13</td>
                        <td>port13</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">14</td>
                        <td>port14</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">15</td>
                        <td>port15</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">PSU</h4>
              </CardHeader>
              <CardBody>
                {psu_value != undefined ? <></> : <></>}
                <div>testing</div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default DeviceOverview;
