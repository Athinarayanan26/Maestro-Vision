// Common button styles

export const DeleteButton = {
  height: "20px",
  width: "20px",
  padding: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "4px",
  background: "#ffe6e6",
  border: "1px solid #ef4444",
  color: "#ef4444",
};

export const AddButton = {
  width: "28px",
  height: "28px",
  padding: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "4px",
  background: "#e6fff0",
  border: `1px solid #10b981`,
  color: "#10b981",
};

export const EditButton = {
  width: "20px",
  height: "20px",
  padding: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "4px",
  background: "#fff7e6",
  border: "1px solid #f59e0b",
  color: "#f59e0b",
};

export const ViewButton = {
  width: "20px",
  height: "20px",
  padding: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "4px",
  background: "rgb(230 255 247 / 82%)",
  border: "1px solid rgb(63, 210, 236)",
  color: "rgb(63 210 236)",
};

export const buttonStyles = {
  base: {
    height: "28px",
    padding: "0 10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    borderRadius: "4px",
    fontSize: "13px",
  },
  iconButton: {
    width: "28px",
    height: "28px",
    padding: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "4px",
  },
  saveButton: {
    background: "#e6fff0",
    border: "1px solid #10b981",
    color: "#10b981",
  },
  resetButton: {
    background: "#fff7e6",
    border: "1px solid #f59e0b",
    color: "#f59e0b",
  },
  refreshButton: {
    background: "#e6f3ff",
    border: "1px solid #0d6efd",
    color: "#0d6efd",
  },
};

// Common table styles
export const tableStyles = {
  container: {
    height: "calc(100vh - 80px)",
    overflow: "auto",
  },
  stickyHeader: {
    position: "sticky",
    top: 0,
    backgroundColor: "#fff",
    zIndex: 1000,
  },
  stickyLeftCellCheckbox: {
    position: "sticky",
    left: 0,
    backgroundColor: "#fff",
    zIndex: 1001,
    minWidth: "40px",
  },
  stickyLeftCellActions: {
    position: "sticky",
    left: 0,
    backgroundColor: "#fff",
    zIndex: 1001,
    minWidth: "80px",
  },
  stickyLeftCell: {
    position: "sticky",
    left: 0,
    backgroundColor: "#fff",
    zIndex: 1001,
    minWidth: "100px",
  },
  headerCell: {
    textAlign: "center",
    backgroundColor: "#f8f9fa",
  },
};

// Common form styles
export const formStyles = {
  input: {
    width: "120px",
    height: "35px",
    borderRadius: "6px",
    fontSize: "0.9rem",
    backgroundColor: "#f8f9fa",
    border: "1px solid #dee2e6",
    transition: "border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out",
  },
  label: {
    fontSize: "0.9rem",
    color: "#495057",
    fontWeight: "500",
    marginBottom: "8px",
  },
  switch: {
    width: "40px",
    height: "20px",
    cursor: "pointer",
    marginBottom: 0,
    marginTop: 0,
  },
};

// Common layout styles
export const layoutStyles = {
  divider: {
    width: "1px",
    height: "20px",
    background: "#e0e0e0",
    margin: "0 4px",
  },
  toolbar: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "8px",
    padding: "8px 12px",
    background: "#fff",
    borderRadius: "6px",
    overflowX: "auto",
    WebkitOverflowScrolling: "touch",
    whiteSpace: "nowrap",
  },
  card: {
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    borderRadius: "8px",
    border: "none",
  },
};

// Common icon styles
export const iconStyles = {
  base: {
    fontSize: "14px",
  },
  spinner: {
    width: "14px",
    height: "14px",
  },
};

// Common search styles
export const searchStyles = {
  input: {
    maxWidth: "300px",
    marginBottom: "20px",
    borderRadius: "6px",
    backgroundColor: "#f8f9fa",
    border: "1px solid #dee2e6",
  },
};

// Helper function to get active tab style
export const getActiveTabStyle = (isActive) => ({
  ...buttonStyles.base,
  background: isActive ? "#f0f7ff" : "transparent",
  border: `1px solid ${isActive ? "#0d6efd" : "#e0e0e0"}`,
  color: isActive ? "#0d6efd" : "#666",
  fontWeight: isActive ? "500" : "400",
});

