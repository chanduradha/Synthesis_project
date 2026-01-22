// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowLeft, Settings, Folder, FolderOpen, ChevronRight, ChevronDown, Circle, Trash2 } from 'lucide-react';
// import MachineStandards from './MachineStandards';

// const MachineDetailView = ({ machine, onBack }) => {
//   const [nodeTree, setNodeTree] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
//   const [dataAccessItems, setDataAccessItems] = useState([]);
//   const [draggedNode, setDraggedNode] = useState(null);
//   const [connectionId, setConnectionId] = useState(null);
//   const [showMachineStandards, setShowMachineStandards] = useState(false);
//   const [parameterTable, setParameterTable] = useState({
//     statter: null,
//     tolling: null,
//     wirespool: null,
//     winding: null
//   });
//   const wsRef = useRef(null);
//   const wsStateRef = useRef(0);

//   // ✅ Load node structure when machine is selected
//   useEffect(() => {
//     if (machine) {
//       loadNodeStructure();
//     }
//   }, [machine]);

//   const loadNodeStructure = async () => {
//     setLoading(true);
//     try {
//       console.log('📡 Fetching nodes for machine:', machine.name);
//       const response = await fetch(
//         `http://localhost:9679/browse_server_nodes/${machine.connectionId}`
//       );
//       const data = await response.json();

//       if (data.status === 'success') {
//         setNodeTree(data.node_structure);
//         setConnectionId(machine.connectionId);
//         console.log('✅ Nodes loaded for machine:', machine.name);
//       } else {
//         console.error('Failed to load nodes:', data.message);
//         alert('Failed to load node structure');
//       }
//     } catch (error) {
//       console.error('Error loading nodes:', error);
//       alert('Error loading nodes');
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
//           console.log('WebSocket connected for machine:', machine.name);
          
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
            
//             if (response.status === 'connected' || response.status === 'error' || response.warning) {
//               return;
//             }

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
//   }, [connectionId, dataAccessItems, parameterTable, machine.name]);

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
//       } catch (error) {
//         console.error('Error sending message:', error);
//       }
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

//   if (showMachineStandards) {
//     return (
//       <MachineStandards 
//         connectionId={machine.connectionId}
//         onBack={() => setShowMachineStandards(false)}
//       />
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
//         <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
//           <button 
//             onClick={onBack}
//             style={{
//               background: 'none',
//               border: 'none',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               color: '#096B68',
//               fontWeight: '500',
//               fontSize: '16px',
//               padding: '8px 12px',
//               borderRadius: '6px',
//               transition: 'background-color 0.2s'
//             }}
//             onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e8f8f6'}
//             onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//           >
//             <ArrowLeft size={20} />
//             Back to Machines
//           </button>
//           <div style={{ borderLeft: '2px solid #d1e9e6', paddingLeft: '16px', height: '24px' }} />
//           <h1 style={{ 
//             fontSize: '24px', 
//             fontWeight: 'bold',
//             color: '#096B68',
//             margin: 0
//           }}>
//             {machine.name}
//           </h1>
//           <span style={{ fontSize: '12px', color: '#6b7280', fontFamily: 'monospace' }}>
//             {machine.endpoint}
//           </span>
//         </div>
//         <button 
//           onClick={() => setShowMachineStandards(true)}
//           style={{
//             backgroundColor: '#F4C430',
//             color: '#096B68',
//             padding: '10px 20px',
//             borderRadius: '6px',
//             border: 'none',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px',
//             fontWeight: '500'
//           }}
//         >
//           Machine Standards
//         </button>
//       </div>

//       {/* Main Content */}
//       <div style={{ 
//         flex: 1,
//         display: 'flex',
//         overflow: 'hidden',
//         gap: 0
//       }}>
//         {/* Left Side - Node Tree */}
//         <div style={{ 
//           flex: 1,
//           overflowY: 'auto',
//           overflowX: 'hidden',
//           padding: '24px 32px',
//           backgroundColor: '#f0f9f8'
//         }}>
//           {nodeTree ? (
//             <div style={{ 
//               backgroundColor: 'white', 
//               borderRadius: '8px',
//               boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//               padding: '16px'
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
//                 (Drag parameters to monitor them)
//               </p>
//               <div style={{ 
//                 border: '1px solid #d1e9e6',
//                 borderRadius: '6px',
//                 padding: '10px',
//                 maxHeight: 'calc(100vh - 200px)',
//                 overflowY: 'auto',
//                 backgroundColor: '#ffffff'
//               }}>
//                 {renderNodeTree(nodeTree)}
//               </div>
//             </div>
//           ) : (
//             <div style={{
//               backgroundColor: 'white',
//               borderRadius: '8px',
//               boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
//               padding: '40px 24px',
//               textAlign: 'center'
//             }}>
//               <p style={{ color: '#6b7280' }}>
//                 {loading ? 'Loading node structure...' : 'No nodes available'}
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Right Side - Parameter Monitor & Data Access */}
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
//               Connection ID: {machine.connectionId}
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
//                     Drag parameters to monitor them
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

// export default MachineDetailView;



// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowLeft, Folder, FolderOpen, ChevronRight, ChevronDown, Circle, Trash2, Activity, Save } from 'lucide-react';
// import MachineStandards from './MachineStandards';

// const MachineDetailView = ({ machine, onBack }) => {
//   const [nodeTree, setNodeTree] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false); // New state for save button loading
//   const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
//   const [dataAccessItems, setDataAccessItems] = useState([]);
//   const [draggedNode, setDraggedNode] = useState(null);
//   const [connectionId, setConnectionId] = useState(null);
//   const [showMachineStandards, setShowMachineStandards] = useState(false);
  
//   // State for the Top Configuration Boxes
//   const [parameterTable, setParameterTable] = useState({
//     statter: null,
//     tolling: null,
//     wirespool: null,
//     winding: null
//   });

//   // State for the Live Mapping Table
//   const [mappingLiveData, setMappingLiveData] = useState({
//     stator: { value: '...', status: '...', datatype: '...' },
//     tooling: { value: '...', status: '...', datatype: '...' },
//     spool: { value: '...', status: '...', datatype: '...' },
//     winding_program: { value: '...', status: '...', datatype: '...' }
//   });

//   const wsRef = useRef(null);
//   const wsMappingRef = useRef(null);

//   useEffect(() => {
//     if (machine) {
//       setConnectionId(machine.connectionId);
//       loadNodeStructure(machine.connectionId);
//     }
//   }, [machine]);

//   const loadNodeStructure = async (id) => {
//     setLoading(true);
//     try {
//       const response = await fetch(`http://localhost:9679/browse_server_nodes/${id}`);
//       const data = await response.json();
//       if (data.status === 'success') {
//         setNodeTree(data.node_structure);
//       }
//     } catch (error) {
//       console.error('Error loading nodes:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const safeSend = (ws, payload) => {
//     if (ws && ws.readyState === WebSocket.OPEN) {
//       ws.send(JSON.stringify(payload));
//     }
//   };

//   // ✅ MANUAL SAVE FUNCTION (Triggered only by button click)
//   const handleSaveConfiguration = async () => {
//     setSaving(true);
//     try {
//       const payload = {
//         opcua_connection_id: machine.connectionId,
//         stator: parameterTable.statter?.nodeId || "",
//         tooling: parameterTable.tolling?.nodeId || "",
//         spool: parameterTable.wirespool?.nodeId || "",
//         winding_program: parameterTable.winding?.nodeId || "",
//         status: "Active",
//         Greece: "NA"
//       };

//       const response = await fetch('http://localhost:9679/opcua-node-mappings', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload)
//       });

//       if (response.ok) {
//         alert("Configuration saved successfully!");
//       }
//     } catch (error) {
//       console.error("Error saving mapping:", error);
//       alert("Failed to save configuration.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // WebSocket 1: Ad-hoc Data Access
//   useEffect(() => {
//     if (!connectionId) return;
//     const connectGeneralWS = () => {
//       wsRef.current = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes/`);
//       wsRef.current.onopen = () => {
//         const nodes = dataAccessItems.map(item => ({ node_id: item.nodeId, display_name: item.displayName }));
//         if (nodes.length > 0) safeSend(wsRef.current, { connection_id: connectionId, nodes, interval: 1 });
//       };
//       wsRef.current.onmessage = (event) => {
//         const response = JSON.parse(event.data);
//         if (response.status === 'success' && response.data) {
//           setDataAccessItems(prev => prev.map(item => {
//             const live = response.data.find(d => d.node_id === item.nodeId);
//             return live ? { ...item, value: live.value, timestamp: new Date().toLocaleTimeString() } : item;
//           }));
//         }
//       };
//       wsRef.current.onclose = () => setTimeout(connectGeneralWS, 3000);
//     };
//     connectGeneralWS();
//     return () => wsRef.current?.close();
//   }, [connectionId, dataAccessItems.length]);

//   // WebSocket 2: Live Mapping
//   useEffect(() => {
//     if (!connectionId) return;
//     const connectMappingWS = () => {
//       wsMappingRef.current = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes_from_mapping/`);
//       wsMappingRef.current.onopen = () => safeSend(wsMappingRef.current, { connection_id: connectionId, interval: 1 });
//       wsMappingRef.current.onmessage = (event) => {
//         try {
//           const response = JSON.parse(event.data);
//           if (response.status === 'success' && response.data) setMappingLiveData(response.data);
//         } catch (e) { console.error("WS parsing error", e); }
//       };
//       wsMappingRef.current.onclose = () => setTimeout(connectMappingWS, 3000);
//     };
//     connectMappingWS();
//     return () => wsMappingRef.current?.close();
//   }, [connectionId]);

//   const formatNodeId = (nodeIdStr) => {
//     const identifierMatch = nodeIdStr.match(/Identifier=(\d+)/);
//     const namespaceMatch = nodeIdStr.match(/NamespaceIndex=(\d+)/);
//     if (identifierMatch && namespaceMatch) return `ns=${namespaceMatch[1]};i=${identifierMatch[1]}`;
//     return nodeIdStr;
//   };

//   const handleDrop = (e, dropTarget = null) => {
//     e.preventDefault();
//     if (!draggedNode) return;
//     const formattedId = formatNodeId(draggedNode.node_id);
//     const newItem = {
//       id: Date.now(),
//       displayName: draggedNode.display_name,
//       nodeId: formattedId,
//       value: '...',
//       timestamp: new Date().toLocaleTimeString()
//     };

//     if (dropTarget) {
//       setParameterTable(prev => ({ ...prev, [dropTarget]: newItem }));
//       // ✅ Removed automatic save call here
//     } else {
//       setDataAccessItems([...dataAccessItems, newItem]);
//     }
//     setDraggedNode(null);
//   };

