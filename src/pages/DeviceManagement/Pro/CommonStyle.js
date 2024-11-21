// Common button styles
export const buttonStyles = {
  base: {
    height: '28px',
    padding: '0 10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    borderRadius: '4px',
    fontSize: '13px'
  },
  iconButton: {
    width: '28px',
    height: '28px',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4px'
  },
  saveButton: {
    background: '#e6fff0',
    border: '1px solid #10b981',
    color: '#10b981'
  },
  resetButton: {
    background: '#fff7e6',
    border: '1px solid #f59e0b', 
    color: '#f59e0b'
  },
  refreshButton: {
    background: '#e6f3ff',
    border: '1px solid #0d6efd',
    color: '#0d6efd'
  }
};

// Common table styles
export const tableStyles = {
  container: {
    height: 'calc(100vh - 80px)',
    overflow: 'auto'
  },
  stickyHeader: {
    position: 'sticky',
    top: 0,
    backgroundColor: '#fff',
    zIndex: 1000
  },
  stickyLeftCellCheckbox: {
    position: 'sticky',
    left: 0,
    backgroundColor: '#fff',
    zIndex: 1001,
    minWidth: '40px'
    
  },
  stickyLeftCellActions: {
    position: 'sticky',
    left: 0,
    backgroundColor: '#fff',
    zIndex: 1001,
    minWidth: '80px'
  },
  stickyLeftCell: {
    position: 'sticky',
    left: 0,
    backgroundColor: '#fff',
    zIndex: 1001,
    minWidth: '100px'
  },
  headerCell: {
    textAlign: 'center',
    backgroundColor: '#f8f9fa'
  }
};

// Common form styles
export const formStyles = {
  input: {
    width: '120px',
    height: '35px',
    borderRadius: '6px',
    fontSize: '0.9rem',
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out'
  },
  label: {
    fontSize: '0.9rem',
    color: '#495057',
    fontWeight: '500',
    marginBottom: '8px'
  },
  switch: {
    width: '40px',
    height: '20px',
    cursor: 'pointer',
    marginBottom: 0,
    marginTop: 0
  }
};

// Common layout styles
export const layoutStyles = {
  divider: {
    width: '1px',
    height: '20px',
    background: '#e0e0e0',
    margin: '0 4px'
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '4px',
    padding: '4px 8px',
    background: '#fff',
    right: '0',
    borderRadius: '6px',
    height: '40px'
  },
  card: {
    boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
    borderRadius: '8px',
    border: 'none'
  }
};

// Common icon styles
export const iconStyles = {
  base: {
    fontSize: '14px'
  },
  spinner: {
    width: '14px',
    height: '14px'
  }
};
// Common search styles
export const searchStyles = {
  input: {
    maxWidth: '300px',
    marginBottom: '20px',
    borderRadius: '6px',
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6'
  }
};

// Helper function to get active tab style
export const getActiveTabStyle = (isActive) => ({
  ...buttonStyles.base,
  background: isActive ? '#f0f7ff' : 'transparent',
  border: `1px solid ${isActive ? '#0d6efd' : '#e0e0e0'}`,
  color: isActive ? '#0d6efd' : '#666',
  fontWeight: isActive ? '500' : '400'
});

// Add these new styles to the existing CommonStyle.js

