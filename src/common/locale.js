export const RULE_TYPES = [
  { value: "", label: "Please select a rule type" },
  { value: "l2", label: "L2" },
  { value: "tuple4", label: "Tuple 4" },
  { value: "tuple6", label: "Tuple 6" },
  { value: "ipset4", label: "IPSET 4" },
  { value: "ipset6", label: "IPSET 6" },
  { value: "packet_type", label: "Packet Type" },
  { value: "imsi", label: "IMSI" },
  { value: "imei", label: "IMEI" },
  { value: "url", label: "URL" },
  { value: "tcpflag", label: "TCP Flag" },
  { value: "ci", label: "Ci" },
  { value: "sip", label: "Sip" },
  { value: "tac", label: "Tac" },
  { value: "msisdn", label: "Msisdn" },
  { value: "regex", label: "Regex" },
  { value: "combined", label: "Combined" },
];
export const PORT_LIST = [
  { name: "X1" },
  { name: "X2" },
  { name: "X3" },
  { name: "X4" },
  { name: "X5" },
  { name: "X6" },
  { name: "X7" },
  { name: "X8" },
  { name: "X9" },
  { name: "X10" },
  { name: "X11" },
  { name: "X12" },
];

export const RULE_TYPE_FIELDS = {
  l2: [
    {
      name: "Destination Mac",
      type: "text",
      placeholder: "Ex: 2001:db8:85a3::8a2e:370:1",
    },
    {
      name: "Source Mac",
      type: "text",
      placeholder: "Ex: 2001:db8:85a3::8a2e:370:09",
    },
    { name: "Ether Type", type: "text", placeholder: "Ex: 0x8100" },
    { name: "Vlan L1", type: "number", min: 0, max: 4095, placeholder: "Ex: 0-4095" },
    { name: "Vlan L2", type: "number", min: 0, max: 4095, placeholder: "Ex: 0-4095" },
    { name: "Vlan L3", type: "number", min: 0, max: 4095, placeholder: "Ex: 0-4095" },
    { name: "Vlan L4", type: "number", min: 0, max: 4095, placeholder: "Ex: 0-4095" },
  ],
  ipset4: [
    { name: "Source Ip", type: "text", placeholder: "Ex: 116.79.219.78" },
    { name: "Source Port", type: "number", min: 0, max: 65535, placeholder: "Ex: 0-65535" },
    { name: "Proto", type: "number", min: 0, max: 255, placeholder: "Ex: 0-255" },
    { name: "Destination Ip", type: "text", placeholder: "Ex: 2.2.2.2" },
    { name: "Destination Port", type: "number", min: 0, max: 65535, placeholder: "Ex: 0-65535" },
  ],
  ipset6: [
    {
      name: "Source Ip",
      type: "text",
      placeholder: "Ex: 2001:0db8:85a3:0000:0000:8a2e:0370:7334",
    },
    { name: "Source Port", type: "number", min: 0, max: 65535 , placeholder: "Ex: 0-65535" },
    { name: "Proto", type: "number", min: 0, max: 255 , placeholder: "Ex: 0-2555" },
    {
      name: "Destination Ip",
      type: "text",
      placeholder: "Ex: 2001:0db8:85a3:0000:0000:8a2e:0370:7331",
    },
    { name: "Destination Port", type: "number", min: 0, max: 65535 , placeholder: "Ex: 0-65535" },
  ],
  tuple4: [
    { name: "Source Ip", type: "text", placeholder: "Ex: 192.168.2.0" },
    { name: "Source Ip Mask", type: "number", min: 0, max: 32 , placeholder: "Ex: 0-32" },
    { name: "Source Port Min", type: "number", min: 0, max: 65535, placeholder: "Ex: 0-65535" },
    { name: "Source Port Max", type: "number", min: 0, max: 65535, placeholder: "Ex: 0-65535" },
    { name: "Destination Ip", type: "text", placeholder: "Ex: 192.168.1.0" },
    { name: "Destination Ip Mask", type: "number", min: 0, max: 32, placeholder: "Ex: 0-32" },
    { name: "Destination Port Min", type: "number", min: 0, max: 65535, placeholder: "Ex: 0-65535" },
    { name: "Destination Port Max", type: "number", min: 0, max: 65535, placeholder: "Ex: 0-65535" },
    { name: "Proto Min", type: "number", min: 0, max: 255, placeholder: "Ex: 0-255" },
    { name: "Proto Max", type: "number", min: 0, max: 255, placeholder: "Ex: 0-255" },
    { name: "Vlan Min", type: "number", min: 0, max: 4095, placeholder: "Ex: 0-4095" },
    { name: "Vlan Max", type: "number", min: 0, max: 4095, placeholder: "Ex: 0-4095" },
  ],
  tuple6: [
    { name: "Source Ip", type: "text", placeholder: "Ex: 192:168::2:0" },
    { name: "Source Ip Mask", type: "number", min: 0, max: 32, placeholder: "Ex: 0-32" },
    { name: "Source Port Min", type: "number", min: 0, max: 65535, placeholder: "Ex: 0-65535" },
    { name: "Source Port Max", type: "number", min: 0, max: 65535, placeholder: "Ex: 0-65535" },
    { name: "Destination Ip", type: "text", placeholder: "Ex: 192:168::1:0" },
    { name: "Destination Ip Mask", type: "number", min: 0, max: 32, placeholder: "Ex: 0-32" },
    { name: "Destination Port Min", type: "number", min: 0, max: 65535, placeholder: "Ex: 0-65535" },
    { name: "Destination Port Max", type: "number", min: 0, max: 65535, placeholder: "Ex: 0-65535" },
    { name: "Proto Min", type: "number", min: 0, max: 255, placeholder: "Ex: 0-255" },
    { name: "Proto Max", type: "number", min: 0, max: 255, placeholder: "Ex: 0-255" },
    { name: "Vlan Min", type: "number", min: 0, max: 4095, placeholder: "Ex: 0-4095" },
    { name: "Vlan Max", type: "number", min: 0, max: 4095, placeholder: "Ex: 0-4095" },
  ],
  packet_type: [
    {
      name: "Packet Type",
      type: "select",
      options: [
        "bgp",
        "coap",
        "diameter",
        "dns",
        "ftp",
        "ggsn_bear",
        "gre",
        "gtp",
        "gtpv0",
        "gtpv1",
        "gtpv1_cdr",
        "gtpv2",
        "gtpv2_cdr",
        "gtpu",
        "gtpu_bear",
        "http",
        "http2",
        "https",
        "icmp",
        "ip6ip",
        "ip6ip6",
        "ipip",
        "ipip6",
        "ipsec_ah",
        "ipsec_esp",
        "isis",
        "l2tp",
        "mpls",
        "n11_cdr",
        "n12",
        "n2_cdr",
        "ngap",
        "ospf",
        "pop3",
        "pptp",
        "radius",
        "rtcp",
        "rtp",
        "s1_cdr",
        "s1ap",
        "sctp",
        "sgs_ap",
        "sip",
        "smtp",
        "ssl_tls",
        "teredo",
        "vlan",
        "vxlan",
      ],
    },
  ],
  msisdn: [{ name: "Msisdn", type: "number", placeholder: "Enter Msisdn" }],
  imsi: [{ name: "Imsi", type: "text", placeholder: "Ex: 431" }],
  imei: [{ name: "Imei", type: "number", placeholder: "Ex: 431" }],
  tac: [{ name: "Tac", type: "number", placeholder: "Enter Tac" }],
  ci: [{ name: "Ci", type: "number", placeholder: "Enter Ci" }],
  sip: [
    { name: "From User", type: "text", placeholder: "Enter From User" },
    { name: "To User", type: "text", placeholder: "Enter To User" },
    { name: "From Prefix", type: "text", placeholder: "Enter From Prefix" },
    { name: "To Prefix", type: "text", placeholder: "Enter To Prefix" },
    {
      name: "From User Range",
      type: "text",
      placeholder: "Enter User User Range",
    },
    { name: "To User Range", type: "text", placeholder: "Enter To User Range" },
  ],
  url: [
    { name: "Url", type: "text", placeholder: "Ex: https://eci.com" },
    { name: "Host", type: "text", placeholder: "Ex: 1.1.1.1" },
  ],
  tcpflag: [
    {
      name: "Flags",
      type: "multi",
      options: [
        { label: "fin", value: "fin" },
        { label: "syn", value: "syn" },
        { label: "rst", value: "rst" },
        { label: "psh", value: "psh" },
        { label: "ack", value: "ack" },
        { label: "urg", value: "urg" },
        { label: "ecn", value: "ecn" },
        { label: "cwr", value: "cwr" },
        { label: "nonce", value: "nonce" },
      ],
    },
    { name: "Payload Length", type: "number", placeholder: "Ex: 3" },
    { name: "Any Length Enable", type: "switch" },
  ],
  regex: [
    { name: "regex", type: "text", placeholder: 'Ex: "abc","def","hij"' },
    {
      name: "Search Area",
      type: "text",
      placeholder: "Ex: [60,100],[120-200],[250-300]",
    },
    {
      name: "Search Type",
      type: "select",
      options: ["full_packet", "solid_window", "float_window"],
    },
    {
      name: "Search Start Type",
      type: "select",
      options: ["from_l2_load", "from_l3_load", "from_l4_load"],
    },
    { name: "Combined Regex", type: "text", placeholder: "Ex: 1&3" },
    { name: "Regex", type: "text", placeholder: "Ex: 1,3" },
  ],
};