// Device component styles
export const deviceComponentStyles = {
  container: {
    marginTop: "55px",
  },
  tabContainer: {
    position: "relative",
    marginBottom: "-1px",
    zIndex: 1,
  },
  tabWrapper: {
    position: "relative",
    marginBottom: "-1px",
    zIndex: 1,
    display: "inline-block",
    padding: "0.5em 1em",
    border: "1px solid #e9ebec",
    borderBottom: "none",
    borderRadius: "0.8em 1rem 0 0",
    borderRight: "0.8em solid transparent",
    WebkitMask: `
      radial-gradient(0.8em at 0.8em 0, transparent 98%, black 101%)
      calc(-0.8em) 100%/100% 0.8em repeat-x,
      linear-gradient(black, black) padding-box
    `,
    mask: `
      radial-gradient(0.8em at 0.8em 0, transparent 98%, black 101%)
      calc(-0.8em) 100%/100% 0.8em repeat-x,
      linear-gradient(black, black) padding-box
    `,
    borderLeft: "none",
    marginLeft: "-11.4px",
    backgroundColor: "#fff",
  },
  deviceIdContainer: {
    display: "inline-flex",
    alignItems: "center",
  },
  statusDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    display: "inline-block",
    marginRight: "10px",
  },
  navLink: {
    cursor: "pointer",
    color: "#333",
  },
  activeNavLink: {
    backgroundColor: "transparent",
    borderBottom: "2px solid #0AB39C",
    borderRadius: 0,
  },
  subTabContainer: {
    marginTop: "-16px",
    marginBottom: "1rem",
  },
  subTabLink: {
    cursor: "pointer",
    color: "#333",
    backgroundColor: "transparent",
    borderRadius: 0,
    transition: "border-bottom 0.2s ease-in-out",
  },
  activeSubTabLink: {
    borderBottom: "2px solid #0AB39C",
  },
  mainColumn: {
    padding: "0px",
    paddingRight: "0px",
  },
  settingsIcon: {
    fontSize: "16px",
    color: "#333",
  },
  tabStyles: {
    network: {
      base: {
        cursor: "pointer",
        color: "#333",
        backgroundColor: "transparent",
        borderRadius: 0,
        transition: "border-bottom 0.2s ease-in-out",
      },
      active: {
        borderBottom: "2px solid #0AB39C",
      },
    },
    traffic: {
      base: {
        cursor: "pointer",
        color: "#333",
        backgroundColor: "transparent",
        borderRadius: 0,
        transition: "border-bottom 0.2s ease-in-out",
      },
      active: {
        borderBottom: "2px solid #0AB39C",
      },
    },
    management: {
      base: {
        cursor: "pointer",
        color: "#333",
        backgroundColor: "transparent",
        borderRadius: 0,
        transition: "border-bottom 0.2s ease-in-out",
      },
      active: {
        borderBottom: "2px solid #0AB39C",
      },
    },
    application: {
      base: {
        cursor: "pointer",
        color: "#333",
        backgroundColor: "transparent",
        borderRadius: 0,
        transition: "border-bottom 0.2s ease-in-out",
      },
      active: {
        borderBottom: "2px solid #0AB39C",
      },
    },
  },
  separator: {
    color: "#6c757d",
    fontWeight: 200,
  },
};

// SNMP Informs styles
export const snmpInformsStyles = {
  table: {
    alignMiddle: "align-middle mb-0",
  },
  header: {
    cell: {
      cursor: "pointer",
    },
    actionCell: {
      position: "sticky",
      right: 0,
      background: "white",
    },
  },
  cell: {
    sticky: {
      position: "sticky",
      right: 0,
      background: "white",
    },
  },
  deleteButton: {
    background: "#ffe6e6",
    border: "1px solid #ef4444",
    color: "#ef4444",
  },
};

// Interface config styles
export const interfaceConfigStyles = {
  ...tableStyles,
  columnHeader: {
    backgroundColor: "#fff",
    zIndex: 1000,
  },
  stickyBodyCell: {
    position: "sticky",
    left: 0,
    backgroundColor: "#fff",
    zIndex: 1,
  },
  actionButton: {
    ...buttonStyles.iconButton,
  },
  saveButton: {
    ...buttonStyles.saveButton,
  },
  resetButton: {
    ...buttonStyles.resetButton,
  },
  buttonContainer: {
    display: "flex",
    gap: "4px",
    marginTop: "8px",
  },
  spinner: {
    ...iconStyles.spinner,
  },
  inputField: {
    toggle: {
      width: "100px",
    },
    text: {
      width: "auto",
    },
  },
};

// Interface index styles
export const interfaceIndexStyles = {
  container: {
    marginTop: "10px",
  },
  toolbar: {
    ...layoutStyles.toolbar,
  },
  tabButton: {
    ...buttonStyles.base,
    fontSize: "13px",
  },
  refreshButton: {
    ...buttonStyles.iconButton,
    ...buttonStyles.refreshButton,
  },
  resetButton: {
    ...buttonStyles.iconButton,
    ...buttonStyles.resetButton,
  },
  divider: {
    ...layoutStyles.divider,
  },
  contentContainer: {
    marginTop: "12px",
  },
};