//   const renderNodeTree = (node, level = 0) => {
//     if (!node) return null;
//     const hasChildren = node.children && node.children.length > 0;
//     const isExpanded = expandedNodes.has(node.node_id);
//     return (
//       <div key={node.node_id}>
//         <div
//           draggable={!hasChildren}
//           onDragStart={() => setDraggedNode(node)}
//           onClick={() => hasChildren && setExpandedNodes(prev => {
//             const next = new Set(prev);
//             isExpanded ? next.delete(node.node_id) : next.add(node.node_id);
//             return next;
//           })}
//           style={{
//             display: 'flex', alignItems: 'center', padding: '6px 8px',
//             paddingLeft: `${level * 20 + 8}px`, cursor: hasChildren ? 'pointer' : 'grab',
//             backgroundColor: 'transparent', userSelect: 'none'
//           }}
//         >
//           {hasChildren ? (
//             <>
//               {isExpanded ? <ChevronDown size={16} color="#096B68" /> : <ChevronRight size={16} color="#096B68" />}
//               {isExpanded ? <FolderOpen size={16} color="#F4C430" style={{ margin: '0 8px' }} /> : <Folder size={16} color="#F4C430" style={{ margin: '0 8px' }} />}
//             </>
//           ) : (
//             <><div style={{ width: '16px', marginRight: '4px' }} /><Circle size={12} color="#129990" fill="#129990" style={{ marginRight: '8px' }} /></>
//           )}
//           <span style={{ fontSize: '13px', color: '#096B68' }}>{node.display_name}</span>
//         </div>
//         {hasChildren && isExpanded && node.children.map(child => renderNodeTree(child, level + 1))}
//       </div>
//     );
//   };

//   const ParameterTableCell = ({ column, item }) => (
//     <div
//       onDragOver={(e) => e.preventDefault()}
//       onDrop={(e) => handleDrop(e, column)}
//       style={{
//         flex: 1, padding: '12px', border: '2px dashed #90D1CA', borderRadius: '6px',
//         backgroundColor: item ? '#ffffff' : '#f9fafb', minHeight: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center'
//       }}
//     >
//       {item ? (
//         <div style={{ position: 'relative' }}>
//           <div style={{ fontSize: '9px', color: '#6b7280', fontFamily: 'monospace' }}>{item.nodeId}</div>
//           <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#129990' }}>{item.displayName}</div>
//           <button onClick={() => setParameterTable(prev => ({ ...prev, [column]: null }))} style={{ position: 'absolute', top: -5, right: -5, color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}>
//             <Trash2 size={12}/>
//           </button>
//         </div>
//       ) : (
//         <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: '11px' }}>Drop node here</div>
//       )}
//     </div>
//   );

//   return (
//     <div style={{ height: '100vh', backgroundColor: '#f0f9f8', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
//       {/* Header */}
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', borderBottom: '1px solid #d1e9e6', backgroundColor: '#f0f9f8' }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
//           <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#096B68', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
//             <ArrowLeft size={20} /> Back
//           </button>
//           <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>{machine.name}</h1>
//         </div>
//         <button onClick={() => setShowMachineStandards(true)} style={{ backgroundColor: '#F4C430', color: '#096B68', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Machine Standards</button>
//       </div>

//       <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
//         <div style={{ width: '400px', padding: '20px', overflowY: 'auto', borderRight: '1px solid #d1e9e6' }}>
//           <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', height: '100%', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>OPC UA Node Structure</h2>
//             {loading ? <p>Loading nodes...</p> : renderNodeTree(nodeTree)}
//           </div>
//         </div>

//         <div style={{ flex: 1, backgroundColor: 'white', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
//           {/* Section 1: Configuration (Drop Target) with SAVE button */}
//           <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//               <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                 <Activity size={18} color="#096B68" />
//                 <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68' }}>Parameter Monitor Configuration</h2>
//               </div>
              
//               {/* ✅ NEW SAVE BUTTON */}
//               <button 
//                 onClick={handleSaveConfiguration}
//                 disabled={saving}
//                 style={{ 
//                   display: 'flex', alignItems: 'center', gap: '8px', 
//                   backgroundColor: '#129990', color: 'white', padding: '8px 16px', 
//                   borderRadius: '6px', border: 'none', cursor: saving ? 'not-allowed' : 'pointer',
//                   opacity: saving ? 0.7 : 1, fontWeight: '600'
//                 }}
//               >
//                 <Save size={16} /> {saving ? "Saving..." : "Save Configuration"}
//               </button>
//             </div>

//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
//               <ParameterTableCell column="statter" item={parameterTable.statter} />
//               <ParameterTableCell column="tolling" item={parameterTable.tolling} />
//               <ParameterTableCell column="wirespool" item={parameterTable.wirespool} />
//               <ParameterTableCell column="winding" item={parameterTable.winding} />
//             </div>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', textAlign: 'center', fontSize: '12px', color: '#475569', marginTop: '10px', fontWeight: 'bold' }}>
//               <div>STATTER</div><div>TOLLING</div><div>WIRESPOOL</div><div>WINDING</div>
//             </div>
//           </div>

//           {/* Section 2: Live Values Table */}
//           <div style={{ padding: '24px' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>Live Mapping Values (Continuous)</h2>
//             <div style={{ borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
//                 <thead style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>
//                   <tr>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Parameter</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Live Value</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Type</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {['stator', 'tooling', 'spool', 'winding_program'].map((key) => {
//                     const data = mappingLiveData[key];
//                     return (
//                       <tr key={key} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '12px', fontWeight: '600', textTransform: 'uppercase' }}>{key.replace('_', ' ')}</td>
//                         <td style={{ padding: '12px', color: '#0891b2', fontWeight: '800' }}>{data?.value !== undefined ? String(data.value) : '...'}</td>
//                         <td style={{ padding: '12px' }}>
//                            <span style={{ backgroundColor: data?.status === 'Good' ? '#dcfce7' : '#fee2e2', padding: '4px 8px', borderRadius: '6px', fontSize: '11px' }}>
//                              {data?.status || 'Waiting...'}
//                            </span>
//                         </td>
//                         <td style={{ padding: '12px' }}>{data?.datatype || 'N/A'}</td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Section 3: Data Access View */}
//           <div style={{ padding: '24px' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>Data Access View (Ad-hoc)</h2>
//             <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => handleDrop(e)} style={{ border: '2px dashed #cbd5e1', borderRadius: '12px', minHeight: '150px', padding: '20px', backgroundColor: '#f8fafc' }}>
//               {dataAccessItems.length === 0 ? <p style={{ textAlign: 'center', color: '#94a3b8' }}>Drag nodes here</p> : (
//                 <table style={{ width: '100%' }}>
//                   <tbody>
//                     {dataAccessItems.map(item => (
//                       <tr key={item.id}>
//                         <td style={{ padding: '8px' }}>{item.displayName}</td>
//                         <td style={{ padding: '8px', color: '#129990', fontWeight: 'bold' }}>{item.value}</td>
//                         <td style={{ padding: '8px' }}><Trash2 size={16} color="#ef4444" style={{ cursor: 'pointer' }} onClick={() => setDataAccessItems(prev => prev.filter(i => i.id !== item.id))} /></td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//       {showMachineStandards && <MachineStandards onClose={() => setShowMachineStandards(false)} />}
//     </div>
//   );
// };

// export default MachineDetailView;



// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowLeft, Folder, FolderOpen, ChevronRight, ChevronDown, Circle, Trash2, Activity, Save, Settings } from 'lucide-react';
// import MachineStandards from './MachineStandards';

// const MachineDetailView = ({ machine, onBack }) => {
//   const [nodeTree, setNodeTree] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
//   const [dataAccessItems, setDataAccessItems] = useState([]);
//   const [draggedNode, setDraggedNode] = useState(null);
//   const [showMachineStandards, setShowMachineStandards] = useState(false);
  
//   // Extract Connection ID safely from the machine object
//   // Supports both 'id' or 'connectionId' property names
//   const connectionId = machine?.id || machine?.connectionId;

//   // State for the Top Configuration Boxes
//   const [parameterTable, setParameterTable] = useState({
//     statter: null,
//     tolling: null,
//     wirespool: null,
//     winding: null
//   });

//   // State for the Live Mapping Table
//   const [mappingLiveData, setMappingLiveData] = useState({
//     stator: { value: '...', status: '...', datatype: '...' },
//     tooling: { value: '...', status: '...', datatype: '...' },
//     spool: { value: '...', status: '...', datatype: '...' },
//     winding_program: { value: '...', status: '...', datatype: '...' }
//   });

//   const wsRef = useRef(null);
//   const wsMappingRef = useRef(null);

//   useEffect(() => {
//     if (connectionId) {
//       loadNodeStructure(connectionId);
//     }
//   }, [connectionId]);

//   const loadNodeStructure = async (id) => {
//     setLoading(true);
//     try {
//       const response = await fetch(`http://localhost:9679/browse_server_nodes/${id}`);
//       const data = await response.json();
//       if (data.status === 'success') {
//         setNodeTree(data.node_structure);
//       }
//     } catch (error) {
//       console.error('Error loading nodes:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const safeSend = (ws, payload) => {
//     if (ws && ws.readyState === WebSocket.OPEN) {
//       ws.send(JSON.stringify(payload));
//     }
//   };

//   const handleSaveConfiguration = async () => {
//     if (!connectionId) return;
//     setSaving(true);
//     try {
//       const payload = {
//         opcua_connection_id: connectionId,
//         stator: parameterTable.statter?.nodeId || "",
//         tooling: parameterTable.tolling?.nodeId || "",
//         spool: parameterTable.wirespool?.nodeId || "",
//         winding_program: parameterTable.winding?.nodeId || "",
//         status: "Active",
//         Greece: "NA"
//       };

//       const response = await fetch('http://localhost:9679/opcua-node-mappings', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload)
//       });

//       if (response.ok) {
//         alert("Configuration saved successfully!");
//       }
//     } catch (error) {
//       console.error("Error saving mapping:", error);
//       alert("Failed to save configuration.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // WebSocket 1: Ad-hoc Data Access
//   useEffect(() => {
//     if (!connectionId) return;
//     const connectGeneralWS = () => {
//       wsRef.current = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes/`);
//       wsRef.current.onopen = () => {
//         const nodes = dataAccessItems.map(item => ({ node_id: item.nodeId, display_name: item.displayName }));
//         if (nodes.length > 0) safeSend(wsRef.current, { connection_id: connectionId, nodes, interval: 1 });
//       };
//       wsRef.current.onmessage = (event) => {
//         const response = JSON.parse(event.data);
//         if (response.status === 'success' && response.data) {
//           setDataAccessItems(prev => prev.map(item => {
//             const live = response.data.find(d => d.node_id === item.nodeId);
//             return live ? { ...item, value: live.value, timestamp: new Date().toLocaleTimeString() } : item;
//           }));
//         }
//       };
//       wsRef.current.onclose = () => setTimeout(connectGeneralWS, 3000);
//     };
//     connectGeneralWS();
//     return () => wsRef.current?.close();
//   }, [connectionId, dataAccessItems.length]);

