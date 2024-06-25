const position = { x: 0, y: 0 };
const edgeType = "smoothstep";

export default [
  {
    id: "37",
    type: "iPID",
    data: {
      PID: "37",
      name: "Auto Afterflow Min (min)",
      loc: "Camino > Bonzai > Plunger Autotune"
    },
    position
  },
  {
    id: "38",
    type: "iPID",
    data: {
      PID: "38",
      name: "Auto Afterflow Max (min)",
      loc: "Camino > Bonzai > Plunger Autotune"
    },
    position
  },
  // {
  //   id: "5",
  //   type: "fun21",
  //   data: {
  //     label: "@base/sum-v1",
  //     in1: "double",
  //     in2: "double"
  //   },
  //   position
  // },

  {
    id: "trunc",
    type: "fun11",
    data: {
      label: "@base/truncate-v1",
      in0: "double"
    },
    position
  },

  {
    id: "plunger",
    type: "fun31",
    data: {
      label: "@base/plunger-v4",
      in0: "min",
      in1: "max",
      in2: "time"
    },
    position
  },

  {
    id: "plunger10",
    type: "fun101",
    data: {
      label: "@base/plunger-v4",
      in0: "min",
      in2: "max",
      in3: "max",
      in4: "max",
      in5: "max",
      in6: "max",
      in7: "max",
      in8: "time"
    },
    position
  },
  {
    id: "25",
    type: "ioPID",
    data: {
      PID: "25",
      name: "Arrival Time Detect Status",
      loc: "Camino > Bonzai > Plunger Autotune"
    },
    position
  },
  {
    id: "7",
    type: "output",
    data: { label: "PID 24" },
    position
  },
  {
    id: "101",
    type: "vPID",
    data: {
      VPID: "101",
      name: "Trucated Max",
      loc: "Camino > Bonzai > Plunger Autotune"
    },
    position
  },
  {
    id: "etrunc-101",
    source: "trunc",
    target: "101",
    type: edgeType,
    animated: false
  },
  {
    id: "e38-trunc",
    source: "38",
    target: "trunc",
    targetHandle: "in1",
    type: edgeType,
    animated: false
  },
  {
    id: "e37-plunger",
    source: "37",
    target: "plunger",
    targetHandle: "in1",
    type: edgeType,
    animated: true,
    label: "🕖"
  },
  {
    id: "e38-plunger",
    source: "38",
    target: "plunger",
    targetHandle: "in2",
    type: edgeType,
    animated: true,
    label: "❕"
  },
  {
    id: "eplunger-25",
    source: "plunger",
    target: "25",
    type: edgeType,
    animated: true
  },
  {
    id: "e25-plunger",
    source: "25",
    target: "plunger",
    targetHandle: "in3",
    type: edgeType,
    animated: true
  }
];