// Helper function to get interface tab style
export const getInterfaceTabStyle = (isActive) => ({
  ...interfaceIndexStyles.tabButton,
  background: isActive ? "#f0f7ff" : "transparent",
  border: `1px solid ${isActive ? "#0d6efd" : "#e0e0e0"}`,
  color: isActive ? "#0d6efd" : "#666",
  fontWeight: isActive ? "500" : "400",
});

// Syslog styles
export const syslogStyles = {
  container: {
    marginTop: "10px",
  },
  toolbar: {
    ...layoutStyles.toolbar,
  },
  divider: {
    ...layoutStyles.divider,
  },
  content: {
    marginTop: "12px",
  },
  tabButton: {
    ...buttonStyles.base,
    fontSize: "13px",
  },
  actionButton: {
    ...buttonStyles.iconButton,
  },
  saveButton: {
    ...buttonStyles.iconButton,
    ...buttonStyles.saveButton,
  },
  refreshButton: {
    ...buttonStyles.iconButton,
    ...buttonStyles.refreshButton,
  },
  icon: {
    ...iconStyles.base,
  },
  spinner: {
    ...iconStyles.spinner,
  },
};

// Helper function to get syslog tab style
export const getSyslogTabStyle = (isActive) => ({
  ...syslogStyles.tabButton,
  background: isActive ? "#f0f7ff" : "transparent",
  border: `1px solid ${isActive ? "#0d6efd" : "#e0e0e0"}`,
  color: isActive ? "#0d6efd" : "#666",
  fontWeight: isActive ? "500" : "400",
});

// Flow styles
export const flowStyles = {
  container: {
    ...layoutStyles.toolbar,
    marginBottom: "1rem",
    marginTop: "0.5rem",
  },
  switchContainer: {
    display: "flex",
    alignItems: "center",
    gap: "2px",
    marginRight: "100px",
  },
  switchInput: {
    width: "40px",
    height: "20px",
    cursor: "pointer",
  },
  label: {
    minWidth: "max-content",
  },
  contentWrapper: {
    padding: "1rem",
  },
  switchesWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "5",
    columnGap: "218rem",
  },
  buttonContainer: {
    ...layoutStyles.toolbar,
    marginBottom: "1rem",
    marginTop: "0.5rem",
  },
  button: {
    ...buttonStyles.base,
  },
  refreshButton: {
    background: "#f0f7ff",
    border: "1px solid #0d6efd",
    color: "#0d6efd",
  },
  saveButton: {
    ...buttonStyles.saveButton,
  },
  disabledSaveButton: {
    opacity: 0.6,
  },
  buttonIcon: {
    ...iconStyles.base,
  },
  spinner: {
    ...iconStyles.spinner,
  },
  switchLabel: {
    minWidth: "max-content",
  },
};

// IP Reassembly styles
export const ipReassemblyStyles = {
  container: {
    height: "390px",
    overflowY: "auto",
  },
  toolbar: {
    ...layoutStyles.toolbar,
  },
  filterButton: {
    background: "transparent",
    border: "none",
    padding: "2px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  headerCheckbox: {
    width: "50px",
  },
  checkboxTransition: {
    transition: "opacity 0.2s ease",
  },
  refreshButton: {
    ...buttonStyles.iconButton,
    ...buttonStyles.refreshButton,
  },
  clearButton: {
    ...buttonStyles.iconButton,
    background: "#fff7e6",
    border: "1px solid #f59e0b",
    color: "#f59e0b",
  },
  icon: {
    ...iconStyles.base,
  },
  spinner: {
    ...iconStyles.spinner,
  },
};