//   // WebSocket 2: Live Mapping
//   useEffect(() => {
//     if (!connectionId) return;
//     const connectMappingWS = () => {
//       wsMappingRef.current = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes_from_mapping/`);
//       wsMappingRef.current.onopen = () => safeSend(wsMappingRef.current, { connection_id: connectionId, interval: 1 });
//       wsMappingRef.current.onmessage = (event) => {
//         try {
//           const response = JSON.parse(event.data);
//           if (response.status === 'success' && response.data) setMappingLiveData(response.data);
//         } catch (e) { console.error("WS parsing error", e); }
//       };
//       wsMappingRef.current.onclose = () => setTimeout(connectMappingWS, 3000);
//     };
//     connectMappingWS();
//     return () => wsMappingRef.current?.close();
//   }, [connectionId]);

//   const formatNodeId = (nodeIdStr) => {
//     const identifierMatch = nodeIdStr.match(/Identifier=(\d+)/);
//     const namespaceMatch = nodeIdStr.match(/NamespaceIndex=(\d+)/);
//     if (identifierMatch && namespaceMatch) return `ns=${namespaceMatch[1]};i=${identifierMatch[1]}`;
//     return nodeIdStr;
//   };

//   const handleDrop = (e, dropTarget = null) => {
//     e.preventDefault();
//     if (!draggedNode) return;
//     const formattedId = formatNodeId(draggedNode.node_id);
//     const newItem = {
//       id: Date.now(),
//       displayName: draggedNode.display_name,
//       nodeId: formattedId,
//       value: '...',
//       timestamp: new Date().toLocaleTimeString()
//     };

//     if (dropTarget) {
//       setParameterTable(prev => ({ ...prev, [dropTarget]: newItem }));
//     } else {
//       setDataAccessItems([...dataAccessItems, newItem]);
//     }
//     setDraggedNode(null);
//   };

//   const renderNodeTree = (node, level = 0) => {
//     if (!node) return null;
//     const hasChildren = node.children && node.children.length > 0;
//     const isExpanded = expandedNodes.has(node.node_id);
//     return (
//       <div key={node.node_id}>
//         <div
//           draggable={!hasChildren}
//           onDragStart={() => setDraggedNode(node)}
//           onClick={() => hasChildren && setExpandedNodes(prev => {
//             const next = new Set(prev);
//             isExpanded ? next.delete(node.node_id) : next.add(node.node_id);
//             return next;
//           })}
//           style={{
//             display: 'flex', alignItems: 'center', padding: '6px 8px',
//             paddingLeft: `${level * 20 + 8}px`, cursor: hasChildren ? 'pointer' : 'grab',
//             backgroundColor: 'transparent', userSelect: 'none'
//           }}
//         >
//           {hasChildren ? (
//             <>
//               {isExpanded ? <ChevronDown size={16} color="#096B68" /> : <ChevronRight size={16} color="#096B68" />}
//               {isExpanded ? <FolderOpen size={16} color="#F4C430" style={{ margin: '0 8px' }} /> : <Folder size={16} color="#F4C430" style={{ margin: '0 8px' }} />}
//             </>
//           ) : (
//             <><div style={{ width: '16px', marginRight: '4px' }} /><Circle size={12} color="#129990" fill="#129990" style={{ marginRight: '8px' }} /></>
//           )}
//           <span style={{ fontSize: '13px', color: '#096B68' }}>{node.display_name}</span>
//         </div>
//         {hasChildren && isExpanded && node.children.map(child => renderNodeTree(child, level + 1))}
//       </div>
//     );
//   };

//   const ParameterTableCell = ({ column, item }) => (
//     <div
//       onDragOver={(e) => e.preventDefault()}
//       onDrop={(e) => handleDrop(e, column)}
//       style={{
//         flex: 1, padding: '12px', border: '2px dashed #90D1CA', borderRadius: '6px',
//         backgroundColor: item ? '#ffffff' : '#f9fafb', minHeight: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center'
//       }}
//     >
//       {item ? (
//         <div style={{ position: 'relative' }}>
//           <div style={{ fontSize: '9px', color: '#6b7280', fontFamily: 'monospace' }}>{item.nodeId}</div>
//           <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#129990' }}>{item.displayName}</div>
//           <button onClick={() => setParameterTable(prev => ({ ...prev, [column]: null }))} style={{ position: 'absolute', top: -5, right: -5, color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}>
//             <Trash2 size={12}/>
//           </button>
//         </div>
//       ) : (
//         <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: '11px' }}>Drop node here</div>
//       )}
//     </div>
//   );

//   // SWITCHING LOGIC: If showMachineStandards is true, we show that component instead
//   if (showMachineStandards) {
//     return (
//       <MachineStandards 
//         connectionId={connectionId} 
//         onBack={() => setShowMachineStandards(false)} 
//       />
//     );
//   }

//   return (
//     <div style={{ height: '100vh', backgroundColor: '#f0f9f8', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
//       {/* Header */}
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', borderBottom: '1px solid #d1e9e6', backgroundColor: '#f0f9f8' }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
//           <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#096B68', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
//             <ArrowLeft size={20} /> Back
//           </button>
//           <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>{machine.name}</h1>
//         </div>
//         <button 
//           onClick={() => setShowMachineStandards(true)} 
//           style={{ 
//             backgroundColor: '#F4C430', 
//             color: '#096B68', 
//             padding: '10px 20px', 
//             borderRadius: '8px', 
//             border: 'none', 
//             cursor: 'pointer', 
//             fontWeight: 'bold',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px'
//           }}
//         >
//           <Settings size={18} />
//           Machine Standards
//         </button>
//       </div>

//       <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
//         <div style={{ width: '400px', padding: '20px', overflowY: 'auto', borderRight: '1px solid #d1e9e6' }}>
//           <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', height: '100%', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>OPC UA Node Structure</h2>
//             {loading ? <p>Loading nodes...</p> : renderNodeTree(nodeTree)}
//           </div>
//         </div>

//         <div style={{ flex: 1, backgroundColor: 'white', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
//           {/* Section 1: Configuration (Drop Target) with SAVE button */}
//           <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//               <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                 <Activity size={18} color="#096B68" />
//                 <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68' }}>Parameter Monitor Configuration</h2>
//               </div>
              
//               <button 
//                 onClick={handleSaveConfiguration}
//                 disabled={saving}
//                 style={{ 
//                   display: 'flex', alignItems: 'center', gap: '8px', 
//                   backgroundColor: '#129990', color: 'white', padding: '8px 16px', 
//                   borderRadius: '6px', border: 'none', cursor: saving ? 'not-allowed' : 'pointer',
//                   opacity: saving ? 0.7 : 1, fontWeight: '600'
//                 }}
//               >
//                 <Save size={16} /> {saving ? "Saving..." : "Save Configuration"}
//               </button>
//             </div>

//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
//               <ParameterTableCell column="statter" item={parameterTable.statter} />
//               <ParameterTableCell column="tolling" item={parameterTable.tolling} />
//               <ParameterTableCell column="wirespool" item={parameterTable.wirespool} />
//               <ParameterTableCell column="winding" item={parameterTable.winding} />
//             </div>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', textAlign: 'center', fontSize: '12px', color: '#475569', marginTop: '10px', fontWeight: 'bold' }}>
//               <div>STATTER</div><div>TOLLING</div><div>WIRESPOOL</div><div>WINDING</div>
//             </div>
//           </div>

//           {/* Section 2: Live Values Table */}
//           <div style={{ padding: '24px' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>Live Mapping Values (Continuous)</h2>
//             <div style={{ borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
//                 <thead style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>
//                   <tr>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Parameter</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Live Value</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Type</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {['stator', 'tooling', 'spool', 'winding_program'].map((key) => {
//                     const data = mappingLiveData[key];
//                     return (
//                       <tr key={key} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '12px', fontWeight: '600', textTransform: 'uppercase' }}>{key.replace('_', ' ')}</td>
//                         <td style={{ padding: '12px', color: '#0891b2', fontWeight: '800' }}>{data?.value !== undefined ? String(data.value) : '...'}</td>
//                         <td style={{ padding: '12px' }}>
//                            <span style={{ backgroundColor: data?.status === 'Good' ? '#dcfce7' : '#fee2e2', padding: '4px 8px', borderRadius: '6px', fontSize: '11px' }}>
//                              {data?.status || 'Waiting...'}
//                            </span>
//                         </td>
//                         <td style={{ padding: '12px' }}>{data?.datatype || 'N/A'}</td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Section 3: Data Access View */}
//           <div style={{ padding: '24px' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>Data Access View (Ad-hoc)</h2>
//             <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => handleDrop(e)} style={{ border: '2px dashed #cbd5e1', borderRadius: '12px', minHeight: '150px', padding: '20px', backgroundColor: '#f8fafc' }}>
//               {dataAccessItems.length === 0 ? <p style={{ textAlign: 'center', color: '#94a3b8' }}>Drag nodes here</p> : (
//                 <table style={{ width: '100%' }}>
//                   <tbody>
//                     {dataAccessItems.map(item => (
//                       <tr key={item.id}>
//                         <td style={{ padding: '8px' }}>{item.displayName}</td>
//                         <td style={{ padding: '8px', color: '#129990', fontWeight: 'bold' }}>{item.value}</td>
//                         <td style={{ padding: '8px' }}><Trash2 size={16} color="#ef4444" style={{ cursor: 'pointer' }} onClick={() => setDataAccessItems(prev => prev.filter(i => i.id !== item.id))} /></td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MachineDetailView;


// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowLeft, Folder, FolderOpen, ChevronRight, ChevronDown, Circle, Trash2, Activity, Save, Settings, ShieldCheck } from 'lucide-react';
// import MachineStandards from './MachineStandards';

// const MachineDetailView = ({ machine, onBack }) => {
//   const [nodeTree, setNodeTree] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
//   const [dataAccessItems, setDataAccessItems] = useState([]);
//   const [draggedNode, setDraggedNode] = useState(null);
//   const [showMachineStandards, setShowMachineStandards] = useState(false);

