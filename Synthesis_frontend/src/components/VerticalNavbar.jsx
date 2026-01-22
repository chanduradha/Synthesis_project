
// import React, { useState } from 'react';
// import { Home, BarChart2 } from 'lucide-react';

// const VerticalNavbar = ({ onNavigate }) => {
//   const [activeItem, setActiveItem] = useState('dashboard');

//   const navItems = [
//     {
//       id: 'dashboard',
//       name: 'Dashboard',
//       icon: Home
//     },
//     {
//       id: 'oee',
//       name: 'OEE Analytics',
//       icon: BarChart2
//     }
//   ];

//   const handleItemClick = (itemId) => {
//     setActiveItem(itemId);
//     if (onNavigate) {
//       onNavigate(itemId);
//     }
//   };

//   return (
//     <nav 
//       style={{
//         backgroundColor: '#246679',
//         width: '180px',
//         height: '90vh',
//         position: 'fixed',
//         left: 0,
//         top: '100px',
//         zIndex: 10,
//         boxShadow: '2px 0 10px rgba(0,0,0,0.1)',
//         padding: '20px 12px'
//       }}
//     >
//       {/* Logo Area */}
//       <div style={{ paddingBottom: '20px', paddingLeft: '8px' }}>
//         {/* <div style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>
//           Synthesis
//         </div>
//         <div style={{ color: 'white', fontSize: '14px', opacity: 0.75, marginBottom: '20px' }}>
//           Winding Technologies
//         </div> */}
        
//         {/* CMTI Logo in Circle */}
//         <div style={{ 
//           display: 'flex', 
//           justifyContent: 'center',
//           marginTop: '15px'
//         }}>
//           <div style={{
//             width: '100px',
//             height: '100px',
//             borderRadius: '50%',
//             overflow: 'hidden',
//             backgroundColor: 'white',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
//             padding: '5px'
//           }}>
//             <img 
//               src="/kk.png" 
//               alt="CMTI Logo" 
//               style={{
//                 width: '95%',
//                 height: '85%',
//                 objectFit: 'contain'
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Navigation Items Container */}
//       <div style={{ 
//         display: 'flex', 
//         flexDirection: 'column', 
//         gap: '12px',
//         paddingTop: '20px'
//       }}>
//         {navItems.map((item) => {
//           const IconComponent = item.icon;
//           const isActive = activeItem === item.id;
          
//           return (
//             <button
//               key={item.id}
//               onClick={() => handleItemClick(item.id)}
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '12px',
//                 padding: '12px',
//                 borderRadius: '8px',
//                 transition: 'all 0.3s ease',
//                 backgroundColor: isActive ? 'rgba(215, 242, 245, 0.2)' : 'transparent',
//                 color: isActive ? '#d7f2f5' : '#73b6ca',
//                 border: 'none',
//                 cursor: 'pointer',
//                 width: '100%',
//                 textAlign: 'left',
//                 position: 'relative',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}
//               onMouseEnter={(e) => {
//                 if (!isActive) {
//                   e.currentTarget.style.backgroundColor = 'rgba(215, 242, 245, 0.1)';
//                 }
//               }}
//               onMouseLeave={(e) => {
//                 if (!isActive) {
//                   e.currentTarget.style.backgroundColor = 'transparent';
//                 }
//               }}
//             >
//               <IconComponent style={{ width: '20px', height: '20px', flexShrink: 0 }} />
//               <span style={{ whiteSpace: 'nowrap' }}>
//                 {item.name}
//               </span>
              
//               {/* Active indicator */}
//               {isActive && (
//                 <div 
//                   style={{ 
//                     position: 'absolute',
//                     left: 0,
//                     top: '50%',
//                     transform: 'translateY(-50%)',
//                     width: '4px',
//                     height: '32px',
//                     borderRadius: '0 4px 4px 0',
//                     backgroundColor: '#d7f2f5'
//                   }}
//                 />
//               )}
//             </button>
//           );
//         })}
//       </div>
//     </nav>
//   );
// };

