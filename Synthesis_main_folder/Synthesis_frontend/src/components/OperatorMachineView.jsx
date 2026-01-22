// // import React, { useState, useEffect, useRef } from 'react';
// // import { ArrowLeft } from 'lucide-react';


// // const OperatorMachineView = ({ machine, onBack }) => {
// //   const [programData, setProgramData] = useState([]);
// //   const [loadingPrograms, setLoadingPrograms] = useState(true);
// //   const [mappingLiveData, setMappingLiveData] = useState({
// //     stator: { value: '...', status: '...', datatype: '...' },
// //     tooling: { value: '...', status: '...', datatype: '...' },
// //     spool: { value: '...', status: '...', datatype: '...' },
// //     winding_program: { value: '...', status: '...', datatype: '...' }
// //   });

// //   const wsMappingRef = useRef(null);
// //   const connectionId = machine?.id || machine?.connectionId;

// //   // Fetch Program Data (Machine Standards)
// //   useEffect(() => {
// //     const fetchProgramData = async () => {
// //       if (!connectionId) return;
      
// //       setLoadingPrograms(true);
// //       try {
// //         const response = await fetch(`http://localhost:9679/program-data/${connectionId}`);
// //         const data = await response.json();
        
// //         console.log('Program data response:', data); // Debug log
        
// //         // The API returns: { connection_id, count, program_data: [...] }
// //         if (data.program_data && Array.isArray(data.program_data)) {
// //           setProgramData(data.program_data);
// //         }
// //       } catch (error) {
// //         console.error('Error fetching program data:', error);
// //       } finally {
// //         setLoadingPrograms(false);
// //       }
// //     };

// //     fetchProgramData();
// //   }, [connectionId]);

// //   // WebSocket for Live Mapping Data
// //   useEffect(() => {
// //     if (!connectionId) return;

// //     const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes_from_mapping/`);
// //     wsMappingRef.current = socket;

// //     socket.onopen = () => {
// //       socket.send(JSON.stringify({ 
// //         connection_id: connectionId, 
// //         interval: 1 
// //       }));
// //     };

// //     socket.onmessage = (event) => {
// //       const res = JSON.parse(event.data);
// //       if (res.status === 'success' && res.data) {
// //         setMappingLiveData(res.data);
// //       }
// //     };

// //     socket.onerror = (error) => {
// //       console.error('WebSocket error:', error);
// //     };

// //     return () => {
// //       if (socket.readyState === WebSocket.OPEN) {
// //         socket.close();
// //       }
// //     };
// //   }, [connectionId]);

// //   return (
// //     <div style={{ 
// //       minHeight: '100vh', 
// //       backgroundColor: '#f0f9f8',
// //       paddingBottom: '40px'
// //     }}>
// //       {/* Header */}
// //       <div style={{ 
// //         display: 'flex', 
// //         justifyContent: 'space-between', 
// //         alignItems: 'center', 
// //         padding: '20px 32px', 
// //         borderBottom: '2px solid #d1e9e6', 
// //         backgroundColor: 'white',
// //         boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
// //       }}>
// //         <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
// //           <button 
// //             onClick={onBack}
// //             style={{ 
// //               background: 'none', 
// //               border: 'none', 
// //               cursor: 'pointer', 
// //               color: '#096B68', 
// //               fontWeight: '600', 
// //               display: 'flex', 
// //               alignItems: 'center', 
// //               gap: '8px',
// //               fontSize: '15px',
// //               padding: '8px 16px',
// //               borderRadius: '6px',
// //               transition: 'background-color 0.2s'
// //             }}
// //             onMouseEnter={(e) => e.target.style.backgroundColor = '#e6f7f5'}
// //             onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
// //           >
// //             <ArrowLeft size={20} /> Back to Machines
// //           </button>
// //           <div style={{ 
// //             height: '30px', 
// //             width: '2px', 
// //             backgroundColor: '#d1e9e6' 
// //           }} />
// //           <div>
// //             <h1 style={{ 
// //               fontSize: '24px', 
// //               fontWeight: 'bold', 
// //               color: '#096B68', 
// //               margin: 0 
// //             }}>
// //               {machine.name}
// //             </h1>
// //             <span style={{ 
// //               fontSize: '12px', 
// //               color: '#64748b',
// //               fontWeight: '500'
// //             }}>
// //               {machine.ip_address}:{machine.port}
// //             </span>
// //           </div>
// //         </div>
// //         <div style={{
// //           backgroundColor: '#dcfce7',
// //           color: '#166534',
// //           padding: '8px 16px',
// //           borderRadius: '20px',
// //           fontSize: '13px',
// //           fontWeight: '700'
// //         }}>
// //           ● CONNECTED
// //         </div>
// //       </div>