//   // Validation States
//   const [isValidationEnabled, setIsValidationEnabled] = useState(false);
//   const [validationMatch, setValidationMatch] = useState(null); 
  
//   const connectionId = machine?.id || machine?.connectionId;

//   // State updated with Status and Axis Speed
//   const [parameterTable, setParameterTable] = useState({
//     statter: null,
//     tolling: null,
//     wirespool: null,
//     winding: null,
//     status: null,
//     axisSpeed: null
//   });

//   const [mappingLiveData, setMappingLiveData] = useState({
//     stator: { value: '...', status: '...', datatype: '...' },
//     tooling: { value: '...', status: '...', datatype: '...' },
//     spool: { value: '...', status: '...', datatype: '...' },
//     winding_program: { value: '...', status: '...', datatype: '...' }
//   });

//   const wsMappingRef = useRef(null);
//   const wsValidationRef = useRef(null);

//   useEffect(() => {
//     if (connectionId) {
//       loadNodeStructure(connectionId);
//       fetchExistingMappings(connectionId);
//     }
//   }, [connectionId]);

//   const fetchExistingMappings = async (id) => {
//     try {
//       const response = await fetch(`http://localhost:9679/opcua/node-mappings11/${id}`);
//       const result = await response.json();
//       if (result.status === 'success' && result.data.length > 0) {
//         const latest = result.data[result.data.length - 1]; 
//         setParameterTable({
//           statter: latest.stator ? { nodeId: latest.stator, displayName: 'Stator Node' } : null,
//           tolling: latest.tooling ? { nodeId: latest.tooling, displayName: 'Tooling Node' } : null,
//           wirespool: latest.spool ? { nodeId: latest.spool, displayName: 'Spool Node' } : null,
//           winding: latest.winding_program ? { nodeId: latest.winding_program, displayName: 'Winding Node' } : null,
//           status: latest.status ? { nodeId: latest.status, displayName: 'Status Node' } : null,
//         axisSpeed: latest.Greece ? { nodeId: latest.Greece, displayName: 'Axis Speed Node' } : null
//         });
//       }
//     } catch (error) {
//       console.error('Error fetching existing mappings:', error);
//     }
//   };

//   const loadNodeStructure = async (id) => {
//     setLoading(true);
//     try {
//       const response = await fetch(`http://localhost:9679/browse_server_nodes/${id}`);
//       const data = await response.json();
//       if (data.status === 'success') {
//         setNodeTree(data.node_structure);
//       }
//     } catch (error) {
//       console.error('Error loading nodes:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Validation WebSocket logic
//   useEffect(() => {
//     if (!connectionId || !isValidationEnabled) {
//       setValidationMatch(null);
//       if (wsValidationRef.current) {
//         wsValidationRef.current.close();
//         wsValidationRef.current = null;
//       }
//       return;
//     }

//     const connectValidationWS = () => {
//       const socket = new WebSocket(`ws://localhost:9679/ws/opcua/monitor-and-validate/`);
//       wsValidationRef.current = socket;

//       socket.onopen = () => {
//         if (socket.readyState === WebSocket.OPEN) {
//           socket.send(JSON.stringify({ connection_id: connectionId, interval: 1 }));
//         }
//       };

//       socket.onmessage = (event) => {
//         const response = JSON.parse(event.data);
//         if (response.status === 'success') {
//           setValidationMatch(response.match);
//         }
//       };

//       socket.onclose = () => {
//         if (isValidationEnabled) setTimeout(connectValidationWS, 3000);
//       };
//     };

//     connectValidationWS();
//     return () => {
//         if (wsValidationRef.current) wsValidationRef.current.close();
//     };
//   }, [connectionId, isValidationEnabled]);

//   // Main Live Mapping WebSocket
//   useEffect(() => {
//     if (!connectionId) return;

//     const connectMappingWS = () => {
//       const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes_from_mapping/`);
//       wsMappingRef.current = socket;

//       socket.onopen = () => {
//         if (socket.readyState === WebSocket.OPEN) {
//           socket.send(JSON.stringify({ connection_id: connectionId, interval: 1 }));
//         }
//       };

//       socket.onmessage = (event) => {
//         try {
//           const response = JSON.parse(event.data);
//           if (response.status === 'success' && response.data) setMappingLiveData(response.data);
//         } catch (e) { 
//             console.error("WS parsing error", e); 
//         }
//       };

//       socket.onclose = () => {
//         setTimeout(connectMappingWS, 3000);
//       };
//     };

//     connectMappingWS();
//     return () => {
//         if (wsMappingRef.current) wsMappingRef.current.close();
//     };
//   }, [connectionId]);

//   const handleSaveConfiguration = async () => {
//     if (!connectionId) return;
//     setSaving(true);
//     try {
//       // Logic Fix: Mapping the axisSpeed nodeId to the "Greece" field specifically
//       const payload = {
//         opcua_connection_id: connectionId,
//         stator: parameterTable.statter?.nodeId || "",
//         tooling: parameterTable.tolling?.nodeId || "",
//         spool: parameterTable.wirespool?.nodeId || "",
//         winding_program: parameterTable.winding?.nodeId || "",
//         status_node: parameterTable.status?.nodeId || "",
//         axis_speed: parameterTable.axisSpeed?.nodeId || "",
//         status: parameterTable.status?.nodeId || "", 
//         Greece: parameterTable.axisSpeed?.nodeId || "" // Dynamically sending Axis Speed ID to Greece column
//       };

//       const response = await fetch('http://localhost:9679/opcua-node-mappings', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload)
//       });
//       if (response.ok) alert("Configuration saved successfully!");
//     } catch (error) {
//       alert("Failed to save configuration.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDrop = (e, dropTarget = null) => {
//     e.preventDefault();
//     if (!draggedNode) return;
//     const newItem = {
//       id: Date.now(),
//       displayName: draggedNode.display_name,
//       nodeId: draggedNode.node_id,
//       value: '...',
//     };
//     if (dropTarget) setParameterTable(prev => ({ ...prev, [dropTarget]: newItem }));
//     else setDataAccessItems([...dataAccessItems, newItem]);
//     setDraggedNode(null);
//   };

//   const renderNodeTree = (node, level = 0) => {
//     if (!node) return null;
//     const hasChildren = node.children && node.children.length > 0;
//     const isExpanded = expandedNodes.has(node.node_id);
//     return (
//       <div key={node.node_id}>
//         <div
//           draggable={!hasChildren}
//           onDragStart={() => setDraggedNode(node)}
//           onClick={() => hasChildren && setExpandedNodes(prev => {
//             const next = new Set(prev);
//             isExpanded ? next.delete(node.node_id) : next.add(node.node_id);
//             return next;
//           })}
//           style={{
//             display: 'flex', alignItems: 'center', padding: '6px 8px',
//             paddingLeft: `${level * 20 + 8}px`, cursor: hasChildren ? 'pointer' : 'grab',
//             backgroundColor: 'transparent', userSelect: 'none'
//           }}
//         >
//           {hasChildren ? (
//             <>
//               {isExpanded ? <ChevronDown size={16} color="#096B68" /> : <ChevronRight size={16} color="#096B68" />}
//               {isExpanded ? <FolderOpen size={16} color="#F4C430" style={{ margin: '0 8px' }} /> : <Folder size={16} color="#F4C430" style={{ margin: '0 8px' }} />}
//             </>
//           ) : (
//             <><div style={{ width: '16px', marginRight: '4px' }} /><Circle size={12} color="#129990" fill="#129990" style={{ marginRight: '8px' }} /></>
//           )}
//           <span style={{ fontSize: '13px', color: '#096B68' }}>{node.display_name}</span>
//         </div>
//         {hasChildren && isExpanded && node.children.map(child => renderNodeTree(child, level + 1))}
//       </div>
//     );
//   };

//   const ParameterTableCell = ({ column, item }) => (
//     <div
//       onDragOver={(e) => e.preventDefault()}
//       onDrop={(e) => handleDrop(e, column)}
//       style={{
//         flex: 1, padding: '12px', border: '2px dashed #90D1CA', borderRadius: '6px',
//         backgroundColor: item ? '#ffffff' : '#f9fafb', minHeight: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center'
//       }}
//     >
//       {item ? (
//         <div style={{ position: 'relative' }}>
//           <div style={{ fontSize: '9px', color: '#6b7280', fontFamily: 'monospace' }}>{item.nodeId}</div>
//           <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#129990' }}>{item.displayName}</div>
//           <button onClick={() => setParameterTable(prev => ({ ...prev, [column]: null }))} style={{ position: 'absolute', top: -5, right: -5, color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}>
//             <Trash2 size={12}/>
//           </button>
//         </div>
//       ) : (
//         <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: '11px' }}>Drop parameter here</div>
//       )}
//     </div>
//   );

//   if (showMachineStandards) {
//     return <MachineStandards connectionId={connectionId} onBack={() => setShowMachineStandards(false)} />;
//   }

//   return (
//     <div style={{ height: '100vh', backgroundColor: '#f0f9f8', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', borderBottom: '1px solid #d1e9e6', backgroundColor: '#f0f9f8' }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
//           <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#096B68', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
//             <ArrowLeft size={20} /> Back to Machines
//           </button>
//           <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
//              <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>{machine.name}</h1>
//              <span style={{ fontSize: '12px', color: '#64748b' }}>{machine.endpoint_url}</span>
//           </div>
//         </div>
//         <button onClick={() => setShowMachineStandards(true)} style={{ backgroundColor: '#F4C430', color: '#096B68', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
//           Machine Standards
//         </button>
//       </div>

//       <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
//         <div style={{ width: '400px', padding: '20px', overflowY: 'auto', borderRight: '1px solid #d1e9e6' }}>
//           <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', height: '100%', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>OPC UA Node Structure</h2>
//             <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '-12px', marginBottom: '15px' }}>(Drag parameters to monitor them)</p>
//             {loading ? <p>Loading nodes...</p> : renderNodeTree(nodeTree)}
//           </div>
//         </div>

//         <div style={{ flex: 1, backgroundColor: 'white', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
          