export const deviceComponentStyles = {
  container: {
    marginTop: '55px'
  },
  tabContainer: {
    position: 'relative',
    marginBottom: '-1px',
    zIndex: 1
  },
  tabWrapper: {
    position: 'relative',
    marginBottom: '-1px',
    zIndex: 1,
    display: 'inline-block',
    padding: '0.5em 1em',
    border: '1px solid #e9ebec',
    borderBottom: 'none',
    borderRadius: '0.8em 1rem 0 0',
    borderRight: '0.8em solid transparent',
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
    borderLeft: 'none',
    marginLeft: '-11.4px',
    backgroundColor: '#fff'
  },
  deviceIdContainer: {
    display: 'inline-flex',
    alignItems: 'center'
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#0ab39c',
    display: 'inline-block',
    marginRight: '10px'
  },
  navLink: {
    cursor: 'pointer',
    color: '#333'
  },
  activeNavLink: {
    backgroundColor: 'transparent',
    borderBottom: '2px solid #0AB39C',
    borderRadius: 0
  },
  subTabContainer: {
    marginTop: '-16px',
    marginBottom: '1rem'
  },
  subTabLink: {
    cursor: 'pointer',
    color: '#333',
    backgroundColor: 'transparent',
    borderRadius: 0,
    transition: 'border-bottom 0.2s ease-in-out'
  },
  activeSubTabLink: {
    borderBottom: '2px solid #0AB39C'
  },
  mainColumn: {
    padding: "0px",
    paddingRight: '0px'
  },
  settingsIcon: {
    fontSize: '16px',
    color: '#333'
  },
  tabStyles: {
    network: {
      base: {
        cursor: "pointer",
        color: "#333",
        backgroundColor: "transparent",
        borderRadius: 0,
        transition: "border-bottom 0.2s ease-in-out"
      },
      active: {
        borderBottom: "2px solid #0AB39C"
      }
    },
    traffic: {
      base: {
        cursor: "pointer",
        color: "#333", 
        backgroundColor: "transparent",
        borderRadius: 0,
        transition: "border-bottom 0.2s ease-in-out"
      },
      active: {
        borderBottom: "2px solid #0AB39C"
      }
    },
    management: {
      base: {
        cursor: "pointer",
        color: "#333",
        backgroundColor: "transparent", 
        borderRadius: 0,
        transition: "border-bottom 0.2s ease-in-out"
      },
      active: {
        borderBottom: "2px solid #0AB39C"
      }
    },
    application: {
      base: {
        cursor: "pointer",
        color: "#333",
        backgroundColor: "transparent",
        borderRadius: 0,
        transition: "border-bottom 0.2s ease-in-out"
      },
      active: {
        borderBottom: "2px solid #0AB39C" 
      }
    }
  }
};

// Add new SNMP Informs specific styles
export const snmpInformsStyles = {
  table: {
    alignMiddle: 'align-middle mb-0',
  },
  header: {
    cell: {
      cursor: 'pointer'
    },
    actionCell: {
      position: 'sticky',
      right: 0,
      background: 'white'
    }
  },
  cell: {
    sticky: {
      position: 'sticky',
      right: 0,
      background: 'white'
    }
  },
  deleteButton: {
    background: '#ffe6e6',
    border: '1px solid #ef4444',
    color: '#ef4444'
  }
};

// Add new interface config specific styles
export const interfaceConfigStyles = {
  ...tableStyles, // Inherit common table styles
  columnHeader: {
    backgroundColor: '#fff',
    zIndex: 1000
  },
  stickyBodyCell: {
    position: 'sticky',
    left: 0,
    backgroundColor: '#fff',
    zIndex: 1
  },
  actionButton: {
    ...buttonStyles.iconButton, // Inherit common icon button styles
  },
  saveButton: {
    ...buttonStyles.saveButton // Inherit common save button styles
  },
  resetButton: {
    ...buttonStyles.resetButton // Inherit common reset button styles
  },
  buttonContainer: {
    display: 'flex',
    gap: '4px',
    marginTop: '8px'
  },
  spinner: {
    ...iconStyles.spinner // Inherit common spinner styles
  },
  inputField: {
    toggle: {
      width: '100px'
    },
    text: {
      width: 'auto'
    }
  }
};

// Add new interface index specific styles
export const interfaceIndexStyles = {
  container: {
    marginTop: "10px"
  },
  toolbar: {
    ...layoutStyles.toolbar // Inherit common toolbar styles
  },
  tabButton: {
    ...buttonStyles.base, // Inherit common button base styles
    fontSize: '13px'
  },
  refreshButton: {
    ...buttonStyles.iconButton,
    ...buttonStyles.refreshButton
  },
  divider: {
    ...layoutStyles.divider
  },
  contentContainer: {
    marginTop: '12px'
  }
};