export const SECTION_NAME_MAP = {
  "Ingress Config": "Ingress Configuration",
  "IP Reass Config": "IP Reassembly Configuration",
  "Tcp Encap Config": "TCP Encapsulation Configuration",
  "Tcp Reass Config": "TCP Reassembly Configuration",
  "Tcpip Stack Config": "TCP/IP Stack Configuration",
  "Deduplication Config": "Deduplication Configuration",
  "Egress Config": "Egress Configuration",
};

// Add reverse mapping for payload
export const REVERSE_NAME_MAP = {
  "Ingress Configuration": "Ingress Config",
  "IP Reassembly Configuration": "IP Reass Config",
  "TCP Encapsulation Configuration": "Tcp Encap Config",
  "TCP Reassembly Configuration": "Tcp Reass Config",
  "TCP/IP Stack Configuration": "Tcpip Stack Config",
  "Deduplication Configuration": "Deduplication Config",
  "Egress Configuration": "Egress Config",
};

export const INTERFACE_TYPES = [
  "normal",
  "loopback",
  "force_tx",
  "normal_and_check",
  "tunnel",
];

// Constants
export const SWITCH_FIELDS = [
  "Admin Status",
  "Deduplication Enable",
  "Vid Traf Identification Enable",
];

export const STATIC_FIELDS = {
  Fec: ["enable", "disable"],
  Mode: ["tx-rx", "txforce", "loopback"],
  Speed: ["1000", "10000"],
  "Interface Type": INTERFACE_TYPES,
};