//           <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//               <div style={{ borderBottom: '2px solid #129990' }}>
//                 <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>Parameter Monitor</h2>
//                 <div style={{ fontSize: '11px', color: '#64748b' }}>Connection ID: {connectionId}</div>
//               </div>
//               <button onClick={handleSaveConfiguration} disabled={saving} style={{ backgroundColor: '#129990', color: 'white', padding: '8px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: '600' }}>
//                 <Save size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> {saving ? "Saving..." : "Save Configuration"}
//               </button>
//             </div>
            
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px' }}>
//               <ParameterTableCell column="statter" item={parameterTable.statter} />
//               <ParameterTableCell column="tolling" item={parameterTable.tolling} />
//               <ParameterTableCell column="wirespool" item={parameterTable.wirespool} />
//               <ParameterTableCell column="winding" item={parameterTable.winding} />
//               <ParameterTableCell column="status" item={parameterTable.status} />
//               <ParameterTableCell column="axisSpeed" item={parameterTable.axisSpeed} />
//             </div>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px', textAlign: 'center', fontSize: '12px', color: '#475569', marginTop: '10px', fontWeight: 'bold' }}>
//               <div>Statter</div><div>Tolling</div><div>Wirespool</div><div>Winding</div><div>Status</div><div>Axis Speed</div>
//             </div>
//           </div>

//           <div style={{ padding: '24px' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>Live Mapping Values (Continuous)</h2>
//             <div style={{ borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
//                 <thead style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>
//                   <tr>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Parameter</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Live Value</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Type</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {['stator', 'tooling', 'spool', 'winding_program'].map((key) => {
//                     const data = mappingLiveData[key];
//                     return (
//                       <tr key={key} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '12px', fontWeight: '600', textTransform: 'uppercase' }}>{key.replace('_', ' ')}</td>
//                         <td style={{ padding: '12px', color: '#0891b2', fontWeight: '800' }}>{data?.value !== undefined ? String(data.value) : '...'}</td>
//                         <td style={{ padding: '12px' }}>
//                            <span style={{ backgroundColor: data?.status === 'Good' ? '#dcfce7' : '#fee2e2', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', color: data?.status === 'Good' ? '#166534' : '#991b1b' }}>
//                              {data?.status || 'Waiting...'}
//                            </span>
//                         </td>
//                         <td style={{ padding: '12px', color: '#64748b' }}>{data?.datatype || '...'}</td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>

//             <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '20px', border: '1px solid #bae6fd' }}>
//                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: '600', color: '#0369a1' }}>
//                     <input 
//                         type="checkbox" 
//                         checked={isValidationEnabled} 
//                         onChange={(e) => setIsValidationEnabled(e.target.checked)}
//                         style={{ width: '18px', height: '18px' }}
//                     />
//                     Enable Program Validation Monitor
//                 </label>

//                 {isValidationEnabled && (
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//                         <div style={{ 
//                             width: '20px', 
//                             height: '20px', 
//                             borderRadius: '50%', 
//                             backgroundColor: validationMatch === true ? '#22c55e' : (validationMatch === false ? '#ef4444' : '#94a3b8'),
//                             boxShadow: validationMatch !== null ? `0 0 10px ${validationMatch ? '#22c55e' : '#ef4444'}` : 'none',
//                             border: '2px solid white'
//                         }} />
//                         <span style={{ fontSize: '14px', fontWeight: 'bold', color: validationMatch === true ? '#166534' : (validationMatch === false ? '#991b1b' : '#64748b') }}>
//                             {validationMatch === true ? "MATCH FOUND" : (validationMatch === false ? "NO MATCH" : "Checking...")}
//                         </span>
//                     </div>
//                 )}
//             </div>
//           </div>

//           <div style={{ padding: '24px' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>Data Access View</h2>
//             <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => handleDrop(e)} style={{ border: '2px dashed #cbd5e1', borderRadius: '12px', minHeight: '150px', padding: '20px', backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
//               {dataAccessItems.length === 0 ? <span style={{ color: '#94a3b8' }}>Drag parameters here for ad-hoc monitoring</span> : (
//                 <table style={{ width: '100%' }}>
//                   <tbody>
//                     {dataAccessItems.map(item => (
//                       <tr key={item.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
//                         <td style={{ padding: '8px', fontWeight: '600' }}>{item.displayName}</td>
//                         <td style={{ padding: '8px', color: '#129990', fontWeight: 'bold' }}>{item.value}</td>
//                         <td style={{ padding: '8px', textAlign: 'right' }}>
//                           <Trash2 size={16} color="#ef4444" style={{ cursor: 'pointer' }} onClick={() => setDataAccessItems(prev => prev.filter(i => i.id !== item.id))} />
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MachineDetailView;
















//''''''correct working code'''''''''''''//

// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowLeft, Folder, FolderOpen, ChevronRight, ChevronDown, Circle, Trash2, Save, BarChart2 } from 'lucide-react';
// import MachineStandards from './MachineStandards';
// import OeeAnalyticsView from './OeeAnalyticsView';


// const MachineDetailView = ({ machine, onBack, onNavigateToOee }) => {
//   const [nodeTree, setNodeTree] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [savingOee, setSavingOee] = useState(false);
//   const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
//   const [dataAccessItems, setDataAccessItems] = useState([]);
//   const [draggedNode, setDraggedNode] = useState(null);
//   const [showMachineStandards, setShowMachineStandards] = useState(false);

//   // Validation States
//   const [isValidationEnabled, setIsValidationEnabled] = useState(false);
//   const [validationMatch, setValidationMatch] = useState(null);

//   const connectionId = machine?.id || machine?.connectionId;
//   const [showOeeAnalytics, setShowOeeAnalytics] = useState(false);

//   // Parameters Table State (Top Section)
//   const [parameterTable, setParameterTable] = useState({
//     statter: null,
//     tolling: null,
//     wirespool: null,
//     winding: null,
//     status: null,
//     axisSpeed: null
//   });

//   // OEE Parameters Table State (New Section)
//   const [oeeTable, setOeeTable] = useState({
//     availability: null,
//     performance: null,
//     quality: null
//   });

//   // Live Mapping State
//   const [mappingLiveData, setMappingLiveData] = useState({
//     stator: { value: '...', status: '...', datatype: '...' },
//     tooling: { value: '...', status: '...', datatype: '...' },
//     spool: { value: '...', status: '...', datatype: '...' },
//     winding_program: { value: '...', status: '...', datatype: '...' }
//   });

//   const wsMappingRef = useRef(null);
//   const wsValidationRef = useRef(null);
//   const wsDataAccessRef = useRef(null);

//   useEffect(() => {
//     if (connectionId) {
//       loadNodeStructure(connectionId);
//       fetchExistingMappings(connectionId);
//       fetchOeeMappings(connectionId);
//     }
//   }, [connectionId]);

//   const loadNodeStructure = async (id) => {
//     setLoading(true);
//     try {
//       const response = await fetch(`http://localhost:9679/browse_server_nodes/${id}`);
//       const data = await response.json();
//       if (data.status === 'success') setNodeTree(data.node_structure);
//     } catch (error) {
//       console.error('Error loading nodes:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchExistingMappings = async (id) => {
//     try {
//       const response = await fetch(`http://localhost:9679/opcua/node-mappings11/${id}`);
//       const result = await response.json();
//       if (result.status === 'success' && result.data.length > 0) {
//         const latest = result.data[result.data.length - 1];
//         setParameterTable({
//           statter: latest.stator ? { nodeId: latest.stator, displayName: 'Stator Node' } : null,
//           tolling: latest.tooling ? { nodeId: latest.tooling, displayName: 'Tooling Node' } : null,
//           wirespool: latest.spool ? { nodeId: latest.spool, displayName: 'Spool Node' } : null,
//           winding: latest.winding_program ? { nodeId: latest.winding_program, displayName: 'Winding Node' } : null,
//           status: latest.status ? { nodeId: latest.status, displayName: 'Status Node' } : null,
//           axisSpeed: latest.Greece ? { nodeId: latest.Greece, displayName: 'Axis Speed Node' } : null
//         });
//       }
//     } catch (error) { console.error('Error fetching mappings:', error); }
//   };

//   const fetchOeeMappings = async (id) => {
//     try {
//       const response = await fetch(`http://localhost:9679/opcua/oee-node-mapping/${id}`);
//       const result = await response.json();
//       if (result.status === 'success' && result.data) {
//         setOeeTable({
//           availability: result.data.availability ? { nodeId: result.data.availability, displayName: 'Availability Node' } : null,
//           performance: result.data.performance ? { nodeId: result.data.performance, displayName: 'Performance Node' } : null,
//           quality: result.data.quality ? { nodeId: result.data.quality, displayName: 'Quality Node' } : null
//         });
//       }
//     } catch (error) { console.error('Error fetching OEE mappings:', error); }
//   };

//   const handleSaveConfiguration = async () => {
//     setSaving(true);
//     try {
//       const payload = {
//         opcua_connection_id: connectionId,
//         stator: parameterTable.statter?.nodeId || "",
//         tooling: parameterTable.tolling?.nodeId || "",
//         spool: parameterTable.wirespool?.nodeId || "",
//         winding_program: parameterTable.winding?.nodeId || "",
//         status: parameterTable.status?.nodeId || "",
//         Greece: parameterTable.axisSpeed?.nodeId || ""
//       };
//       await fetch('http://localhost:9679/opcua-node-mappings', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload)
//       });
//       alert("Configuration saved successfully!");
//     } catch (error) { alert("Failed to save."); } finally { setSaving(false); }
//   };

//   const handleSaveOeeParameters = async () => {
//     setSavingOee(true);
//     try {
//       const payload = {
//         opcua_connection_id: connectionId,
//         availability: oeeTable.availability?.nodeId || "",
//         performance: oeeTable.performance?.nodeId || "",
//         quality: oeeTable.quality?.nodeId || ""
//       };
//       const response = await fetch('http://localhost:9679/opcua-oee-node-mappings', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload)
//       });
//       if (response.ok) alert("OEE Parameters saved successfully!");
//     } catch (error) { alert("Failed to save OEE parameters."); } finally { setSavingOee(false); }
//   };

//   const handleDrop = (e, dropTarget = null, isOee = false) => {
//     e.preventDefault();
//     if (!draggedNode) return;
//     const newItem = { id: Date.now(), displayName: draggedNode.display_name, nodeId: draggedNode.node_id };
    
//     if (isOee) {
//       setOeeTable(prev => ({ ...prev, [dropTarget]: newItem }));
//     } else if (dropTarget) {
//       setParameterTable(prev => ({ ...prev, [dropTarget]: newItem }));
//     } else {
//       setDataAccessItems(prev => [...prev, { ...newItem, value: '...' }]);
//     }
//     setDraggedNode(null);
//   };
// const handleOeeAnalyticsClick = () => {
//   // We don't call the prop anymore, we just flip the local switch
//   setShowOeeAnalytics(true);
// };
//   // --- WebSockets logic (kept from your original) ---
//   useEffect(() => {
//     if (!connectionId || !isValidationEnabled) return;
//     const socket = new WebSocket(`ws://localhost:9679/ws/opcua/monitor-and-validate/`);
//     wsValidationRef.current = socket;
//     socket.onopen = () => socket.send(JSON.stringify({ connection_id: connectionId, interval: 1 }));
//     socket.onmessage = (event) => {
//       const res = JSON.parse(event.data);
//       if (res.status === 'success') setValidationMatch(res.match);
//     };
//     return () => socket.close();
//   }, [connectionId, isValidationEnabled]);

