// import React, { useState } from 'react';
// import { Activity, Server, Database, Wifi, WifiOff, RefreshCw, Settings } from 'lucide-react';

// const OPCUADashboard = () => {
//   const [isConnected, setIsConnected] = useState(false);
//   const [selectedServer, setSelectedServer] = useState('');

//   const servers = [
//     { id: 1, name: 'opc.tcp://192.168.1.100:4840', status: 'Available' },
//     { id: 2, name: 'opc.tcp://192.168.1.101:4840', status: 'Available' },
//     { id: 3, name: 'opc.tcp://localhost:4840', status: 'Offline' }
//   ];

//   const nodes = [
//     { id: 'ns=2;s=Temperature', name: 'Temperature Sensor', value: '25.4°C', type: 'Double' },
//     { id: 'ns=2;s=Pressure', name: 'Pressure Sensor', value: '101.3 kPa', type: 'Double' },
//     { id: 'ns=2;s=FlowRate', name: 'Flow Rate', value: '45.2 L/min', type: 'Double' },
//     { id: 'ns=2;s=MotorSpeed', name: 'Motor Speed', value: '1450 RPM', type: 'Int32' },
//     { id: 'ns=2;s=ValvePosition', name: 'Valve Position', value: '67%', type: 'Byte' }
//   ];

//   const recentEvents = [
//     { message: 'Connected to OPC UA Server', timestamp: '2 min ago', type: 'success' },
//     { message: 'Subscription created for 5 nodes', timestamp: '3 min ago', type: 'info' },
//     { message: 'Data change notification received', timestamp: '5 min ago', type: 'info' },
//     { message: 'Node value updated: Temperature', timestamp: '6 min ago', type: 'warning' }
//   ];

//   return (
//     <div style={{ padding: '32px', backgroundColor: '#f0f9f8', minHeight: '100vh' }}>
//       {/* Header */}
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center',
//         marginBottom: '32px'
//       }}>
//         <h1 style={{ 
//           fontSize: '28px', 
//           fontWeight: 'bold',
//           color: '#096B68',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '12px'
//         }}>
//           <Server size={32} />
//           OPC UA Client Dashboard
//         </h1>
//         <button style={{
//           backgroundColor: '#129990',
//           color: 'white',
//           padding: '10px 20px',
//           borderRadius: '6px',
//           border: 'none',
//           cursor: 'pointer',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '8px',
//           fontWeight: '500'
//         }}>
//           <Settings size={18} />
//           Settings
//         </button>
//       </div>

//       {/* Connection Status Cards */}
//       <div style={{ 
//         display: 'grid', 
//         gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
//         gap: '24px',
//         marginBottom: '32px'
//       }}>
//         {/* Connection Status */}
//         <div style={{ 
//           backgroundColor: 'white', 
//           borderRadius: '8px', 
//           boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//           padding: '24px',
//           borderLeft: `4px solid ${isConnected ? '#129990' : '#90D1CA'}`
//         }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
//             {isConnected ? <Wifi color="#129990" /> : <WifiOff color="#90D1CA" />}
//             <h3 style={{ 
//               fontSize: '16px', 
//               fontWeight: '600',
//               color: '#096B68'
//             }}>
//               Connection Status
//             </h3>
//           </div>
//           <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#096B68' }}>
//             {isConnected ? 'Connected' : 'Disconnected'}
//           </p>
//           <button 
//             onClick={() => setIsConnected(!isConnected)}
//             style={{
//               marginTop: '12px',
//               backgroundColor: isConnected ? '#ef4444' : '#129990',
//               color: 'white',
//               padding: '8px 16px',
//               borderRadius: '6px',
//               border: 'none',
//               cursor: 'pointer',
//               width: '100%',
//               fontWeight: '500'
//             }}
//           >
//             {isConnected ? 'Disconnect' : 'Connect'}
//           </button>
//         </div>

//         {/* Active Subscriptions */}
//         <div style={{ 
//           backgroundColor: 'white', 
//           borderRadius: '8px', 
//           boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//           padding: '24px',
//           borderLeft: '4px solid #129990'
//         }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
//             <Activity color="#129990" />
//             <h3 style={{ 
//               fontSize: '16px', 
//               fontWeight: '600',
//               color: '#096B68'
//             }}>
//               Active Subscriptions
//             </h3>
//           </div>
//           <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#096B68' }}>
//             3
//           </p>
//           <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
//             Monitoring 15 nodes
//           </p>
//         </div>

//         {/* Data Rate */}
//         <div style={{ 
//           backgroundColor: 'white', 
//           borderRadius: '8px', 
//           boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//           padding: '24px',
//           borderLeft: '4px solid #90D1CA'
//         }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
//             <Database color="#90D1CA" />
//             <h3 style={{ 
//               fontSize: '16px', 
//               fontWeight: '600',
//               color: '#096B68'
//             }}>
//               Data Rate
//             </h3>
//           </div>
//           <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#096B68' }}>
//             250 ms
//           </p>
//           <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
//             Publishing interval
//           </p>
//         </div>
//       </div>

//       {/* Server Selection */}
//       <div style={{ 
//         backgroundColor: 'white', 
//         borderRadius: '8px',
//         boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//         padding: '24px',
//         marginBottom: '32px'
//       }}>
//         <h2 style={{ 
//           fontSize: '20px', 
//           fontWeight: 'bold', 
//           marginBottom: '16px',
//           color: '#096B68'
//         }}>
//           Available Servers
//         </h2>
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//           {servers.map(server => (
//             <div 
//               key={server.id}
//               onClick={() => setSelectedServer(server.name)}
//               style={{ 
//                 display: 'flex', 
//                 alignItems: 'center', 
//                 justifyContent: 'space-between',
//                 padding: '16px',
//                 backgroundColor: selectedServer === server.name ? '#e6f7f5' : '#f9fafb',
//                 borderRadius: '6px',
//                 border: selectedServer === server.name ? '2px solid #129990' : '2px solid transparent',
//                 cursor: 'pointer',
//                 transition: 'all 0.2s'
//               }}
//             >
//               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//                 <Server color="#129990" size={20} />
//                 <span style={{ color: '#096B68', fontWeight: '500' }}>{server.name}</span>
//               </div>
//               <span style={{ 
//                 fontSize: '14px', 
//                 color: server.status === 'Available' ? '#129990' : '#6b7280',
//                 fontWeight: '500'
//               }}>
//                 {server.status}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Monitored Nodes */}
//       <div style={{ 
//         backgroundColor: 'white', 
//         borderRadius: '8px',
//         boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//         padding: '24px',
//         marginBottom: '32px'
//       }}>
//         <div style={{ 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center',
//           marginBottom: '16px'
//         }}>
//           <h2 style={{ 
//             fontSize: '20px', 
//             fontWeight: 'bold',
//             color: '#096B68'
//           }}>
//             Monitored Nodes
//           </h2>
//           <button style={{
//             backgroundColor: '#90D1CA',
//             color: '#096B68',
//             padding: '8px 16px',
//             borderRadius: '6px',
//             border: 'none',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '6px',
//             fontWeight: '500'
//           }}>
//             <RefreshCw size={16} />
//             Refresh
//           </button>
//         </div>
//         <div style={{ overflowX: 'auto' }}>
//           <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//             <thead>
//               <tr style={{ backgroundColor: '#f0f9f8', borderBottom: '2px solid #129990' }}>
//                 <th style={{ padding: '12px', textAlign: 'left', color: '#096B68', fontWeight: '600' }}>Node ID</th>
//                 <th style={{ padding: '12px', textAlign: 'left', color: '#096B68', fontWeight: '600' }}>Name</th>
//                 <th style={{ padding: '12px', textAlign: 'left', color: '#096B68', fontWeight: '600' }}>Value</th>
//                 <th style={{ padding: '12px', textAlign: 'left', color: '#096B68', fontWeight: '600' }}>Type</th>
//               </tr>
//             </thead>
//             <tbody>
//               {nodes.map((node, index) => (
//                 <tr key={index} style={{ borderBottom: '1px solid #e5e7eb' }}>
//                   <td style={{ padding: '12px', color: '#6b7280', fontSize: '14px', fontFamily: 'monospace' }}>{node.id}</td>
//                   <td style={{ padding: '12px', color: '#096B68', fontWeight: '500' }}>{node.name}</td>
//                   <td style={{ padding: '12px', color: '#129990', fontWeight: '600' }}>{node.value}</td>
//                   <td style={{ padding: '12px', color: '#6b7280' }}>{node.type}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Recent Events */}
//       <div style={{ 
//         backgroundColor: 'white', 
//         borderRadius: '8px',
//         boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//         padding: '24px'
//       }}>
//         <h2 style={{ 
//           fontSize: '20px', 
//           fontWeight: 'bold', 
//           marginBottom: '16px',
//           color: '#096B68'
//         }}>
//           Recent Events
//         </h2>
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//           {recentEvents.map((event, index) => (
//             <div key={index} style={{ 
//               display: 'flex', 
//               alignItems: 'center', 
//               justifyContent: 'space-between',
//               padding: '12px',
//               backgroundColor: '#f0f9f8',
//               borderRadius: '6px',
//               borderLeft: `4px solid ${event.type === 'success' ? '#129990' : event.type === 'warning' ? '#90D1CA' : '#096B68'}`
//             }}>
//               <span style={{ color: '#096B68' }}>{event.message}</span>
//               <span style={{ fontSize: '14px', color: '#6b7280' }}>{event.timestamp}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OPCUADashboard;





///second working code which is displaying everything in heirarchial format structure way all the nodes /////
// import React, { useState } from 'react';
// import { Server, Settings, Plus, X, Folder, FolderOpen, ChevronRight, ChevronDown, Circle } from 'lucide-react';

// const OPCUADashboard = () => {
//   const [showAddMachinePopup, setShowAddMachinePopup] = useState(false);
//   const [machineCards, setMachineCards] = useState([]);
//   const [nodeTree, setNodeTree] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
  
//   const [formData, setFormData] = useState({
//     machine_name: '',
//     ip: '',
//     port: ''
//   });

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleAddMachine = async () => {
//     if (!formData.machine_name || !formData.ip || !formData.port) {
//       alert('Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/check_server/${formData.machine_name}/${formData.ip}/${formData.port}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         const newCard = {
//           id: data.id,
//           name: data.machine_name,
//           endpoint: `opc.tcp://${data.ip_address}:${data.port}`,
//           status: 'Disconnected',
//           connectionId: data.id
//         };
//         setMachineCards([...machineCards, newCard]);
        
//         setShowAddMachinePopup(false);
//         setFormData({ machine_name: '', ip: '', port: '' });
//         alert('Machine added successfully!');
//       } else {
//         alert('Failed to add machine: ' + data.message);
//       }
//     } catch (error) {
//       console.error('Error adding machine:', error);
//       alert('Error connecting to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConnect = async (card) => {
//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/browse_server_nodes/${card.connectionId}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         setMachineCards(machineCards.map(c => 
//           c.id === card.id ? { ...c, status: 'Connected' } : c
//         ));
        
//         setNodeTree(data.node_structure);
//         alert('Connected successfully! Nodes loaded.');
//       } else {
//         alert('Failed to browse nodes: ' + data.message);
//       }
//     } catch (error) {
//       console.error('Error connecting:', error);
//       alert('Error browsing nodes');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleNode = (nodeId) => {
//     const newExpanded = new Set(expandedNodes);
//     if (newExpanded.has(nodeId)) {
//       newExpanded.delete(nodeId);
//     } else {
//       newExpanded.add(nodeId);
//     }
//     setExpandedNodes(newExpanded);
//   };

//   const renderNodeTree = (node, level = 0) => {
//     if (!node) return null;
    
//     const hasChildren = node.children && node.children.length > 0;
//     const isExpanded = expandedNodes.has(node.node_id);
//     const paddingLeft = level * 20;

//     return (
//       <div key={node.node_id}>
//         <div
//           onClick={() => hasChildren && toggleNode(node.node_id)}
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             padding: '4px 8px',
//             paddingLeft: `${paddingLeft + 8}px`,
//             cursor: hasChildren ? 'pointer' : 'default',
//             backgroundColor: 'transparent',
//             transition: 'background-color 0.2s',
//             ':hover': {
//               backgroundColor: '#f0f9f8'
//             }
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f9f8'}
//           onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//         >
//           {hasChildren ? (
//             <>
//               {isExpanded ? (
//                 <ChevronDown size={16} color="#096B68" style={{ marginRight: '4px', flexShrink: 0 }} />
//               ) : (
//                 <ChevronRight size={16} color="#096B68" style={{ marginRight: '4px', flexShrink: 0 }} />
//               )}
//               {isExpanded ? (
//                 <FolderOpen size={16} color="#F4C430" style={{ marginRight: '8px', flexShrink: 0 }} />
//               ) : (
//                 <Folder size={16} color="#F4C430" style={{ marginRight: '8px', flexShrink: 0 }} />
//               )}
//             </>
//           ) : (
//             <>
//               <div style={{ width: '16px', marginRight: '4px', flexShrink: 0 }} />
//               <Circle size={12} color="#129990" fill="#129990" style={{ marginRight: '8px', flexShrink: 0 }} />
//             </>
//           )}
//           <span style={{ 
//             fontSize: '14px', 
//             color: '#096B68',
//             whiteSpace: 'nowrap',
//             overflow: 'hidden',
//             textOverflow: 'ellipsis'
//           }}>
//             {node.display_name}
//           </span>
//         </div>
        
//         {hasChildren && isExpanded && (
//           <div>
//             {node.children.map(child => renderNodeTree(child, level + 1))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div style={{ 
//       height: '100vh', 
//       overflow: 'hidden',
//       backgroundColor: '#f0f9f8',
//       display: 'flex',
//       flexDirection: 'column'
//     }}>
//       {/* Header */}
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center',
//         padding: '20px 32px',
//         backgroundColor: '#f0f9f8',
//         borderBottom: '1px solid #d1e9e6',
//         flexShrink: 0
//       }}>
//         <h1 style={{ 
//           fontSize: '28px', 
//           fontWeight: 'bold',
//           color: '#096B68',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '12px'
//         }}>
//           <Server size={32} />
//           OPC UA Client Dashboard
//         </h1>
//         <div style={{ display: 'flex', gap: '12px' }}>
//           <button 
//             onClick={() => setShowAddMachinePopup(true)}
//             style={{
//               backgroundColor: '#90D1CA',
//               color: '#096B68',
//               padding: '10px 20px',
//               borderRadius: '6px',
//               border: 'none',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontWeight: '500'
//             }}
//           >
//             <Plus size={18} />
//             Add Machine
//           </button>
//           <button style={{
//             backgroundColor: '#129990',
//             color: 'white',
//             padding: '10px 20px',
//             borderRadius: '6px',
//             border: 'none',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px',
//             fontWeight: '500'
//           }}>
//             <Settings size={18} />
//             Settings
//           </button>
//         </div>
//       </div>

//       {/* Add Machine Popup */}
//       {showAddMachinePopup && (
//         <div style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           zIndex: 1000
//         }}>
//           <div style={{
//             backgroundColor: 'white',
//             borderRadius: '8px',
//             padding: '32px',
//             width: '500px',
//             maxWidth: '90%',
//             boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
//           }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
//               <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#096B68' }}>Add New Machine</h2>
//               <button 
//                 onClick={() => setShowAddMachinePopup(false)}
//                 style={{ background: 'none', border: 'none', cursor: 'pointer' }}
//               >
//                 <X size={24} color="#6b7280" />
//               </button>
//             </div>

//             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Machine Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="machine_name"
//                   value={formData.machine_name}
//                   onChange={handleInputChange}
//                   placeholder="e.g., Mazak"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   IP Address *
//                 </label>
//                 <input
//                   type="text"
//                   name="ip"
//                   value={formData.ip}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 172.18.100.214"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Port *
//                 </label>
//                 <input
//                   type="number"
//                   name="port"
//                   value={formData.port}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 4850"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none'
//                   }}
//                 />
//               </div>

//               <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
//                 <button
//                   onClick={() => setShowAddMachinePopup(false)}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     backgroundColor: 'white',
//                     color: '#096B68',
//                     fontWeight: '500',
//                     cursor: 'pointer'
//                   }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleAddMachine}
//                   disabled={loading}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: 'none',
//                     backgroundColor: loading ? '#90D1CA' : '#129990',
//                     color: 'white',
//                     fontWeight: '500',
//                     cursor: loading ? 'not-allowed' : 'pointer'
//                   }}
//                 >
//                   {loading ? 'Adding...' : 'OK'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Scrollable Content Area */}
//       <div style={{ 
//         flex: 1,
//         overflowY: 'auto',
//         overflowX: 'hidden',
//         padding: '32px',
//         paddingTop: '24px',
//         height: 0
//       }}>
//         {/* Machine Cards */}
//         {machineCards.length > 0 && (
//           <div style={{ marginBottom: '32px' }}>
//             <h2 style={{ 
//               fontSize: '20px', 
//               fontWeight: 'bold', 
//               marginBottom: '16px',
//               color: '#096B68'
//             }}>
//               Machines
//             </h2>
//             <div style={{ 
//               display: 'grid', 
//               gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
//               gap: '24px'
//             }}>
//               {machineCards.map(card => (
//                 <div key={card.id} style={{ 
//                   backgroundColor: 'white', 
//                   borderRadius: '8px', 
//                   boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//                   padding: '24px',
//                   borderLeft: `4px solid ${card.status === 'Connected' ? '#129990' : '#90D1CA'}`
//                 }}>
//                   <h3 style={{ 
//                     fontSize: '18px', 
//                     fontWeight: '600',
//                     color: '#096B68',
//                     marginBottom: '8px'
//                   }}>
//                     {card.name}
//                   </h3>
//                   <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '12px', fontFamily: 'monospace' }}>
//                     {card.endpoint}
//                   </p>
//                   <p style={{ fontSize: '16px', fontWeight: 'bold', color: card.status === 'Connected' ? '#129990' : '#90D1CA', marginBottom: '12px' }}>
//                     {card.status}
//                   </p>
//                   <button 
//                     onClick={() => handleConnect(card)}
//                     disabled={card.status === 'Connected' || loading}
//                     style={{
//                       width: '100%',
//                       backgroundColor: card.status === 'Connected' ? '#6b7280' : '#129990',
//                       color: 'white',
//                       padding: '10px 16px',
//                       borderRadius: '6px',
//                       border: 'none',
//                       cursor: card.status === 'Connected' || loading ? 'not-allowed' : 'pointer',
//                       fontWeight: '500',
//                       opacity: card.status === 'Connected' || loading ? 0.6 : 1
//                     }}
//                   >
//                     {loading ? 'Connecting...' : card.status === 'Connected' ? 'Connected' : 'Connect'}
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Node Tree */}
//         {nodeTree && (
//           <div style={{ 
//             backgroundColor: 'white', 
//             borderRadius: '8px',
//             boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//             padding: '24px',
//             marginBottom: '32px'
//           }}>
//             <h2 style={{ 
//               fontSize: '20px', 
//               fontWeight: 'bold',
//               color: '#096B68',
//               marginBottom: '16px'
//             }}>
//               OPC UA Node Structure
//             </h2>
//             <div style={{ 
//               border: '1px solid #d1e9e6',
//               borderRadius: '6px',
//               padding: '12px',
//               maxHeight: '600px',
//               overflowY: 'auto',
//               backgroundColor: '#ffffff'
//             }}>
//               {renderNodeTree(nodeTree)}
//             </div>
//           </div>
//         )}

//         {/* Empty State */}
//         {machineCards.length === 0 && (
//           <div style={{
//             backgroundColor: 'white',
//             borderRadius: '8px',
//             boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//             padding: '48px',
//             textAlign: 'center'
//           }}>
//             <Server size={64} color="#90D1CA" style={{ margin: '0 auto 16px' }} />
//             <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#096B68', marginBottom: '8px' }}>
//               No Machines Added
//             </h3>
//             <p style={{ color: '#6b7280', marginBottom: '24px' }}>
//               Click "Add Machine" to connect to an OPC UA server
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default OPCUADashboard;