export const MATCH_MODE_OPTIONS = [
  { label: "Full Match", value: "full match" },
  { label: "First Match", value: "first match" },
];
export const PRIORITIES_LIST = [
  "imsi",
  "url",
  "tcpflag",
  "cpu_header",
  "tuple",
  "l2",
  "ipset",
  "gre",
  "packet_type",
  "pktlen",
  "regex",
  "sip",
  "combined",
];

export const TIME_FILTER_OPTION = [
  { value: null, label: "All time" },
  { value: 5, label: "5 min" },
  { value: 10, label: "10 min" },
  { value: 15, label: "15 min" },
  { value: 30, label: "30 min" },
  { value: 60, label: "60 min" },
];

export const BASIC_ACTION_PARAMS = ["Type", "Interfaces", "Elags"];

export const CPU_VALN_PARAMS = [
  "Cpu Vlan Interfaces",
  "Cpu Vlan Load Balance Mode",
  "Cpu Vlan Load Balance Weight",
];

export const EDIT_MAC_PARAMS = [
  "Edit Mac Source",
  "Edit Mac Destination",
  "Edit Mac Type",
];

export const MAC_TAG_PARAMS = [
  "Mac Tag Port Type",
  "Mac Tag Region",
  "Mac Tag Small Province",
  "Mac Tag Big Province",
];