//   useEffect(() => {
//     if (!connectionId) return;
//     const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes_from_mapping/`);
//     wsMappingRef.current = socket;
//     socket.onopen = () => socket.send(JSON.stringify({ connection_id: connectionId, interval: 1 }));
//     socket.onmessage = (event) => {
//       const res = JSON.parse(event.data);
//       if (res.status === 'success' && res.data) setMappingLiveData(res.data);
//     };
//     return () => socket.close();
//   }, [connectionId]);

//   useEffect(() => {
//     if (!connectionId || dataAccessItems.length === 0) return;
//     const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes/`);
//     wsDataAccessRef.current = socket;
//     socket.onopen = () => {
//       socket.send(JSON.stringify({
//         connection_id: connectionId,
//         nodes: dataAccessItems.map(i => ({ node_id: i.nodeId, display_name: i.displayName })),
//         interval: 1
//       }));
//     };
//     socket.onmessage = (event) => {
//       const res = JSON.parse(event.data);
//       if (res.status === 'success' && res.data) {
//         setDataAccessItems(prev => prev.map(item => {
//           const live = res.data.find(d => d.node_id === item.nodeId);
//           return live ? { ...item, value: live.value } : item;
//         }));
//       }
//     };
//     return () => socket.close();
//   }, [connectionId, dataAccessItems.length]);

//   const renderNodeTree = (node, level = 0) => {
//     if (!node) return null;
//     const hasChildren = node.children && node.children.length > 0;
//     const isExpanded = expandedNodes.has(node.node_id);
//     return (
//       <div key={node.node_id}>
//         <div
//           draggable={!hasChildren}
//           onDragStart={() => setDraggedNode(node)}
//           onClick={() => hasChildren && setExpandedNodes(prev => {
//             const next = new Set(prev);
//             isExpanded ? next.delete(node.node_id) : next.add(node.node_id);
//             return next;
//           })}
//           style={{
//             display: 'flex', alignItems: 'center', padding: '6px 8px',
//             paddingLeft: `${level * 20 + 8}px`, cursor: hasChildren ? 'pointer' : 'grab',
//             backgroundColor: 'transparent', userSelect: 'none'
//           }}
//         >
//           {hasChildren ? (
//             <>
//               {isExpanded ? <ChevronDown size={16} color="#096B68" /> : <ChevronRight size={16} color="#096B68" />}
//               {isExpanded ? <FolderOpen size={16} color="#F4C430" style={{ margin: '0 8px' }} /> : <Folder size={16} color="#F4C430" style={{ margin: '0 8px' }} />}
//             </>
//           ) : (
//             <><div style={{ width: '16px', marginRight: '4px' }} /><Circle size={12} color="#129990" fill="#129990" style={{ marginRight: '8px' }} /></>
//           )}
//           <span style={{ fontSize: '13px', color: '#096B68' }}>{node.display_name}</span>
//         </div>
//         {hasChildren && isExpanded && node.children.map(child => renderNodeTree(child, level + 1))}
//       </div>
//     );
//   };

//   const DropZone = ({ column, item, onRemove, color = "#90D1CA", isOee = false }) => (
//     <div
//       onDragOver={(e) => e.preventDefault()}
//       onDrop={(e) => handleDrop(e, column, isOee)}
//       style={{
//         flex: 1, padding: '12px', border: `2px dashed ${color}`, borderRadius: '6px',
//         backgroundColor: item ? '#ffffff' : (isOee ? '#fdfcf0' : '#f9fafb'), minHeight: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center'
//       }}
//     >
//       {item ? (
//         <div style={{ position: 'relative' }}>
//           <div style={{ fontSize: '9px', color: '#6b7280', fontFamily: 'monospace' }}>{item.nodeId}</div>
//           <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#129990' }}>{item.displayName}</div>
//           <button onClick={onRemove} style={{ position: 'absolute', top: -5, right: -5, color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}>
//             <Trash2 size={12}/>
//           </button>
//         </div>
//       ) : (
//         <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: '11px' }}>Drop parameter here</div>
//       )}
//     </div>
//   );
// // --- ADD THIS BLOCK ---
// if (showOeeAnalytics) {
//   return (
//     <OeeAnalyticsView 
//       onBack={() => setShowOeeAnalytics(false)} 
//       data={{
//         connectionId: connectionId,
//         availabilityNode: oeeTable.availability?.nodeId || "",
//         performanceNode: oeeTable.performance?.nodeId || "",
//         qualityNode: oeeTable.quality?.nodeId || ""
//       }}
//     />
//   );
// }

// // Your existing logic
// if (showMachineStandards) {
//   return <MachineStandards connectionId={connectionId} onBack={() => setShowMachineStandards(false)} />;
// }
//   if (showMachineStandards) {
//     return <MachineStandards connectionId={connectionId} onBack={() => setShowMachineStandards(false)} />;
//   }

//   return (
//     <div style={{ height: '120vh', backgroundColor: '#f0f9f8', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
//       {/* Header */}
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 32px', borderBottom: '1px solid #d1e9e6', backgroundColor: '#f0f9f8' }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
//           <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#096B68', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
//             <ArrowLeft size={20} /> Back to Machines
//           </button>
//           <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
//              <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>{machine.name}</h1>
//              <span style={{ fontSize: '12px', color: '#64748b' }}>{machine.endpoint_url}</span>
//           </div>
//         </div>
//                <button 
//   onClick={handleOeeAnalyticsClick} 
//   style={{ 
//     backgroundColor: '#096B68', 
//     color: 'white', 
//     padding: '8px 20px', 
//     borderRadius: '6px', 
//     border: 'none', 
//     cursor: 'pointer', 
//     display: 'flex', 
//     alignItems: 'center', 
//     gap: '6px' 
//   }}
// >
//   <BarChart2 size={16} /> OEE Analytics
// </button>
//         <button onClick={() => setShowMachineStandards(true)} style={{ backgroundColor: '#F4C430', color: '#096B68', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
//           Machine Standards
//         </button>
//       </div>

//       <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
//         {/* Left Sidebar */}
//         <div style={{ width: '400px', padding: '20px', overflowY: 'auto', borderRight: '1px solid #d1e9e6' }}>
//           <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', height: '100%', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>OPC UA Node Structure</h2>
//             <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '-12px', marginBottom: '15px' }}>(Drag parameters to monitor them)</p>
//             {loading ? <p>Loading nodes...</p> : renderNodeTree(nodeTree)}
//           </div>
//         </div>

//         {/* Main Content Area */}
//         <div style={{ flex: 1, backgroundColor: 'white', display: 'flex', flexDirection: 'column', }}>
          
//           {/* Parameter Monitor Section */}
//           <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//               <div style={{ borderBottom: '2px solid #129990' }}>
//                 <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>Parameter Monitor</h2>
//                 <div style={{ fontSize: '11px', color: '#64748b' }}>Connection ID: {connectionId}</div>
//               </div>
//               <button onClick={handleSaveConfiguration} disabled={saving} style={{ backgroundColor: '#129990', color: 'white', padding: '8px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: '600' }}>
//                 <Save size={11} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> {saving ? "Saving..." : "SaveIDs"}
//               </button>
//             </div>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px' }}>
//               {['statter', 'tolling', 'wirespool', 'winding', 'status', 'axisSpeed'].map(col => (
//                 <DropZone key={col} column={col} item={parameterTable[col]} onRemove={() => setParameterTable(p => ({ ...p, [col]: null }))} />
//               ))}
//             </div>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px', textAlign: 'center', fontSize: '12px', color: '#475569', marginTop: '10px', fontWeight: 'bold' }}>
//               <div>Statter</div><div>Tolling</div><div>Wirespool</div><div>Winding</div><div>Status</div><div>Axis Speed</div>
//             </div>
//           </div>

//           {/* NEW OEE Parameters Section */}
//           <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#fdfcf0' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//               <div style={{ borderBottom: '2px solid #F4C430' }}>
//                 <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>OEE Parameters</h2>
//                 <div style={{ fontSize: '11px', color: '#64748b' }}>Configure OEE Data Nodes</div>
//               </div>
//               <div style={{ display: 'flex', gap: '12px' }}>
      
//                 <button onClick={handleSaveOeeParameters} disabled={savingOee} style={{ backgroundColor: '#F4C430', color: '#096B68', padding: '8px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
//                   <Save size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> {savingOee ? "Saving..." : "Save OEE Parameters"}
//                 </button>
//               </div>
//             </div>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
//               {['availability', 'performance', 'quality'].map(col => (
//                 <DropZone key={col} column={col} item={oeeTable[col]} color="#F4C430" isOee={true} onRemove={() => setOeeTable(p => ({ ...p, [col]: null }))} />
//               ))}
//             </div>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', textAlign: 'center', fontSize: '12px', color: '#475569', marginTop: '10px', fontWeight: 'bold' }}>
//               <div>Availability</div><div>Performance</div><div>Quality</div>
//             </div>
//           </div>

//           {/* Live Mapping Values */}
//           <div style={{ padding: '24px' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>Live Mapping Values (Continuous)</h2>
//             <div style={{ borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
//                 <thead style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>
//                   <tr>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Parameter</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Live Value</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
//                     <th style={{ padding: '12px', textAlign: 'left' }}>Type</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {['stator', 'tooling', 'spool', 'winding_program'].map((key) => {
//                     const data = mappingLiveData[key];
//                     return (
//                       <tr key={key} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '12px', fontWeight: '600', textTransform: 'uppercase' }}>{key.replace('_', ' ')}</td>
//                         <td style={{ padding: '12px', color: '#0891b2', fontWeight: '800' }}>{data?.value !== undefined ? String(data.value) : '...'}</td>
//                         <td style={{ padding: '12px' }}>
//                             <span style={{ backgroundColor: data?.status === 'Good' ? '#dcfce7' : '#fee2e2', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', color: data?.status === 'Good' ? '#166534' : '#991b1b' }}>
//                               {data?.status || 'Waiting...'}
//                             </span>
//                         </td>
//                         <td style={{ padding: '12px', color: '#64748b' }}>{data?.datatype || '...'}</td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>

