export const speedOptions = [

    { value: "", label: "Select Speed" },
    { value: "SPEED_UNKNOWN", label: "Unknown" },
    { value: "SPEED_100M", label: "100 Mbps" },
    { value: "SPEED_1000M", label: "1 Gbps" },
    { value: "SPEED_2500M", label: "2.5 Gbps" },
    { value: "SPEED_5000M", label: "5 Gbps" },
    { value: "SPEED_10G", label: "10 Gbps" },
    { value: "SPEED_20G", label: "20 Gbps" },
    { value: "SPEED_25G", label: "25 Gbps" },
    { value: "SPEED_40G", label: "40 Gbps" },
    { value: "SPEED_50G", label: "50 Gbps" },
    { value: "SPEED_100G", label: "100 Gbps" },
    { value: "SPEED_200G", label: "200 Gbps" },
    { value: "SPEED_400G", label: "400 Gbps" },
];

 export const interfaceTypeOptions = [
    { value: "", label: "Select Interface Type" },
    { value: "SR", label: "SR" },
    { value: "SR2", label: "SR2" },
    { value: "SR4", label: "SR4" },
    { value: "CR", label: "CR" },
    { value: "CR2", label: "CR2" },
    { value: "CR4", label: "CR4" },
    { value: "LR", label: "LR" },
    { value: "LR2", label: "LR2" },
    { value: "LR4", label: "LR4" },
    { value: "KR", label: "KR" },
    { value: "KR2", label: "KR2" },
    { value: "KR4", label: "KR4" },
    { value: "SFI", label: "SFI" },
    { value: "XFI", label: "XFI" },
    { value: "XLAUI", label: "XLAUI" },
];

export const portSpeedOptions = [
    { value: "", label: "Select port-breakout" },
    { value: "2X50G", label: "2x50G" },
    { value: "2X20G", label: "2x20G" },
    { value: "4X25G", label: "4x25G" },
    { value: "4X10G", label: "4x10G" },
];

export const FecMode = [
    { value: "", label: "Select Fec Mode" },
    { value: "FC", label: "FC" },
    { value: "RS", label: "RS" },
    { value: "NONE", label: "NONE" }
];