//correctly displaying drag and drop and also proper structure way of repersting all list of node ids
// import React, { useState } from 'react';
// import { Server, Settings, Plus, X, Folder, FolderOpen, ChevronRight, ChevronDown, Circle, Trash2 } from 'lucide-react';

// const OPCUADashboard = () => {
//   const [showAddMachinePopup, setShowAddMachinePopup] = useState(false);
//   const [machineCards, setMachineCards] = useState([]);
//   const [nodeTree, setNodeTree] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
//   const [dataAccessItems, setDataAccessItems] = useState([]);
//   const [draggedNode, setDraggedNode] = useState(null);
  
//   const [formData, setFormData] = useState({
//     machine_name: '',
//     ip: '',
//     port: ''
//   });

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleAddMachine = async () => {
//     if (!formData.machine_name || !formData.ip || !formData.port) {
//       alert('Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/check_server/${formData.machine_name}/${formData.ip}/${formData.port}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         const newCard = {
//           id: data.id,
//           name: data.machine_name,
//           endpoint: `opc.tcp://${data.ip_address}:${data.port}`,
//           status: 'Disconnected',
//           connectionId: data.id
//         };
//         const updatedCards = [...machineCards, newCard];
//         setMachineCards(updatedCards);
        
//         setShowAddMachinePopup(false);
//         setFormData({ machine_name: '', ip: '', port: '' });
//         alert('Machine added successfully!');
//       } else {
//         alert('Failed to add machine: ' + data.message);
//       }
//     } catch (error) {
//       console.error('Error adding machine:', error);
//       alert('Error connecting to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConnect = async (card) => {
//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/browse_server_nodes/${card.connectionId}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         const updatedCards = machineCards.map(c => 
//           c.id === card.id ? { ...c, status: 'Connected' } : c
//         );
//         setMachineCards(updatedCards);
//         setNodeTree(data.node_structure);
//         alert('Connected successfully! Nodes loaded.');
//       } else {
//         alert('Failed to browse nodes: ' + data.message);
//       }
//     } catch (error) {
//       console.error('Error connecting:', error);
//       alert('Error browsing nodes');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleNode = (nodeId) => {
//     const newExpanded = new Set(expandedNodes);
//     if (newExpanded.has(nodeId)) {
//       newExpanded.delete(nodeId);
//     } else {
//       newExpanded.add(nodeId);
//     }
//     setExpandedNodes(newExpanded);
//   };

//   const handleDragStart = (e, node) => {
//     if (node.children && node.children.length > 0) {
//       e.preventDefault();
//       return;
//     }
//     setDraggedNode(node);
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     if (draggedNode) {
//       const newItem = {
//         id: Date.now(),
//         displayName: draggedNode.display_name,
//         nodeId: draggedNode.node_id,
//         value: `Value from ${draggedNode.display_name}`,
//         datatype: draggedNode.data_type || 'Unknown',
//         timestamp: new Date().toLocaleTimeString(),
//         statusCode: 'Good'
//       };
//       setDataAccessItems([...dataAccessItems, newItem]);
//       setDraggedNode(null);
//     }
//   };

//   const removeDataAccessItem = (id) => {
//     setDataAccessItems(dataAccessItems.filter(item => item.id !== id));
//   };

//   const renderNodeTree = (node, level = 0) => {
//     if (!node) return null;
    
//     const hasChildren = node.children && node.children.length > 0;
//     const isExpanded = expandedNodes.has(node.node_id);
//     const isDraggable = !hasChildren;
//     const paddingLeft = level * 20;

//     return (
//       <div key={node.node_id}>
//         <div
//           draggable={isDraggable}
//           onDragStart={(e) => handleDragStart(e, node)}
//           onClick={() => hasChildren && toggleNode(node.node_id)}
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             padding: '6px 8px',
//             paddingLeft: `${paddingLeft + 8}px`,
//             cursor: hasChildren ? 'pointer' : isDraggable ? 'grab' : 'default',
//             backgroundColor: 'transparent',
//             transition: 'background-color 0.2s',
//             userSelect: 'none',
//             opacity: draggedNode?.node_id === node.node_id ? 0.5 : 1
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f9f8'}
//           onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//         >
//           {hasChildren ? (
//             <>
//               {isExpanded ? (
//                 <ChevronDown size={16} color="#096B68" style={{ marginRight: '4px', flexShrink: 0 }} />
//               ) : (
//                 <ChevronRight size={16} color="#096B68" style={{ marginRight: '4px', flexShrink: 0 }} />
//               )}
//               {isExpanded ? (
//                 <FolderOpen size={16} color="#F4C430" style={{ marginRight: '8px', flexShrink: 0 }} />
//               ) : (
//                 <Folder size={16} color="#F4C430" style={{ marginRight: '8px', flexShrink: 0 }} />
//               )}
//             </>
//           ) : (
//             <>
//               <div style={{ width: '16px', marginRight: '4px', flexShrink: 0 }} />
//               <Circle size={12} color="#129990" fill="#129990" style={{ marginRight: '8px', flexShrink: 0 }} />
//             </>
//           )}
//           <span style={{ 
//             fontSize: '13px', 
//             color: '#096B68',
//             whiteSpace: 'nowrap',
//             overflow: 'hidden',
//             textOverflow: 'ellipsis'
//           }}>
//             {node.display_name}
//           </span>
//         </div>
        
//         {hasChildren && isExpanded && (
//           <div>
//             {node.children.map(child => renderNodeTree(child, level + 1))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div style={{ 
//       height: '100vh', 
//       overflow: 'hidden',
//       backgroundColor: '#f0f9f8',
//       display: 'flex',
//       flexDirection: 'column'
//     }}>
//       {/* Header */}
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center',
//         padding: '20px 32px',
//         backgroundColor: '#f0f9f8',
//         borderBottom: '1px solid #d1e9e6',
//         flexShrink: 0
//       }}>
//         <h1 style={{ 
//           fontSize: '28px', 
//           fontWeight: 'bold',
//           color: '#096B68',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '12px'
//         }}>
//           <Server size={32} />
//           OPC UA Client Dashboard
//         </h1>
//         <div style={{ display: 'flex', gap: '12px' }}>
//           <button 
//             onClick={() => setShowAddMachinePopup(true)}
//             style={{
//               backgroundColor: '#90D1CA',
//               color: '#096B68',
//               padding: '10px 20px',
//               borderRadius: '6px',
//               border: 'none',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontWeight: '500'
//             }}
//           >
//             <Plus size={18} />
//             Add Machine
//           </button>
//           <button style={{
//             backgroundColor: '#129990',
//             color: 'white',
//             padding: '10px 20px',
//             borderRadius: '6px',
//             border: 'none',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px',
//             fontWeight: '500'
//           }}>
//             <Settings size={18} />
//             Settings
//           </button>
//         </div>
//       </div>

//       {/* Add Machine Popup */}
//       {showAddMachinePopup && (
//         <div style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           zIndex: 1000
//         }}>
//           <div style={{
//             backgroundColor: 'white',
//             borderRadius: '8px',
//             padding: '32px',
//             width: '500px',
//             maxWidth: '90%',
//             boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
//           }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
//               <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#096B68' }}>Add New Machine</h2>
//               <button 
//                 onClick={() => setShowAddMachinePopup(false)}
//                 style={{ background: 'none', border: 'none', cursor: 'pointer' }}
//               >
//                 <X size={24} color="#6b7280" />
//               </button>
//             </div>

//             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Machine Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="machine_name"
//                   value={formData.machine_name}
//                   onChange={handleInputChange}
//                   placeholder="e.g., Mazak"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   IP Address *
//                 </label>
//                 <input
//                   type="text"
//                   name="ip"
//                   value={formData.ip}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 172.18.100.214"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Port *
//                 </label>
//                 <input
//                   type="number"
//                   name="port"
//                   value={formData.port}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 4850"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
//                 <button
//                   onClick={() => setShowAddMachinePopup(false)}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     backgroundColor: 'white',
//                     color: '#096B68',
//                     fontWeight: '500',
//                     cursor: 'pointer'
//                   }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleAddMachine}
//                   disabled={loading}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: 'none',
//                     backgroundColor: loading ? '#90D1CA' : '#129990',
//                     color: 'white',
//                     fontWeight: '500',
//                     cursor: loading ? 'not-allowed' : 'pointer'
//                   }}
//                 >
//                   {loading ? 'Adding...' : 'OK'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Content Area */}
//       <div style={{ 
//         flex: 1,
//         display: 'flex',
//         overflow: 'hidden',
//         gap: 0
//       }}>
//         {/* Left Side - Machines and Node Tree */}
//         <div style={{ 
//           flex: 1,
//           overflowY: 'auto',
//           overflowX: 'hidden',
//           padding: '32px',
//           paddingTop: '24px',
//           backgroundColor: '#f0f9f8'
//         }}>
//           {/* Machine Cards */}
//           {machineCards.length > 0 && (
//             <div style={{ marginBottom: '32px' }}>
//               <h2 style={{ 
//                 fontSize: '20px', 
//                 fontWeight: 'bold', 
//                 marginBottom: '16px',
//                 color: '#096B68'
//               }}>
//                 Machines
//               </h2>
//               <div style={{ 
//                 display: 'grid', 
//                 gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
//                 gap: '24px'
//               }}>
//                 {machineCards.map(card => (
//                   <div key={card.id} style={{ 
//                     backgroundColor: 'white', 
//                     borderRadius: '8px', 
//                     boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//                     padding: '24px',
//                     borderLeft: `4px solid ${card.status === 'Connected' ? '#129990' : '#90D1CA'}`
//                   }}>
//                     <h3 style={{ 
//                       fontSize: '18px', 
//                       fontWeight: '600',
//                       color: '#096B68',
//                       marginBottom: '8px'
//                     }}>
//                       {card.name}
//                     </h3>
//                     <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '12px', fontFamily: 'monospace' }}>
//                       {card.endpoint}
//                     </p>
//                     <p style={{ fontSize: '16px', fontWeight: 'bold', color: card.status === 'Connected' ? '#129990' : '#90D1CA', marginBottom: '12px' }}>
//                       {card.status}
//                     </p>
//                     <button 
//                       onClick={() => handleConnect(card)}
//                       disabled={card.status === 'Connected' || loading}
//                       style={{
//                         width: '100%',
//                         backgroundColor: card.status === 'Connected' ? '#6b7280' : '#129990',
//                         color: 'white',
//                         padding: '10px 16px',
//                         borderRadius: '6px',
//                         border: 'none',
//                         cursor: card.status === 'Connected' || loading ? 'not-allowed' : 'pointer',
//                         fontWeight: '500',
//                         opacity: card.status === 'Connected' || loading ? 0.6 : 1
//                       }}
//                     >
//                       {loading ? 'Connecting...' : card.status === 'Connected' ? 'Connected' : 'Connect'}
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Node Tree */}
//           {nodeTree && (
//             <div style={{ 
//               backgroundColor: 'white', 
//               borderRadius: '8px',
//               boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//               padding: '24px',
//               marginBottom: '32px'
//             }}>
//               <h2 style={{ 
//                 fontSize: '20px', 
//                 fontWeight: 'bold',
//                 color: '#096B68',
//                 marginBottom: '16px'
//               }}>
//                 OPC UA Node Structure
//               </h2>
//               <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '12px' }}>
//                 (Drag parameters to Data Access View)
//               </p>
//               <div style={{ 
//                 border: '1px solid #d1e9e6',
//                 borderRadius: '6px',
//                 padding: '12px',
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 backgroundColor: '#ffffff'
//               }}>
//                 {renderNodeTree(nodeTree)}
//               </div>
//             </div>
//           )}

//           {/* Empty State */}
//           {machineCards.length === 0 && (
//             <div style={{
//               backgroundColor: 'white',
//               borderRadius: '8px',
//               boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//               padding: '48px',
//               textAlign: 'center'
//             }}>
//               <Server size={64} color="#90D1CA" style={{ margin: '0 auto 16px' }} />
//               <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#096B68', marginBottom: '8px' }}>
//                 No Machines Added
//               </h3>
//               <p style={{ color: '#6b7280', marginBottom: '24px' }}>
//                 Click "Add Machine" to connect to an OPC UA server
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Right Side - Data Access View */}
//         <div style={{ 
//           width: '45%',
//           backgroundColor: 'white',
//           borderLeft: '1px solid #d1e9e6',
//           display: 'flex',
//           flexDirection: 'column',
//           overflow: 'hidden'
//         }}>
//           <div style={{
//             padding: '24px',
//             borderBottom: '1px solid #d1e9e6',
//             flexShrink: 0
//           }}>
//             <h2 style={{ 
//               fontSize: '18px', 
//               fontWeight: 'bold',
//               color: '#096B68',
//               margin: '0 0 4px 0'
//             }}>
//               Data Access View
//             </h2>
//             <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>
//               Drop parameters here to monitor
//             </p>
//           </div>