//             <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '20px', border: '1px solid #bae6fd' }}>
//                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: '600', color: '#0369a1' }}>
//                     <input type="checkbox" checked={isValidationEnabled} onChange={(e) => setIsValidationEnabled(e.target.checked)} style={{ width: '18px', height: '18px' }} />
//                     Enable Program Validation Monitor
//                 </label>
//                 {isValidationEnabled && (
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//                         <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: validationMatch === true ? '#22c55e' : (validationMatch === false ? '#ef4444' : '#94a3b8'), boxShadow: validationMatch !== null ? `0 0 10px ${validationMatch ? '#22c55e' : '#ef4444'}` : 'none', border: '2px solid white' }} />
//                         <span style={{ fontSize: '14px', fontWeight: 'bold', color: validationMatch === true ? '#166534' : (validationMatch === false ? '#991b1b' : '#64748b') }}>
//                             {validationMatch === true ? "MATCH FOUND" : (validationMatch === false ? "NO MATCH" : "Checking...")}
//                         </span>
//                     </div>
//                 )}
//             </div>
//           </div>

//           {/* Data Access View */}
//           <div style={{ padding: '24px' }}>
//             <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>Data Access View</h2>
//             <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => handleDrop(e)} style={{ border: '2px dashed #cbd5e1', borderRadius: '12px', backgroundColor: '#f8fafc', maxHeight: '210px', overflowY: 'auto' }}>
//               {dataAccessItems.length === 0 ? (
//                 <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '150px' }}>
//                   <span style={{ color: '#94a3b8' }}>Drag parameters here for ad-hoc monitoring</span>
//                 </div>
//               ) : (
//                 <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//                   <thead style={{ position: 'sticky', top: 0, backgroundColor: '#f8fafc', zIndex: 10 }}>
//                     <tr style={{ textAlign: 'left', color: '#64748b', fontSize: '12px' }}>
//                       <th style={{ padding: '12px 16px', borderBottom: '1px solid #e2e8f0' }}>Name</th>
//                       <th style={{ padding: '12px 16px', borderBottom: '1px solid #e2e8f0' }}>Live Value</th>
//                       <th style={{ padding: '12px 16px', textAlign: 'right', borderBottom: '1px solid #e2e8f0' }}>Action</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {dataAccessItems.map(item => (
//                       <tr key={item.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
//                         <td style={{ padding: '12px 16px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>{item.displayName}</td>
//                         <td style={{ padding: '12px 16px', color: '#129990', fontWeight: 'bold', fontSize: '13px' }}>{item.value || '...'}</td>
//                         <td style={{ padding: '12px 16px', textAlign: 'right' }}>
//                           <button onClick={() => setDataAccessItems(prev => prev.filter(i => i.id !== item.id))} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
//                             <Trash2 size={16} color="#ef4444" />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MachineDetailView;






import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Folder, FolderOpen, ChevronRight, ChevronDown, Circle, Trash2, Save, BarChart2 } from 'lucide-react';
import MachineStandards from './MachineStandards';
import OeeAnalyticsView from './OeeAnalyticsView';