// //       {/* Main Content */}
// //       <div style={{ 
// //         padding: '32px',
// //         maxWidth: '1400px',
// //         margin: '0 auto'
// //       }}>
// //         {/* Machine Standards Table */}
// //         <div style={{ 
// //           backgroundColor: 'white', 
// //           borderRadius: '12px', 
// //           padding: '24px',
// //           marginBottom: '32px',
// //           boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
// //           border: '1px solid #e2e8f0'
// //         }}>
// //           <div style={{ 
// //             borderBottom: '3px solid #129990', 
// //             paddingBottom: '12px',
// //             marginBottom: '24px'
// //           }}>
// //             <h2 style={{ 
// //               fontSize: '20px', 
// //               fontWeight: 'bold', 
// //               color: '#096B68',
// //               margin: 0,
// //               display: 'flex',
// //               alignItems: 'center',
// //               gap: '10px'
// //             }}>
// //               Machine Standards
// //               <span style={{
// //                 fontSize: '12px',
// //                 color: '#64748b',
// //                 fontWeight: '500',
// //                 backgroundColor: '#f1f5f9',
// //                 padding: '4px 12px',
// //                 borderRadius: '12px'
// //               }}>
// //                 Connection ID: {connectionId}
// //               </span>
// //             </h2>
// //           </div>

// //           {loadingPrograms ? (
// //             <div style={{ 
// //               textAlign: 'center', 
// //               padding: '60px 20px',
// //               color: '#64748b'
// //             }}>
// //               <div style={{ 
// //                 fontSize: '16px',
// //                 marginBottom: '8px'
// //               }}>
// //                 Loading machine standards...
// //               </div>
// //               <div style={{ fontSize: '13px' }}>
// //                 Please wait
// //               </div>
// //             </div>
// //           ) : programData.length === 0 ? (
// //             <div style={{ 
// //               textAlign: 'center', 
// //               padding: '60px 20px',
// //               color: '#94a3b8',
// //               backgroundColor: '#f8fafc',
// //               borderRadius: '8px'
// //             }}>
// //               <div style={{ fontSize: '16px', marginBottom: '8px' }}>
// //                 No program data available
// //               </div>
// //               <div style={{ fontSize: '13px' }}>
// //                 Machine standards have not been configured yet
// //               </div>
// //             </div>
// //           ) : (
// //             <div style={{ 
// //               overflowX: 'auto',
// //               borderRadius: '8px',
// //               border: '1px solid #e2e8f0'
// //             }}>
// //               <table style={{ 
// //                 width: '100%', 
// //                 borderCollapse: 'collapse',
// //                 fontSize: '14px'
// //               }}>
// //                 <thead>
// //                   <tr style={{ 
// //                     backgroundColor: '#f8fafc',
// //                     borderBottom: '2px solid #e2e8f0'
// //                   }}>
// //                     <th style={{ 
// //                       padding: '14px 16px', 
// //                       textAlign: 'left',
// //                       color: '#475569',
// //                       fontWeight: '700',
// //                       fontSize: '13px',
// //                       textTransform: 'uppercase',
// //                       letterSpacing: '0.5px'
// //                     }}>
// //                       Stator
// //                     </th>
// //                     <th style={{ 
// //                       padding: '14px 16px', 
// //                       textAlign: 'left',
// //                       color: '#475569',
// //                       fontWeight: '700',
// //                       fontSize: '13px',
// //                       textTransform: 'uppercase',
// //                       letterSpacing: '0.5px'
// //                     }}>
// //                       Tooling
// //                     </th>
// //                     <th style={{ 
// //                       padding: '14px 16px', 
// //                       textAlign: 'left',
// //                       color: '#475569',
// //                       fontWeight: '700',
// //                       fontSize: '13px',
// //                       textTransform: 'uppercase',
// //                       letterSpacing: '0.5px'
// //                     }}>
// //                       Spool
// //                     </th>
// //                     <th style={{ 
// //                       padding: '14px 16px', 
// //                       textAlign: 'left',
// //                       color: '#475569',
// //                       fontWeight: '700',
// //                       fontSize: '13px',
// //                       textTransform: 'uppercase',
// //                       letterSpacing: '0.5px'
// //                     }}>
// //                       Winding Program
// //                     </th>
// //                   </tr>
// //                 </thead>
// //                 <tbody>
// //                   {programData.map((row, index) => (
// //                     <tr 
// //                       key={index}
// //                       style={{ 
// //                         borderBottom: '1px solid #f1f5f9',
// //                         transition: 'background-color 0.2s'
// //                       }}
// //                       onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
// //                       onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
// //                     >
// //                       <td style={{ 
// //                         padding: '16px', 
// //                         color: '#129990',
// //                         fontWeight: '700',
// //                         fontSize: '15px'
// //                       }}>
// //                         {row.stator || '-'}
// //                       </td>
// //                       <td style={{ 
// //                         padding: '16px', 
// //                         color: '#129990',
// //                         fontWeight: '700',
// //                         fontSize: '15px'
// //                       }}>
// //                         {row.tooling || '-'}
// //                       </td>
// //                       <td style={{ 
// //                         padding: '16px', 
// //                         color: '#129990',
// //                         fontWeight: '700',
// //                         fontSize: '15px'
// //                       }}>
// //                         {row.spool || '-'}
// //                       </td>
// //                       <td style={{ 
// //                         padding: '16px', 
// //                         color: '#129990',
// //                         fontWeight: '700',
// //                         fontSize: '15px'
// //                       }}>
// //                         {row.winding_program || '-'}
// //                       </td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //               </table>
// //             </div>
// //           )}
// //         </div>

