export const containerStyle = {
    display: 'flex',
    height: '100dvh',
    gap: '3px', 
  };

export  const firstStyle = {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'white',
    transition: 'all 0.3s ease',
    overflow: 'hidden',
    width: isFirstCollapsed ? '0' : '10%',
    border: '1px solid lightgray',
    position: 'relative',
  };

  export const thirdStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    backgroundColor: 'white',
    transition: 'all 0.3s ease',
    overflow: 'hidden',
    width: '3%', 
    padding: '10px', 
    gap: '10px',
    border: '1px solid lightgray',
  };

 export const centerStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '3px', 
  };

 export const centerTopStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    transition: 'all 0.3s ease',
    overflow: 'hidden',
    height: isCenterBottomCollapsed ? '100%' : '90%',
    border: '1px solid lightgray',
  };

 export const centerBottomStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    transition: 'all 0.3s ease',
    overflow: 'hidden',
    height: isCenterBottomCollapsed ? '0' : '10%',
    border: '1px solid lightgray',
  };
  export const centerHeaderStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    transition: 'all 0.3s ease',
    overflow: 'hidden',
    height: '4%',
    border: '1px solid lightgray',
  };

  export const collapseButtonStyle = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    zIndex: 1,
  };