export const SAMPLE_OUT_PARAMS = [
  "Sample Output Interval Base",
  "Sample Output Interval Start",
  "Sample Output Interval End",
  "Sample Output Mode",
  "Sample Output Layer Type",
];

export const EDIT_DESTINATION_IP_PARAMS = [
  "Edit Destination Ip Switch",
  "Edit Destination IpV4",
  "Edit Destination IpV6",
  "Edit Destination Ip Type",
];

export const REFILL_DMAC_HASH_PARAMS = [
  "Hash Modulus",
  "Ip Length",
  "Fill Zero Enable",
];

export const DESENSITIZATION_PARAMS = [
  "Desensitization Select Mode",
  "Desensitization From",
  "Desensitization To",
  "Desensitization Times",
  "Desensitization Regex",
  "Desensitization Mode",
  "Desensitization Set Hex",
  "Desensitization Keyword Offset",
  "Desensitization Keyword Length",
  "Desensitization Offset Type",
  "Desensitization Offset",
  "Desensitization Length",
  "Desensitization Rc4 Key",
];

export const GRE_ENCAPSULATION_PARAMS = [
  "Gre Destination Mac",
  "Gre Destination Ip",
  "Gre Dscp",
];

export const REMOVE_GRE_PARAMS = ["Remove Tunnel Header Gre Update Crc"];

export const REMOVE_VLAN_PARAMS = ["Vlan Layers"];

export const REMOVE_VXLAN_PARAMS = ["Vxlan Layers"];

export const REMOVE_MPLS_PARAMS = ["Mpls Layers"];

export const VXLA_ENCAPSULATION_PARAMS = [
  "Vxlan Destination Mac",
  "Vxlan Destination Ip",
  "Vxlan Destination Port",
  "Vxlan Vni",
  "Vxlan Dscp",
];

export const SLICE_PARAMS = ["Slice Bytes", "Slice Type", "Slice Flag Update"];

export const TIME_STAMPING_PARAMS = [""];

export const DESIGNATED_STRIP_PARAMS = [
  "Strip Type Of Offset",
  "Strip Offset",
  "Strip Length",
];

export const ADD_VLAN_PARAMS = [
  "Vlans",
  "Vlan Load Balance Mode",
  "Load Balance Weight",
];

export const ADD_TENANT_TAG_PARAMS = ["Tenant Vni", "Tenant Id"];

export const ERSPAN_ENCAPSULATION_PARAMS = [
  "Erspan Encapsulation Switch",
  "Erspan Destination Mac",
  "Erspan Destination Ip",
  "Erspan Type",
  "Erspan Dscp",
  "Erspan Session Id",
];