//           {/* Data Access Table */}
//           <div style={{
//             flex: 1,
//             overflowY: 'auto',
//             overflowX: 'hidden',
//             display: 'flex',
//             flexDirection: 'column'
//           }}>
//             {dataAccessItems.length === 0 ? (
//               <div 
//                 onDragOver={handleDragOver}
//                 onDrop={handleDrop}
//                 style={{
//                   flex: 1,
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   padding: '24px',
//                   textAlign: 'center',
//                   backgroundColor: '#f0f9f8',
//                   border: '2px dashed #90D1CA',
//                   borderRadius: '6px',
//                   margin: '12px'
//                 }}
//               >
//                 <div>
//                   <p style={{ color: '#6b7280', marginBottom: '8px' }}>
//                     Drag and drop parameters from the node tree to monitor them
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <div 
//                 onDragOver={handleDragOver}
//                 onDrop={handleDrop}
//                 style={{
//                   flex: 1,
//                   padding: '12px'
//                 }}
//               >
//                 <table style={{
//                   width: '100%',
//                   borderCollapse: 'collapse',
//                   fontSize: '12px'
//                 }}>
//                   <thead>
//                     <tr style={{ backgroundColor: '#f0f9f8', borderBottom: '2px solid #d1e9e6' }}>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6' }}>
//                         #
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6' }}>
//                         Display Name
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6' }}>
//                         Node ID
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6' }}>
//                         Value
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6' }}>
//                         DataType
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6' }}>
//                         Source Timestamp
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600' }}>
//                         Action
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {dataAccessItems.map((item, index) => (
//                       <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb' }}>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#096B68' }}>
//                           {index + 1}
//                         </td>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#374151', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100px' }}>
//                           {item.displayName}
//                         </td>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#374151', fontFamily: 'monospace', fontSize: '11px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '120px' }}>
//                           {item.nodeId}
//                         </td>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#129990', fontWeight: '500', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100px' }}>
//                           {item.value}
//                         </td>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#374151', fontSize: '11px' }}>
//                           {item.datatype}
//                         </td>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#6b7280', fontSize: '11px', whiteSpace: 'nowrap' }}>
//                           {item.timestamp}
//                         </td>
//                         <td style={{ padding: '10px 8px', textAlign: 'center' }}>
//                           <button
//                             onClick={() => removeDataAccessItem(item.id)}
//                             style={{
//                               background: 'none',
//                               border: 'none',
//                               cursor: 'pointer',
//                               padding: '4px',
//                               display: 'flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               color: '#ef4444'
//                             }}
//                             title="Remove"
//                           >
//                             <Trash2 size={14} />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OPCUADashboard;




// import React, { useState, useEffect, useRef } from 'react';
// import { Server, Settings, Plus, X, Folder, FolderOpen, ChevronRight, ChevronDown, Circle, Trash2 } from 'lucide-react';

// const OPCUADashboard = () => {
//   const [showAddMachinePopup, setShowAddMachinePopup] = useState(false);
//   const [machineCards, setMachineCards] = useState([]);
//   const [nodeTree, setNodeTree] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
//   const [dataAccessItems, setDataAccessItems] = useState([]);
//   const [draggedNode, setDraggedNode] = useState(null);
//   const [connectionId, setConnectionId] = useState(null);
//   const wsRef = useRef(null);
//   const wsStateRef = useRef(0); // 0=CONNECTING, 1=OPEN, 2=CLOSING, 3=CLOSED
//   const messageQueueRef = useRef([]);
  
//   const [formData, setFormData] = useState({
//     machine_name: '',
//     ip: '',
//     port: ''
//   });

//   // Establish WebSocket connection for streaming live node data
//   useEffect(() => {
//     if (!connectionId || dataAccessItems.length === 0) return;

//     const connectWebSocket = () => {
//       try {
//         wsRef.current = new WebSocket(`ws://localhost:9679/ws/stream_live_nodes/`);

//         wsRef.current.onopen = () => {
//           wsStateRef.current = 1; // OPEN
//           console.log('WebSocket connected');
          
//           // Send subscription request with a small delay to ensure connection is ready
//           setTimeout(() => {
//             const payload = {
//               connection_id: connectionId,
//               nodes: dataAccessItems.map(item => ({
//                 node_id: item.nodeId,
//                 display_name: item.displayName
//               }))
//             };
//             sendWebSocketMessage(payload);
//           }, 100);
//         };

//         wsRef.current.onmessage = (event) => {
//           try {
//             const response = JSON.parse(event.data);
//             if (response.data && Array.isArray(response.data)) {
//               // Update data access items with live values
//               setDataAccessItems(prevItems =>
//                 prevItems.map(item => {
//                   const liveData = response.data.find(d => {
//                     const formattedLiveNodeId = formatNodeId(d.node_id);
//                     return formattedLiveNodeId === item.nodeId;
//                   });
//                   if (liveData) {
//                     return {
//                       ...item,
//                       value: liveData.value,
//                       timestamp: new Date().toLocaleTimeString()
//                     };
//                   }
//                   return item;
//                 })
//               );
//             }
//           } catch (error) {
//             console.error('Error parsing WebSocket message:', error);
//           }
//         };

//         wsRef.current.onerror = (error) => {
//           console.error('WebSocket error:', error);
//         };

//         wsRef.current.onclose = () => {
//           wsStateRef.current = 3; // CLOSED
//           console.log('WebSocket disconnected');
//           // Attempt to reconnect after 3 seconds
//           setTimeout(connectWebSocket, 3000);
//         };
//       } catch (error) {
//         console.error('Error connecting to WebSocket:', error);
//       }
//     };

//     connectWebSocket();

//     return () => {
//       if (wsRef.current && wsStateRef.current !== 3) {
//         wsRef.current.close();
//       }
//     };
//   }, [connectionId, dataAccessItems]);

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleAddMachine = async () => {
//     if (!formData.machine_name || !formData.ip || !formData.port) {
//       alert('Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/check_server/${formData.machine_name}/${formData.ip}/${formData.port}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         const newCard = {
//           id: data.id,
//           name: data.machine_name,
//           endpoint: `opc.tcp://${data.ip_address}:${data.port}`,
//           status: 'Disconnected',
//           connectionId: data.id
//         };
//         const updatedCards = [...machineCards, newCard];
//         setMachineCards(updatedCards);
        
//         setShowAddMachinePopup(false);
//         setFormData({ machine_name: '', ip: '', port: '' });
//         alert('Machine added successfully!');
//       } else {
//         alert('Failed to add machine: ' + data.message);
//       }
//     } catch (error) {
//       console.error('Error adding machine:', error);
//       alert('Error connecting to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConnect = async (card) => {
//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/browse_server_nodes/${card.connectionId}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         const updatedCards = machineCards.map(c => 
//           c.id === card.id ? { ...c, status: 'Connected' } : c
//         );
//         setMachineCards(updatedCards);
//         setNodeTree(data.node_structure);
//         setConnectionId(card.connectionId); // Store connection ID for WebSocket
//         alert('Connected successfully! Nodes loaded.');
//       } else {
//         alert('Failed to browse nodes: ' + data.message);
//       }
//     } catch (error) {
//       console.error('Error connecting:', error);
//       alert('Error browsing nodes');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleNode = (nodeId) => {
//     const newExpanded = new Set(expandedNodes);
//     if (newExpanded.has(nodeId)) {
//       newExpanded.delete(nodeId);
//     } else {
//       newExpanded.add(nodeId);
//     }
//     setExpandedNodes(newExpanded);
//   };

//   const handleDragStart = (e, node) => {
//     if (node.children && node.children.length > 0) {
//       e.preventDefault();
//       return;
//     }
//     setDraggedNode(node);
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//   };

//   // Convert NodeId object string to simple format (ns=2;i=2)
//   const formatNodeId = (nodeIdStr) => {
//     try {
//       // Extract Identifier and NamespaceIndex from NodeId(...) format
//       const identifierMatch = nodeIdStr.match(/Identifier=(\d+)/);
//       const namespaceMatch = nodeIdStr.match(/NamespaceIndex=(\d+)/);
      
//       if (identifierMatch && namespaceMatch) {
//         const identifier = identifierMatch[1];
//         const namespace = namespaceMatch[1];
//         return `ns=${namespace};i=${identifier}`;
//       }
//       // If already in simple format, return as is
//       return nodeIdStr;
//     } catch (error) {
//       console.error('Error formatting node ID:', error);
//       return nodeIdStr;
//     }
//   };

//   // Send message through WebSocket with state checking
//   const sendWebSocketMessage = (payload) => {
//     if (wsRef.current && wsStateRef.current === 1) {
//       try {
//         wsRef.current.send(JSON.stringify(payload));
//         console.log('Message sent:', payload);
//       } catch (error) {
//         console.error('Error sending message:', error);
//         messageQueueRef.current.push(payload);
//       }
//     } else {
//       messageQueueRef.current.push(payload);
//       console.log('Message queued, WebSocket not ready');
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     if (draggedNode && connectionId) {
//       const formattedNodeId = formatNodeId(draggedNode.node_id);
      
//       // Check if node already exists
//       const exists = dataAccessItems.some(item => item.nodeId === formattedNodeId);
//       if (exists) {
//         alert('This parameter is already being monitored');
//         setDraggedNode(null);
//         return;
//       }

//       const newItem = {
//         id: Date.now(),
//         displayName: draggedNode.display_name,
//         nodeId: formattedNodeId,
//         value: 'Loading...',
//         datatype: draggedNode.data_type || 'Unknown',
//         timestamp: new Date().toLocaleTimeString(),
//         statusCode: 'Good'
//       };
//       setDataAccessItems([...dataAccessItems, newItem]);
//       setDraggedNode(null);
//     }
//   };

//   const removeDataAccessItem = (id) => {
//     setDataAccessItems(dataAccessItems.filter(item => item.id !== id));
//   };

//   const renderNodeTree = (node, level = 0) => {
//     if (!node) return null;
    
//     const hasChildren = node.children && node.children.length > 0;
//     const isExpanded = expandedNodes.has(node.node_id);
//     const isDraggable = !hasChildren;
//     const paddingLeft = level * 20;

//     return (
//       <div key={node.node_id}>
//         <div
//           draggable={isDraggable}
//           onDragStart={(e) => handleDragStart(e, node)}
//           onClick={() => hasChildren && toggleNode(node.node_id)}
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             padding: '6px 8px',
//             paddingLeft: `${paddingLeft + 8}px`,
//             cursor: hasChildren ? 'pointer' : isDraggable ? 'grab' : 'default',
//             backgroundColor: 'transparent',
//             transition: 'background-color 0.2s',
//             userSelect: 'none',
//             opacity: draggedNode?.node_id === node.node_id ? 0.5 : 1
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f9f8'}
//           onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//         >
//           {hasChildren ? (
//             <>
//               {isExpanded ? (
//                 <ChevronDown size={16} color="#096B68" style={{ marginRight: '4px', flexShrink: 0 }} />
//               ) : (
//                 <ChevronRight size={16} color="#096B68" style={{ marginRight: '4px', flexShrink: 0 }} />
//               )}
//               {isExpanded ? (
//                 <FolderOpen size={16} color="#F4C430" style={{ marginRight: '8px', flexShrink: 0 }} />
//               ) : (
//                 <Folder size={16} color="#F4C430" style={{ marginRight: '8px', flexShrink: 0 }} />
//               )}
//             </>
//           ) : (
//             <>
//               <div style={{ width: '16px', marginRight: '4px', flexShrink: 0 }} />
//               <Circle size={12} color="#129990" fill="#129990" style={{ marginRight: '8px', flexShrink: 0 }} />
//             </>
//           )}
//           <span style={{ 
//             fontSize: '13px', 
//             color: '#096B68',
//             whiteSpace: 'nowrap',
//             overflow: 'hidden',
//             textOverflow: 'ellipsis'
//           }}>
//             {node.display_name}
//           </span>
//         </div>
        
//         {hasChildren && isExpanded && (
//           <div>
//             {node.children.map(child => renderNodeTree(child, level + 1))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div style={{ 
//       height: '100vh', 
//       overflow: 'hidden',
//       backgroundColor: '#f0f9f8',
//       display: 'flex',
//       flexDirection: 'column'
//     }}>
//       {/* Header */}
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center',
//         padding: '20px 32px',
//         backgroundColor: '#f0f9f8',
//         borderBottom: '1px solid #d1e9e6',
//         flexShrink: 0
//       }}>
//         <h1 style={{ 
//           fontSize: '28px', 
//           fontWeight: 'bold',
//           color: '#096B68',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '12px'
//         }}>
//           <Server size={32} />
//           OPC UA Client Dashboard
//         </h1>
//         <div style={{ display: 'flex', gap: '12px' }}>
//           <button 
//             onClick={() => setShowAddMachinePopup(true)}
//             style={{
//               backgroundColor: '#90D1CA',
//               color: '#096B68',
//               padding: '10px 20px',
//               borderRadius: '6px',
//               border: 'none',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontWeight: '500'
//             }}
//           >
//             <Plus size={18} />
//             Add Machine
//           </button>
//           <button style={{
//             backgroundColor: '#129990',
//             color: 'white',
//             padding: '10px 20px',
//             borderRadius: '6px',
//             border: 'none',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px',
//             fontWeight: '500'
//           }}>
//             <Settings size={18} />
//             Settings
//           </button>
//         </div>
//       </div>

//       {/* Add Machine Popup */}
//       {showAddMachinePopup && (
//         <div style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           zIndex: 1000
//         }}>
//           <div style={{
//             backgroundColor: 'white',
//             borderRadius: '8px',
//             padding: '32px',
//             width: '500px',
//             maxWidth: '90%',
//             boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
//           }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
//               <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#096B68' }}>Add New Machine</h2>
//               <button 
//                 onClick={() => setShowAddMachinePopup(false)}
//                 style={{ background: 'none', border: 'none', cursor: 'pointer' }}
//               >
//                 <X size={24} color="#6b7280" />
//               </button>
//             </div>

//             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Machine Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="machine_name"
//                   value={formData.machine_name}
//                   onChange={handleInputChange}
//                   placeholder="e.g., Mazak"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   IP Address *
//                 </label>
//                 <input
//                   type="text"
//                   name="ip"
//                   value={formData.ip}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 172.18.100.214"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Port *
//                 </label>
//                 <input
//                   type="number"
//                   name="port"
//                   value={formData.port}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 4850"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
//                 <button
//                   onClick={() => setShowAddMachinePopup(false)}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     backgroundColor: 'white',
//                     color: '#096B68',
//                     fontWeight: '500',
//                     cursor: 'pointer'
//                   }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleAddMachine}
//                   disabled={loading}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: 'none',
//                     backgroundColor: loading ? '#90D1CA' : '#129990',
//                     color: 'white',
//                     fontWeight: '500',
//                     cursor: loading ? 'not-allowed' : 'pointer'
//                   }}
//                 >
//                   {loading ? 'Adding...' : 'OK'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Content Area */}
//       <div style={{ 
//         flex: 1,
//         display: 'flex',
//         overflow: 'hidden',
//         gap: 0
//       }}>
//         {/* Left Side - Machines and Node Tree */}
//         <div style={{ 
//           flex: 1,
//           overflowY: 'auto',
//           overflowX: 'hidden',
//           padding: '32px',
//           paddingTop: '24px',
//           backgroundColor: '#f0f9f8'
//         }}>
//           {/* Machine Cards */}
//           {machineCards.length > 0 && (
//             <div style={{ marginBottom: '32px' }}>
//               <h2 style={{ 
//                 fontSize: '20px', 
//                 fontWeight: 'bold', 
//                 marginBottom: '16px',
//                 color: '#096B68'
//               }}>
//                 Machines
//               </h2>
//               <div style={{ 
//                 display: 'grid', 
//                 gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
//                 gap: '24px'
//               }}>
//                 {machineCards.map(card => (
//                   <div key={card.id} style={{ 
//                     backgroundColor: 'white', 
//                     borderRadius: '8px', 
//                     boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//                     padding: '24px',
//                     borderLeft: `4px solid ${card.status === 'Connected' ? '#129990' : '#90D1CA'}`
//                   }}>
//                     <h3 style={{ 
//                       fontSize: '18px', 
//                       fontWeight: '600',
//                       color: '#096B68',
//                       marginBottom: '8px'
//                     }}>
//                       {card.name}
//                     </h3>
//                     <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '12px', fontFamily: 'monospace' }}>
//                       {card.endpoint}
//                     </p>
//                     <p style={{ fontSize: '16px', fontWeight: 'bold', color: card.status === 'Connected' ? '#129990' : '#90D1CA', marginBottom: '12px' }}>
//                       {card.status}
//                     </p>
//                     <button 
//                       onClick={() => handleConnect(card)}
//                       disabled={card.status === 'Connected' || loading}
//                       style={{
//                         width: '100%',
//                         backgroundColor: card.status === 'Connected' ? '#6b7280' : '#129990',
//                         color: 'white',
//                         padding: '10px 16px',
//                         borderRadius: '6px',
//                         border: 'none',
//                         cursor: card.status === 'Connected' || loading ? 'not-allowed' : 'pointer',
//                         fontWeight: '500',
//                         opacity: card.status === 'Connected' || loading ? 0.6 : 1
//                       }}
//                     >
//                       {loading ? 'Connecting...' : card.status === 'Connected' ? 'Connected' : 'Connect'}
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Node Tree */}
//           {nodeTree && (
//             <div style={{ 
//               backgroundColor: 'white', 
//               borderRadius: '8px',
//               boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//               padding: '24px',
//               marginBottom: '32px'
//             }}>
//               <h2 style={{ 
//                 fontSize: '20px', 
//                 fontWeight: 'bold',
//                 color: '#096B68',
//                 marginBottom: '16px'
//               }}>
//                 OPC UA Node Structure
//               </h2>
//               <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '12px' }}>
//                 (Drag parameters to Data Access View)
//               </p>
//               <div style={{ 
//                 border: '1px solid #d1e9e6',
//                 borderRadius: '6px',
//                 padding: '12px',
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 backgroundColor: '#ffffff'
//               }}>
//                 {renderNodeTree(nodeTree)}
//               </div>
//             </div>
//           )}

//           {/* Empty State */}
//           {machineCards.length === 0 && (
//             <div style={{
//               backgroundColor: 'white',
//               borderRadius: '8px',
//               boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//               padding: '48px',
//               textAlign: 'center'
//             }}>
//               <Server size={64} color="#90D1CA" style={{ margin: '0 auto 16px' }} />
//               <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#096B68', marginBottom: '8px' }}>
//                 No Machines Added
//               </h3>
//               <p style={{ color: '#6b7280', marginBottom: '24px' }}>
//                 Click "Add Machine" to connect to an OPC UA server
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Right Side - Data Access View */}
//         <div style={{ 
//           width: '45%',
//           backgroundColor: 'white',
//           borderLeft: '1px solid #d1e9e6',
//           display: 'flex',
//           flexDirection: 'column',
//           overflow: 'hidden'
//         }}>
//           <div style={{
//             padding: '24px',
//             borderBottom: '1px solid #d1e9e6',
//             flexShrink: 0
//           }}>
//             <h2 style={{ 
//               fontSize: '18px', 
//               fontWeight: 'bold',
//               color: '#096B68',
//               margin: '0 0 4px 0'
//             }}>
//               Data Access View
//             </h2>
//             <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>
//               Drop parameters here to monitor {connectionId && `(Connection ID: ${connectionId})`}
//             </p>
//           </div>

//           {/* Data Access Table */}
//           <div style={{
//             flex: 1,
//             overflowY: 'auto',
//             overflowX: 'hidden',
//             display: 'flex',
//             flexDirection: 'column'
//           }}>
//             {dataAccessItems.length === 0 ? (
//               <div 
//                 onDragOver={handleDragOver}
//                 onDrop={handleDrop}
//                 style={{
//                   flex: 1,
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   padding: '24px',
//                   textAlign: 'center',
//                   backgroundColor: '#f0f9f8',
//                   border: '2px dashed #90D1CA',
//                   borderRadius: '6px',
//                   margin: '12px'
//                 }}
//               >
//                 <div>
//                   <p style={{ color: '#6b7280', marginBottom: '8px' }}>
//                     {connectionId ? 'Drag and drop parameters from the node tree to monitor them' : 'Connect to a machine first to monitor parameters'}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <div 
//                 onDragOver={handleDragOver}
//                 onDrop={handleDrop}
//                 style={{
//                   flex: 1,
//                   padding: '12px',
//                   overflowX: 'auto'
//                 }}
//               >
//                 <table style={{
//                   width: '100%',
//                   borderCollapse: 'collapse',
//                   fontSize: '11px',
//                   minWidth: '800px'
//                 }}>
//                   <thead>
//                     <tr style={{ backgroundColor: '#f0f9f8', borderBottom: '2px solid #d1e9e6', position: 'sticky', top: 0, zIndex: 10 }}>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '30px' }}>
//                         #
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '100px' }}>
//                         Display Name
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '120px' }}>
//                         Node ID
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '150px' }}>
//                         Value
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '80px' }}>
//                         DataType
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '100px' }}>
//                         Timestamp
//                       </th>
//                       <th style={{ padding: '12px 8px', textAlign: 'center', color: '#096B68', fontWeight: '600', minWidth: '50px' }}>
//                         Action
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {dataAccessItems.map((item, index) => (
//                       <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb' }}>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#096B68', fontWeight: '500' }}>
//                           {index + 1}
//                         </td>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#374151', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
//                           {item.displayName}
//                         </td>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#374151', fontFamily: 'monospace', fontSize: '10px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
//                           {item.nodeId}
//                         </td>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#129990', fontWeight: '500', overflow: 'hidden', textOverflow: 'ellipsis', maxHeight: '40px', overflowWrap: 'break-word' }}>
//                           {item.value}
//                         </td>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#374151', fontSize: '10px', whiteSpace: 'nowrap' }}>
//                           {item.datatype}
//                         </td>
//                         <td style={{ padding: '10px 8px', borderRight: '1px solid #e5e7eb', color: '#6b7280', fontSize: '10px', whiteSpace: 'nowrap' }}>
//                           {item.timestamp}
//                         </td>
//                         <td style={{ padding: '10px 8px', textAlign: 'center' }}>
//                           <button
//                             onClick={() => removeDataAccessItem(item.id)}
//                             style={{
//                               background: 'none',
//                               border: 'none',
//                               cursor: 'pointer',
//                               padding: '4px',
//                               display: 'flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               color: '#ef4444',
//                               minWidth: '30px'
//                             }}
//                             title="Remove"
//                           >
//                             <Trash2 size={14} />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OPCUADashboard;


// import React, { useState, useEffect, useRef } from 'react';
// import { Server, Settings, Plus, X, Folder, FolderOpen, ChevronRight, ChevronDown, Circle, Trash2 } from 'lucide-react';

// const OPCUADashboard = () => {
//   const [showAddMachinePopup, setShowAddMachinePopup] = useState(false);
//   const [machineCards, setMachineCards] = useState([]);
//   const [nodeTree, setNodeTree] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
//   const [dataAccessItems, setDataAccessItems] = useState([]);
//   const [draggedNode, setDraggedNode] = useState(null);
//   const [connectionId, setConnectionId] = useState(null);
//   const [parameterTable, setParameterTable] = useState({
//     statter: null,
//     tolling: null,
//     wirespool: null,
//     winding: null
//   });
//   const wsRef = useRef(null);
//   const wsStateRef = useRef(0);
//   const messageQueueRef = useRef([]);
  
//   const [formData, setFormData] = useState({
//     machine_name: '',
//     ip: '',
//     port: ''
//   });

//   // WebSocket connection for streaming live node data
//   useEffect(() => {
//     if (!connectionId || (dataAccessItems.length === 0 && !Object.values(parameterTable).some(v => v !== null))) return;

//     const connectWebSocket = () => {
//       try {
//         wsRef.current = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes/`);

//         wsRef.current.onopen = () => {
//           wsStateRef.current = 1;
//           console.log('WebSocket connected');
          
//           setTimeout(() => {
//             const nodesToMonitor = [
//               ...dataAccessItems.map(item => ({
//                 node_id: item.nodeId,
//                 display_name: item.displayName
//               })),
//               ...Object.entries(parameterTable)
//                 .filter(([_, v]) => v !== null)
//                 .map(([key, value]) => ({
//                   node_id: value.nodeId,
//                   display_name: value.displayName
//                 }))
//             ];

//             if (nodesToMonitor.length > 0) {
//               const payload = {
//                 connection_id: connectionId,
//                 nodes: nodesToMonitor,
//                 interval: 1  // Read interval in seconds
//               };
//               sendWebSocketMessage(payload);
//             }
//           }, 100);
//         };

//         wsRef.current.onmessage = (event) => {
//           try {
//             const response = JSON.parse(event.data);
            
//             // Handle connection confirmation
//             if (response.status === 'connected') {
//               console.log('Connected to:', response.endpoint);
//               return;
//             }

//             // Handle errors and warnings
//             if (response.status === 'error') {
//               console.error('WebSocket error:', response.message);
//               return;
//             }

//             if (response.warning) {
//               console.warn('WebSocket warning:', response.warning);
//               return;
//             }

//             // Handle data updates
//             if (response.status === 'success' && response.data && Array.isArray(response.data)) {
//               // Update data access items
//               setDataAccessItems(prevItems =>
//                 prevItems.map(item => {
//                   const liveData = response.data.find(d => d.node_id === item.nodeId);
//                   if (liveData && !liveData.error) {
//                     return {
//                       ...item,
//                       value: liveData.value,
//                       datatype: liveData.datatype || item.datatype,
//                       timestamp: new Date().toLocaleTimeString(),
//                       statusCode: liveData.status || 'Good'
//                     };
//                   }
//                   return item;
//                 })
//               );

//               // Update parameter table
//               setParameterTable(prev => {
//                 const updated = { ...prev };
//                 Object.keys(updated).forEach(key => {
//                   if (updated[key]) {
//                     const liveData = response.data.find(d => d.node_id === updated[key].nodeId);
//                     if (liveData && !liveData.error) {
//                       updated[key] = {
//                         ...updated[key],
//                         value: liveData.value,
//                         datatype: liveData.datatype || updated[key].datatype,
//                         timestamp: new Date().toLocaleTimeString(),
//                         statusCode: liveData.status || 'Good'
//                       };
//                     }
//                   }
//                 });
//                 return updated;
//               });
//             }
//           } catch (error) {
//             console.error('Error parsing WebSocket message:', error);
//           }
//         };

//         wsRef.current.onerror = (error) => {
//           console.error('WebSocket error:', error);
//         };

//         wsRef.current.onclose = () => {
//           wsStateRef.current = 3;
//           console.log('WebSocket disconnected');
//           setTimeout(connectWebSocket, 3000);
//         };
//       } catch (error) {
//         console.error('Error connecting to WebSocket:', error);
//       }
//     };

//     connectWebSocket();

//     return () => {
//       if (wsRef.current && wsStateRef.current !== 3) {
//         wsRef.current.close();
//       }
//     };
//   }, [connectionId, dataAccessItems, parameterTable]);

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleAddMachine = async () => {
//     if (!formData.machine_name || !formData.ip || !formData.port) {
//       alert('Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/check_server/${formData.machine_name}/${formData.ip}/${formData.port}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         const newCard = {
//           id: data.id,  // Use the returned connection ID from backend
//           name: data.machine_name,
//           endpoint: `opc.tcp://${data.ip_address}:${data.port}`,
//           status: 'Disconnected',
//           connectionId: data.id  // ✅ Store connection ID for later use
//         };
//         const updatedCards = [...machineCards, newCard];
//         setMachineCards(updatedCards);
        
//         setShowAddMachinePopup(false);
//         setFormData({ machine_name: '', ip: '', port: '' });
//         alert(`Machine added successfully! Connection ID: ${data.id}`);
//       } else {
//         alert('Failed to add machine: ' + (data.message || 'Unknown error'));
//       }
//     } catch (error) {
//       console.error('Error adding machine:', error);
//       alert('Error connecting to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConnect = async (card) => {
//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/browse_server_nodes/${card.connectionId}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         const updatedCards = machineCards.map(c => 
//           c.id === card.id ? { ...c, status: 'Connected' } : c
//         );
//         setMachineCards(updatedCards);
//         setNodeTree(data.node_structure);
//         setConnectionId(card.connectionId);
//         alert('Connected successfully! Nodes loaded.');
//       } else {
//         alert('Failed to browse nodes: ' + data.message);
//       }
//     } catch (error) {
//       console.error('Error connecting:', error);
//       alert('Error browsing nodes');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleNode = (nodeId) => {
//     const newExpanded = new Set(expandedNodes);
//     if (newExpanded.has(nodeId)) {
//       newExpanded.delete(nodeId);
//     } else {
//       newExpanded.add(nodeId);
//     }
//     setExpandedNodes(newExpanded);
//   };

//   const handleDragStart = (e, node) => {
//     if (node.children && node.children.length > 0) {
//       e.preventDefault();
//       return;
//     }
//     setDraggedNode(node);
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//   };

//   const formatNodeId = (nodeIdStr) => {
//     try {
//       const identifierMatch = nodeIdStr.match(/Identifier=(\d+)/);
//       const namespaceMatch = nodeIdStr.match(/NamespaceIndex=(\d+)/);
      
//       if (identifierMatch && namespaceMatch) {
//         const identifier = identifierMatch[1];
//         const namespace = namespaceMatch[1];
//         return `ns=${namespace};i=${identifier}`;
//       }
//       return nodeIdStr;
//     } catch (error) {
//       console.error('Error formatting node ID:', error);
//       return nodeIdStr;
//     }
//   };

//   const sendWebSocketMessage = (payload) => {
//     if (wsRef.current && wsStateRef.current === 1) {
//       try {
//         wsRef.current.send(JSON.stringify(payload));
//         console.log('Message sent:', payload);
//       } catch (error) {
//         console.error('Error sending message:', error);
//         messageQueueRef.current.push(payload);
//       }
//     } else {
//       messageQueueRef.current.push(payload);
//       console.log('Message queued, WebSocket not ready');
//     }
//   };

//   const handleDrop = (e, dropTarget = null) => {
//     e.preventDefault();
//     if (draggedNode && connectionId) {
//       const formattedNodeId = formatNodeId(draggedNode.node_id);
      
//       // If it's a parameter table column drop
//       if (dropTarget) {
//         const newItem = {
//           id: Date.now(),
//           displayName: draggedNode.display_name,
//           nodeId: formattedNodeId,
//           value: 'Loading...',
//           datatype: draggedNode.data_type || 'Unknown',
//           timestamp: new Date().toLocaleTimeString(),
//           statusCode: 'Good'
//         };
//         setParameterTable(prev => ({
//           ...prev,
//           [dropTarget]: newItem
//         }));
//         setDraggedNode(null);
//         return;
//       }

//       // Original data access items drop
//       const exists = dataAccessItems.some(item => item.nodeId === formattedNodeId);
//       if (exists) {
//         alert('This parameter is already being monitored');
//         setDraggedNode(null);
//         return;
//       }

//       const newItem = {
//         id: Date.now(),
//         displayName: draggedNode.display_name,
//         nodeId: formattedNodeId,
//         value: 'Loading...',
//         datatype: draggedNode.data_type || 'Unknown',
//         timestamp: new Date().toLocaleTimeString(),
//         statusCode: 'Good'
//       };
//       setDataAccessItems([...dataAccessItems, newItem]);
//       setDraggedNode(null);
//     }
//   };

//   const removeDataAccessItem = (id) => {
//     setDataAccessItems(dataAccessItems.filter(item => item.id !== id));
//   };

//   const removeParameterTableItem = (column) => {
//     setParameterTable(prev => ({
//       ...prev,
//       [column]: null
//     }));
//   };

//   const renderNodeTree = (node, level = 0) => {
//     if (!node) return null;
    
//     const hasChildren = node.children && node.children.length > 0;
//     const isExpanded = expandedNodes.has(node.node_id);
//     const isDraggable = !hasChildren;
//     const paddingLeft = level * 20;

//     return (
//       <div key={node.node_id}>
//         <div
//           draggable={isDraggable}
//           onDragStart={(e) => handleDragStart(e, node)}
//           onClick={() => hasChildren && toggleNode(node.node_id)}
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             padding: '6px 8px',
//             paddingLeft: `${paddingLeft + 8}px`,
//             cursor: hasChildren ? 'pointer' : isDraggable ? 'grab' : 'default',
//             backgroundColor: 'transparent',
//             transition: 'background-color 0.2s',
//             userSelect: 'none',
//             opacity: draggedNode?.node_id === node.node_id ? 0.5 : 1
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f9f8'}
//           onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//         >
//           {hasChildren ? (
//             <>
//               {isExpanded ? (
//                 <ChevronDown size={16} color="#096B68" style={{ marginRight: '4px', flexShrink: 0 }} />
//               ) : (
//                 <ChevronRight size={16} color="#096B68" style={{ marginRight: '4px', flexShrink: 0 }} />
//               )}
//               {isExpanded ? (
//                 <FolderOpen size={16} color="#F4C430" style={{ marginRight: '8px', flexShrink: 0 }} />
//               ) : (
//                 <Folder size={16} color="#F4C430" style={{ marginRight: '8px', flexShrink: 0 }} />
//               )}
//             </>
//           ) : (
//             <>
//               <div style={{ width: '16px', marginRight: '4px', flexShrink: 0 }} />
//               <Circle size={12} color="#129990" fill="#129990" style={{ marginRight: '8px', flexShrink: 0 }} />
//             </>
//           )}
//           <span style={{ 
//             fontSize: '13px', 
//             color: '#096B68',
//             whiteSpace: 'nowrap',
//             overflow: 'hidden',
//             textOverflow: 'ellipsis'
//           }}>
//             {node.display_name}
//           </span>
//         </div>
        
//         {hasChildren && isExpanded && (
//           <div>
//             {node.children.map(child => renderNodeTree(child, level + 1))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   const ParameterTableCell = ({ column, item }) => (
//     <div
//       onDragOver={handleDragOver}
//       onDrop={(e) => handleDrop(e, column)}
//       style={{
//         flex: 1,
//         padding: '12px',
//         border: '2px dashed #90D1CA',
//         borderRadius: '6px',
//         backgroundColor: item ? '#ffffff' : '#f9fafb',
//         minHeight: '80px',
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         cursor: 'pointer',
//         transition: 'all 0.2s'
//       }}
//       onMouseEnter={(e) => {
//         if (!item) e.currentTarget.style.borderColor = '#129990';
//       }}
//       onMouseLeave={(e) => {
//         if (!item) e.currentTarget.style.borderColor = '#90D1CA';
//       }}
//     >
//       {item ? (
//         <div>
//           <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '4px' }}>
//             {item.displayName}
//           </div>
//           <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#129990', marginBottom: '4px' }}>
//             {item.value}
//           </div>
//           <div style={{ fontSize: '9px', color: '#6b7280', marginBottom: '8px' }}>
//             {item.timestamp}
//           </div>
//           <button
//             onClick={() => removeParameterTableItem(column)}
//             style={{
//               background: 'none',
//               border: 'none',
//               cursor: 'pointer',
//               color: '#ef4444',
//               fontSize: '12px',
//               padding: '0'
//             }}
//           >
//             Remove
//           </button>
//         </div>
//       ) : (
//         <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: '12px' }}>
//           Drop parameter here
//         </div>
//       )}
//     </div>
//   );

//   return (
//     <div style={{ 
//       height: '100vh', 
//       overflow: 'hidden',
//       backgroundColor: '#f0f9f8',
//       display: 'flex',
//       flexDirection: 'column'
//     }}>
//       {/* Header */}
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center',
//         padding: '20px 32px',
//         backgroundColor: '#f0f9f8',
//         borderBottom: '1px solid #d1e9e6',
//         flexShrink: 0
//       }}>
//         <h1 style={{ 
//           fontSize: '28px', 
//           fontWeight: 'bold',
//           color: '#096B68',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '12px'
//         }}>
//           <Server size={32} />
//           OPC UA Client Dashboard
//         </h1>
//         <div style={{ display: 'flex', gap: '12px' }}>
//           <button 
//             onClick={() => setShowAddMachinePopup(true)}
//             style={{
//               backgroundColor: '#90D1CA',
//               color: '#096B68',
//               padding: '10px 20px',
//               borderRadius: '6px',
//               border: 'none',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontWeight: '500'
//             }}
//           >
//             <Plus size={18} />
//             Add Machine
//           </button>
//           <button style={{
//             backgroundColor: '#129990',
//             color: 'white',
//             padding: '10px 20px',
//             borderRadius: '6px',
//             border: 'none',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px',
//             fontWeight: '500'
//           }}>
//             <Settings size={18} />
//             Settings
//           </button>
//         </div>
//       </div>

//       {/* Add Machine Popup */}
//       {showAddMachinePopup && (
//         <div style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           zIndex: 1000
//         }}>
//           <div style={{
//             backgroundColor: 'white',
//             borderRadius: '8px',
//             padding: '32px',
//             width: '500px',
//             maxWidth: '90%',
//             boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
//           }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
//               <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#096B68' }}>Add New Machine</h2>
//               <button 
//                 onClick={() => setShowAddMachinePopup(false)}
//                 style={{ background: 'none', border: 'none', cursor: 'pointer' }}
//               >
//                 <X size={24} color="#6b7280" />
//               </button>
//             </div>

//             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Machine Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="machine_name"
//                   value={formData.machine_name}
//                   onChange={handleInputChange}
//                   placeholder="e.g., Mazak"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   IP Address *
//                 </label>
//                 <input
//                   type="text"
//                   name="ip"
//                   value={formData.ip}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 172.18.100.214"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Port *
//                 </label>
//                 <input
//                   type="number"
//                   name="port"
//                   value={formData.port}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 4850"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
//                 <button
//                   onClick={() => setShowAddMachinePopup(false)}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     backgroundColor: 'white',
//                     color: '#096B68',
//                     fontWeight: '500',
//                     cursor: 'pointer'
//                   }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleAddMachine}
//                   disabled={loading}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: 'none',
//                     backgroundColor: loading ? '#90D1CA' : '#129990',
//                     color: 'white',
//                     fontWeight: '500',
//                     cursor: loading ? 'not-allowed' : 'pointer'
//                   }}
//                 >
//                   {loading ? 'Adding...' : 'OK'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Content Area */}
//       <div style={{ 
//         flex: 1,
//         display: 'flex',
//         overflow: 'hidden',
//         gap: 0
//       }}>
//         {/* Left Side - Machines and Node Tree */}
//         <div style={{ 
//           flex: 1,
//           overflowY: 'auto',
//           overflowX: 'hidden',
//           padding: '24px 32px',
//           backgroundColor: '#f0f9f8'
//         }}>
//           {/* Machine Cards */}
//           {machineCards.length > 0 && (
//             <div style={{ marginBottom: '24px' }}>
//               <h2 style={{ 
//                 fontSize: '18px', 
//                 fontWeight: 'bold', 
//                 marginBottom: '12px',
//                 color: '#096B68'
//               }}>
//                 Machines
//               </h2>
//               <div style={{ 
//                 display: 'grid', 
//                 gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
//                 gap: '16px'
//               }}>
//                 {machineCards.map(card => (
//                   <div key={card.id} style={{ 
//                     backgroundColor: 'white', 
//                     borderRadius: '8px', 
//                     boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//                     padding: '16px',
//                     borderLeft: `4px solid ${card.status === 'Connected' ? '#129990' : '#90D1CA'}`
//                   }}>
//                     <h3 style={{ 
//                       fontSize: '16px', 
//                       fontWeight: '600',
//                       color: '#096B68',
//                       marginBottom: '6px'
//                     }}>
//                       {card.name}
//                     </h3>
//                     <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '10px', fontFamily: 'monospace' }}>
//                       {card.endpoint}
//                     </p>
//                     <p style={{ fontSize: '14px', fontWeight: 'bold', color: card.status === 'Connected' ? '#129990' : '#90D1CA', marginBottom: '10px' }}>
//                       {card.status}
//                     </p>
//                     <button 
//                       onClick={() => handleConnect(card)}
//                       disabled={card.status === 'Connected' || loading}
//                       style={{
//                         width: '100%',
//                         backgroundColor: card.status === 'Connected' ? '#6b7280' : '#129990',
//                         color: 'white',
//                         padding: '8px 12px',
//                         borderRadius: '6px',
//                         border: 'none',
//                         cursor: card.status === 'Connected' || loading ? 'not-allowed' : 'pointer',
//                         fontWeight: '500',
//                         fontSize: '13px',
//                         opacity: card.status === 'Connected' || loading ? 0.6 : 1
//                       }}
//                     >
//                       {loading ? 'Connecting...' : card.status === 'Connected' ? 'Connected' : 'Connect'}
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Node Tree */}
//           {nodeTree && (
//             <div style={{ 
//               backgroundColor: 'white', 
//               borderRadius: '8px',
//               boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//               padding: '16px',
//               marginBottom: '24px'
//             }}>
//               <h2 style={{ 
//                 fontSize: '18px', 
//                 fontWeight: 'bold',
//                 color: '#096B68',
//                 marginBottom: '8px'
//               }}>
//                 OPC UA Node Structure
//               </h2>
//               <p style={{ fontSize: '11px', color: '#6b7280', marginBottom: '10px' }}>
//                 (Drag parameters to tables)
//               </p>
//               <div style={{ 
//                 border: '1px solid #d1e9e6',
//                 borderRadius: '6px',
//                 padding: '10px',
//                 maxHeight: '300px',
//                 overflowY: 'auto',
//                 backgroundColor: '#ffffff'
//               }}>
//                 {renderNodeTree(nodeTree)}
//               </div>
//             </div>
//           )}

//           {/* Empty State */}
//           {machineCards.length === 0 && (
//             <div style={{
//               backgroundColor: 'white',
//               borderRadius: '8px',
//               boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//               padding: '40px 24px',
//               textAlign: 'center'
//             }}>
//               <Server size={56} color="#90D1CA" style={{ margin: '0 auto 12px' }} />
//               <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#096B68', marginBottom: '6px' }}>
//                 No Machines Added
//               </h3>
//               <p style={{ color: '#6b7280' }}>
//                 Click "Add Machine" to connect to an OPC UA server
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Right Side - Data Access & Parameter View */}
//         <div style={{ 
//           width: '50%',
//           backgroundColor: 'white',
//           borderLeft: '1px solid #d1e9e6',
//           display: 'flex',
//           flexDirection: 'column',
//           overflow: 'hidden'
//         }}>
//           {/* Parameter Table Header */}
//           <div style={{
//             padding: '16px',
//             borderBottom: '1px solid #d1e9e6',
//             flexShrink: 0
//           }}>
//             <h2 style={{ 
//               fontSize: '16px', 
//               fontWeight: 'bold',
//               color: '#096B68',
//               margin: '0 0 8px 0'
//             }}>
//               Parameter Monitor
//             </h2>
//             <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>
//               {connectionId ? `Connection ID: ${connectionId}` : 'Connect to a machine first'}
//             </p>
//           </div>

//           {/* Parameter Table */}
//           <div style={{
//             padding: '16px',
//             borderBottom: '1px solid #d1e9e6',
//             flexShrink: 0
//           }}>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
//               <ParameterTableCell column="statter" item={parameterTable.statter} />
//               <ParameterTableCell column="tolling" item={parameterTable.tolling} />
//               <ParameterTableCell column="wirespool" item={parameterTable.wirespool} />
//               <ParameterTableCell column="winding" item={parameterTable.winding} />
//             </div>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginTop: '8px', fontSize: '11px', color: '#6b7280', textAlign: 'center' }}>
//               <div>Statter</div>
//               <div>Tolling</div>
//               <div>Wirespool</div>
//               <div>Winding</div>
//             </div>
//           </div>

//           {/* Data Access View Header */}
//           <div style={{
//             padding: '16px',
//             borderBottom: '1px solid #d1e9e6',
//             flexShrink: 0
//           }}>
//             <h2 style={{ 
//               fontSize: '16px', 
//               fontWeight: 'bold',
//               color: '#096B68',
//               margin: '0'
//             }}>
//               Data Access View
//             </h2>
//           </div>

//           {/* Data Access Table */}
//           <div style={{
//             flex: 1,
//             overflowY: 'auto',
//             overflowX: 'hidden',
//             display: 'flex',
//             flexDirection: 'column'
//           }}>
//             {dataAccessItems.length === 0 ? (
//               <div 
//                 onDragOver={handleDragOver}
//                 onDrop={(e) => handleDrop(e)}
//                 style={{
//                   flex: 1,
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   padding: '16px',
//                   textAlign: 'center',
//                   backgroundColor: '#f9fafb',
//                   border: '2px dashed #d1e9e6',
//                   margin: '8px'
//                 }}
//               >
//                 <div>
//                   <p style={{ color: '#9ca3af', fontSize: '13px', margin: 0 }}>
//                     {connectionId ? 'Drag parameters to monitor them' : 'Connect to a machine first'}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <div 
//                 onDragOver={handleDragOver}
//                 onDrop={(e) => handleDrop(e)}
//                 style={{
//                   flex: 1,
//                   padding: '8px',
//                   overflowX: 'auto'
//                 }}
//               >
//                 <table style={{
//                   width: '100%',
//                   borderCollapse: 'collapse',
//                   fontSize: '11px',
//                   minWidth: '700px'
//                 }}>
//                   <thead>
//                     <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #d1e9e6', position: 'sticky', top: 0, zIndex: 10 }}>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '25px' }}>
//                         #
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '80px' }}>
//                         Display Name
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '100px' }}>
//                         Node ID
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '100px' }}>
//                         Value
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '70px' }}>
//                         DataType
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '80px' }}>
//                         Timestamp
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'center', color: '#096B68', fontWeight: '600', minWidth: '40px' }}>
//                         Action
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {dataAccessItems.map((item, index) => (
//                       <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb' }}>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#096B68', fontWeight: '500' }}>
//                           {index + 1}
//                         </td>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#374151', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '10px' }}>
//                           {item.displayName}
//                         </td>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#374151', fontFamily: 'monospace', fontSize: '9px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
//                           {item.nodeId}
//                         </td>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#129990', fontWeight: '500', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '10px' }}>
//                           {item.value}
//                         </td>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#374151', fontSize: '9px', whiteSpace: 'nowrap' }}>
//                           {item.datatype}
//                         </td>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#6b7280', fontSize: '9px', whiteSpace: 'nowrap' }}>
//                           {item.timestamp}
//                         </td>
//                         <td style={{ padding: '8px 6px', textAlign: 'center' }}>
//                           <button
//                             onClick={() => removeDataAccessItem(item.id)}
//                             style={{
//                               background: 'none',
//                               border: 'none',
//                               cursor: 'pointer',
//                               padding: '2px',
//                               display: 'flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               color: '#ef4444',
//                               minWidth: '24px'
//                             }}
//                             title="Remove"
//                           >
//                             <Trash2 size={12} />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OPCUADashboard;




//'''''correct working  code ''''''''''''//

// import React, { useState, useEffect, useRef } from 'react';
// import { Server, Settings, Plus, X, Folder, FolderOpen, ChevronRight, ChevronDown, Circle, Trash2 } from 'lucide-react';
// import MachineStandards from './MachineStandards';

// const OPCUADashboard = () => {
//   const [showAddMachinePopup, setShowAddMachinePopup] = useState(false);
//   const [machineCards, setMachineCards] = useState([]);
//   const [nodeTree, setNodeTree] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
//   const [dataAccessItems, setDataAccessItems] = useState([]);
//   const [draggedNode, setDraggedNode] = useState(null);
//   const [connectionId, setConnectionId] = useState(null);
//   const [showMachineStandards, setShowMachineStandards] = useState(false);
//   const [selectedConnectionId, setSelectedConnectionId] = useState(null);
//   const [parameterTable, setParameterTable] = useState({
//     statter: null,
//     tolling: null,
//     wirespool: null,
//     winding: null
//   });
//   const wsRef = useRef(null);
//   const wsStateRef = useRef(0);
//   const messageQueueRef = useRef([]);
  
//   const [formData, setFormData] = useState({
//     machine_name: '',
//     ip: '',
//     port: ''
//   });

//   // ✅ Load machines from GET endpoint on mount
//   useEffect(() => {
//     loadMachinesFromDatabase();
//   }, []);

//   const loadMachinesFromDatabase = async () => {
//     try {
//       setLoading(true);
//       console.log('📡 Fetching machines from GET endpoint...');
      
//       const response = await fetch('http://localhost:9679/opcua-connections', {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         credentials: 'include'
//       });

//       console.log('📊 Response Status:', response.status);
//       console.log('📊 Response OK:', response.ok);

//       const data = await response.json();
//       console.log('📦 Full Response Data:', data);
//       console.log('📦 Response data type:', typeof data);
//       console.log('📦 Response data.data:', data.data);
//       console.log('📦 Is data.data array?', Array.isArray(data.data));

//       // ✅ Handle different response formats
//       let connections = [];
      
//       if (data.status === 'success' && data.data && Array.isArray(data.data)) {
//         connections = data.data;
//       } else if (Array.isArray(data)) {
//         // If response is directly an array
//         connections = data;
//       } else if (data.data && Array.isArray(data.data)) {
//         connections = data.data;
//       } else {
//         console.warn('⚠️ Unexpected response format:', data);
//         setLoading(false);
//         return;
//       }

//       console.log('✅ Connections found:', connections.length);

//       if (connections.length > 0) {
//         // ✅ Map API response to card format
//         const cards = connections.map(conn => {
//           console.log('🔄 Processing connection:', conn);
//           return {
//             id: conn.id,
//             name: conn.machine_name,
//             endpoint: conn.endpoint_url,
//             status: conn.status || 'Disconnected',
//             connectionId: conn.id,
//             ip_address: conn.ip_address,
//             port: conn.port
//           };
//         });

//         console.log('✅ Cards created:', cards);
//         setMachineCards(cards);
//       } else {
//         console.log('ℹ️ No machines in database');
//         setMachineCards([]);
//       }
//     } catch (error) {
//       console.error('❌ Error loading machines:', error);
//       console.error('❌ Error message:', error.message);
//       setMachineCards([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // WebSocket connection for streaming live node data
//   useEffect(() => {
//     if (!connectionId || (dataAccessItems.length === 0 && !Object.values(parameterTable).some(v => v !== null))) return;

//     const connectWebSocket = () => {
//       try {
//         wsRef.current = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes/`);

//         wsRef.current.onopen = () => {
//           wsStateRef.current = 1;
//           console.log('WebSocket connected');
          
//           setTimeout(() => {
//             const nodesToMonitor = [
//               ...dataAccessItems.map(item => ({
//                 node_id: item.nodeId,
//                 display_name: item.displayName
//               })),
//               ...Object.entries(parameterTable)
//                 .filter(([_, v]) => v !== null)
//                 .map(([key, value]) => ({
//                   node_id: value.nodeId,
//                   display_name: value.displayName
//                 }))
//             ];

//             if (nodesToMonitor.length > 0) {
//               const payload = {
//                 connection_id: connectionId,
//                 nodes: nodesToMonitor,
//                 interval: 1
//               };
//               sendWebSocketMessage(payload);
//             }
//           }, 100);
//         };

//         wsRef.current.onmessage = (event) => {
//           try {
//             const response = JSON.parse(event.data);
            
//             if (response.status === 'connected') {
//               console.log('Connected to:', response.endpoint);
//               return;
//             }

//             if (response.status === 'error') {
//               console.error('WebSocket error:', response.message);
//               return;
//             }

//             if (response.warning) {
//               console.warn('WebSocket warning:', response.warning);
//               return;
//             }

//             if (response.status === 'success' && response.data && Array.isArray(response.data)) {
//               setDataAccessItems(prevItems =>
//                 prevItems.map(item => {
//                   const liveData = response.data.find(d => d.node_id === item.nodeId);
//                   if (liveData && !liveData.error) {
//                     return {
//                       ...item,
//                       value: liveData.value,
//                       datatype: liveData.datatype || item.datatype,
//                       timestamp: new Date().toLocaleTimeString(),
//                       statusCode: liveData.status || 'Good'
//                     };
//                   }
//                   return item;
//                 })
//               );

//               setParameterTable(prev => {
//                 const updated = { ...prev };
//                 Object.keys(updated).forEach(key => {
//                   if (updated[key]) {
//                     const liveData = response.data.find(d => d.node_id === updated[key].nodeId);
//                     if (liveData && !liveData.error) {
//                       updated[key] = {
//                         ...updated[key],
//                         value: liveData.value,
//                         datatype: liveData.datatype || updated[key].datatype,
//                         timestamp: new Date().toLocaleTimeString(),
//                         statusCode: liveData.status || 'Good'
//                       };
//                     }
//                   }
//                 });
//                 return updated;
//               });
//             }
//           } catch (error) {
//             console.error('Error parsing WebSocket message:', error);
//           }
//         };

//         wsRef.current.onerror = (error) => {
//           console.error('WebSocket error:', error);
//         };

//         wsRef.current.onclose = () => {
//           wsStateRef.current = 3;
//           console.log('WebSocket disconnected');
//           setTimeout(connectWebSocket, 3000);
//         };
//       } catch (error) {
//         console.error('Error connecting to WebSocket:', error);
//       }
//     };

//     connectWebSocket();

//     return () => {
//       if (wsRef.current && wsStateRef.current !== 3) {
//         wsRef.current.close();
//       }
//     };
//   }, [connectionId, dataAccessItems, parameterTable]);

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleAddMachine = async () => {
//     if (!formData.machine_name || !formData.ip || !formData.port) {
//       alert('Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/check_server/${formData.machine_name}/${formData.ip}/${formData.port}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         // ✅ Machine added successfully, reload machines from database
//         setShowAddMachinePopup(false);
//         setFormData({ machine_name: '', ip: '', port: '' });
//         alert(`Machine added successfully! Connection ID: ${data.id}`);
        
//         // ✅ Reload machines from GET endpoint
//         await loadMachinesFromDatabase();
//       } else {
//         alert('Failed to add machine: ' + (data.message || 'Unknown error'));
//       }
//     } catch (error) {
//       console.error('Error adding machine:', error);
//       alert('Error connecting to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConnect = async (card) => {
//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/browse_server_nodes/${card.connectionId}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         const updatedCards = machineCards.map(c => 
//           c.id === card.id ? { ...c, status: 'Connected' } : c
//         );
//         setMachineCards(updatedCards);
//         setNodeTree(data.node_structure);
//         setConnectionId(card.connectionId);
//         alert('Connected successfully! Nodes loaded.');
//       } else {
//         alert('Failed to browse nodes: ' + data.message);
//       }
//     } catch (error) {
//       console.error('Error connecting:', error);
//       alert('Error browsing nodes');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleMachineStandards = (connectionId) => {
//     setSelectedConnectionId(connectionId);
//     setShowMachineStandards(true);
//   };

//   const toggleNode = (nodeId) => {
//     const newExpanded = new Set(expandedNodes);
//     if (newExpanded.has(nodeId)) {
//       newExpanded.delete(nodeId);
//     } else {
//       newExpanded.add(nodeId);
//     }
//     setExpandedNodes(newExpanded);
//   };

//   const handleDragStart = (e, node) => {
//     if (node.children && node.children.length > 0) {
//       e.preventDefault();
//       return;
//     }
//     setDraggedNode(node);
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//   };

//   const formatNodeId = (nodeIdStr) => {
//     try {
//       const identifierMatch = nodeIdStr.match(/Identifier=(\d+)/);
//       const namespaceMatch = nodeIdStr.match(/NamespaceIndex=(\d+)/);
      
//       if (identifierMatch && namespaceMatch) {
//         const identifier = identifierMatch[1];
//         const namespace = namespaceMatch[1];
//         return `ns=${namespace};i=${identifier}`;
//       }
//       return nodeIdStr;
//     } catch (error) {
//       console.error('Error formatting node ID:', error);
//       return nodeIdStr;
//     }
//   };

//   const sendWebSocketMessage = (payload) => {
//     if (wsRef.current && wsStateRef.current === 1) {
//       try {
//         wsRef.current.send(JSON.stringify(payload));
//         console.log('Message sent:', payload);
//       } catch (error) {
//         console.error('Error sending message:', error);
//         messageQueueRef.current.push(payload);
//       }
//     } else {
//       messageQueueRef.current.push(payload);
//       console.log('Message queued, WebSocket not ready');
//     }
//   };

//   const handleDrop = (e, dropTarget = null) => {
//     e.preventDefault();
//     if (draggedNode && connectionId) {
//       const formattedNodeId = formatNodeId(draggedNode.node_id);
      
//       if (dropTarget) {
//         const newItem = {
//           id: Date.now(),
//           displayName: draggedNode.display_name,
//           nodeId: formattedNodeId,
//           value: 'Loading...',
//           datatype: draggedNode.data_type || 'Unknown',
//           timestamp: new Date().toLocaleTimeString(),
//           statusCode: 'Good'
//         };
//         setParameterTable(prev => ({
//           ...prev,
//           [dropTarget]: newItem
//         }));
//         setDraggedNode(null);
//         return;
//       }

//       const exists = dataAccessItems.some(item => item.nodeId === formattedNodeId);
//       if (exists) {
//         alert('This parameter is already being monitored');
//         setDraggedNode(null);
//         return;
//       }

//       const newItem = {
//         id: Date.now(),
//         displayName: draggedNode.display_name,
//         nodeId: formattedNodeId,
//         value: 'Loading...',
//         datatype: draggedNode.data_type || 'Unknown',
//         timestamp: new Date().toLocaleTimeString(),
//         statusCode: 'Good'
//       };
//       setDataAccessItems([...dataAccessItems, newItem]);
//       setDraggedNode(null);
//     }
//   };

//   const removeDataAccessItem = (id) => {
//     setDataAccessItems(dataAccessItems.filter(item => item.id !== id));
//   };

//   const removeParameterTableItem = (column) => {
//     setParameterTable(prev => ({
//       ...prev,
//       [column]: null
//     }));
//   };

//   const renderNodeTree = (node, level = 0) => {
//     if (!node) return null;
    
//     const hasChildren = node.children && node.children.length > 0;
//     const isExpanded = expandedNodes.has(node.node_id);
//     const isDraggable = !hasChildren;
//     const paddingLeft = level * 20;

//     return (
//       <div key={node.node_id}>
//         <div
//           draggable={isDraggable}
//           onDragStart={(e) => handleDragStart(e, node)}
//           onClick={() => hasChildren && toggleNode(node.node_id)}
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             padding: '6px 8px',
//             paddingLeft: `${paddingLeft + 8}px`,
//             cursor: hasChildren ? 'pointer' : isDraggable ? 'grab' : 'default',
//             backgroundColor: 'transparent',
//             transition: 'background-color 0.2s',
//             userSelect: 'none',
//             opacity: draggedNode?.node_id === node.node_id ? 0.5 : 1
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f9f8'}
//           onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//         >
//           {hasChildren ? (
//             <>
//               {isExpanded ? (
//                 <ChevronDown size={16} color="#096B68" style={{ marginRight: '4px', flexShrink: 0 }} />
//               ) : (
//                 <ChevronRight size={16} color="#096B68" style={{ marginRight: '4px', flexShrink: 0 }} />
//               )}
//               {isExpanded ? (
//                 <FolderOpen size={16} color="#F4C430" style={{ marginRight: '8px', flexShrink: 0 }} />
//               ) : (
//                 <Folder size={16} color="#F4C430" style={{ marginRight: '8px', flexShrink: 0 }} />
//               )}
//             </>
//           ) : (
//             <>
//               <div style={{ width: '16px', marginRight: '4px', flexShrink: 0 }} />
//               <Circle size={12} color="#129990" fill="#129990" style={{ marginRight: '8px', flexShrink: 0 }} />
//             </>
//           )}
//           <span style={{ 
//             fontSize: '13px', 
//             color: '#096B68',
//             whiteSpace: 'nowrap',
//             overflow: 'hidden',
//             textOverflow: 'ellipsis'
//           }}>
//             {node.display_name}
//           </span>
//         </div>
        
//         {hasChildren && isExpanded && (
//           <div>
//             {node.children.map(child => renderNodeTree(child, level + 1))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   const ParameterTableCell = ({ column, item }) => (
//     <div
//       onDragOver={handleDragOver}
//       onDrop={(e) => handleDrop(e, column)}
//       style={{
//         flex: 1,
//         padding: '12px',
//         border: '2px dashed #90D1CA',
//         borderRadius: '6px',
//         backgroundColor: item ? '#ffffff' : '#f9fafb',
//         minHeight: '80px',
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         cursor: 'pointer',
//         transition: 'all 0.2s'
//       }}
//       onMouseEnter={(e) => {
//         if (!item) e.currentTarget.style.borderColor = '#129990';
//       }}
//       onMouseLeave={(e) => {
//         if (!item) e.currentTarget.style.borderColor = '#90D1CA';
//       }}
//     >
//       {item ? (
//         <div>
//           <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '4px' }}>
//             {item.displayName}
//           </div>
//           <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#129990', marginBottom: '4px' }}>
//             {item.value}
//           </div>
//           <div style={{ fontSize: '9px', color: '#6b7280', marginBottom: '8px' }}>
//             {item.timestamp}
//           </div>
//           <button
//             onClick={() => removeParameterTableItem(column)}
//             style={{
//               background: 'none',
//               border: 'none',
//               cursor: 'pointer',
//               color: '#ef4444',
//               fontSize: '12px',
//               padding: '0'
//             }}
//           >
//             Remove
//           </button>
//         </div>
//       ) : (
//         <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: '12px' }}>
//           Drop parameter here
//         </div>
//       )}
//     </div>
//   );

//   // Show Machine Standards Modal if selected
//   if (showMachineStandards) {
//     return (
//       <MachineStandards 
//         connectionId={selectedConnectionId}
//         onBack={() => setShowMachineStandards(false)}
//       />
//     );
//   }

//   if (loading && machineCards.length === 0) {
//     return (
//       <div style={{
//         height: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: '#f0f9f8'
//       }}>
//         <div style={{ color: '#6b7280', fontSize: '16px' }}>Loading machines...</div>
//       </div>
//     );
//   }

//   return (
//     <div style={{ 
//       height: '100vh', 
//       overflow: 'hidden',
//       backgroundColor: '#f0f9f8',
//       display: 'flex',
//       flexDirection: 'column'
//     }}>
//       {/* Header */}
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center',
//         padding: '20px 32px',
//         backgroundColor: '#f0f9f8',
//         borderBottom: '1px solid #d1e9e6',
//         flexShrink: 0
//       }}>
//         <h1 style={{ 
//           fontSize: '28px', 
//           fontWeight: 'bold',
//           color: '#096B68',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '12px'
//         }}>
//           <Server size={32} />
//           OPC UA Client Dashboard
//         </h1>
//         <div style={{ display: 'flex', gap: '12px' }}>
//           <button 
//             onClick={() => {
//               if (machineCards.length > 0) {
//                 handleMachineStandards(machineCards[0].connectionId);
//               } else {
//                 alert('Please add a machine first');
//               }
//             }}
//             disabled={machineCards.length === 0}
//             style={{
//               backgroundColor: machineCards.length === 0 ? '#ccc' : '#F4C430',
//               color: '#096B68',
//               padding: '10px 20px',
//               borderRadius: '6px',
//               border: 'none',
//               cursor: machineCards.length === 0 ? 'not-allowed' : 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontWeight: '500'
//             }}
//           >
//             Machine Standards
//           </button>
//           <button 
//             onClick={() => setShowAddMachinePopup(true)}
//             style={{
//               backgroundColor: '#90D1CA',
//               color: '#096B68',
//               padding: '10px 20px',
//               borderRadius: '6px',
//               border: 'none',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontWeight: '500'
//             }}
//           >
//             <Plus size={18} />
//             Add Machine
//           </button>
//           <button style={{
//             backgroundColor: '#129990',
//             color: 'white',
//             padding: '10px 20px',
//             borderRadius: '6px',
//             border: 'none',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px',
//             fontWeight: '500'
//           }}>
//             <Settings size={18} />
//             Settings
//           </button>
//         </div>
//       </div>

//       {/* Add Machine Popup */}
//       {showAddMachinePopup && (
//         <div style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           zIndex: 1000
//         }}>
//           <div style={{
//             backgroundColor: 'white',
//             borderRadius: '8px',
//             padding: '32px',
//             width: '500px',
//             maxWidth: '90%',
//             boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
//           }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
//               <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#096B68' }}>Add New Machine</h2>
//               <button 
//                 onClick={() => setShowAddMachinePopup(false)}
//                 style={{ background: 'none', border: 'none', cursor: 'pointer' }}
//               >
//                 <X size={24} color="#6b7280" />
//               </button>
//             </div>

//             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Machine Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="machine_name"
//                   value={formData.machine_name}
//                   onChange={handleInputChange}
//                   placeholder="e.g., Mazak"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   IP Address *
//                 </label>
//                 <input
//                   type="text"
//                   name="ip"
//                   value={formData.ip}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 172.18.100.214"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Port *
//                 </label>
//                 <input
//                   type="number"
//                   name="port"
//                   value={formData.port}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 4850"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
//                 <button
//                   onClick={() => setShowAddMachinePopup(false)}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     backgroundColor: 'white',
//                     color: '#096B68',
//                     fontWeight: '500',
//                     cursor: 'pointer'
//                   }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleAddMachine}
//                   disabled={loading}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: 'none',
//                     backgroundColor: loading ? '#90D1CA' : '#129990',
//                     color: 'white',
//                     fontWeight: '500',
//                     cursor: loading ? 'not-allowed' : 'pointer'
//                   }}
//                 >
//                   {loading ? 'Adding...' : 'OK'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Content Area */}
//       <div style={{ 
//         flex: 1,
//         display: 'flex',
//         overflow: 'hidden',
//         gap: 0
//       }}>
//         {/* Left Side - Machines and Node Tree */}
//         <div style={{ 
//           flex: 1,
//           overflowY: 'auto',
//           overflowX: 'hidden',
//           padding: '24px 32px',
//           backgroundColor: '#f0f9f8'
//         }}>
//           {machineCards.length > 0 && (
//             <div style={{ marginBottom: '24px' }}>
//               <h2 style={{ 
//                 fontSize: '18px', 
//                 fontWeight: 'bold', 
//                 marginBottom: '12px',
//                 color: '#096B68'
//               }}>
//                 Machines ({machineCards.length})
//               </h2>
//               <div style={{ 
//                 display: 'grid', 
//                 gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
//                 gap: '16px'
//               }}>
//                 {machineCards.map(card => (
//                   <div key={card.id} style={{ 
//                     backgroundColor: 'white', 
//                     borderRadius: '8px', 
//                     boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//                     padding: '16px',
//                     borderLeft: `4px solid ${card.status === 'Connected' ? '#129990' : '#90D1CA'}`
//                   }}>
//                     <h3 style={{ 
//                       fontSize: '16px', 
//                       fontWeight: '600',
//                       color: '#096B68',
//                       marginBottom: '6px'
//                     }}>
//                       {card.name}
//                     </h3>
//                     <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '10px', fontFamily: 'monospace' }}>
//                       {card.endpoint}
//                     </p>
//                     <p style={{ fontSize: '14px', fontWeight: 'bold', color: card.status === 'Connected' ? '#129990' : '#90D1CA', marginBottom: '10px' }}>
//                       {card.status}
//                     </p>
//                     <button 
//                       onClick={() => handleConnect(card)}
//                       disabled={card.status === 'Connected' || loading}
//                       style={{
//                         width: '100%',
//                         backgroundColor: card.status === 'Connected' ? '#6b7280' : '#129990',
//                         color: 'white',
//                         padding: '8px 12px',
//                         borderRadius: '6px',
//                         border: 'none',
//                         cursor: card.status === 'Connected' || loading ? 'not-allowed' : 'pointer',
//                         fontWeight: '500',
//                         fontSize: '13px',
//                         opacity: card.status === 'Connected' || loading ? 0.6 : 1
//                       }}
//                     >
//                       {loading ? 'Connecting...' : card.status === 'Connected' ? 'Connected' : 'Connect'}
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {nodeTree && (
//             <div style={{ 
//               backgroundColor: 'white', 
//               borderRadius: '8px',
//               boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//               padding: '16px',
//               marginBottom: '24px'
//             }}>
//               <h2 style={{ 
//                 fontSize: '18px', 
//                 fontWeight: 'bold',
//                 color: '#096B68',
//                 marginBottom: '8px'
//               }}>
//                 OPC UA Node Structure
//               </h2>
//               <p style={{ fontSize: '11px', color: '#6b7280', marginBottom: '10px' }}>
//                 (Drag parameters to tables)
//               </p>
//               <div style={{ 
//                 border: '1px solid #d1e9e6',
//                 borderRadius: '6px',
//                 padding: '10px',
//                 maxHeight: '300px',
//                 overflowY: 'auto',
//                 backgroundColor: '#ffffff'
//               }}>
//                 {renderNodeTree(nodeTree)}
//               </div>
//             </div>
//           )}

//           {machineCards.length === 0 && (
//             <div style={{
//               backgroundColor: 'white',
//               borderRadius: '8px',
//               boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//               padding: '40px 24px',
//               textAlign: 'center'
//             }}>
//               <Server size={56} color="#90D1CA" style={{ margin: '0 auto 12px' }} />
//               <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#096B68', marginBottom: '6px' }}>
//                 No Machines Added
//               </h3>
//               <p style={{ color: '#6b7280' }}>
//                 Click "Add Machine" to connect to an OPC UA server
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Right Side - Data Access & Parameter View */}
//         <div style={{ 
//           width: '50%',
//           backgroundColor: 'white',
//           borderLeft: '1px solid #d1e9e6',
//           display: 'flex',
//           flexDirection: 'column',
//           overflow: 'hidden'
//         }}>
//           {/* Parameter Table Header */}
//           <div style={{
//             padding: '16px',
//             borderBottom: '1px solid #d1e9e6',
//             flexShrink: 0
//           }}>
//             <h2 style={{ 
//               fontSize: '16px', 
//               fontWeight: 'bold',
//               color: '#096B68',
//               margin: '0 0 8px 0'
//             }}>
//               Parameter Monitor
//             </h2>
//             <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>
//               {connectionId ? `Connection ID: ${connectionId}` : 'Connect to a machine first'}
//             </p>
//           </div>

//           {/* Parameter Table */}
//           <div style={{
//             padding: '16px',
//             borderBottom: '1px solid #d1e9e6',
//             flexShrink: 0
//           }}>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
//               <ParameterTableCell column="statter" item={parameterTable.statter} />
//               <ParameterTableCell column="tolling" item={parameterTable.tolling} />
//               <ParameterTableCell column="wirespool" item={parameterTable.wirespool} />
//               <ParameterTableCell column="winding" item={parameterTable.winding} />
//             </div>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginTop: '8px', fontSize: '11px', color: '#6b7280', textAlign: 'center' }}>
//               <div>Statter</div>
//               <div>Tolling</div>
//               <div>Wirespool</div>
//               <div>Winding</div>
//             </div>
//           </div>

//           {/* Data Access View Header */}
//           <div style={{
//             padding: '16px',
//             borderBottom: '1px solid #d1e9e6',
//             flexShrink: 0
//           }}>
//             <h2 style={{ 
//               fontSize: '16px', 
//               fontWeight: 'bold',
//               color: '#096B68',
//               margin: '0'
//             }}>
//               Data Access View
//             </h2>
//           </div>

//           {/* Data Access Table */}
//           <div style={{
//             flex: 1,
//             overflowY: 'auto',
//             overflowX: 'hidden',
//             display: 'flex',
//             flexDirection: 'column'
//           }}>
//             {dataAccessItems.length === 0 ? (
//               <div 
//                 onDragOver={handleDragOver}
//                 onDrop={(e) => handleDrop(e)}
//                 style={{
//                   flex: 1,
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   padding: '16px',
//                   textAlign: 'center',
//                   backgroundColor: '#f9fafb',
//                   border: '2px dashed #d1e9e6',
//                   margin: '8px'
//                 }}
//               >
//                 <div>
//                   <p style={{ color: '#9ca3af', fontSize: '13px', margin: 0 }}>
//                     {connectionId ? 'Drag parameters to monitor them' : 'Connect to a machine first'}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <div 
//                 onDragOver={handleDragOver}
//                 onDrop={(e) => handleDrop(e)}
//                 style={{
//                   flex: 1,
//                   padding: '8px',
//                   overflowX: 'auto'
//                 }}
//               >
//                 <table style={{
//                   width: '100%',
//                   borderCollapse: 'collapse',
//                   fontSize: '11px',
//                   minWidth: '700px'
//                 }}>
//                   <thead>
//                     <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #d1e9e6', position: 'sticky', top: 0, zIndex: 10 }}>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '25px' }}>
//                         #
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '80px' }}>
//                         Display Name
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '100px' }}>
//                         Node ID
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '100px' }}>
//                         Value
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '70px' }}>
//                         DataType
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderRight: '1px solid #d1e9e6', minWidth: '80px' }}>
//                         Timestamp
//                       </th>
//                       <th style={{ padding: '10px 6px', textAlign: 'center', color: '#096B68', fontWeight: '600', minWidth: '40px' }}>
//                         Action
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {dataAccessItems.map((item, index) => (
//                       <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb' }}>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#096B68', fontWeight: '500' }}>
//                           {index + 1}
//                         </td>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#374151', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '10px' }}>
//                           {item.displayName}
//                         </td>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#374151', fontFamily: 'monospace', fontSize: '9px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
//                           {item.nodeId}
//                         </td>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#129990', fontWeight: '500', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '10px' }}>
//                           {item.value}
//                         </td>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#374151', fontSize: '9px', whiteSpace: 'nowrap' }}>
//                           {item.datatype}
//                         </td>
//                         <td style={{ padding: '8px 6px', borderRight: '1px solid #e5e7eb', color: '#6b7280', fontSize: '9px', whiteSpace: 'nowrap' }}>
//                           {item.timestamp}
//                         </td>
//                         <td style={{ padding: '8px 6px', textAlign: 'center' }}>
//                           <button
//                             onClick={() => removeDataAccessItem(item.id)}
//                             style={{
//                               background: 'none',
//                               border: 'none',
//                               cursor: 'pointer',
//                               padding: '2px',
//                               display: 'flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               color: '#ef4444',
//                               minWidth: '24px'
//                             }}
//                             title="Remove"
//                           >
//                             <Trash2 size={12} />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OPCUADashboard;









// import React, { useState, useEffect } from 'react';
// import { Server, Plus, X, Settings } from 'lucide-react';
// import MachineDetailView from './MachineDetailView';

// const OPCUADashboard = () => {
//   const [showAddMachinePopup, setShowAddMachinePopup] = useState(false);
//   const [machineCards, setMachineCards] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedMachine, setSelectedMachine] = useState(null);
  
//   const [formData, setFormData] = useState({
//     machine_name: '',
//     ip: '',
//     port: ''
//   });

//   // ✅ Load machines from GET endpoint on mount
//   useEffect(() => {
//     loadMachinesFromDatabase();
//   }, []);

//   const loadMachinesFromDatabase = async () => {
//     try {
//       setLoading(true);
//       console.log('📡 Fetching machines from GET endpoint...');
      
//       const response = await fetch('http://localhost:9679/opcua-connections', {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         credentials: 'include'
//       });

//       const data = await response.json();
//       console.log('📦 Full Response Data:', data);

//       let connections = [];
      
//       if (data.status === 'success' && data.data && Array.isArray(data.data)) {
//         connections = data.data;
//       } else if (Array.isArray(data)) {
//         connections = data;
//       } else if (data.data && Array.isArray(data.data)) {
//         connections = data.data;
//       } else {
//         console.warn('⚠️ Unexpected response format:', data);
//         setLoading(false);
//         return;
//       }

//       console.log('✅ Connections found:', connections.length);

//       if (connections.length > 0) {
//         const cards = connections.map(conn => ({
//           id: conn.id,
//           name: conn.machine_name,
//           endpoint: conn.endpoint_url,
//           status: conn.status || 'Disconnected',
//           connectionId: conn.id,
//           ip_address: conn.ip_address,
//           port: conn.port
//         }));

//         console.log('✅ Cards created:', cards);
//         setMachineCards(cards);
//       } else {
//         console.log('ℹ️ No machines in database');
//         setMachineCards([]);
//       }
//     } catch (error) {
//       console.error('❌ Error loading machines:', error);
//       setMachineCards([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleAddMachine = async () => {
//     if (!formData.machine_name || !formData.ip || !formData.port) {
//       alert('Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/check_server/${formData.machine_name}/${formData.ip}/${formData.port}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         setShowAddMachinePopup(false);
//         setFormData({ machine_name: '', ip: '', port: '' });
//         alert(`Machine added successfully! Connection ID: ${data.id}`);
        
//         await loadMachinesFromDatabase();
//       } else {
//         alert('Failed to add machine: ' + (data.message || 'Unknown error'));
//       }
//     } catch (error) {
//       console.error('Error adding machine:', error);
//       alert('Error connecting to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Show detail view if a machine is selected
//   if (selectedMachine) {
//     return (
//       <MachineDetailView 
//         machine={selectedMachine}
//         onBack={() => setSelectedMachine(null)}
//       />
//     );
//   }

//   if (loading && machineCards.length === 0) {
//     return (
//       <div style={{
//         height: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: '#f0f9f8'
//       }}>
//         <div style={{ color: '#6b7280', fontSize: '16px' }}>Loading machines...</div>
//       </div>
//     );
//   }

//   return (
//     <div style={{ 
//       height: '100vh', 
//       overflow: 'hidden',
//       backgroundColor: '#f0f9f8',
//       display: 'flex',
//       flexDirection: 'column'
//     }}>
//       {/* Header */}
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center',
//         padding: '20px 32px',
//         backgroundColor: '#f0f9f8',
//         borderBottom: '1px solid #d1e9e6',
//         flexShrink: 0
//       }}>
//         <h1 style={{ 
//           fontSize: '28px', 
//           fontWeight: 'bold',
//           color: '#096B68',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '12px',
//           margin: 0
//         }}>
//           <Server size={32} />
//           OPC UA Client Dashboard
//         </h1>
//         <div style={{ display: 'flex', gap: '12px' }}>
//           <button 
//             onClick={() => setShowAddMachinePopup(true)}
//             style={{
//               backgroundColor: '#90D1CA',
//               color: '#096B68',
//               padding: '10px 20px',
//               borderRadius: '6px',
//               border: 'none',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontWeight: '500'
//             }}
//           >
//             <Plus size={18} />
//             Add Machine
//           </button>
//           <button style={{
//             backgroundColor: '#129990',
//             color: 'white',
//             padding: '10px 20px',
//             borderRadius: '6px',
//             border: 'none',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px',
//             fontWeight: '500'
//           }}>
//             <Settings size={18} />
//             Settings
//           </button>
//         </div>
//       </div>

//       {/* Add Machine Popup */}
//       {showAddMachinePopup && (
//         <div style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           zIndex: 1000
//         }}>
//           <div style={{
//             backgroundColor: 'white',
//             borderRadius: '8px',
//             padding: '32px',
//             width: '500px',
//             maxWidth: '90%',
//             boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
//           }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
//               <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>Add New Machine</h2>
//               <button 
//                 onClick={() => setShowAddMachinePopup(false)}
//                 style={{ background: 'none', border: 'none', cursor: 'pointer' }}
//               >
//                 <X size={24} color="#6b7280" />
//               </button>
//             </div>

//             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Machine Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="machine_name"
//                   value={formData.machine_name}
//                   onChange={handleInputChange}
//                   placeholder="e.g., Mazak"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   IP Address *
//                 </label>
//                 <input
//                   type="text"
//                   name="ip"
//                   value={formData.ip}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 172.18.100.214"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Port *
//                 </label>
//                 <input
//                   type="number"
//                   name="port"
//                   value={formData.port}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 4850"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
//                 <button
//                   onClick={() => setShowAddMachinePopup(false)}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     backgroundColor: 'white',
//                     color: '#096B68',
//                     fontWeight: '500',
//                     cursor: 'pointer'
//                   }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleAddMachine}
//                   disabled={loading}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: 'none',
//                     backgroundColor: loading ? '#90D1CA' : '#129990',
//                     color: 'white',
//                     fontWeight: '500',
//                     cursor: loading ? 'not-allowed' : 'pointer'
//                   }}
//                 >
//                   {loading ? 'Adding...' : 'OK'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Content - Machine List */}
//       <div style={{ 
//         flex: 1,
//         overflowY: 'auto',
//         overflowX: 'hidden',
//         padding: '32px',
//         backgroundColor: '#f0f9f8'
//       }}>
//         {machineCards.length > 0 ? (
//           <div>
//             <h2 style={{ 
//               fontSize: '20px', 
//               fontWeight: 'bold', 
//               marginBottom: '24px',
//               color: '#096B68'
//             }}>
//               Available Machines ({machineCards.length})
//             </h2>
//             <div style={{ 
//               display: 'grid', 
//               gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
//               gap: '24px'
//             }}>
//               {machineCards.map(card => (
//                 <div 
//                   key={card.id}
//                   onClick={() => setSelectedMachine(card)}
//                   style={{ 
//                     backgroundColor: 'white', 
//                     borderRadius: '8px', 
//                     boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//                     padding: '24px',
//                     borderLeft: `4px solid ${card.status === 'Connected' ? '#129990' : '#90D1CA'}`,
//                     cursor: 'pointer',
//                     transition: 'all 0.3s',
//                     transform: 'scale(1)'
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.transform = 'scale(1.02)';
//                     e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.12)';
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.transform = 'scale(1)';
//                     e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.08)';
//                   }}
//                 >
//                   <h3 style={{ 
//                     fontSize: '18px', 
//                     fontWeight: '600',
//                     color: '#096B68',
//                     marginBottom: '8px',
//                     margin: '0 0 12px 0'
//                   }}>
//                     {card.name}
//                   </h3>
//                   <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '12px', fontFamily: 'monospace', margin: '0 0 12px 0' }}>
//                     {card.endpoint}
//                   </p>
//                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//                     <span style={{ fontSize: '14px', fontWeight: 'bold', color: card.status === 'Connected' ? '#129990' : '#90D1CA' }}>
//                       {card.status}
//                     </span>
//                     <span style={{ fontSize: '11px', color: '#6b7280', backgroundColor: '#f3f4f6', padding: '4px 8px', borderRadius: '4px' }}>
//                       ID: {card.connectionId}
//                     </span>
//                   </div>
//                   <p style={{ fontSize: '12px', color: '#6b7280', margin: 0, fontStyle: 'italic' }}>
//                     Click to view details & monitor parameters
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         ) : (
//           <div style={{
//             backgroundColor: 'white',
//             borderRadius: '8px',
//             boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//             padding: '48px 24px',
//             textAlign: 'center'
//           }}>
//             <Server size={64} color="#90D1CA" style={{ margin: '0 auto 16px' }} />
//             <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#096B68', marginBottom: '8px' }}>
//               No Machines Added
//             </h3>
//             <p style={{ color: '#6b7280' }}>
//               Click "Add Machine" to connect to an OPC UA server
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default OPCUADashboard;




// import React, { useState, useEffect } from 'react';
// import { Server, Plus, X, Settings } from 'lucide-react';
// import MachineDetailView from './MachineDetailView';

// const OPCUADashboard = () => {
//   const [showAddMachinePopup, setShowAddMachinePopup] = useState(false);
//   const [machineCards, setMachineCards] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedMachine, setSelectedMachine] = useState(null);
//   const [connectingMachines, setConnectingMachines] = useState(new Set());
  
//   const [formData, setFormData] = useState({
//     machine_name: '',
//     ip: '',
//     port: ''
//   });

//   // ✅ Load machines from GET endpoint on mount
//   useEffect(() => {
//     loadMachinesFromDatabase();
//   }, []);

//   const loadMachinesFromDatabase = async () => {
//     try {
//       setLoading(true);
//       console.log('📡 Fetching machines from GET endpoint...');
      
//       const response = await fetch('http://localhost:9679/opcua-connections', {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         credentials: 'include'
//       });

//       const data = await response.json();
//       console.log('📦 Full Response Data:', data);

//       let connections = [];
      
//       if (data.status === 'success' && data.data && Array.isArray(data.data)) {
//         connections = data.data;
//       } else if (Array.isArray(data)) {
//         connections = data;
//       } else if (data.data && Array.isArray(data.data)) {
//         connections = data.data;
//       } else {
//         console.warn('⚠️ Unexpected response format:', data);
//         setLoading(false);
//         return;
//       }

//       console.log('✅ Connections found:', connections.length);

//       if (connections.length > 0) {
//         const cards = connections.map(conn => ({
//           id: conn.id,
//           name: conn.machine_name,
//           endpoint: conn.endpoint_url,
//           connectionId: conn.id,
//           ip_address: conn.ip_address,
//           port: conn.port,
//           isConnected: false // Default to disconnected
//         }));

//         console.log('✅ Cards created:', cards);
//         setMachineCards(cards);
//       } else {
//         console.log('ℹ️ No machines in database');
//         setMachineCards([]);
//       }
//     } catch (error) {
//       console.error('❌ Error loading machines:', error);
//       setMachineCards([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleAddMachine = async () => {
//     if (!formData.machine_name || !formData.ip || !formData.port) {
//       alert('Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch(
//         `http://localhost:9679/check_server/${formData.machine_name}/${formData.ip}/${formData.port}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         setShowAddMachinePopup(false);
//         setFormData({ machine_name: '', ip: '', port: '' });
//         alert(`Machine added successfully! Connection ID: ${data.id}`);
        
//         await loadMachinesFromDatabase();
//       } else {
//         alert('Failed to add machine: ' + (data.message || 'Unknown error'));
//       }
//     } catch (error) {
//       console.error('Error adding machine:', error);
//       alert('Error connecting to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConnectMachine = async (e, card) => {
//     e.stopPropagation(); // Prevent card click event

//     if (card.isConnected) {
//       return; // Already connected
//     }

//     setConnectingMachines(prev => new Set(prev).add(card.id));

//     try {
//       console.log('🔌 Connecting to existing machine:', card.name, 'ID:', card.connectionId);
      
//       // Just update the local state to mark as connected
//       // The machine already exists in the database from when it was added
//       setMachineCards(prevCards =>
//         prevCards.map(c =>
//           c.id === card.id ? { ...c, isConnected: true } : c
//         )
//       );
      
//       alert(`✅ Connected to ${card.name} successfully!`);
      
//     } catch (error) {
//       console.error('Error connecting to machine:', error);
//       alert('Error connecting to machine');
//     } finally {
//       setConnectingMachines(prev => {
//         const newSet = new Set(prev);
//         newSet.delete(card.id);
//         return newSet;
//       });
//     }
//   };

//   const handleCardClick = (card) => {
//     if (card.isConnected) {
//       setSelectedMachine(card);
//     } else {
//       alert('Please connect to the machine first');
//     }
//   };

//   // Show detail view if a machine is selected
//   if (selectedMachine) {
//     return (
//       <MachineDetailView 
//         machine={selectedMachine}
//         onBack={() => setSelectedMachine(null)}
//       />
//     );
//   }

//   if (loading && machineCards.length === 0) {
//     return (
//       <div style={{
//         height: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: '#f0f9f8'
//       }}>
//         <div style={{ color: '#6b7280', fontSize: '16px' }}>Loading machines...</div>
//       </div>
//     );
//   }

//   return (
//     <div style={{ 
//       height: '100vh', 
//       overflow: 'hidden',
//       backgroundColor: '#f0f9f8',
//       display: 'flex',
//       flexDirection: 'column'
//     }}>
//       {/* Header */}
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center',
//         padding: '20px 32px',
//         backgroundColor: '#f0f9f8',
//         borderBottom: '1px solid #d1e9e6',
//         flexShrink: 0
//       }}>
//         <h1 style={{ 
//           fontSize: '28px', 
//           fontWeight: 'bold',
//           color: '#096B68',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '12px',
//           margin: 0
//         }}>
//           <Server size={32} />
//           OPC UA Client Dashboard
//         </h1>
//         <div style={{ display: 'flex', gap: '12px' }}>
//           <button 
//             onClick={() => setShowAddMachinePopup(true)}
//             style={{
//               backgroundColor: '#90D1CA',
//               color: '#096B68',
//               padding: '10px 20px',
//               borderRadius: '6px',
//               border: 'none',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontWeight: '500'
//             }}
//           >
//             <Plus size={18} />
//             Add Machine
//           </button>
//           <button style={{
//             backgroundColor: '#129990',
//             color: 'white',
//             padding: '10px 20px',
//             borderRadius: '6px',
//             border: 'none',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px',
//             fontWeight: '500'
//           }}>
//             <Settings size={18} />
//             Settings
//           </button>
//         </div>
//       </div>

//       {/* Add Machine Popup */}
//       {showAddMachinePopup && (
//         <div style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           zIndex: 1000
//         }}>
//           <div style={{
//             backgroundColor: 'white',
//             borderRadius: '8px',
//             padding: '32px',
//             width: '500px',
//             maxWidth: '90%',
//             boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
//           }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
//               <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>Add New Machine</h2>
//               <button 
//                 onClick={() => setShowAddMachinePopup(false)}
//                 style={{ background: 'none', border: 'none', cursor: 'pointer' }}
//               >
//                 <X size={24} color="#6b7280" />
//               </button>
//             </div>

//             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Machine Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="machine_name"
//                   value={formData.machine_name}
//                   onChange={handleInputChange}
//                   placeholder="e.g., Mazak"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   IP Address *
//                 </label>
//                 <input
//                   type="text"
//                   name="ip"
//                   value={formData.ip}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 172.18.100.214"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div>
//                 <label style={{ display: 'block', marginBottom: '8px', color: '#096B68', fontWeight: '500' }}>
//                   Port *
//                 </label>
//                 <input
//                   type="number"
//                   name="port"
//                   value={formData.port}
//                   onChange={handleInputChange}
//                   placeholder="e.g., 4850"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     fontSize: '14px',
//                     outline: 'none',
//                     boxSizing: 'border-box'
//                   }}
//                 />
//               </div>

//               <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
//                 <button
//                   onClick={() => setShowAddMachinePopup(false)}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: '2px solid #90D1CA',
//                     backgroundColor: 'white',
//                     color: '#096B68',
//                     fontWeight: '500',
//                     cursor: 'pointer'
//                   }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleAddMachine}
//                   disabled={loading}
//                   style={{
//                     flex: 1,
//                     padding: '12px',
//                     borderRadius: '6px',
//                     border: 'none',
//                     backgroundColor: loading ? '#90D1CA' : '#129990',
//                     color: 'white',
//                     fontWeight: '500',
//                     cursor: loading ? 'not-allowed' : 'pointer'
//                   }}
//                 >
//                   {loading ? 'Adding...' : 'OK'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Content - Machine List */}
//       <div style={{ 
//         flex: 1,
//         overflowY: 'auto',
//         overflowX: 'hidden',
//         padding: '32px',
//         backgroundColor: '#f0f9f8'
//       }}>
//         {machineCards.length > 0 ? (
//           <div>
//             <h2 style={{ 
//               fontSize: '20px', 
//               fontWeight: 'bold', 
//               marginBottom: '24px',
//               color: '#096B68'
//             }}>
//               Available Machines ({machineCards.length})
//             </h2>
//             <div style={{ 
//               display: 'grid', 
//               gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
//               gap: '24px'
//             }}>
//               {machineCards.map(card => {
//                 const isConnecting = connectingMachines.has(card.id);
//                 const isConnected = card.isConnected;
                
//                 return (
//                   <div 
//                     key={card.id}
//                     onClick={() => handleCardClick(card)}
//                     style={{ 
//                       backgroundColor: 'white', 
//                       borderRadius: '8px', 
//                       boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//                       padding: '24px',
//                       borderLeft: `4px solid ${isConnected ? '#129990' : '#90D1CA'}`,
//                       cursor: isConnected ? 'pointer' : 'default',
//                       transition: 'all 0.3s',
//                       transform: 'scale(1)'
//                     }}
//                     onMouseEnter={(e) => {
//                       if (isConnected) {
//                         e.currentTarget.style.transform = 'scale(1.02)';
//                         e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.12)';
//                       }
//                     }}
//                     onMouseLeave={(e) => {
//                       e.currentTarget.style.transform = 'scale(1)';
//                       e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.08)';
//                     }}
//                   >
//                     <h3 style={{ 
//                       fontSize: '18px', 
//                       fontWeight: '600',
//                       color: '#096B68',
//                       margin: '0 0 12px 0'
//                     }}>
//                       {card.name}
//                     </h3>
//                     <p style={{ 
//                       fontSize: '12px', 
//                       color: '#6b7280', 
//                       fontFamily: 'monospace', 
//                       margin: '0 0 16px 0',
//                       wordBreak: 'break-all'
//                     }}>
//                       {card.endpoint}
//                     </p>
                    
//                     <div style={{ 
//                       display: 'flex', 
//                       justifyContent: 'space-between', 
//                       alignItems: 'center', 
//                       marginBottom: '16px' 
//                     }}>
//                       <span style={{ 
//                         fontSize: '11px', 
//                         color: '#6b7280', 
//                         backgroundColor: '#f3f4f6', 
//                         padding: '4px 8px', 
//                         borderRadius: '4px' 
//                       }}>
//                         ID: {card.connectionId}
//                       </span>
//                     </div>

//                     <button
//                       onClick={(e) => handleConnectMachine(e, card)}
//                       disabled={isConnected || isConnecting}
//                       style={{
//                         width: '100%',
//                         padding: '10px',
//                         borderRadius: '6px',
//                         border: 'none',
//                         backgroundColor: isConnected ? '#129990' : isConnecting ? '#90D1CA' : '#096B68',
//                         color: 'white',
//                         fontWeight: '500',
//                         cursor: isConnected || isConnecting ? 'not-allowed' : 'pointer',
//                         fontSize: '14px',
//                         transition: 'background-color 0.2s',
//                         marginBottom: '12px'
//                       }}
//                     >
//                       {isConnecting ? 'Connecting...' : isConnected ? 'Connected' : 'Connect'}
//                     </button>

//                     {isConnected && (
//                       <p style={{ 
//                         fontSize: '12px', 
//                         color: '#6b7280', 
//                         margin: 0, 
//                         fontStyle: 'italic',
//                         textAlign: 'center'
//                       }}>
//                         Click card to view details & monitor parameters
//                       </p>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         ) : (
//           <div style={{
//             backgroundColor: 'white',
//             borderRadius: '8px',
//             boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//             padding: '48px 24px',
//             textAlign: 'center'
//           }}>
//             <Server size={64} color="#90D1CA" style={{ margin: '0 auto 16px' }} />
//             <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#096B68', marginBottom: '8px' }}>
//               No Machines Added
//             </h3>
//             <p style={{ color: '#6b7280' }}>
//               Click "Add Machine" to connect to an OPC UA server
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default OPCUADashboard;







//''''working code but machine image is not displaying card '''''''''//
// import React, { useState, useEffect, useRef } from 'react';
// import { Server, Plus, X, Settings, Shield, User, Lock, ImageIcon, Loader2 } from 'lucide-react';
// import MachineDetailView from './MachineDetailView';

// const OPCUADashboard = () => {
//   const [showAddMachinePopup, setShowAddMachinePopup] = useState(false);
//   const [machineCards, setMachineCards] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [selectedMachine, setSelectedMachine] = useState(null);
//   const [connectingMachines, setConnectingMachines] = useState(new Set());
  
//   const fileInputRef = useRef(null);

//   const [formData, setFormData] = useState({
//     machine_name: '',
//     ip: '',
//     port: '',
//     username: '',
//     password: '',
//     image: null
//   });

//   useEffect(() => {
//     loadMachinesFromDatabase();
//   }, []);

//   // const loadMachinesFromDatabase = async () => {
//   //   try {
//   //     setLoading(true);
//   //     const response = await fetch('http://localhost:9679/opcua-connections');
//   //     const data = await response.json();
      
//   //     let connections = data.status === 'success' ? data.data : (Array.isArray(data) ? data : []);

//   //     const cards = connections.map(conn => ({
//   //       id: conn.id,
//   //       name: conn.machine_name,
//   //       endpoint: conn.endpoint_url,
//   //       connectionId: conn.id,
//   //       ip_address: conn.ip_address,
//   //       port: conn.port,
//   //       image_path: conn.image_path,
//   //       // ✅ Check if the backend status contains the word "Connected"
//   //       isConnected: conn.status && conn.status.includes('Connected') 
//   //     }));

//   //     setMachineCards(cards);
//   //   } catch (error) {
//   //     console.error('❌ Error loading machines:', error);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };


//   const loadMachinesFromDatabase = async () => {
//   try {
//     setLoading(true);
//     const response = await fetch('http://localhost:9679/opcua-connections');
//     const data = await response.json();
    
//     let connections = data.status === 'success' ? data.data : [];

//     const cards = connections.map(conn => ({
//       id: conn.id,
//       name: conn.machine_name,
//       endpoint: conn.endpoint_url,
//       connectionId: conn.id,
//       ip_address: conn.ip_address,
//       port: conn.port,
//       // ✅ Change this to match your backend JSON key
//       imageUrl: conn.image_url, 
//       isConnected: conn.status && conn.status.includes('Connected') 
//     }));

//     setMachineCards(cards);
//   } catch (error) {
//     console.error('❌ Error loading machines:', error);
//   } finally {
//     setLoading(false);
//   }
// };
//   const handleInputChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === 'image') {
//       setFormData(prev => ({ ...prev, image: files[0] }));
//     } else {
//       setFormData(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleAddMachine = async () => {
//     if (!formData.machine_name || !formData.ip || !formData.port) {
//       alert('Please fill the required fields (Name, IP, Port)');
//       return;
//     }

//     setSubmitting(true);
//     try {
//       // 1. Prepare Multipart Form Data
//       const body = new FormData();
//       body.append('machine_name', formData.machine_name);
//       body.append('ip', formData.ip);
//       body.append('port', formData.port);
//       if (formData.username) body.append('username', formData.username);
//       if (formData.password) body.append('password', formData.password);
//       if (formData.image) body.append('image', formData.image);

//       // 2. Call Handshake Endpoint
//       const response = await fetch('http://localhost:9679/opcua/handshake-connect', {
//         method: 'POST',
//         body: body, // No headers needed, browser sets boundary
//       });
      
//       const data = await response.json();

//       if (data.status === 'success') {
//         const newConnectionId = data.connection_id;
        
//         // 3. Automatically Connect after successful handshake/save
//         await establishConnection(newConnectionId);
        
//         setShowAddMachinePopup(false);
//         setFormData({ machine_name: '', ip: '', port: '', username: '', password: '', image: null });
//         await loadMachinesFromDatabase();
//       } else {
//         alert(data.message || 'Handshake failed');
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       alert('Network error connecting to backend');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Shared function to call the connect/{id} endpoint
//   const establishConnection = async (id) => {
//     try {
//       const response = await fetch(`http://localhost:9679/opcua/connect/${id}`, {
//         method: 'POST'
//       });
//       const result = await response.json();
//       if (result.status === 'success') {
//         setMachineCards(prev => prev.map(c => c.id === id ? { ...c, isConnected: true } : c));
//         return true;
//       }
//       return false;
//     } catch (e) {
//       console.error("Connection failed", e);
//       return false;
//     }
//   };

//   const handleConnectMachine = async (e, card) => {
//     e.stopPropagation();
//     if (card.isConnected) return;

//     setConnectingMachines(prev => new Set(prev).add(card.id));
//     const success = await establishConnection(card.connectionId);
    
//     if (success) {
//       alert(`✅ Session established for ${card.name}`);
//     } else {
//       alert(`❌ Failed to establish session`);
//     }
    
//     setConnectingMachines(prev => {
//       const newSet = new Set(prev);
//       newSet.delete(card.id);
//       return newSet;
//     });
//   };

//   const handleCardClick = (card) => {
//     if (card.isConnected) {
//       setSelectedMachine(card);
//     } else {
//       alert('Please connect to the machine first');
//     }
//   };

//   if (selectedMachine) {
//     return <MachineDetailView machine={selectedMachine} onBack={() => setSelectedMachine(null)} />;
//   }

//   return (
//     <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f0f9f8' }}>
//       {/* Header */}
//       <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 32px', borderBottom: '1px solid #d1e9e6' }}>
//         <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#096B68', display: 'flex', alignItems: 'center', gap: '12px' }}>
//           <Server size={28} /> OPC UA Client Dashboard
//         </h1>
//         <button 
//           onClick={() => setShowAddMachinePopup(true)}
//           style={{ backgroundColor: '#129990', color: 'white', padding: '10px 20px', borderRadius: '6px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
//         >
//           <Plus size={18} /> Add Machine
//         </button>
//       </div>

//       {/* Add Machine Popup */}
//       {showAddMachinePopup && (
//         <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px' }}>
//           <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '32px', width: '550px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
//               <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#096B68' }}>Configuration</h2>
//               <button onClick={() => setShowAddMachinePopup(false)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><X size={24} /></button>
//             </div>

//             <div style={{ display: 'grid', gap: '16px' }}>
//               {/* Basic Info */}
//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
//                 <div>
//                   <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151' }}>Machine Name *</label>
//                   <input name="machine_name" onChange={handleInputChange} style={inputStyle} placeholder="Line 1 Mkr" />
//                 </div>
//                 <div>
//                   <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151' }}>IP Address *</label>
//                   <input name="ip" onChange={handleInputChange} style={inputStyle} placeholder="127.0.0.1" />
//                 </div>
//               </div>

//               <div>
//                 <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151' }}>Port *</label>
//                 <input name="port" type="number" onChange={handleInputChange} style={inputStyle} placeholder="4840" />
//               </div>

//               <hr style={{ border: '0', borderTop: '1px solid #e5e7eb', margin: '8px 0' }} />

//               {/* Optional Auth Section */}
//               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#096B68', fontWeight: 'bold', fontSize: '14px' }}>
//                 <Shield size={16} /> Security Settings (Optional)
//               </div>

//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
//                 <div style={{ position: 'relative' }}>
//                   <User size={14} style={iconInputStyle} />
//                   <input name="username" onChange={handleInputChange} style={{ ...inputStyle, paddingLeft: '32px' }} placeholder="Username" />
//                 </div>
//                 <div style={{ position: 'relative' }}>
//                   <Lock size={14} style={iconInputStyle} />
//                   <input name="password" type="password" onChange={handleInputChange} style={{ ...inputStyle, paddingLeft: '32px' }} placeholder="Password" />
//                 </div>
//               </div>

//               <div>
//                 <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Machine Image</label>
//                 <div 
//                   onClick={() => fileInputRef.current.click()}
//                   style={{ border: '2px dashed #90D1CA', padding: '16px', borderRadius: '8px', textAlign: 'center', cursor: 'pointer', backgroundColor: '#f9fafb' }}
//                 >
//                   <ImageIcon size={24} color="#129990" style={{ margin: '0 auto 8px' }} />
//                   <span style={{ fontSize: '12px', color: '#6b7280' }}>
//                     {formData.image ? formData.image.name : 'Click to upload machine photo'}
//                   </span>
//                   <input type="file" ref={fileInputRef} name="image" onChange={handleInputChange} hidden accept="image/*" />
//                 </div>
//               </div>

//               <button 
//                 onClick={handleAddMachine} 
//                 disabled={submitting}
//                 style={{ backgroundColor: submitting ? '#90D1CA' : '#129990', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: submitting ? 'not-allowed' : 'pointer', marginTop: '12px', display: 'flex', justifyContent: 'center', gap: '10px' }}
//               >
//                 {submitting ? <><Loader2 className="animate-spin" size={20} /> Processing...</> : 'Save & Connect'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Grid */}
//       <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
//         {loading ? (
//           <div style={{ textAlign: 'center', marginTop: '100px', color: '#6b7280' }}>Loading machines...</div>
//         ) : (
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
//   {machineCards.map(card => (
//     <div 
//       key={card.id} 
//       onClick={() => handleCardClick(card)}
//       style={{ 
//         backgroundColor: 'white', 
//         borderRadius: '12px', 
//         padding: '20px', 
//         borderLeft: `6px solid ${card.isConnected ? '#129990' : '#d1d5db'}`, 
//         boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', 
//         cursor: card.isConnected ? 'pointer' : 'default' 
//       }}
//     >
//       <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
//         {/* Updated Image Container */}
//         <div style={{ 
//           width: '60px', 
//           height: '60px', 
//           backgroundColor: '#f3f4f6', 
//           borderRadius: '10px', // Square box with rounded border corner
//           display: 'flex', 
//           alignItems: 'center', 
//           justifyContent: 'center', 
//           overflow: 'hidden',
//           border: '1px solid #e5e7eb', // Optional: adds a light border
//           flexShrink: 0 
//         }}>
//      {card.imageUrl ? (
//     <img 
//       // ✅ Prepend the backend URL to the path (/machine-images/filename.jpg)
//       src={`http://localhost:9679${card.imageUrl}`} 
//       alt="machine" 
//       style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
//       onError={(e) => { e.target.onerror = null; e.target.src = ''; }} 
//     />
//   ) : (
//     <Server size={30} color="#9ca3af" />
//   )}
// </div>
        
//         <div>
//           <h3 style={{ margin: 0, color: '#111827', fontSize: '18px', fontWeight: 'bold' }}>{card.name}</h3>
//           <p style={{ margin: 0, fontSize: '12px', color: '#6b7280' }}>{card.ip_address}:{card.port}</p>
//         </div>
//       </div>
      
//       <button 
//         onClick={(e) => handleConnectMachine(e, card)}
//         disabled={card.isConnected || connectingMachines.has(card.id)}
//         style={{ 
//           width: '100%', 
//           padding: '10px', 
//           borderRadius: '6px', 
//           border: 'none', 
//           backgroundColor: card.isConnected ? '#dcfce7' : '#096B68', 
//           color: card.isConnected ? '#166534' : 'white', 
//           fontWeight: '600', 
//           cursor: card.isConnected ? 'default' : 'pointer' 
//         }}
//       >
//         {connectingMachines.has(card.id) ? 'Linking...' : card.isConnected ? '● Online' : 'Connect'}
//       </button>
//     </div>
//   ))}
// </div>
//         )}
//       </div>
//     </div>
//   );
// };

// const inputStyle = {
//   width: '100%',
//   padding: '10px',
//   borderRadius: '6px',
//   border: '1px solid #d1d5db',
//   marginTop: '4px',
//   fontSize: '14px',
//   outline: 'none',
//   boxSizing: 'border-box'
// };

// const iconInputStyle = {
//   position: 'absolute',
//   left: '10px',
//   top: '35px',
//   color: '#9ca3af'
// };

// export default OPCUADashboard;






//''''this is correct working code ''''''''''//

// import React, { useState, useEffect, useRef } from 'react';
// import { Server, Plus, X, Settings, Shield, User, Lock, ImageIcon, Loader2 } from 'lucide-react';
// import MachineDetailView from './MachineDetailView';

// const OPCUADashboard = () => {
//   const [showAddMachinePopup, setShowAddMachinePopup] = useState(false);
//   const [machineCards, setMachineCards] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [selectedMachine, setSelectedMachine] = useState(null);
//   const [connectingMachines, setConnectingMachines] = useState(new Set());
  

// // oee navigating const defining


//   const fileInputRef = useRef(null);

//   const [formData, setFormData] = useState({
//     machine_name: '',
//     ip: '',
//     port: '',
//     username: '',
//     password: '',
//     image: null
//   });

//   useEffect(() => {
//     loadMachinesFromDatabase();
//   }, []);

//   const loadMachinesFromDatabase = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:9679/opcua-connections');
//       const data = await response.json();
      
//       let connections = data.status === 'success' ? data.data : [];

//       const cards = connections.map(conn => ({
//         id: conn.id,
//         name: conn.machine_name,
//         endpoint: conn.endpoint_url,
//         connectionId: conn.id,
//         ip_address: conn.ip_address,
//         port: conn.port,
//         imageUrl: conn.image_url, 
//         isConnected: conn.status && conn.status.includes('Connected') 
//       }));

//       setMachineCards(cards);
//     } catch (error) {
//       console.error('❌ Error loading machines:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === 'image') {
//       setFormData(prev => ({ ...prev, image: files[0] }));
//     } else {
//       setFormData(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleAddMachine = async () => {
//     if (!formData.machine_name || !formData.ip || !formData.port) {
//       alert('Please fill the required fields (Name, IP, Port)');
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const body = new FormData();
//       body.append('machine_name', formData.machine_name);
//       body.append('ip', formData.ip);
//       body.append('port', formData.port);
//       if (formData.username) body.append('username', formData.username);
//       if (formData.password) body.append('password', formData.password);
//       if (formData.image) body.append('image', formData.image);

//       const response = await fetch('http://localhost:9679/opcua/handshake-connect', {
//         method: 'POST',
//         body: body,
//       });
      
//       const data = await response.json();

//       if (data.status === 'success') {
//         const newConnectionId = data.connection_id;
//         await establishConnection(newConnectionId);
//         setShowAddMachinePopup(false);
//         setFormData({ machine_name: '', ip: '', port: '', username: '', password: '', image: null });
//         await loadMachinesFromDatabase();
//       } else {
//         alert(data.message || 'Handshake failed');
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       alert('Network error connecting to backend');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const establishConnection = async (id) => {
//     try {
//       const response = await fetch(`http://localhost:9679/opcua/connect/${id}`, {
//         method: 'POST'
//       });
//       const result = await response.json();
//       if (result.status === 'success') {
//         setMachineCards(prev => prev.map(c => c.id === id ? { ...c, isConnected: true } : c));
//         return true;
//       }
//       return false;
//     } catch (e) {
//       console.error("Connection failed", e);
//       return false;
//     }
//   };

//   const handleConnectMachine = async (e, card) => {
//     e.stopPropagation();
//     if (card.isConnected) return;

//     setConnectingMachines(prev => new Set(prev).add(card.id));
//     const success = await establishConnection(card.connectionId);
    
//     if (success) {
//       alert(`✅ Session established for ${card.name}`);
//     } else {
//       alert(`❌ Failed to establish session`);
//     }
    
//     setConnectingMachines(prev => {
//       const newSet = new Set(prev);
//       newSet.delete(card.id);
//       return newSet;
//     });
//   };

//   const handleCardClick = (card) => {
//     if (card.isConnected) {
//       setSelectedMachine(card);
//     } else {
//       alert('Please connect to the machine first');
//     }
//   };

//   if (selectedMachine) {
//     return <MachineDetailView machine={selectedMachine} onBack={() => setSelectedMachine(null)} />;
//   }

//   return (
//     <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f0f9f8' }}>
//       {/* Header */}
//       <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 32px', borderBottom: '1px solid #d1e9e6' }}>
//         <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#096B68', display: 'flex', alignItems: 'center', gap: '12px' }}>
//           <Server size={28} /> OPC UA Client Dashboard
//         </h1>
//         <button 
//           onClick={() => setShowAddMachinePopup(true)}
//           style={{ backgroundColor: '#129990', color: 'white', padding: '10px 20px', borderRadius: '6px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
//         >
//           <Plus size={18} /> Add Machine
//         </button>
//       </div>

//       {/* Add Machine Popup */}
//       {showAddMachinePopup && (
//         <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px' }}>
//           <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '32px', width: '550px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
//               <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#096B68' }}>Configuration</h2>
//               <button onClick={() => setShowAddMachinePopup(false)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><X size={24} /></button>
//             </div>

//             <div style={{ display: 'grid', gap: '16px' }}>
//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
//                 <div>
//                   <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151' }}>Machine Name *</label>
//                   <input name="machine_name" onChange={handleInputChange} style={inputStyle} placeholder="Line 1 Mkr" />
//                 </div>
//                 <div>
//                   <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151' }}>IP Address *</label>
//                   <input name="ip" onChange={handleInputChange} style={inputStyle} placeholder="127.0.0.1" />
//                 </div>
//               </div>
//               <div>
//                 <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151' }}>Port *</label>
//                 <input name="port" type="number" onChange={handleInputChange} style={inputStyle} placeholder="4840" />
//               </div>
//               <hr style={{ border: '0', borderTop: '1px solid #e5e7eb', margin: '8px 0' }} />
//               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#096B68', fontWeight: 'bold', fontSize: '14px' }}>
//                 <Shield size={16} /> Security Settings (Optional)
//               </div>
//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
//                 <div style={{ position: 'relative' }}>
//                   <User size={14} style={iconInputStyle} />
//                   <input name="username" onChange={handleInputChange} style={{ ...inputStyle, paddingLeft: '32px' }} placeholder="Username" />
//                 </div>
//                 <div style={{ position: 'relative' }}>
//                   <Lock size={14} style={iconInputStyle} />
//                   <input name="password" type="password" onChange={handleInputChange} style={{ ...inputStyle, paddingLeft: '32px' }} placeholder="Password" />
//                 </div>
//               </div>
//               <div>
//                 <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Machine Image</label>
//                 <div 
//                   onClick={() => fileInputRef.current.click()}
//                   style={{ border: '2px dashed #90D1CA', padding: '16px', borderRadius: '8px', textAlign: 'center', cursor: 'pointer', backgroundColor: '#f9fafb' }}
//                 >
//                   <ImageIcon size={24} color="#129990" style={{ margin: '0 auto 8px' }} />
//                   <span style={{ fontSize: '12px', color: '#6b7280' }}>
//                     {formData.image ? formData.image.name : 'Click to upload machine photo'}
//                   </span>
//                   <input type="file" ref={fileInputRef} name="image" onChange={handleInputChange} hidden accept="image/*" />
//                 </div>
//               </div>
//               <button 
//                 onClick={handleAddMachine} 
//                 disabled={submitting}
//                 style={{ backgroundColor: submitting ? '#90D1CA' : '#129990', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: submitting ? 'not-allowed' : 'pointer', marginTop: '12px', display: 'flex', justifyContent: 'center', gap: '10px' }}
//               >
//                 {submitting ? <><Loader2 className="animate-spin" size={20} /> Processing...</> : 'Save & Connect'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Grid */}
//       <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
//         {loading ? (
//           <div style={{ textAlign: 'center', marginTop: '100px', color: '#6b7280' }}>Loading machines...</div>
//         ) : (
//           /* minmax increased to 380px for larger cards */
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '24px' }}>
//             {machineCards.map(card => (
//               <div 
//                 key={card.id} 
//                 onClick={() => handleCardClick(card)}
//                 style={{ 
//                   backgroundColor: 'white', 
//                   borderRadius: '16px', 
//                   padding: '24px', 
//                   borderLeft: `8px solid ${card.isConnected ? '#129990' : '#d1d5db'}`, 
//                   boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', 
//                   cursor: card.isConnected ? 'pointer' : 'default' 
//                 }}
//               >
//                 <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', alignItems: 'center' }}>
//                   {/* Image Container increased to 110px */}
//                   <div style={{ 
//                     width: '110px', 
//                     height: '110px', 
//                     backgroundColor: '#f3f4f6', 
//                     borderRadius: '12px', 
//                     display: 'flex', 
//                     alignItems: 'center', 
//                     justifyContent: 'center', 
//                     overflow: 'hidden',
//                     border: '1px solid #e5e7eb',
//                     flexShrink: 0 
//                   }}>
//                     {card.imageUrl ? (
//                       <img 
//                         src={`http://localhost:9679${card.imageUrl}`} 
//                         alt="machine" 
//                         style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
//                         onError={(e) => { e.target.onerror = null; e.target.src = ''; }} 
//                       />
//                     ) : (
//                       <Server size={40} color="#9ca3af" />
//                     )}
//                   </div>
                  
//                   <div style={{ flex: 1 }}>
//                     <h3 style={{ margin: '0 0 4px 0', color: '#111827', fontSize: '20px', fontWeight: 'bold' }}>{card.name}</h3>
//                     <p style={{ margin: 0, fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>{card.ip_address}:{card.port}</p>
//                     <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: '#9ca3af' }}>ID: {card.id}</p>
//                   </div>
//                 </div>
                
//                 <button 
//                   onClick={(e) => handleConnectMachine(e, card)}
//                   disabled={card.isConnected || connectingMachines.has(card.id)}
//                   style={{ 
//                     width: '100%', 
//                     padding: '12px', 
//                     borderRadius: '8px', 
//                     border: 'none', 
//                     backgroundColor: card.isConnected ? '#dcfce7' : '#096B68', 
//                     color: card.isConnected ? '#166534' : 'white', 
//                     fontWeight: '700', 
//                     cursor: card.isConnected ? 'default' : 'pointer' 
//                   }}
//                 >
//                   {connectingMachines.has(card.id) ? 'Linking...' : card.isConnected ? '● Online' : 'Connect Machine'}
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// const inputStyle = {
//   width: '100%',
//   padding: '10px',
//   borderRadius: '6px',
//   border: '1px solid #d1d5db',
//   marginTop: '4px',
//   fontSize: '14px',
//   outline: 'none',
//   boxSizing: 'border-box'
// };

// const iconInputStyle = {
//   position: 'absolute',
//   left: '10px',
//   top: '35px',
//   color: '#9ca3af'
// };

// export default OPCUADashboard;

import React, { useState, useEffect, useRef } from 'react';
import { Server, Plus, X, Settings, Shield, User, Lock, Image, Loader2 } from 'lucide-react';
import MachineDetailView from './MachineDetailView';
import OperatorMachineView from './OperatorMachineView';

const OPCUADashboard = ({ userRole = 'Admin' }) => {
  const [showAddMachinePopup, setShowAddMachinePopup] = useState(false);
  const [machineCards, setMachineCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [connectingMachines, setConnectingMachines] = useState(new Set());
  
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    machine_name: '',
    ip: '',
    port: '',
    username: '',
    password: '',
    image: null
  });

  useEffect(() => {
    loadMachinesFromDatabase();
  }, []);

  const loadMachinesFromDatabase = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:9679/opcua-connections');
      const data = await response.json();
      
      let connections = data.status === 'success' ? data.data : [];

      const cards = connections.map(conn => ({
        id: conn.id,
        name: conn.machine_name,
        endpoint: conn.endpoint_url,
        connectionId: conn.id,
        ip_address: conn.ip_address,
        port: conn.port,
        imageUrl: conn.image_url, 
        isConnected: conn.status && conn.status.includes('Connected') 
      }));

      setMachineCards(cards);
    } catch (error) {
      console.error('❌ Error loading machines:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData(prev => ({ ...prev, image: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleAddMachine = async () => {
    if (!formData.machine_name || !formData.ip || !formData.port) {
      alert('Please fill the required fields (Name, IP, Port)');
      return;
    }

    setSubmitting(true);
    try {
      const body = new FormData();
      body.append('machine_name', formData.machine_name);
      body.append('ip', formData.ip);
      body.append('port', formData.port);
      if (formData.username) body.append('username', formData.username);
      if (formData.password) body.append('password', formData.password);
      if (formData.image) body.append('image', formData.image);

      const response = await fetch('http://localhost:9679/opcua/handshake-connect', {
        method: 'POST',
        body: body,
      });
      
      const data = await response.json();

      if (data.status === 'success') {
        const newConnectionId = data.connection_id;
        await establishConnection(newConnectionId);
        setShowAddMachinePopup(false);
        setFormData({ machine_name: '', ip: '', port: '', username: '', password: '', image: null });
        await loadMachinesFromDatabase();
      } else {
        alert(data.message || 'Handshake failed');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Network error connecting to backend');
    } finally {
      setSubmitting(false);
    }
  };

  const establishConnection = async (id) => {
    try {
      const response = await fetch(`http://localhost:9679/opcua/connect/${id}`, {
        method: 'POST'
      });
      const result = await response.json();
      if (result.status === 'success') {
        setMachineCards(prev => prev.map(c => c.id === id ? { ...c, isConnected: true } : c));
        return true;
      }
      return false;
    } catch (e) {
      console.error("Connection failed", e);
      return false;
    }
  };

  const handleConnectMachine = async (e, card) => {
    e.stopPropagation();
    if (card.isConnected) return;

    setConnectingMachines(prev => new Set(prev).add(card.id));
    const success = await establishConnection(card.connectionId);
    
    if (success) {
      alert(`✅ Session established for ${card.name}`);
    } else {
      alert(`❌ Failed to establish session`);
    }
    
    setConnectingMachines(prev => {
      const newSet = new Set(prev);
      newSet.delete(card.id);
      return newSet;
    });
  };

  const handleCardClick = (card) => {
    if (card.isConnected) {
      setSelectedMachine(card);
    } else {
      alert('Please connect to the machine first');
    }
  };

  // Role-based view rendering
  if (selectedMachine) {
    // Show OperatorMachineView for operators, MachineDetailView for admins
    if (userRole === 'Operator') {
      return (
        <OperatorMachineView 
          machine={selectedMachine} 
          onBack={() => setSelectedMachine(null)} 
        />
      );
    } else {
      return (
        <MachineDetailView 
          machine={selectedMachine} 
          onBack={() => setSelectedMachine(null)} 
        />
      );
    }
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f0f9f8' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 32px', borderBottom: '1px solid #d1e9e6' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#096B68', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Server size={28} /> OPC UA Client Dashboard
          <span style={{
            fontSize: '13px',
            backgroundColor: userRole === 'Admin' ? '#dbeafe' : '#fef3c7',
            color: userRole === 'Admin' ? '#1e40af' : '#92400e',
            padding: '4px 12px',
            borderRadius: '12px',
            fontWeight: '700'
          }}>
            {userRole}
          </span>
        </h1>
        {userRole === 'Admin' && (
          <button 
            onClick={() => setShowAddMachinePopup(true)}
            style={{ backgroundColor: '#129990', color: 'white', padding: '10px 20px', borderRadius: '6px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Plus size={18} /> Add Machine
          </button>
        )}
      </div>

      {/* Add Machine Popup (Admin Only) */}
      {showAddMachinePopup && userRole === 'Admin' && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '32px', width: '550px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#096B68' }}>Configuration</h2>
              <button onClick={() => setShowAddMachinePopup(false)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><X size={24} /></button>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151' }}>Machine Name *</label>
                  <input name="machine_name" onChange={handleInputChange} style={inputStyle} placeholder="Line 1 Mkr" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151' }}>IP Address *</label>
                  <input name="ip" onChange={handleInputChange} style={inputStyle} placeholder="127.0.0.1" />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151' }}>Port *</label>
                <input name="port" type="number" onChange={handleInputChange} style={inputStyle} placeholder="4840" />
              </div>
              <hr style={{ border: '0', borderTop: '1px solid #e5e7eb', margin: '8px 0' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#096B68', fontWeight: 'bold', fontSize: '14px' }}>
                <Shield size={16} /> Security Settings (Optional)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ position: 'relative' }}>
                  <User size={14} style={iconInputStyle} />
                  <input name="username" onChange={handleInputChange} style={{ ...inputStyle, paddingLeft: '32px' }} placeholder="Username" />
                </div>
                <div style={{ position: 'relative' }}>
                  <Lock size={14} style={iconInputStyle} />
                  <input name="password" type="password" onChange={handleInputChange} style={{ ...inputStyle, paddingLeft: '32px' }} placeholder="Password" />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Machine Image</label>
                <div 
                  onClick={() => fileInputRef.current.click()}
                  style={{ border: '2px dashed #90D1CA', padding: '16px', borderRadius: '8px', textAlign: 'center', cursor: 'pointer', backgroundColor: '#f9fafb' }}
                >
                  <Image size={24} color="#129990" style={{ margin: '0 auto 8px' }} />
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>
                    {formData.image ? formData.image.name : 'Click to upload machine photo'}
                  </span>
                  <input type="file" ref={fileInputRef} name="image" onChange={handleInputChange} hidden accept="image/*" />
                </div>
              </div>
              <button 
                onClick={handleAddMachine} 
                disabled={submitting}
                style={{ backgroundColor: submitting ? '#90D1CA' : '#129990', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: submitting ? 'not-allowed' : 'pointer', marginTop: '12px', display: 'flex', justifyContent: 'center', gap: '10px' }}
              >
                {submitting ? <><Loader2 className="animate-spin" size={20} /> Processing...</> : 'Save & Connect'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
        {loading ? (
          <div style={{ textAlign: 'center', marginTop: '100px', color: '#6b7280' }}>Loading machines...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '24px' }}>
            {machineCards.map(card => (
              <div 
                key={card.id} 
                onClick={() => handleCardClick(card)}
                style={{ 
                  backgroundColor: 'white', 
                  borderRadius: '16px', 
                  padding: '24px', 
                  borderLeft: `8px solid ${card.isConnected ? '#129990' : '#d1d5db'}`, 
                  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', 
                  cursor: card.isConnected ? 'pointer' : 'default',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={(e) => {
                  if (card.isConnected) {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (card.isConnected) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
                  }
                }}
              >
                <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', alignItems: 'center' }}>
                  <div style={{ 
                    width: '110px', 
                    height: '110px', 
                    backgroundColor: '#f3f4f6', 
                    borderRadius: '12px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    overflow: 'hidden',
                    border: '1px solid #e5e7eb',
                    flexShrink: 0 
                  }}>
                    {card.imageUrl ? (
                      <img 
                        src={`http://localhost:9679${card.imageUrl}`} 
                        alt="machine" 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                        onError={(e) => { e.target.onerror = null; e.target.src = ''; }} 
                      />
                    ) : (
                      <Server size={40} color="#9ca3af" />
                    )}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: '0 0 4px 0', color: '#111827', fontSize: '20px', fontWeight: 'bold' }}>{card.name}</h3>
                    <p style={{ margin: 0, fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>{card.ip_address}:{card.port}</p>
                    <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: '#9ca3af' }}>ID: {card.id}</p>
                  </div>
                </div>
                
                <button 
                  onClick={(e) => handleConnectMachine(e, card)}
                  disabled={card.isConnected || connectingMachines.has(card.id)}
                  style={{ 
                    width: '100%', 
                    padding: '12px', 
                    borderRadius: '8px', 
                    border: 'none', 
                    backgroundColor: card.isConnected ? '#dcfce7' : '#096B68', 
                    color: card.isConnected ? '#166534' : 'white', 
                    fontWeight: '700', 
                    cursor: card.isConnected ? 'default' : 'pointer' 
                  }}
                >
                  {connectingMachines.has(card.id) ? 'Linking...' : card.isConnected ? '● Online' : 'Connect Machine'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  borderRadius: '6px',
  border: '1px solid #d1d5db',
  marginTop: '4px',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box'
};

const iconInputStyle = {
  position: 'absolute',
  left: '10px',
  top: '35px',
  color: '#9ca3af'
};

export default OPCUADashboard;