// export default VerticalNavbar;



//''''below is first working code ''''''''''//

// import React, { useState } from 'react';
// import { Home, BarChart2 } from 'lucide-react';

// const VerticalNavbar = ({ onNavigate }) => {
//   const [activeItem, setActiveItem] = useState('dashboard');

//   const navItems = [
//     {
//       id: 'dashboard',
//       name: 'Dashboard',
//       icon: Home
//     },
//     {
//       id: 'oee',
//       name: 'Analytics',
//       icon: BarChart2
//     }
//   ];

//   const handleItemClick = (itemId) => {
//     setActiveItem(itemId);
//     if (onNavigate) {
//       onNavigate(itemId);
//     }
//   };

//   return (
//     <nav 
//       style={{
//         backgroundColor: '#129990',
//         width: '180px',
//         height: '120vh',
//         position: 'absolute',
//         left: 0,
//         top: '100px',
//         zIndex: 10,
//         boxShadow: '2px 0 10px rgba(0,0,0,0.1)',
//         padding: '20px 12px'
//       }}
//     >
//       {/* Logo Area */}
//       <div style={{ paddingBottom: '20px', paddingLeft: '8px' }}>
//         {/* <div style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>
//           Synthesis
//         </div>
//         <div style={{ color: 'white', fontSize: '14px', opacity: 0.75, marginBottom: '20px' }}>
//           Winding Technologies
//         </div> */}
        
//         {/* CMTI Logo in Circle */}
//         <div style={{ 
//           display: 'flex', 
//           justifyContent: 'center',
//           marginTop: '15px'
//         }}>
//           <div style={{
//             width: '90px',
//             height: '90px',
//             borderRadius: '50%',
//             overflow: 'hidden',
//             backgroundColor: 'white',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             boxShadow: '0 6px 20px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.8)',
//             padding: '8px',
//             border: '2px solid rgba(255,255,255,0.3)',
//             position: 'relative'
//           }}>
//             <div style={{
//               position: 'absolute',
//               top: '8px',
//               left: '8px',
//               right: '8px',
//               bottom: '8px',
//               borderRadius: '50%',
//               background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 100%)',
//               pointerEvents: 'none'
//             }}></div>
//             <img 
//               src="/kk.png" 
//               alt="CMTI Logo" 
//               style={{
//                 width: '85%',
//                 height: '85%',
//                 objectFit: 'contain',
//                 position: 'relative',
//                 zIndex: 1
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Navigation Items Container */}
//       <div style={{ 
//         display: 'flex', 
//         flexDirection: 'column', 
//         gap: '12px',
//         paddingTop: '20px'
//       }}>
//         {navItems.map((item) => {
//           const IconComponent = item.icon;
//           const isActive = activeItem === item.id;
          
//           return (
//             <button
//               key={item.id}
//               onClick={() => handleItemClick(item.id)}
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '12px',
//                 padding: '12px',
//                 borderRadius: '8px',
//                 transition: 'all 0.3s ease',
//                 backgroundColor: isActive ? 'rgba(215, 242, 245, 0.2)' : 'transparent',
//                 color: isActive ? '#d7f2f5' : '#73b6ca',
//                 border: 'none',
//                 cursor: 'pointer',
//                 width: '100%',
//                 textAlign: 'left',
//                 position: 'relative',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}
//               onMouseEnter={(e) => {
//                 if (!isActive) {
//                   e.currentTarget.style.backgroundColor = 'rgba(215, 242, 245, 0.1)';
//                 }
//               }}
//               onMouseLeave={(e) => {
//                 if (!isActive) {
//                   e.currentTarget.style.backgroundColor = 'transparent';
//                 }
//               }}
//             >
//               <IconComponent style={{ width: '20px', height: '20px', flexShrink: 0 }} />
//               <span style={{ whiteSpace: 'nowrap' }}>
//                 {item.name}
//               </span>
              