// //         {/* Live Mapping Values */}
// //         <div style={{ 
// //           backgroundColor: 'white', 
// //           borderRadius: '12px', 
// //           padding: '24px',
// //           boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
// //           border: '1px solid #e2e8f0'
// //         }}>
// //           <div style={{ 
// //             borderBottom: '3px solid #F4C430', 
// //             paddingBottom: '12px',
// //             marginBottom: '24px'
// //           }}>
// //             <h2 style={{ 
// //               fontSize: '20px', 
// //               fontWeight: 'bold', 
// //               color: '#096B68',
// //               margin: 0,
// //               display: 'flex',
// //               alignItems: 'center',
// //               gap: '10px'
// //             }}>
// //               Live Parameter Monitoring
// //               <span style={{
// //                 fontSize: '11px',
// //                 color: '#f59e0b',
// //                 fontWeight: '700',
// //                 backgroundColor: '#fef3c7',
// //                 padding: '4px 10px',
// //                 borderRadius: '12px',
// //                 animation: 'pulse 2s infinite'
// //               }}>
// //                 ● LIVE
// //               </span>
// //             </h2>
// //           </div>

// //           <div style={{ 
// //             borderRadius: '8px', 
// //             border: '1px solid #e2e8f0',
// //             overflow: 'hidden'
// //           }}>
// //             <table style={{ 
// //               width: '100%', 
// //               borderCollapse: 'collapse',
// //               fontSize: '14px'
// //             }}>
// //               <thead>
// //                 <tr style={{ 
// //                   backgroundColor: '#f8fafc',
// //                   borderBottom: '2px solid #e2e8f0'
// //                 }}>
// //                   <th style={{ 
// //                     padding: '14px 16px', 
// //                     textAlign: 'left',
// //                     color: '#475569',
// //                     fontWeight: '700',
// //                     fontSize: '13px',
// //                     textTransform: 'uppercase',
// //                     letterSpacing: '0.5px'
// //                   }}>
// //                     Parameter
// //                   </th>
// //                   <th style={{ 
// //                     padding: '14px 16px', 
// //                     textAlign: 'left',
// //                     color: '#475569',
// //                     fontWeight: '700',
// //                     fontSize: '13px',
// //                     textTransform: 'uppercase',
// //                     letterSpacing: '0.5px'
// //                   }}>
// //                     Live Value
// //                   </th>
// //                   <th style={{ 
// //                     padding: '14px 16px', 
// //                     textAlign: 'left',
// //                     color: '#475569',
// //                     fontWeight: '700',
// //                     fontSize: '13px',
// //                     textTransform: 'uppercase',
// //                     letterSpacing: '0.5px'
// //                   }}>
// //                     Status
// //                   </th>
// //                   <th style={{ 
// //                     padding: '14px 16px', 
// //                     textAlign: 'left',
// //                     color: '#475569',
// //                     fontWeight: '700',
// //                     fontSize: '13px',
// //                     textTransform: 'uppercase',
// //                     letterSpacing: '0.5px'
// //                   }}>
// //                     Data Type
// //                   </th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {['stator', 'tooling', 'spool', 'winding_program'].map((key) => {
// //                   const data = mappingLiveData[key];
// //                   const displayName = key.replace('_', ' ').toUpperCase();
                  
// //                   return (
// //                     <tr 
// //                       key={key}
// //                       style={{ 
// //                         borderBottom: '1px solid #f1f5f9',
// //                         transition: 'background-color 0.2s'
// //                       }}
// //                       onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
// //                       onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
// //                     >
// //                       <td style={{ 
// //                         padding: '16px', 
// //                         fontWeight: '700',
// //                         color: '#334155',
// //                         fontSize: '14px'
// //                       }}>
// //                         {displayName}
// //                       </td>
// //                       <td style={{ 
// //                         padding: '16px', 
// //                         color: '#0891b2',
// //                         fontWeight: '800',
// //                         fontSize: '16px'
// //                       }}>
// //                         {data?.value !== undefined ? String(data.value) : '...'}
// //                       </td>
// //                       <td style={{ padding: '16px' }}>
// //                         <span style={{ 
// //                           backgroundColor: data?.status === 'Good' ? '#dcfce7' : '#fee2e2',
// //                           padding: '6px 12px',
// //                           borderRadius: '6px',
// //                           fontSize: '12px',
// //                           fontWeight: '700',
// //                           color: data?.status === 'Good' ? '#166534' : '#991b1b'
// //                         }}>
// //                           {data?.status || 'Waiting...'}
// //                         </span>
// //                       </td>
// //                       <td style={{ 
// //                         padding: '16px', 
// //                         color: '#64748b',
// //                         fontSize: '13px',
// //                         fontFamily: 'monospace'
// //                       }}>
// //                         {data?.datatype || '...'}
// //                       </td>
// //                     </tr>
// //                   );
// //                 })}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>

// //       <style>{`
// //         @keyframes pulse {
// //           0%, 100% { opacity: 1; }
// //           50% { opacity: 0.6; }
// //         }
// //       `}</style>
// //     </div>
// //   );
// // };

// // export default OperatorMachineView;



// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowLeft, BarChart2 } from 'lucide-react';
// import OeeAnalyticsView from './OeeAnalyticsView';

// const OperatorMachineView = ({ machine, onBack }) => {
//   const [programData, setProgramData] = useState([]);
//   const [loadingPrograms, setLoadingPrograms] = useState(true);
//   const [showOeeAnalytics, setShowOeeAnalytics] = useState(false);
//   const [mappingLiveData, setMappingLiveData] = useState({
//     stator: { value: '...', status: '...', datatype: '...' },
//     tooling: { value: '...', status: '...', datatype: '...' },
//     spool: { value: '...', status: '...', datatype: '...' },
//     winding_program: { value: '...', status: '...', datatype: '...' }
//   });