const MachineDetailView = ({ machine, onBack }) => {
  const [nodeTree, setNodeTree] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savingOee, setSavingOee] = useState(false);
  const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
  const [dataAccessItems, setDataAccessItems] = useState([]);
  const [draggedNode, setDraggedNode] = useState(null);
  const [showMachineStandards, setShowMachineStandards] = useState(false);
  const [isValidationEnabled, setIsValidationEnabled] = useState(false);
  const [validationMatch, setValidationMatch] = useState(null);
  const [showOeeAnalytics, setShowOeeAnalytics] = useState(false);

  const connectionId = machine?.id || machine?.connectionId;

  const [parameterTable, setParameterTable] = useState({
    statter: null,
    tolling: null,
    wirespool: null,
    winding: null,
    status: null,
    axisSpeed: null
  });

  const [oeeTable, setOeeTable] = useState({
    availability: null,
    performance: null,
    quality: null
  });

  const [mappingLiveData, setMappingLiveData] = useState({
    stator: { value: '...', status: '...', datatype: '...' },
    tooling: { value: '...', status: '...', datatype: '...' },
    spool: { value: '...', status: '...', datatype: '...' },
    winding_program: { value: '...', status: '...', datatype: '...' }
  });

  const wsMappingRef = useRef(null);
  const wsValidationRef = useRef(null);
  const wsDataAccessRef = useRef(null);

  useEffect(() => {
    if (connectionId) {
      loadNodeStructure(connectionId);
      fetchExistingMappings(connectionId);
      fetchOeeMappings(connectionId);
    }
  }, [connectionId]);

  const loadNodeStructure = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:9679/browse_server_nodes/${id}`);
      const data = await response.json();
      if (data.status === 'success') setNodeTree(data.node_structure);
    } catch (error) {
      console.error('Error loading nodes:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchExistingMappings = async (id) => {
    try {
      const response = await fetch(`http://localhost:9679/opcua/node-mappings11/${id}`);
      const result = await response.json();
      if (result.status === 'success' && result.data.length > 0) {
        const latest = result.data[result.data.length - 1];
        setParameterTable({
          statter: latest.stator ? { nodeId: latest.stator, displayName: 'Stator Node' } : null,
          tolling: latest.tooling ? { nodeId: latest.tooling, displayName: 'Tooling Node' } : null,
          wirespool: latest.spool ? { nodeId: latest.spool, displayName: 'Spool Node' } : null,
          winding: latest.winding_program ? { nodeId: latest.winding_program, displayName: 'Winding Node' } : null,
          status: latest.status ? { nodeId: latest.status, displayName: 'Status Node' } : null,
          axisSpeed: latest.Greece ? { nodeId: latest.Greece, displayName: 'Axis Speed Node' } : null
        });
      }
    } catch (error) { console.error('Error fetching mappings:', error); }
  };

  const fetchOeeMappings = async (id) => {
    try {
      const response = await fetch(`http://localhost:9679/opcua/oee-node-mapping/${id}`);
      const result = await response.json();
      if (result.status === 'success' && result.data) {
        setOeeTable({
          availability: result.data.availability ? { nodeId: result.data.availability, displayName: 'Availability Node' } : null,
          performance: result.data.performance ? { nodeId: result.data.performance, displayName: 'Performance Node' } : null,
          quality: result.data.quality ? { nodeId: result.data.quality, displayName: 'Quality Node' } : null
        });
      }
    } catch (error) { console.error('Error fetching OEE mappings:', error); }
  };

  const handleSaveConfiguration = async () => {
    setSaving(true);
    try {
      const payload = {
        opcua_connection_id: connectionId,
        stator: parameterTable.statter?.nodeId || "",
        tooling: parameterTable.tolling?.nodeId || "",
        spool: parameterTable.wirespool?.nodeId || "",
        winding_program: parameterTable.winding?.nodeId || "",
        status: parameterTable.status?.nodeId || "",
        Greece: parameterTable.axisSpeed?.nodeId || ""
      };
      await fetch('http://localhost:9679/opcua-node-mappings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      alert("Configuration saved successfully!");
    } catch (error) { alert("Failed to save."); } finally { setSaving(false); }
  };

  const handleSaveOeeParameters = async () => {
    setSavingOee(true);
    try {
      const payload = {
        opcua_connection_id: connectionId,
        availability: oeeTable.availability?.nodeId || "",
        performance: oeeTable.performance?.nodeId || "",
        quality: oeeTable.quality?.nodeId || ""
      };
      const response = await fetch('http://localhost:9679/opcua-oee-node-mappings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) alert("OEE Parameters saved successfully!");
    } catch (error) { alert("Failed to save OEE parameters."); } finally { setSavingOee(false); }
  };

  const handleDrop = (e, dropTarget = null, isOee = false) => {
    e.preventDefault();
    if (!draggedNode) return;
    const newItem = { id: Date.now(), displayName: draggedNode.display_name, nodeId: draggedNode.node_id };
    
    if (isOee) {
      setOeeTable(prev => ({ ...prev, [dropTarget]: newItem }));
    } else if (dropTarget) {
      setParameterTable(prev => ({ ...prev, [dropTarget]: newItem }));
    } else {
      setDataAccessItems(prev => [...prev, { ...newItem, value: '...' }]);
    }
    setDraggedNode(null);
  };

  useEffect(() => {
    if (!connectionId || !isValidationEnabled) return;
    const socket = new WebSocket(`ws://localhost:9679/ws/opcua/monitor-and-validate/`);
    wsValidationRef.current = socket;
    socket.onopen = () => socket.send(JSON.stringify({ connection_id: connectionId, interval: 1 }));
    socket.onmessage = (event) => {
      const res = JSON.parse(event.data);
      if (res.status === 'success') setValidationMatch(res.match);
    };
    return () => socket.close();
  }, [connectionId, isValidationEnabled]);

  useEffect(() => {
    if (!connectionId) return;
    const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes_from_mapping/`);
    wsMappingRef.current = socket;
    socket.onopen = () => socket.send(JSON.stringify({ connection_id: connectionId, interval: 1 }));
    socket.onmessage = (event) => {
      const res = JSON.parse(event.data);
      if (res.status === 'success' && res.data) setMappingLiveData(res.data);
    };
    return () => socket.close();
  }, [connectionId]);

  useEffect(() => {
    if (!connectionId || dataAccessItems.length === 0) return;
    const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_nodes/`);
    wsDataAccessRef.current = socket;
    socket.onopen = () => {
      socket.send(JSON.stringify({
        connection_id: connectionId,
        nodes: dataAccessItems.map(i => ({ node_id: i.nodeId, display_name: i.displayName })),
        interval: 1
      }));
    };
    socket.onmessage = (event) => {
      const res = JSON.parse(event.data);
      if (res.status === 'success' && res.data) {
        setDataAccessItems(prev => prev.map(item => {
          const live = res.data.find(d => d.node_id === item.nodeId);
          return live ? { ...item, value: live.value } : item;
        }));
      }
    };
    return () => socket.close();
  }, [connectionId, dataAccessItems.length]);

  const renderNodeTree = (node, level = 0) => {
    if (!node) return null;
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodes.has(node.node_id);
    return (
      <div key={node.node_id}>
        <div
          draggable={!hasChildren}
          onDragStart={() => setDraggedNode(node)}
          onClick={() => hasChildren && setExpandedNodes(prev => {
            const next = new Set(prev);
            isExpanded ? next.delete(node.node_id) : next.add(node.node_id);
            return next;
          })}
          style={{
            display: 'flex', alignItems: 'center', padding: '6px 8px',
            paddingLeft: `${level * 20 + 8}px`, cursor: hasChildren ? 'pointer' : 'grab',
            backgroundColor: 'transparent', userSelect: 'none'
          }}
        >
          {hasChildren ? (
            <>
              {isExpanded ? <ChevronDown size={16} color="#096B68" /> : <ChevronRight size={16} color="#096B68" />}
              {isExpanded ? <FolderOpen size={16} color="#F4C430" style={{ margin: '0 8px' }} /> : <Folder size={16} color="#F4C430" style={{ margin: '0 8px' }} />}
            </>
          ) : (
            <><div style={{ width: '16px', marginRight: '4px' }} /><Circle size={12} color="#129990" fill="#129990" style={{ marginRight: '8px' }} /></>
          )}
          <span style={{ fontSize: '13px', color: '#096B68' }}>{node.display_name}</span>
        </div>
        {hasChildren && isExpanded && node.children.map(child => renderNodeTree(child, level + 1))}
      </div>
    );
  };

  
  const DropZone = ({ column, item, onRemove, color = "#90D1CA", isOee = false }) => (
  <div
    onDragOver={(e) => e.preventDefault()}
    onDrop={(e) => handleDrop(e, column, isOee)}
    style={{
      flex: 1, padding: '12px', border: `2px dashed ${color}`, borderRadius: '6px',
      backgroundColor: item ? '#ffffff' : (isOee ? '#fdfcf0' : '#f9fafb'), minHeight: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center'
    }}
  >
    {item ? (
      <div style={{ position: 'relative' }}>
        <div style={{ fontSize: '14px', color: '#000000', fontFamily: 'monospace', fontWeight: '600' }}>{item.nodeId}</div>
        <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#129990' }}>{item.displayName}</div>
        <button onClick={onRemove} style={{ position: 'absolute', top: -5, right: -5, color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}>
          <Trash2 size={12}/>
        </button>
      </div>
    ) : (
      <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: '11px' }}>Drop parameter here</div>
    )}
  </div>
);

  if (showOeeAnalytics) {
    return (
      <OeeAnalyticsView 
        onBack={() => setShowOeeAnalytics(false)} 
        data={{
          connectionId: connectionId,
          availabilityNode: oeeTable.availability?.nodeId || "",
          performanceNode: oeeTable.performance?.nodeId || "",
          qualityNode: oeeTable.quality?.nodeId || ""
        }}
      />
    );
  }

  if (showMachineStandards) {
    return <MachineStandards connectionId={connectionId} onBack={() => setShowMachineStandards(false)} />;
  }

  return (
    <div style={{ height: '120vh', backgroundColor: '#f0f9f8', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 32px', borderBottom: '1px solid #d1e9e6', backgroundColor: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#096B68', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px' }}>
            <ArrowLeft size={20} /> Back to Machines
          </button>
          <div style={{ height: '30px', width: '2px', backgroundColor: '#d1e9e6' }} />
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>{machine.name}</h1>
            <span style={{ fontSize: '12px', color: '#64748b' }}>{machine.ip_address}:{machine.port}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button 
            onClick={() => setShowOeeAnalytics(true)} 
            style={{ 
              backgroundColor: '#096B68', 
              color: 'white', 
              padding: '10px 20px', 
              borderRadius: '6px', 
              border: 'none', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              fontSize: '14px',
              fontWeight: '600',
              height: '40px'
            }}
          >
            <BarChart2 size={16} /> OEE Analytics
          </button>
          <button 
            onClick={() => setShowMachineStandards(true)} 
            style={{ 
              backgroundColor: '#F4C430', 
              color: '#096B68', 
              padding: '10px 20px', 
              borderRadius: '6px', 
              border: 'none', 
              cursor: 'pointer', 
              fontWeight: '600',
              fontSize: '14px',
              height: '40px'
            }}
          >
            Machine Standards
          </button>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left Sidebar */}
        <div style={{ width: '400px', padding: '20px', overflowY: 'auto', borderRight: '1px solid #d1e9e6' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', height: '100%', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>OPC UA Node Structure</h2>
            <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '-12px', marginBottom: '15px' }}>(Drag parameters to monitor them)</p>
            {loading ? <p>Loading nodes...</p> : renderNodeTree(nodeTree)}
          </div>
        </div>

        {/* Main Content Area */}
        <div style={{ flex: 1, backgroundColor: 'white', display: 'flex', flexDirection: 'column' }}>
          
          {/* Parameter Monitor Section */}
          <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ borderBottom: '2px solid #129990' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>Parameter Monitor</h2>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Connection ID: {connectionId}</div>
              </div>
              <button 
                onClick={handleSaveConfiguration} 
                disabled={saving} 
                style={{ 
                  backgroundColor: saving ? '#90D1CA' : '#129990', 
                  color: 'white', 
                  padding: '10px 20px', 
                  borderRadius: '6px', 
                  border: 'none', 
                  cursor: saving ? 'not-allowed' : 'pointer', 
                  fontWeight: '600',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  height: '40px'
                }}
              >
                <Save size={16} /> {saving ? "Saving..." : "Save IDs"}
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px' }}>
              {['statter', 'tolling', 'wirespool', 'winding', 'status', 'axisSpeed'].map(col => (
                <DropZone key={col} column={col} item={parameterTable[col]} onRemove={() => setParameterTable(p => ({ ...p, [col]: null }))} />
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px', textAlign: 'center', fontSize: '12px', color: '#475569', marginTop: '10px', fontWeight: 'bold' }}>
              <div>Stator</div><div>Tooling</div><div>Wirespool</div><div>Winding Program</div><div>Status</div><div>Axis Speed</div>
            </div>
          </div>

          {/* OEE Parameters Section */}
          <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#fdfcf0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ borderBottom: '2px solid #F4C430' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', margin: 0 }}>OEE Parameters</h2>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Configure OEE Data Nodes</div>
              </div>
              <button 
                onClick={handleSaveOeeParameters} 
                disabled={savingOee} 
                style={{ 
                  backgroundColor: savingOee ? '#FDE68A' : '#F4C430', 
                  color: '#096B68', 
                  padding: '10px 20px', 
                  borderRadius: '6px', 
                  border: 'none', 
                  cursor: savingOee ? 'not-allowed' : 'pointer', 
                  fontWeight: '600',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  height: '40px'
                }}
              >
                <Save size={16} /> {savingOee ? "Saving..." : "Save OEE Parameters"}
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              {['availability', 'performance', 'quality'].map(col => (
                <DropZone key={col} column={col} item={oeeTable[col]} color="#F4C430" isOee={true} onRemove={() => setOeeTable(p => ({ ...p, [col]: null }))} />
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', textAlign: 'center', fontSize: '12px', color: '#475569', marginTop: '10px', fontWeight: 'bold' }}>
              <div>Availability</div><div>Performance</div><div>Quality</div>
            </div>
          </div>

          {/* Live Mapping Values */}
          <div style={{ padding: '24px',height:'400px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>Live Mapping Values (Continuous)</h2>
            <div style={{ borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>
                  <tr>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Parameter</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Live Value</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Type</th>
                  </tr>
                </thead>
                <tbody>
                  {['stator', 'tooling', 'spool', 'winding_program'].map((key) => {
                    const data = mappingLiveData[key];
                    return (
                      <tr key={key} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '12px', fontWeight: '600', textTransform: 'uppercase' }}>{key.replace('_', ' ')}</td>
                        <td style={{ padding: '12px', color: '#0891b2', fontWeight: '800' }}>{data?.value !== undefined ? String(data.value) : '...'}</td>
                        <td style={{ padding: '12px' }}>
                            <span style={{ backgroundColor: data?.status === 'Good' ? '#dcfce7' : '#fee2e2', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', color: data?.status === 'Good' ? '#166534' : '#991b1b' }}>
                              {data?.status || 'Waiting...'}
                            </span>
                        </td>
                        <td style={{ padding: '12px', color: '#64748b' }}>{data?.datatype || '...'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '20px', border: '1px solid #bae6fd' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: '600', color: '#0369a1' }}>
                    <input type="checkbox" checked={isValidationEnabled} onChange={(e) => setIsValidationEnabled(e.target.checked)} style={{ width: '18px', height: '18px' }} />
                    Enable Program Validation Monitor
                </label>
                {isValidationEnabled && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: validationMatch === true ? '#22c55e' : (validationMatch === false ? '#ef4444' : '#94a3b8'), boxShadow: validationMatch !== null ? `0 0 10px ${validationMatch ? '#22c55e' : '#ef4444'}` : 'none', border: '2px solid white' }} />
                        <span style={{ fontSize: '14px', fontWeight: 'bold', color: validationMatch === true ? '#166534' : (validationMatch === false ? '#991b1b' : '#64748b') }}>
                            {validationMatch === true ? "MATCH FOUND" : (validationMatch === false ? "NO MATCH" : "Checking...")}
                        </span>
                    </div>
                )}
            </div>
          </div>

          {/* Data Access View */}
         {/* Data Access View */}
          <div style={{ padding: '24px ' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#096B68', marginBottom: '16px' }}>Data Access View</h2>
            <div 
              onDragOver={(e) => e.preventDefault()} 
              onDrop={(e) => handleDrop(e)} 
              style={{ 
                border: '2px dashed #cbd5e1', 
                borderRadius: '12px', 
                backgroundColor: '#f8fafc',
                height: '140px',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {dataAccessItems.length === 0 ? (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                  <span style={{ color: '#94a3b8' }}>Drag parameters here for ad-hoc monitoring</span>
                </div>
              ) : (
                <div style={{ overflowY: 'auto', flex: 1, width: '100%' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ position: 'sticky', top: 0, backgroundColor: '#f8fafc', zIndex: 10 }}>
                      <tr style={{ textAlign: 'left', color: '#64748b', fontSize: '12px' }}>
                        <th style={{ padding: '10px 16px', borderBottom: '1px solid #e2e8f0' }}>Name</th>
                        <th style={{ padding: '10px 16px', borderBottom: '1px solid #e2e8f0' }}>Live Value</th>
                        <th style={{ padding: '10px 16px', textAlign: 'right', borderBottom: '1px solid #e2e8f0', width: '50px' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dataAccessItems.map(item => (
                        <tr key={item.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                          <td style={{ padding: '10px 16px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>{item.displayName}</td>
                          <td style={{ padding: '10px 16px', color: '#129990', fontWeight: 'bold', fontSize: '13px' }}>{item.value || '...'}</td>
                          <td style={{ padding: '10px 16px', textAlign: 'right' }}>
                            <button onClick={() => setDataAccessItems(prev => prev.filter(i => i.id !== item.id))} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                              <Trash2 size={16} color="#ef4444" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MachineDetailView;