//               {/* Active indicator */}
//               {isActive && (
//                 <div 
//                   style={{ 
//                     position: 'absolute',
//                     left: 0,
//                     top: '50%',
//                     transform: 'translateY(-50%)',
//                     width: '4px',
//                     height: '32px',
//                     borderRadius: '0 4px 4px 0',
//                     backgroundColor: '#d7f2f5'
//                   }}
//                 />
//               )}
//             </button>
//           );
//         })}
//       </div>
//     </nav>
//   );
// };

// export default VerticalNavbar;







//'''added logout button ''''''''//

// VerticalNavbar.jsx
import React, { useState } from 'react';
import { Home, BarChart2, LogOut } from 'lucide-react';

const VerticalNavbar = ({ onNavigate, onLogout }) => {
  const [activeItem, setActiveItem] = useState('dashboard');

  const navItems = [
    {
      id: 'dashboard',
      name: 'Dashboard',
      icon: Home
    }
    // {
    //   id: 'oee',
    //   name: 'Analytics',
    //   icon: BarChart2
    // }
  ];

  const handleItemClick = (itemId) => {
    setActiveItem(itemId);
    if (onNavigate) {
      onNavigate(itemId);
    }
  };

  return (
    <nav 
      style={{
        backgroundColor: '#129990',
        width: '180px',
        height: '125vh',
        position: 'absolute',
        left: 0,
        top: '100px',
        zIndex: 10,
        boxShadow: '2px 0 10px rgba(0,0,0,0.1)',
        padding: '20px 12px',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Logo Area */}
      <div style={{ paddingBottom: '20px', paddingLeft: '8px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center',
          marginTop: '15px'
        }}>
          <div style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            overflow: 'hidden',
            backgroundColor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 6px 20px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.8)',
            padding: '8px',
            border: '2px solid rgba(255,255,255,0.3)',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              top: '8px',
              left: '8px',
              right: '8px',
              bottom: '8px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 100%)',
              pointerEvents: 'none'
            }}></div>
            <img 
              src="/kk.png" 
              alt="CMTI Logo" 
              style={{
                width: '85%',
                height: '85%',
                objectFit: 'contain',
                position: 'relative',
                zIndex: 1
              }}
            />
          </div>
        </div>
      </div>

      {/* Navigation Items Container */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '12px',
        paddingTop: '20px',
        flex: 1
      }}>
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeItem === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                backgroundColor: isActive ? 'rgba(215, 242, 245, 0.2)' : 'transparent',
                color: isActive ? '#d7f2f5' : '#73b6ca',
                border: 'none',
                cursor: 'pointer',
                width: '100%',
                textAlign: 'left',
                position: 'relative',
                fontSize: '14px',
                fontWeight: '500'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'rgba(215, 242, 245, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <IconComponent style={{ width: '20px', height: '20px', flexShrink: 0 }} />
              <span style={{ whiteSpace: 'nowrap' }}>
                {item.name}
              </span>
              
              {/* Active indicator */}
              {isActive && (
                <div 
                  style={{ 
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '4px',
                    height: '32px',
                    borderRadius: '0 4px 4px 0',
                    backgroundColor: '#d7f2f5'
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Logout Button at Bottom */}
      <button
        onClick={onLogout}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px',
          borderRadius: '8px',
          transition: 'all 0.3s ease',
          backgroundColor: 'rgba(220, 53, 69, 0.2)',
          color: '#ffcccb',
          border: 'none',
          cursor: 'pointer',
          width: '100%',
          textAlign: 'left',
          fontSize: '14px',
          fontWeight: '500',
          marginTop: 'auto'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(220, 53, 69, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(220, 53, 69, 0.2)';
        }}
      >
        <LogOut style={{ width: '20px', height: '20px', flexShrink: 0 }} />
        <span style={{ whiteSpace: 'nowrap' }}>
          Logout
        </span>
      </button>
    </nav>
  );
};

export default VerticalNavbar;