//   const wsMappingRef = useRef(null);
//   const connectionId = machine?.id || machine?.connectionId;

//   // Fetch Program Data (Machine Standards)
//   useEffect(() => {
//     const fetchProgramData = async () => {
//       if (!connectionId) return;
      
//       setLoadingPrograms(true);
//       try {
//         const response = await fetch(`http://localhost:9679/program-data/${connectionId}`);
//         const data = await response.json();
        
//         console.log('Program data response:', data);
        
//         if (data.program_data && Array.isArray(data.program_data)) {
//           setProgramData(data.program_data);
//         }
//       } catch (error) {
//         console.error('Error fetching program data:', error);
//       } finally {
//         setLoadingPrograms(false);
//       }
//     };

//     fetchProgramData();
//   }, [connectionId]);

//   // WebSocket for Live Mapping Data
//   useEffect(() => {
//     if (!connectionId) return;

//     const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes_from_mapping/`);
//     wsMappingRef.current = socket;

//     socket.onopen = () => {
//       socket.send(JSON.stringify({ 
//         connection_id: connectionId, 
//         interval: 1 
//       }));
//     };

//     socket.onmessage = (event) => {
//       const res = JSON.parse(event.data);
//       if (res.status === 'success' && res.data) {
//         setMappingLiveData(res.data);
//       }
//     };

//     socket.onerror = (error) => {
//       console.error('WebSocket error:', error);
//     };

//     return () => {
//       if (socket.readyState === WebSocket.OPEN) {
//         socket.close();
//       }
//     };
//   }, [connectionId]);

//   // If OEE Analytics is active, show that view
//   if (showOeeAnalytics) {
//     return (
//       <OeeAnalyticsView 
//         onBack={() => setShowOeeAnalytics(false)} 
//         data={{
//           connectionId: connectionId,
//           availabilityNode: "",
//           performanceNode: "",
//           qualityNode: ""
//         }}
//       />
//     );
//   }

