import React from 'react';
// Import icons you want to use
import { BsFolder2Open } from 'react-icons/bs';  // Bootstrap Icons
import { HiOutlineDocumentText } from 'react-icons/hi';  // Heroicons
import { TbDatabaseOff } from 'react-icons/tb';  // Tabler Icons
import { VscInbox } from 'react-icons/vsc';  // VS Code Icons
import { BiData } from 'react-icons/bi';  // Boxicons
import { MdOutlineDataArray } from 'react-icons/md';  // Material Design Icons

const NoDataFound = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
      color: '#6c757d'
    }}>
      <div style={{
        position: 'relative',
        marginBottom: '24px'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          backgroundColor: '#f8f9fa',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px dashed #dee2e6'
        }}>
          {/* Choose one of these icons */}
          <TbDatabaseOff size={40} color="#adb5bd" />
          
    
        </div>
      </div>

      <h6 style={{ 
        margin: '0 0 8px 0',
        color: '#adb5bd',
        fontWeight: '500',
        fontSize:'14px'
      }}>No Data Found</h6>
      
      
    </div>
  );
};

export default NoDataFound;