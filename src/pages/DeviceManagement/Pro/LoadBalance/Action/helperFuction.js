export const assignIfPresent = (target, values, params) => {
  params.forEach((param) => {
    if (param in values && values[param]) {
      target[param] = values[param];
    }
  });
};

export const assignSwitchIfPresent = (target, switchValue) => {
  if (switchValue !== undefined) {
    target["Switch"] = switchValue;
  }
};

export const addActionSection = (target, sectionName, sectionData) => {
  if (sectionData && Object.keys(sectionData).length > 0) {
    target[sectionName] = sectionData;
  }
};

export const basicActionParams = [
  "Type",
  "Interfaces",
  "Load Balance Mode",
  "Load Balance Weight",
  "Elags",
];

export const cpuVlanParams = [
  "Cpu Vlan Interfaces",
  "Cpu Vlan Load Balance Mode",
  "Cpu Vlan Load Balance Weight",
];

export const editMacParams = [
  "Edit Mac Source",
  "Edit Mac Destination",
  "Edit Mac Type",
];

export const macTagParams = [
  "Mac Tag Port Type",
  "Mac Tag Region",
  "Mac Tag Small Province",
  "Mac Tag Big Province",
];

export const sampleOutputParams = [
  "Sample Output Interval Base",
  "Sample Output Interval Start",
  "Sample Output Interval End",
  "Sample Output Mode",
  "Sample Output Layer Type",
];

export const refillDmacHashParams = [
  "Hash Modulus",
  "Ip Length",
  "Fill Zero Enable",
];

export const desensitizationParams = [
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

export const greEncapsulationParams = [
  "Gre Destination Mac",
  "Gre Destination Ip",
  "Gre Dscp",
];

export const removeGreParams = ["Remove Tunnel Header Gre Update Crc"];

export const removeVlanParams = ["Vlan Layers"];

export const removeVxlanParams = ["Vxlan Layers"];

export const removeMplsParams = ["Mpls Layers"];

export const vxlanEncapsulationParams = [
  "Vxlan Destination Mac",
  "Vxlan Destination Ip",
  "Vxlan Destination Port",
  "Vxlan Vni",
  "Vxlan Dscp",
];

export const sliceParams = ["Slice Bytes", "Slice Type", "Slice Flag Update"];

export const timeStampingParams = [""];

export const designatedStripParams = [
  "Strip Type Of Offset",
  "Strip Offset",
  "Strip Length",
];

export const addVlanParams = ["Vlan Load Balance Mode", "Load Balance Weight"];

export const addTenantTagParams = ["Tenant Vni", "Tenant Id"];

export const erspanEncapsulationParams = [
  "Erspan Encapsulation Switch",
  "Erspan Destination Mac",
  "Erspan Destination Ip",
  "Erspan Type",
  "Erspan Dscp",
  "Erspan Session Id",
];