//   return (
//     <div style={{ 
//       minHeight: '100vh', 
//       backgroundColor: '#f0f9f8',
//       paddingBottom: '40px'
//     }}>
//       {/* Header */}
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center', 
//         padding: '20px 32px', 
//         borderBottom: '2px solid #d1e9e6', 
//         backgroundColor: 'white',
//         boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
//       }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
//           <button 
//             onClick={onBack}
//             style={{ 
//               background: 'none', 
//               border: 'none', 
//               cursor: 'pointer', 
//               color: '#096B68', 
//               fontWeight: '600', 
//               display: 'flex', 
//               alignItems: 'center', 
//               gap: '8px',
//               fontSize: '15px',
//               padding: '8px 16px',
//               borderRadius: '6px',
//               transition: 'background-color 0.2s'
//             }}
//             onMouseEnter={(e) => e.target.style.backgroundColor = '#e6f7f5'}
//             onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
//           >
//             <ArrowLeft size={20} /> Back to Machines
//           </button>
//           <div style={{ 
//             height: '30px', 
//             width: '2px', 
//             backgroundColor: '#d1e9e6' 
//           }} />
//           <div>
//             <h1 style={{ 
//               fontSize: '24px', 
//               fontWeight: 'bold', 
//               color: '#096B68', 
//               margin: 0 
//             }}>
//               {machine.name}
//             </h1>
//             <span style={{ 
//               fontSize: '12px', 
//               color: '#64748b',
//               fontWeight: '500'
//             }}>
//               {machine.ip_address}:{machine.port}
//             </span>
//           </div>
//         </div>
//         <div style={{ display: 'flex', gap: '12px' }}>
//           <button 
//             onClick={() => setShowOeeAnalytics(true)}
//             style={{ 
//               backgroundColor: '#096B68', 
//               color: 'white', 
//               padding: '8px 20px', 
//               borderRadius: '6px', 
//               border: 'none', 
//               cursor: 'pointer', 
//               display: 'flex', 
//               alignItems: 'center', 
//               gap: '8px',
//               fontSize: '14px',
//               fontWeight: '600',
//               transition: 'background-color 0.2s'
//             }}
//             onMouseEnter={(e) => e.target.style.backgroundColor = '#075955'}
//             onMouseLeave={(e) => e.target.style.backgroundColor = '#096B68'}
//           >
//             <BarChart2 size={16} /> OEE Analytics
//           </button>
//           <div style={{
//             backgroundColor: '#dcfce7',
//             color: '#166534',
//             padding: '8px 16px',
//             borderRadius: '20px',
//             fontSize: '13px',
//             fontWeight: '700'
//           }}>
//             ● CONNECTED
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div style={{ 
//         padding: '32px',
//         maxWidth: '1400px',
//         margin: '0 auto'
//       }}>
//         {/* Machine Standards Table */}
//         <div style={{ 
//           backgroundColor: 'white', 
//           borderRadius: '12px', 
//           padding: '24px',
//           marginBottom: '32px',
//           boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
//           border: '1px solid #e2e8f0'
//         }}>
//           <div style={{ 
//             borderBottom: '3px solid #129990', 
//             paddingBottom: '12px',
//             marginBottom: '24px'
//           }}>
//             <h2 style={{ 
//               fontSize: '20px', 
//               fontWeight: 'bold', 
//               color: '#096B68',
//               margin: 0,
//               display: 'flex',
//               alignItems: 'center',
//               gap: '10px'
//             }}>
//               Machine Standards
//               <span style={{
//                 fontSize: '12px',
//                 color: '#64748b',
//                 fontWeight: '500',
//                 backgroundColor: '#f1f5f9',
//                 padding: '4px 12px',
//                 borderRadius: '12px'
//               }}>
//                 Connection ID: {connectionId}
//               </span>
//             </h2>
//           </div>

//           {loadingPrograms ? (
//             <div style={{ 
//               textAlign: 'center', 
//               padding: '60px 20px',
//               color: '#64748b'
//             }}>
//               <div style={{ 
//                 fontSize: '16px',
//                 marginBottom: '8px'
//               }}>
//                 Loading machine standards...
//               </div>
//               <div style={{ fontSize: '13px' }}>
//                 Please wait
//               </div>
//             </div>
//           ) : programData.length === 0 ? (
//             <div style={{ 
//               textAlign: 'center', 
//               padding: '60px 20px',
//               color: '#94a3b8',
//               backgroundColor: '#f8fafc',
//               borderRadius: '8px'
//             }}>
//               <div style={{ fontSize: '16px', marginBottom: '8px' }}>
//                 No program data available
//               </div>
//               <div style={{ fontSize: '13px' }}>
//                 Machine standards have not been configured yet
//               </div>
//             </div>
//           ) : (
//             <div style={{ 
//               overflowX: 'auto',
//               borderRadius: '8px',
//               border: '1px solid #e2e8f0'
//             }}>
//               <table style={{ 
//                 width: '100%', 
//                 borderCollapse: 'collapse',
//                 fontSize: '14px'
//               }}>
//                 <thead>
//                   <tr style={{ 
//                     backgroundColor: '#f8fafc',
//                     borderBottom: '2px solid #e2e8f0'
//                   }}>
//                     <th style={{ 
//                       padding: '14px 16px', 
//                       textAlign: 'left',
//                       color: '#475569',
//                       fontWeight: '700',
//                       fontSize: '13px',
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.5px'
//                     }}>
//                       Stator
//                     </th>
//                     <th style={{ 
//                       padding: '14px 16px', 
//                       textAlign: 'left',
//                       color: '#475569',
//                       fontWeight: '700',
//                       fontSize: '13px',
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.5px'
//                     }}>
//                       Tooling
//                     </th>
//                     <th style={{ 
//                       padding: '14px 16px', 
//                       textAlign: 'left',
//                       color: '#475569',
//                       fontWeight: '700',
//                       fontSize: '13px',
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.5px'
//                     }}>
//                       Spool
//                     </th>
//                     <th style={{ 
//                       padding: '14px 16px', 
//                       textAlign: 'left',
//                       color: '#475569',
//                       fontWeight: '700',
//                       fontSize: '13px',
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.5px'
//                     }}>
//                       Winding Program
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {programData.map((row, index) => (
//                     <tr 
//                       key={index}
//                       style={{ 
//                         borderBottom: '1px solid #f1f5f9',
//                         transition: 'background-color 0.2s'
//                       }}
//                       onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
//                       onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
//                     >
//                       <td style={{ 
//                         padding: '16px', 
//                         color: '#129990',
//                         fontWeight: '700',
//                         fontSize: '15px'
//                       }}>
//                         {row.stator || '-'}
//                       </td>
//                       <td style={{ 
//                         padding: '16px', 
//                         color: '#129990',
//                         fontWeight: '700',
//                         fontSize: '15px'
//                       }}>
//                         {row.tooling || '-'}
//                       </td>
//                       <td style={{ 
//                         padding: '16px', 
//                         color: '#129990',
//                         fontWeight: '700',
//                         fontSize: '15px'
//                       }}>
//                         {row.spool || '-'}
//                       </td>
//                       <td style={{ 
//                         padding: '16px', 
//                         color: '#129990',
//                         fontWeight: '700',
//                         fontSize: '15px'
//                       }}>
//                         {row.winding_program || '-'}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>

//         {/* Live Mapping Values */}
//         <div style={{ 
//           backgroundColor: 'white', 
//           borderRadius: '12px', 
//           padding: '24px',
//           boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
//           border: '1px solid #e2e8f0'
//         }}>
//           <div style={{ 
//             borderBottom: '3px solid #F4C430', 
//             paddingBottom: '12px',
//             marginBottom: '24px'
//           }}>
//             <h2 style={{ 
//               fontSize: '20px', 
//               fontWeight: 'bold', 
//               color: '#096B68',
//               margin: 0,
//               display: 'flex',
//               alignItems: 'center',
//               gap: '10px'
//             }}>
//               Live Parameter Monitoring
//               <span style={{
//                 fontSize: '11px',
//                 color: '#f59e0b',
//                 fontWeight: '700',
//                 backgroundColor: '#fef3c7',
//                 padding: '4px 10px',
//                 borderRadius: '12px',
//                 animation: 'pulse 2s infinite'
//               }}>
//                 ● LIVE
//               </span>
//             </h2>
//           </div>

//           <div style={{ 
//             borderRadius: '8px', 
//             border: '1px solid #e2e8f0',
//             overflow: 'hidden'
//           }}>
//             <table style={{ 
//               width: '100%', 
//               borderCollapse: 'collapse',
//               fontSize: '14px'
//             }}>
//               <thead>
//                 <tr style={{ 
//                   backgroundColor: '#f8fafc',
//                   borderBottom: '2px solid #e2e8f0'
//                 }}>
//                   <th style={{ 
//                     padding: '14px 16px', 
//                     textAlign: 'left',
//                     color: '#475569',
//                     fontWeight: '700',
//                     fontSize: '13px',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.5px'
//                   }}>
//                     Parameter
//                   </th>
//                   <th style={{ 
//                     padding: '14px 16px', 
//                     textAlign: 'left',
//                     color: '#475569',
//                     fontWeight: '700',
//                     fontSize: '13px',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.5px'
//                   }}>
//                     Live Value
//                   </th>
//                   <th style={{ 
//                     padding: '14px 16px', 
//                     textAlign: 'left',
//                     color: '#475569',
//                     fontWeight: '700',
//                     fontSize: '13px',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.5px'
//                   }}>
//                     Status
//                   </th>
//                   <th style={{ 
//                     padding: '14px 16px', 
//                     textAlign: 'left',
//                     color: '#475569',
//                     fontWeight: '700',
//                     fontSize: '13px',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.5px'
//                   }}>
//                     Data Type
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {['stator', 'tooling', 'spool', 'winding_program'].map((key) => {
//                   const data = mappingLiveData[key];
//                   const displayName = key.replace('_', ' ').toUpperCase();
                  
//                   return (
//                     <tr 
//                       key={key}
//                       style={{ 
//                         borderBottom: '1px solid #f1f5f9',
//                         transition: 'background-color 0.2s'
//                       }}
//                       onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
//                       onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
//                     >
//                       <td style={{ 
//                         padding: '16px', 
//                         fontWeight: '700',
//                         color: '#334155',
//                         fontSize: '14px'
//                       }}>
//                         {displayName}
//                       </td>
//                       <td style={{ 
//                         padding: '16px', 
//                         color: '#0891b2',
//                         fontWeight: '800',
//                         fontSize: '16px'
//                       }}>
//                         {data?.value !== undefined ? String(data.value) : '...'}
//                       </td>
//                       <td style={{ padding: '16px' }}>
//                         <span style={{ 
//                           backgroundColor: data?.status === 'Good' ? '#dcfce7' : '#fee2e2',
//                           padding: '6px 12px',
//                           borderRadius: '6px',
//                           fontSize: '12px',
//                           fontWeight: '700',
//                           color: data?.status === 'Good' ? '#166534' : '#991b1b'
//                         }}>
//                           {data?.status || 'Waiting...'}
//                         </span>
//                       </td>
//                       <td style={{ 
//                         padding: '16px', 
//                         color: '#64748b',
//                         fontSize: '13px',
//                         fontFamily: 'monospace'
//                       }}>
//                         {data?.datatype || '...'}
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @keyframes pulse {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.6; }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default OperatorMachineView;






import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, BarChart2 } from 'lucide-react';
import OeeAnalyticsView from './OeeAnalyticsView';

const OperatorMachineView = ({ machine, onBack }) => {
  const [programData, setProgramData] = useState([]);
  const [loadingPrograms, setLoadingPrograms] = useState(true);
  const [showOeeAnalytics, setShowOeeAnalytics] = useState(false);
  const [isValidationEnabled, setIsValidationEnabled] = useState(false);
  const [validationMatch, setValidationMatch] = useState(null);
  const [mappingLiveData, setMappingLiveData] = useState({
    stator: { value: '...', status: '...', datatype: '...' },
    tooling: { value: '...', status: '...', datatype: '...' },
    spool: { value: '...', status: '...', datatype: '...' },
    winding_program: { value: '...', status: '...', datatype: '...' }
  });

  const wsMappingRef = useRef(null);
  const wsValidationRef = useRef(null);
  const connectionId = machine?.id || machine?.connectionId;

  // Fetch Program Data (Machine Standards)
  useEffect(() => {
    const fetchProgramData = async () => {
      if (!connectionId) return;
      
      setLoadingPrograms(true);
      try {
        const response = await fetch(`http://localhost:9679/program-data/${connectionId}`);
        const data = await response.json();
        
        console.log('Program data response:', data);
        
        if (data.program_data && Array.isArray(data.program_data)) {
          setProgramData(data.program_data);
        }
      } catch (error) {
        console.error('Error fetching program data:', error);
      } finally {
        setLoadingPrograms(false);
      }
    };

    fetchProgramData();
  }, [connectionId]);

  // WebSocket for Live Mapping Data
  useEffect(() => {
    if (!connectionId) return;

    const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes_from_mapping/`);
    wsMappingRef.current = socket;

    socket.onopen = () => {
      socket.send(JSON.stringify({ 
        connection_id: connectionId, 
        interval: 1 
      }));
    };

    socket.onmessage = (event) => {
      const res = JSON.parse(event.data);
      if (res.status === 'success' && res.data) {
        setMappingLiveData(res.data);
      }
    };

    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    return () => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.close();
      }
    };
  }, [connectionId]);

  // WebSocket for Program Validation Monitor
  useEffect(() => {
    if (!connectionId || !isValidationEnabled) return;

    const socket = new WebSocket(`ws://localhost:9679/ws/opcua/monitor-and-validate/`);
    wsValidationRef.current = socket;

    socket.onopen = () => {
      socket.send(JSON.stringify({ 
        connection_id: connectionId, 
        interval: 1 
      }));
    };

    socket.onmessage = (event) => {
      const res = JSON.parse(event.data);
      if (res.status === 'success') {
        setValidationMatch(res.match);
      }
    };

    socket.onerror = (error) => {
      console.error('Validation WebSocket error:', error);
    };

    return () => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.close();
      }
    };
  }, [connectionId, isValidationEnabled]);

  // If OEE Analytics is active, show that view
  if (showOeeAnalytics) {
    return (
      <OeeAnalyticsView 
        onBack={() => setShowOeeAnalytics(false)} 
        data={{
          connectionId: connectionId,
          availabilityNode: "",
          performanceNode: "",
          qualityNode: ""
        }}
      />
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f0f9f8',
      paddingBottom: '40px'
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '20px 32px', 
        borderBottom: '2px solid #d1e9e6', 
        backgroundColor: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            onClick={onBack}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer', 
              color: '#096B68', 
              fontWeight: '600', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              fontSize: '15px',
              padding: '8px 16px',
              borderRadius: '6px',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#e6f7f5'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
          >
            <ArrowLeft size={20} /> Back to Machines
          </button>
          <div style={{ 
            height: '30px', 
            width: '2px', 
            backgroundColor: '#d1e9e6' 
          }} />
          <div>
            <h1 style={{ 
              fontSize: '24px', 
              fontWeight: 'bold', 
              color: '#096B68', 
              margin: 0 
            }}>
              {machine.name}
            </h1>
            <span style={{ 
              fontSize: '12px', 
              color: '#64748b',
              fontWeight: '500'
            }}>
              {machine.ip_address}:{machine.port}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            onClick={() => setShowOeeAnalytics(true)}
            style={{ 
              backgroundColor: '#096B68', 
              color: 'white', 
              padding: '8px 20px', 
              borderRadius: '6px', 
              border: 'none', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#075955'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#096B68'}
          >
            <BarChart2 size={16} /> OEE Analytics
          </button>
          <div style={{
            backgroundColor: '#dcfce7',
            color: '#166534',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '13px',
            fontWeight: '700'
          }}>
            ● CONNECTED
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ 
        padding: '32px',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Machine Standards Table */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '12px', 
          padding: '24px',
          marginBottom: '32px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ 
            borderBottom: '3px solid #129990', 
            paddingBottom: '12px',
            marginBottom: '24px'
          }}>
            <h2 style={{ 
              fontSize: '20px', 
              fontWeight: 'bold', 
              color: '#096B68',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              Machine Standards
              <span style={{
                fontSize: '12px',
                color: '#64748b',
                fontWeight: '500',
                backgroundColor: '#f1f5f9',
                padding: '4px 12px',
                borderRadius: '12px'
              }}>
                Connection ID: {connectionId}
              </span>
            </h2>
          </div>

          {loadingPrograms ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '60px 20px',
              color: '#64748b'
            }}>
              <div style={{ 
                fontSize: '16px',
                marginBottom: '8px'
              }}>
                Loading machine standards...
              </div>
              <div style={{ fontSize: '13px' }}>
                Please wait
              </div>
            </div>
          ) : programData.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '60px 20px',
              color: '#94a3b8',
              backgroundColor: '#f8fafc',
              borderRadius: '8px'
            }}>
              <div style={{ fontSize: '16px', marginBottom: '8px' }}>
                No program data available
              </div>
              <div style={{ fontSize: '13px' }}>
                Machine standards have not been configured yet
              </div>
            </div>
          ) : (
            <div style={{ 
              overflowX: 'auto',
              borderRadius: '8px',
              border: '1px solid #e2e8f0'
            }}>
              <table style={{ 
                width: '100%', 
                borderCollapse: 'collapse',
                fontSize: '14px'
              }}>
                <thead>
                  <tr style={{ 
                    backgroundColor: '#f8fafc',
                    borderBottom: '2px solid #e2e8f0'
                  }}>
                    <th style={{ 
                      padding: '14px 16px', 
                      textAlign: 'left',
                      color: '#475569',
                      fontWeight: '700',
                      fontSize: '13px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Stator
                    </th>
                    <th style={{ 
                      padding: '14px 16px', 
                      textAlign: 'left',
                      color: '#475569',
                      fontWeight: '700',
                      fontSize: '13px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Tooling
                    </th>
                    <th style={{ 
                      padding: '14px 16px', 
                      textAlign: 'left',
                      color: '#475569',
                      fontWeight: '700',
                      fontSize: '13px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Spool
                    </th>
                    <th style={{ 
                      padding: '14px 16px', 
                      textAlign: 'left',
                      color: '#475569',
                      fontWeight: '700',
                      fontSize: '13px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Winding Program
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {programData.map((row, index) => (
                    <tr 
                      key={index}
                      style={{ 
                        borderBottom: '1px solid #f1f5f9',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                    >
                      <td style={{ 
                        padding: '16px', 
                        color: '#129990',
                        fontWeight: '700',
                        fontSize: '15px'
                      }}>
                        {row.stator || '-'}
                      </td>
                      <td style={{ 
                        padding: '16px', 
                        color: '#129990',
                        fontWeight: '700',
                        fontSize: '15px'
                      }}>
                        {row.tooling || '-'}
                      </td>
                      <td style={{ 
                        padding: '16px', 
                        color: '#129990',
                        fontWeight: '700',
                        fontSize: '15px'
                      }}>
                        {row.spool || '-'}
                      </td>
                      <td style={{ 
                        padding: '16px', 
                        color: '#129990',
                        fontWeight: '700',
                        fontSize: '15px'
                      }}>
                        {row.winding_program || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Live Mapping Values */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '12px', 
          padding: '24px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ 
            borderBottom: '3px solid #F4C430', 
            paddingBottom: '12px',
            marginBottom: '24px'
          }}>
            <h2 style={{ 
              fontSize: '20px', 
              fontWeight: 'bold', 
              color: '#096B68',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              Live Parameter Monitoring
              <span style={{
                fontSize: '11px',
                color: '#f59e0b',
                fontWeight: '700',
                backgroundColor: '#fef3c7',
                padding: '4px 10px',
                borderRadius: '12px',
                animation: 'pulse 2s infinite'
              }}>
                ● LIVE
              </span>
            </h2>
          </div>

          <div style={{ 
            borderRadius: '8px', 
            border: '1px solid #e2e8f0',
            overflow: 'hidden'
          }}>
            <table style={{ 
              width: '100%', 
              borderCollapse: 'collapse',
              fontSize: '14px'
            }}>
              <thead>
                <tr style={{ 
                  backgroundColor: '#f8fafc',
                  borderBottom: '2px solid #e2e8f0'
                }}>
                  <th style={{ 
                    padding: '14px 16px', 
                    textAlign: 'left',
                    color: '#475569',
                    fontWeight: '700',
                    fontSize: '13px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Parameter
                  </th>
                  <th style={{ 
                    padding: '14px 16px', 
                    textAlign: 'left',
                    color: '#475569',
                    fontWeight: '700',
                    fontSize: '13px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Live Value
                  </th>
                  <th style={{ 
                    padding: '14px 16px', 
                    textAlign: 'left',
                    color: '#475569',
                    fontWeight: '700',
                    fontSize: '13px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Status
                  </th>
                  <th style={{ 
                    padding: '14px 16px', 
                    textAlign: 'left',
                    color: '#475569',
                    fontWeight: '700',
                    fontSize: '13px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Data Type
                  </th>
                </tr>
              </thead>
              <tbody>
                {['stator', 'tooling', 'spool', 'winding_program'].map((key) => {
                  const data = mappingLiveData[key];
                  const displayName = key.replace('_', ' ').toUpperCase();
                  
                  return (
                    <tr 
                      key={key}
                      style={{ 
                        borderBottom: '1px solid #f1f5f9',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                    >
                      <td style={{ 
                        padding: '16px', 
                        fontWeight: '700',
                        color: '#334155',
                        fontSize: '14px'
                      }}>
                        {displayName}
                      </td>
                      <td style={{ 
                        padding: '16px', 
                        color: '#0891b2',
                        fontWeight: '800',
                        fontSize: '16px'
                      }}>
                        {data?.value !== undefined ? String(data.value) : '...'}
                      </td>
                      <td style={{ padding: '16px' }}>
                        <span style={{ 
                          backgroundColor: data?.status === 'Good' ? '#dcfce7' : '#fee2e2',
                          padding: '6px 12px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: '700',
                          color: data?.status === 'Good' ? '#166534' : '#991b1b'
                        }}>
                          {data?.status || 'Waiting...'}
                        </span>
                      </td>
                      <td style={{ 
                        padding: '16px', 
                        color: '#64748b',
                        fontSize: '13px',
                        fontFamily: 'monospace'
                      }}>
                        {data?.datatype || '...'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Program Validation Monitor */}
          <div style={{ 
            marginTop: '24px', 
            padding: '16px 20px', 
            backgroundColor: '#f0f9ff', 
            borderRadius: '8px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '20px', 
            border: '1px solid #bae6fd' 
          }}>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              cursor: 'pointer', 
              fontWeight: '600', 
              color: '#0369a1',
              fontSize: '14px'
            }}>
              <input 
                type="checkbox" 
                checked={isValidationEnabled} 
                onChange={(e) => setIsValidationEnabled(e.target.checked)} 
                style={{ 
                  width: '18px', 
                  height: '18px',
                  cursor: 'pointer'
                }} 
              />
              Enable Program Validation Monitor
            </label>
            {isValidationEnabled && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ 
                  width: '24px', 
                  height: '24px', 
                  borderRadius: '50%', 
                  backgroundColor: validationMatch === true ? '#22c55e' : (validationMatch === false ? '#ef4444' : '#94a3b8'), 
                  boxShadow: validationMatch !== null ? `0 0 12px ${validationMatch ? '#22c55e' : '#ef4444'}` : 'none', 
                  border: '3px solid white',
                  transition: 'all 0.3s ease'
                }} />
                <span style={{ 
                  fontSize: '14px', 
                  fontWeight: 'bold', 
                  color: validationMatch === true ? '#166534' : (validationMatch === false ? '#991b1b' : '#64748b'),
                  letterSpacing: '0.5px'
                }}>
                  {validationMatch === true ? "MATCH FOUND" : (validationMatch === false ? "NO MATCH" : "Checking...")}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
};

export default OperatorMachineView;