// Helper function to get interface tab style
export const getInterfaceTabStyle = (isActive) => ({
  ...interfaceIndexStyles.tabButton,
  background: isActive ? '#f0f7ff' : 'transparent',
  border: `1px solid ${isActive ? '#0d6efd' : '#e0e0e0'}`,
  color: isActive ? '#0d6efd' : '#666',
  fontWeight: isActive ? '500' : '400'
});

// Add new syslog specific styles
export const syslogStyles = {
  container: {
    marginTop: "10px"
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '4px',
    padding: '4px 8px',
    background: '#fff',
    right: '0',
    borderRadius: '6px',
    height: '40px'
  },
  divider: {
    width: '1px',
    height: '20px',
    background: '#e0e0e0',
    margin: '0 4px'
  },
  content: {
    marginTop: '12px'
  },
  tabButton: {
    ...buttonStyles.base,
    fontSize: '13px'
  },
  actionButton: {
    ...buttonStyles.iconButton
  },
  saveButton: {
    ...buttonStyles.iconButton,
    background: '#e6fff0',
    border: '1px solid #10b981',
    color: '#10b981'
  },
  refreshButton: {
    ...buttonStyles.iconButton,
    background: '#e6f3ff',
    border: '1px solid #0d6efd',
    color: '#0d6efd'
  },
  icon: {
    fontSize: '14px'
  },
  spinner: {
    width: '14px',
    height: '14px'
  }
};

// Helper function to get syslog tab style
export const getSyslogTabStyle = (isActive) => ({
  ...syslogStyles.tabButton,
  background: isActive ? '#f0f7ff' : 'transparent',
  border: `1px solid ${isActive ? '#0d6efd' : '#e0e0e0'}`,
  color: isActive ? '#0d6efd' : '#666',
  fontWeight: isActive ? '500' : '400'
});

export const flowStyles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '4px',
    padding: '4px 8px',
    background: '#fff',
    borderRadius: '6px',
    height: '40px',
    marginBottom: '1rem',
    marginTop: '0.5rem'
  },
  switchContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
    marginRight: '100px'
  },
  switchInput: {
    width: '40px',
    height: '20px',
    cursor: 'pointer'
  },
  label: {
    minWidth: 'max-content'
  },
  contentWrapper: {
    padding: '1rem'
  },
  switchesWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '5',
    columnGap: '218rem'
  },
  buttonContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '4px',
    padding: '4px 8px',
    background: '#fff',
    borderRadius: '6px',
    height: '40px',
    marginBottom: '1rem',
    marginTop: '0.5rem'
  },
  button: {
    height: '28px',
    padding: '0 10px',
    display: 'flex',
    alignItems: 'center', 
    justifyContent: 'center',
    gap: '6px',
    borderRadius: '4px',
    fontSize: '13px'
  },
  refreshButton: {
    background: '#f0f7ff',
    border: '1px solid #0d6efd',
    color: '#0d6efd'
  },
  saveButton: {
    background: '#e6fff0', 
    border: '1px solid #10b981',
    color: '#10b981'
  },
  disabledSaveButton: {
    opacity: 0.6
  },
  buttonIcon: {
    fontSize: '14px'
  },
  spinner: {
    width: '14px',
    height: '14px'
  },
  switchInput: {
    width: '40px',
    height: '20px',
    cursor: 'pointer'
  },
  switchLabel: {
    minWidth: 'max-content'
  }
};

export const ipReassemblyStyles = {
  container: {
    height: '390px', 
    overflowY: 'auto'
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '4px',
    padding: '4px 8px',
    background: '#fff',
    borderRadius: '6px',
    height: '40px'
  },
  filterButton: {
    background: 'transparent',
    border: 'none',
    padding: '2px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  headerCheckbox: {
    width: '50px'
  },
  checkboxTransition: {
    transition: 'opacity 0.2s ease'
  },
  refreshButton: {
    ...buttonStyles.iconButton,
    ...buttonStyles.refreshButton
  },
  clearButton: {
    ...buttonStyles.iconButton,
    background: '#fff7e6',
    border: '1px solid #f59e0b',
    color: '#f59e0b'
  },
  icon: {
    fontSize: '14px'
  },
  spinner: {
    width: '14px',
    height: '14px'
  }
};

