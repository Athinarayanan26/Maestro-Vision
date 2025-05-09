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