// Update the tabStyles object
export const tabStyles = {
  container: {
    position: "sticky",
    top: 0,
    background: "#f8f9fa",
    zIndex: 1000,
    padding: "10px 10px 0",
    borderBottom: "1px solid #dee2e6",
    overflowX: "auto",
    "&::-webkit-scrollbar": {
      height: "6px",
    },
    "&::-webkit-scrollbar-track": {
      background: "#f1f1f1",
    },
    "&::-webkit-scrollbar-thumb": {
      background: "#c1c1c1",
      borderRadius: "3px",
      "&:hover": {
        background: "#a8a8a8",
      },
    },
  },
  nav: {
    border: "none",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    padding: "0 4px",
    flexWrap: "nowrap",
  },
  navItem: {
    marginBottom: "-1px",
    position: "relative",
  },
  navLink: {
    position: "relative",
    padding: "8px 28px 8px 12px",
    fontSize: "13px",
    transition: "all 0.2s ease",
    minWidth: "100px",
    maxWidth: "160px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    border: "1px solid transparent",
    borderRadius: "8px 8px 0 0",
    marginRight: "1px",
  },
  activeNavLink: {
    background: "#fff",
    color: "#0d6efd",
    fontWeight: 500,
    borderColor: "#dee2e6",
    borderBottom: "1px solid #fff",
    "&:hover": {
      borderColor: "#dee2e6",
    },
  },
  inactiveNavLink: {
    background: "#f1f3f5",
    color: "#6c757d",
    fontWeight: 400,
    "&:hover": {
      background: "#e9ecef",
      borderColor: "#dee2e6",
    },
  },
  closeButton: {
    position: "absolute",
    right: "8px",
    top: "50%",
    transform: "translateY(-50%)",
    padding: "4px",
    margin: 0,
    fontSize: "10px",
    opacity: 0,
    transition: "opacity 0.2s ease",
    color: "#6c757d",
    cursor: "pointer",
    "&:hover": {
      color: "#dc3545",
    },
  },
  navItem: {
    "&:hover .closeButton": {
      opacity: 1,
    },
  },
  addButton: {
    marginLeft: "4px",
    cursor: "pointer",
    minWidth: "auto",
    width: "32px",
    height: "32px",
    padding: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #dee2e6",
    borderRadius: "4px",
    background: "#fff",
    color: "#6c757d",
    flexShrink: 0,
    "&:hover": {
      background: "#f8f9fa",
      color: "#0d6efd",
    },
  },
};

// System Information styles
export const systemInfoStyles = {
  container: {
    padding: "8px",
  },
  toolbar: {
    ...layoutStyles.toolbar,
    marginBottom: "16px",
  },
  refreshButton: {
    ...buttonStyles.iconButton,
    background: "#e6f3ff",
    border: "1px solid #0d6efd",
    color: "#0d6efd",
  },
  saveButton: {
    ...buttonStyles.iconButton,
    background: "#e6fff0",
    border: "1px solid #10b981",
    color: "#10b981",
  },
  editButton: {
    ...buttonStyles.iconButton,
    background: "#fff7e6",
    border: "1px solid #f59e0b",
    color: "#f59e0b",
  },
  closeButton: {
    ...buttonStyles.iconButton,
    background: "#fff7e6",
    border: "1px solid #f59e0b",
    color: "#f59e0b",
  },
  spinner: {
    ...iconStyles.spinner,
  },
  icon: {
    ...iconStyles.base,
  },
  tableContainer: {
    padding: "8px 16px",
    background: "#fff",
    borderRadius: "6px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  rightTableContainer: {
    padding: "8px 16px",
    background: "#fff",
    borderRadius: "6px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    borderLeft: "1px solid #dee2e6",
  },
  column: {
    maxWidth: "100%",
  },
  table: {
    alignMiddle: "align-middle mb-0",
  },
};

// Add these new styles to CommonStyle.js
export const modalStyles = {
  container: {
    maxWidth: "400px",
    margin: "1.75rem auto",
  },
  header: {
    borderBottom: "1px solid #dee2e6",
  },
  headerContent: {
    display: "flex",
    alignItems: "center",
  },
  warningIcon: {
    fontSize: "1.25rem",
    marginRight: "0.5rem",
    color: "#ffc107",
  },
  body: {
    textAlign: "center",
    padding: "1.5rem 1rem",
  },
  footer: {
    borderTop: "1px solid #dee2e6",
  },
  clearButton: {
    ...buttonStyles.base,
    background: "#ffe6e6",
    border: "1px solid #ef4444",
    color: "#ef4444",
    width: "100px",
  },
  cancelButton: {
    ...buttonStyles.base,
    ...buttonStyles.resetButton,
    width: "100px",
  },
};

// Add these new nav styles
export const navStyles = {
  container: {
    marginTop: "-16px",
    marginBottom: "1rem",
  },
  tabs: {
    border: "none",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    padding: "0 4px",
    flexWrap: "nowrap",
  },
  link: {
    cursor: "pointer",
    color: "#333",
    backgroundColor: "transparent",
    borderBottom: "none",
    borderRadius: 0,
    transition: "border-bottom 0.2s ease-in-out",
    padding: "8px 16px",
    fontSize: "13px",
  },
  activeLink: {
    borderBottom: "2px solid #0AB39C",
  },
  subTabLink: {
    cursor: "pointer",
    color: "#333",
    backgroundColor: "transparent",
    borderBottom: "none",
    borderRadius: 0,
    transition: "border-bottom 0.2s ease-in-out",
    padding: "8px 16px",
    fontSize: "13px",
  },
  activeSubTabLink: {
    borderBottom: "2px solid #0AB39C",
  },
  subTabContainer: {
    marginTop: "-16px",
  },
};