export const COLORS = [
  // Blues
  "#1f77b4",
  "#0066cc",
  "#4169e1",
  "#000080",
  "#6495ed",
  "#87ceeb",
  "#00bfff",

  // Greens
  "#2ca02c",
  "#228b22",
  "#32cd32",
  "#90ee90",
  "#3cb371",
  "#2e8b57",
  "#006400",

  // Reds
  "#d62728",
  "#ff0000",
  "#dc143c",
  "#b22222",
  "#cd5c5c",
  "#ff4500",
  "#ff6347",

  // Purples

  // Oranges
  "#ff7f0e",
  "#ffa500",
  "#ff8c00",
  "#ff7f50",
  "#ff6b6b",
  "#ffa07a",
  "#ff4500",

  // Yellows
  "#bcbd22",
  "#ffd700",
  "#ffff00",
  "#f0e68c",
  "#bdb76b",
  "#daa520",
  "#fafad2",

  // Browns
  "#8c564b",
  "#a0522d",
  "#8b4513",
  "#d2691e",
  "#cd853f",
  "#deb887",
  "#f4a460",

  // Pinks

  // Teals/Cyans
  "#17becf",
  "#00ced1",
  "#20b2aa",
  "#48d1cc",
  "#40e0d0",
  "#7fffd4",
  "#66cdaa",

  // Grays
  "#7f7f7f",
  "#808080",
  "#a9a9a9",
  "#696969",
  "#778899",
  "#708090",
  "#2f4f4f",

  // Lime/Yellow-Greens
  "#9acd32",
  "#7cba3b",
  "#adff2f",
  "#7fff00",
  "#00ff00",
  "#98fb98",
  "#00fa9a",

  // Magentas/Violets
  "#ff00ff",
  "#ee82ee",
  "#da70d6",
  "#ba55d3",
  "#9370db",
  "#8b008b",
  "#c71585",

  // Deep Blues
  "#000066",
  "#191970",
  "#00008b",
  "#0000cd",
  "#0000ff",
  "#4169e1",
  "#1e90ff",

  // Burgundy/Wine
  "#800000",
  "#8b0000",
  "#a52a2a",
  "#b22222",
  "#dc143c",
  "#c71585",
  "#ff1493",

  // Olive/Army Greens
  "#556b2f",
  "#6b8e23",
  "#808000",
  "#bdb76b",
  "#daa520",
  "#b8860b",
  "#cd853f",

  // Slate Blues
  "#483d8b",
  "#6a5acd",
  "#7b68ee",
  "#8470ff",
  "#0000cd",
  "#4169e1",
  "#1e90ff",

  // Coral Shades
  "#ff7f50",
  "#ff6347",
  "#ff4500",
  "#fa8072",
  "#e9967a",
  "#f08080",
  "#cd5c5c",

  // Aqua/Turquoise
  "#00ffff",
  "#00ced1",
  "#20b2aa",
  "#48d1cc",
  "#40e0d0",
  "#7fffd4",
  "#66cdaa",

  // Forest Greens
  "#228b22",
  "#006400",
  "#3cb371",
  "#2e8b57",
  "#008000",
  "#006400",
  "#004225",

  // Royal Colors
  "#4b0082",
  "#800080",
  "#8b008b",
  "#9400d3",
  "#9932cc",
  "#ba55d3",
  "#da70d6",
];

export const HEADER_CONFIG = [
  { label: "Name", key: "username" },
  { label: "Email", key: "email" },
  { label: "Phone", key: "phoneNumber" },
  { label: "Role", key: "roles" },
];

export const SYSTEM_MAP = {
  overview: "Information",
  peripherals: "Peripherals",
  license: "License",
  basic: "Basic CFG",
  sfcfg: "SFCFG",
  syslog: "SysLogs",
  snmp: "SNMP",
  sysdebug: "System Debug",
  sfrestmen: "SF Rest Memory",
  settings: "Settings",
  nosinformation: "NOS Information",
};

export const NETWORK_MAP = {
  interfaceconfig: "Interface",
  elag: "ELAG",
  tcpipstack: "TCP/IP Stack",
  ipreassembly: "IP Reassembly",
  ingressgroup: "Ingress Group",
  gtp: "GTP",
  sip: "SIP",
  gre: "GRE",
  sf_tm: "SF TM",
};

export const SECURITY_MAP = {
  tcpencap: "TCP Encapsulation",
};

export const TRAFFIC_MAP = {
  netflow: "NetFlow",
  sflow: "SFlow",
  flow: "Flow",
  tcpreass: "TCP Reassembly",
  flowregex: "Flow Regex",
  packetBroker: "ACL",
  loadbalance: "Action",
};

export const DIAGNOSTIC_MAP = {
  hwdpsk: "HW-DPDK",
};

export const SNMP_INPUT_FIELDS = [
  { name: "snmp_open", label: "SNMP Open" },
  { name: "cpu_threshold", label: "CPU Threshold" },
  { name: "port_threshold", label: "Port Threshold" },
  { name: "ram_threshold", label: "RAM Threshold" },
];

export const ALARM_TABLE_HEADER = [
  "#",
  "COMPONENT",
  "DEVICEIP",
  "STATUS",
  "SEVERITY",
  "FIRSTEVENT",
  "LASTEVENT",
  "VALUE",
  "ACTION",
];

export const ACTION_CONFIG_INITIAL_VALUES = {
  actionId: "",
  type: "",
  interfaces: [],
  flags: "",

  erspanEncapsulation: {
    enable: false,
    destMac: "",
    destIp: "",
  },

  editMac: {
    enable: false,
    source: "",
    destination: "",
  },
};
