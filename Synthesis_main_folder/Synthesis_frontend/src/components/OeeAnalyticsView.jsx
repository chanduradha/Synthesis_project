// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowLeft, Activity, Target, CheckCircle, Clock } from 'lucide-react';

// const OeeAnalyticsView = ({ data, onBack }) => {
//   const { connectionId } = data;
//   const [liveOeeData, setLiveOeeData] = useState({
//     availability: 0,
//     performance: 0,
//     quality: 0,
//     overall: 0
//   });
//   const wsRef = useRef(null);

//   useEffect(() => {
//     if (!connectionId) return;

//     // 1. Updated to use the specific OEE endpoint
//     const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_oee_nodes`);
//     wsRef.current = socket;

//     socket.onopen = () => {
//       // 2. Simplified payload: Backend already knows the nodes from the DB mapping
//       socket.send(JSON.stringify({
//         connection_id: connectionId,
//         interval: 1
//       }));
//     };

//     socket.onmessage = (event) => {
//       const res = JSON.parse(event.data);
      
//       // 3. New parsing logic based on your backend 'results' dictionary
//       if (res.status === 'success' && res.data) {
//         const d = res.data;
//         setLiveOeeData({
//           availability: d.availability?.value || 0,
//           performance: d.performance?.value || 0,
//           quality: d.quality?.value || 0,
//           overall: d.total_oee?.value || 0
//         });
//       }
//     };

//     socket.onerror = (err) => console.error("WebSocket Error:", err);

//     return () => {
//       if (wsRef.current) wsRef.current.close();
//     };
//   }, [connectionId]);

//   const StatCard = ({ title, value, icon: Icon, color }) => (
//     <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', flex: 1, border: `1px solid ${color}33` }}>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
//         <span style={{ color: '#64748b', fontSize: '14px', fontWeight: '600' }}>{title}</span>
//         <div style={{ backgroundColor: `${color}15`, padding: '8px', borderRadius: '8px' }}>
//           <Icon size={20} color={color} />
//         </div>
//       </div>
//       <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{value}%</div>
//       <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', marginTop: '15px' }}>
//         <div style={{ width: `${Math.min(value, 100)}%`, height: '100%', backgroundColor: color, borderRadius: '4px', transition: 'width 0.5s ease' }} />
//       </div>
//     </div>
//   );

//   return (
//     <div style={{ height: '100vh', backgroundColor: '#f8fafc', padding: '32px', display: 'flex', flexDirection: 'column' }}>
//       {/* Header */}
//       <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
//         <button onClick={onBack} style={{ background: 'white', border: '1px solid #e2e8f0', padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
//           <ArrowLeft size={20} color="#64748b" />
//         </button>
//         <div>
//           <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>OEE Analytics Dashboard</h1>
//           <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Connection ID: {connectionId} | Monitoring Live OEE Mapping</p>
//         </div>
//       </div>

//       {/* Main Stats Grid */}
//       <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
//         <StatCard title="Availability" value={liveOeeData.availability} icon={Clock} color="#3b82f6" />
//         <StatCard title="Performance" value={liveOeeData.performance} icon={Activity} color="#f59e0b" />
//         <StatCard title="Quality" value={liveOeeData.quality} icon={CheckCircle} color="#10b981" />
//       </div>

//       {/* Overall OEE Large Display */}
//       <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', flex: 1, border: '1px solid #e2e8f0' }}>
//         <Target size={48} color="#096B68" style={{ marginBottom: '16px' }} />
//         <span style={{ fontSize: '18px', color: '#64748b', fontWeight: '500' }}>Overall Equipment Effectiveness</span>
//         <div style={{ fontSize: '72px', fontWeight: '900', color: '#096B68' }}>{liveOeeData.overall}%</div>
//         <div style={{ marginTop: '20px', padding: '8px 16px', backgroundColor: '#d1fae5', color: '#065f46', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold' }}>
//           LIVE STATUS: {liveOeeData.overall > 75 ? 'OPTIMIZED' : 'ATTENTION REQUIRED'}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OeeAnalyticsView;




// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowLeft, Activity, Target, CheckCircle, Clock } from 'lucide-react';

// const OeeAnalyticsView = ({ data, onBack }) => {
//   const { connectionId } = data;
//   const [liveOeeData, setLiveOeeData] = useState({
//     availability: 0,
//     performance: 0,
//     quality: 0,
//     overall: 0
//   });
//   const wsRef = useRef(null);

//   useEffect(() => {
//     if (!connectionId) return;

//     const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_oee_nodes`);
//     wsRef.current = socket;

//     socket.onopen = () => {
//       socket.send(JSON.stringify({
//         connection_id: connectionId,
//         interval: 1
//       }));
//     };

//     socket.onmessage = (event) => {
//       const res = JSON.parse(event.data);
      
//       if (res.status === 'success' && res.data) {
//         const d = res.data;
//         setLiveOeeData({
//           availability: d.availability?.value || 0,
//           performance: d.performance?.value || 0,
//           quality: d.quality?.value || 0,
//           overall: d.total_oee?.value || 0
//         });
//       }
//     };

//     socket.onerror = (err) => console.error("WebSocket Error:", err);

//     return () => {
//       if (wsRef.current) wsRef.current.close();
//     };
//   }, [connectionId]);

//   const StatCard = ({ title, value, icon: Icon, color }) => (
//     <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', flex: 1, border: `1px solid ${color}33` }}>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
//         <span style={{ color: '#64748b', fontSize: '14px', fontWeight: '600' }}>{title}</span>
//         <div style={{ backgroundColor: `${color}15`, padding: '8px', borderRadius: '8px' }}>
//           <Icon size={20} color={color} />
//         </div>
//       </div>
//       <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{value}%</div>
//       <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', marginTop: '15px' }}>
//         <div style={{ width: `${Math.min(value, 100)}%`, height: '100%', backgroundColor: color, borderRadius: '4px', transition: 'width 0.5s ease' }} />
//       </div>
//     </div>
//   );

//   // Bar Chart Component
//   const BarChart = () => {
//     const maxValue = 100;
//     const chartHeight = 300;
    
//     const chartData = [
//       { label: 'Availability', value: liveOeeData.availability, color: '#ef4444' },
//       { label: 'Performance', value: liveOeeData.performance, color: '#f97316' },
//       { label: 'Quality', value: liveOeeData.quality, color: '#22c55e' },
//       { label: 'Overall OEE', value: liveOeeData.overall, color: '#3b82f6' }
//     ];

//     return (
//       <div style={{ 
//         backgroundColor: 'white', 
//         borderRadius: '12px', 
//         padding: '32px', 
//         boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
//         border: '1px solid #e2e8f0'
//       }}>
//         <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '24px' }}>
//           OEE Metrics Bar Chart
//         </h3>
        
//         <div style={{ display: 'flex', gap: '40px' }}>
//           {/* Y-axis labels */}
//           <div style={{ 
//             display: 'flex',
//             flexDirection: 'column',
//             justifyContent: 'space-between',
//             height: `${chartHeight}px`,
//             paddingTop: '0px',
//             paddingBottom: '0px'
//           }}>
//             {[100, 75, 50, 25, 0].map((val) => (
//               <div key={val} style={{ 
//                 fontSize: '12px',
//                 color: '#94a3b8',
//                 fontWeight: '600',
//                 textAlign: 'right',
//                 minWidth: '30px'
//               }}>
//                 {val}
//               </div>
//             ))}
//           </div>

//           {/* Chart area */}
//           <div style={{ flex: 1 }}>
//             <div style={{ 
//               display: 'flex', 
//               alignItems: 'flex-end', 
//               justifyContent: 'space-around',
//               height: `${chartHeight}px`,
//               borderBottom: '2px solid #e2e8f0',
//               borderLeft: '2px solid #e2e8f0',
//               paddingLeft: '20px',
//               paddingRight: '20px',
//               gap: '20px',
//               position: 'relative'
//             }}>
//               {/* Horizontal grid lines */}
//               {[75, 50, 25].map((val) => (
//                 <div key={val} style={{
//                   position: 'absolute',
//                   left: 0,
//                   right: 0,
//                   bottom: `${val}%`,
//                   height: '1px',
//                   backgroundColor: '#f1f5f9',
//                   zIndex: 0
//                 }} />
//               ))}

//               {chartData.map((item, index) => {
//                 const barHeight = (item.value / maxValue) * 100;
                
//                 return (
//                   <div key={index} style={{ 
//                     flex: 1, 
//                     display: 'flex', 
//                     flexDirection: 'column', 
//                     alignItems: 'center',
//                     height: '100%',
//                     justifyContent: 'flex-end',
//                     position: 'relative',
//                     zIndex: 1
//                   }}>
//                     {/* Value label on top of bar */}
//                     <div style={{ 
//                       fontSize: '14px', 
//                       fontWeight: 'bold', 
//                       color: item.color,
//                       marginBottom: '8px',
//                       minHeight: '20px'
//                     }}>
//                       {item.value}%
//                     </div>
                    
//                     {/* Bar */}
//                     <div style={{ 
//                       width: '100%',
//                       maxWidth: '60px',
//                       height: `${barHeight}%`,
//                       backgroundColor: item.color,
//                       borderRadius: '8px 8px 0 0',
//                       transition: 'height 0.5s ease',
//                       minHeight: item.value > 0 ? '5px' : '0px'
//                     }} />
//                   </div>
//                 );
//               })}
//             </div>
            
//             {/* X-axis labels */}
//             <div style={{ 
//               display: 'flex', 
//               justifyContent: 'space-around',
//               paddingLeft: '20px',
//               paddingRight: '20px',
//               gap: '20px',
//               marginTop: '12px'
//             }}>
//               {chartData.map((item, index) => (
//                 <div key={index} style={{ 
//                   flex: 1,
//                   fontSize: '12px', 
//                   fontWeight: '600',
//                   color: '#64748b',
//                   textAlign: 'center',
//                   maxWidth: '60px'
//                 }}>
//                   {item.label}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div style={{ height: '100vh', backgroundColor: '#f8fafc', padding: '32px', display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
//       {/* Header */}
//       <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
//         <button onClick={onBack} style={{ background: 'white', border: '1px solid #e2e8f0', padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
//           <ArrowLeft size={20} color="#64748b" />
//         </button>
//         <div>
//           <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>OEE Analytics Dashboard</h1>
//           <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Connection ID: {connectionId} | Monitoring Live OEE Mapping</p>
//         </div>
//       </div>

//       {/* Main Stats Grid */}
//       <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
//         <StatCard title="Availability" value={liveOeeData.availability} icon={Clock} color="#3b82f6" />
//         <StatCard title="Performance" value={liveOeeData.performance} icon={Activity} color="#f59e0b" />
//         <StatCard title="Quality" value={liveOeeData.quality} icon={CheckCircle} color="#10b981" />
//       </div>

//       {/* Two Column Layout */}
//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', flex: 1 }}>
//         {/* Bar Chart */}
//         <BarChart />

//         {/* Overall OEE Display */}
//         <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
//           <Target size={48} color="#096B68" style={{ marginBottom: '16px' }} />
//           <span style={{ fontSize: '18px', color: '#64748b', fontWeight: '500' }}>Overall Equipment Effectiveness</span>
//           <div style={{ fontSize: '72px', fontWeight: '900', color: '#096B68' }}>{liveOeeData.overall}%</div>
//           <div style={{ marginTop: '20px', padding: '8px 16px', backgroundColor: liveOeeData.overall > 75 ? '#d1fae5' : '#fef3c7', color: liveOeeData.overall > 75 ? '#065f46' : '#92400e', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold' }}>
//             LIVE STATUS: {liveOeeData.overall > 75 ? 'OPTIMIZED' : 'ATTENTION REQUIRED'}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OeeAnalyticsView;




// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowLeft, Activity, Target, CheckCircle, Clock, AlertCircle } from 'lucide-react';
// import Plotly from 'plotly.js-dist-min';

// const OeeAnalyticsView = ({ data, onBack }) => {
//   const { connectionId } = data;
//   const [liveOeeData, setLiveOeeData] = useState({
//     availability: 0,
//     performance: 0,
//     quality: 0,
//     overall: 0
//   });
//   const [chartData, setChartData] = useState([]);
//   const [alertMessage, setAlertMessage] = useState(null);
//   const [alertActive, setAlertActive] = useState(false);
//   const wsRef = useRef(null);
//   const greeceWsRef = useRef(null);
//   const chartRef = useRef(null);
//   const dataBufferRef = useRef([]);
//   const maxDataPoints = 1400; // ~1400 values per minute as per server

//   useEffect(() => {
//     if (!connectionId) return;

//     const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_oee_nodes`);
//     wsRef.current = socket;

//     socket.onopen = () => {
//       socket.send(JSON.stringify({
//         connection_id: connectionId,
//         interval: 1
//       }));
//     };

//     socket.onmessage = (event) => {
//       const res = JSON.parse(event.data);
      
//       if (res.status === 'success' && res.data) {
//         const d = res.data;
//         setLiveOeeData({
//           availability: d.availability?.value || 0,
//           performance: d.performance?.value || 0,
//           quality: d.quality?.value || 0,
//           overall: d.total_oee?.value || 0
//         });
//       }
//     };

//     socket.onerror = (err) => console.error("WebSocket Error:", err);

//     return () => {
//       if (wsRef.current) wsRef.current.close();
//     };
//   }, [connectionId]);

//   useEffect(() => {
//     if (!connectionId) return;

//     const greeceSocket = new WebSocket(`ws://localhost:9679/ws/opcua/monitor-greece/`);
//     greeceWsRef.current = greeceSocket;

//     greeceSocket.onopen = () => {
//       greeceSocket.send(JSON.stringify({
//         connection_id: connectionId,
//         interval: 0.04 // Match server interval
//       }));
//       dataBufferRef.current = [];
//     };

//     greeceSocket.onmessage = (event) => {
//       const res = JSON.parse(event.data);
      
//       if (res.status === 'success') {
//         const timestamp = new Date(res.timestamp);
//         const timeStr = timestamp.toLocaleTimeString('en-US', { 
//           hour: '2-digit', 
//           minute: '2-digit', 
//           second: '2-digit',
//           hour12: false 
//         });

//         const dataPoint = {
//           time: timeStr,
//           timestamp: timestamp,
//           value: parseFloat(res.value.toFixed(6)),
//           alert: res.alert,
//           alert_message: res.alert_message
//         };

//         // Add to buffer
//         dataBufferRef.current.push(dataPoint);

//         // Keep only last 1 minute of data
//         if (dataBufferRef.current.length > maxDataPoints) {
//           dataBufferRef.current.shift();
//         }

//         // Update chart data
//         setChartData([...dataBufferRef.current]);

//         // Handle alert display
//         if (res.alert) {
//           setAlertMessage(res.alert_message);
//           setAlertActive(true);
          
//           // Auto-dismiss alert after 3 seconds
//           setTimeout(() => {
//             setAlertActive(false);
//           }, 3000);
//         }
//       }
//     };

//     greeceSocket.onerror = (err) => console.error("Greece WebSocket Error:", err);

//     return () => {
//       if (greeceWsRef.current) greeceWsRef.current.close();
//     };
//   }, [connectionId]);

//   // Update Plotly chart when data changes
//   useEffect(() => {
//     if (chartData.length === 0 || !chartRef.current) return;

//     const times = chartData.map(d => d.time);
//     const values = chartData.map(d => d.value);

//     // Create trace for line chart
//     const trace = {
//       x: times,
//       y: values,
//       mode: 'lines',
//       name: 'Greece Node Value',
//       line: {
//         color: '#003B7B',
//         width: 2
//       },
//       hovertemplate: '<b>Time:</b> %{x}<br><b>Value:</b> %{y:.6f}<extra></extra>'
//     };

//     const layout = {
//       title: {
//         text: 'Live Data Trend - Greece Node',
//         font: { size: 18, color: '#1e293b', family: 'Arial, sans-serif' }
//       },
//       xaxis: {
//         title: 'Time',
//         showgrid: true,
//         gridcolor: '#e2e8f0',
//         showline: true,
//         linewidth: 2,
//         linecolor: '#e2e8f0',
//         tickfont: { size: 12, color: '#64748b' },
//         titlefont: { size: 12, color: '#64748b' }
//       },
//       yaxis: {
//         title: 'Value',
//         showgrid: true,
//         gridcolor: '#e2e8f0',
//         showline: true,
//         linewidth: 2,
//         linecolor: '#e2e8f0',
//         zeroline: true,
//         zerolinewidth: 2,
//         zerolinecolor: '#e2e8f0',
//         tickfont: { size: 12, color: '#64748b' },
//         titlefont: { size: 12, color: '#64748b' }
//       },
//       plot_bgcolor: '#ffffff',
//       paper_bgcolor: '#ffffff',
//       margin: { l: 60, r: 30, t: 60, b: 60 },
//       hovermode: 'x unified',
//       responsive: true
//     };

//     const config = {
//       responsive: true,
//       displayModeBar: true,
//       displaylogo: false,
//       modeBarButtonsToRemove: ['lasso2d', 'select2d']
//     };

//     Plotly.newPlot(chartRef.current, [trace], layout, config);
//   }, [chartData]);

//   const StatCard = ({ title, value, icon: Icon, color }) => (
//     <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', flex: 1, border: `1px solid ${color}33` }}>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
//         <span style={{ color: '#64748b', fontSize: '14px', fontWeight: '600' }}>{title}</span>
//         <div style={{ backgroundColor: `${color}15`, padding: '8px', borderRadius: '8px' }}>
//           <Icon size={20} color={color} />
//         </div>
//       </div>
//       <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{value}%</div>
//       <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', marginTop: '15px' }}>
//         <div style={{ width: `${Math.min(value, 100)}%`, height: '100%', backgroundColor: color, borderRadius: '4px', transition: 'width 0.5s ease' }} />
//       </div>
//     </div>
//   );

//   // Bar Chart Component
//   const BarChart = () => {
//     const maxValue = 100;
//     const chartHeight = 300;
    
//     const barChartData = [
//       { label: 'Availability', value: liveOeeData.availability, color: '#3b82f6' },
//       { label: 'Performance', value: liveOeeData.performance, color: '#f97316' },
//       { label: 'Quality', value: liveOeeData.quality, color: '#10b981' },
//       { label: 'Overall OEE', value: liveOeeData.overall, color: '#003B7B' }
//     ];

//     return (
//       <div style={{ 
//         backgroundColor: 'white', 
//         borderRadius: '12px', 
//         padding: '32px', 
//         boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
//         border: '1px solid #e2e8f0'
//       }}>
//         <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '24px' }}>
//           OEE Metrics Bar Chart
//         </h3>
        
//         <div style={{ display: 'flex', gap: '40px' }}>
//           {/* Y-axis labels */}
//           <div style={{ 
//             display: 'flex',
//             flexDirection: 'column',
//             justifyContent: 'space-between',
//             height: `${chartHeight}px`,
//             paddingTop: '0px',
//             paddingBottom: '0px'
//           }}>
//             {[100, 75, 50, 25, 0].map((val) => (
//               <div key={val} style={{ 
//                 fontSize: '12px',
//                 color: '#94a3b8',
//                 fontWeight: '600',
//                 textAlign: 'right',
//                 minWidth: '30px'
//               }}>
//                 {val}
//               </div>
//             ))}
//           </div>

//           {/* Chart area */}
//           <div style={{ flex: 1 }}>
//             <div style={{ 
//               display: 'flex', 
//               alignItems: 'flex-end', 
//               justifyContent: 'space-around',
//               height: `${chartHeight}px`,
//               borderBottom: '2px solid #e2e8f0',
//               borderLeft: '2px solid #e2e8f0',
//               paddingLeft: '20px',
//               paddingRight: '20px',
//               gap: '20px',
//               position: 'relative'
//             }}>
//               {/* Horizontal grid lines */}
//               {[75, 50, 25].map((val) => (
//                 <div key={val} style={{
//                   position: 'absolute',
//                   left: 0,
//                   right: 0,
//                   bottom: `${val}%`,
//                   height: '1px',
//                   backgroundColor: '#f1f5f9',
//                   zIndex: 0
//                 }} />
//               ))}

//               {barChartData.map((item, index) => {
//                 const barHeight = (item.value / maxValue) * 100;
                
//                 return (
//                   <div key={index} style={{ 
//                     flex: 1, 
//                     display: 'flex', 
//                     flexDirection: 'column', 
//                     alignItems: 'center',
//                     height: '100%',
//                     justifyContent: 'flex-end',
//                     position: 'relative',
//                     zIndex: 1
//                   }}>
//                     {/* Value label on top of bar */}
//                     <div style={{ 
//                       fontSize: '14px', 
//                       fontWeight: 'bold', 
//                       color: item.color,
//                       marginBottom: '8px',
//                       minHeight: '20px'
//                     }}>
//                       {item.value}%
//                     </div>
                    
//                     {/* Bar */}
//                     <div style={{ 
//                       width: '100%',
//                       maxWidth: '60px',
//                       height: `${barHeight}%`,
//                       backgroundColor: item.color,
//                       borderRadius: '8px 8px 0 0',
//                       transition: 'height 0.5s ease',
//                       minHeight: item.value > 0 ? '5px' : '0px'
//                     }} />
//                   </div>
//                 );
//               })}
//             </div>
            
//             {/* X-axis labels */}
//             <div style={{ 
//               display: 'flex', 
//               justifyContent: 'space-around',
//               paddingLeft: '20px',
//               paddingRight: '20px',
//               gap: '20px',
//               marginTop: '12px'
//             }}>
//               {barChartData.map((item, index) => (
//                 <div key={index} style={{ 
//                   flex: 1,
//                   fontSize: '12px', 
//                   fontWeight: '600',
//                   color: '#64748b',
//                   textAlign: 'center',
//                   maxWidth: '60px'
//                 }}>
//                   {item.label}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div style={{ height: '100vh', backgroundColor: '#f8fafc', padding: '32px', display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
//       {/* Header */}
//       <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
//         <button onClick={onBack} style={{ background: 'white', border: '1px solid #e2e8f0', padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
//           <ArrowLeft size={20} color="#64748b" />
//         </button>
//         <div>
//           <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>OEE Analytics Dashboard</h1>
//           <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Connection ID: {connectionId} | Monitoring Live OEE Mapping</p>
//         </div>
//       </div>

//       {/* Alert Message */}
//       {alertActive && alertMessage && (
//         <div style={{
//           backgroundColor: '#fef3c7',
//           border: '1px solid #fde68a',
//           borderRadius: '8px',
//           padding: '16px',
//           marginBottom: '24px',
//           display: 'flex',
//           alignItems: 'center',
//           gap: '12px',
//           animation: 'slideDown 0.3s ease-in-out'
//         }}>
//           <AlertCircle size={20} color="#d97706" />
//           <span style={{ color: '#92400e', fontWeight: '500', fontSize: '14px' }}>
//             {alertMessage}
//           </span>
//         </div>
//       )}

//       {/* Main Stats Grid */}
//       <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
//         <StatCard title="Availability" value={liveOeeData.availability} icon={Clock} color="#3b82f6" />
//         <StatCard title="Performance" value={liveOeeData.performance} icon={Activity} color="#f97316" />
//         <StatCard title="Quality" value={liveOeeData.quality} icon={CheckCircle} color="#10b981" />
//       </div>

//       {/* Two Column Layout */}
//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', flex: 1 }}>
//         {/* Bar Chart */}
//         <BarChart />

//         {/* Plotly Line Chart for Greece Node */}
//         <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
//           <div ref={chartRef} style={{ width: '100%', height: '100%' }} />
//         </div>
//       </div>

//       {/* Data Statistics */}
//       <div style={{ marginTop: '24px', backgroundColor: 'white', borderRadius: '12px', padding: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
//         <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>
//           📊 Displaying <strong>{chartData.length}</strong> data points (Last 1 minute) | 
//           Latest Value: <strong>{chartData.length > 0 ? chartData[chartData.length - 1].value.toFixed(6) : 'N/A'}</strong>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default OeeAnalyticsView;




import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Activity, Target, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import Plotly from 'plotly.js-dist-min'

const OeeAnalyticsView = ({ data, onBack }) => {
  const { connectionId } = data;
  const [liveOeeData, setLiveOeeData] = useState({
    availability: 0,
    performance: 0,
    quality: 0,
    overall: 0
  });
  const [chartData, setChartData] = useState([]);
  const [alertMessage, setAlertMessage] = useState(null);
  const [alertActive, setAlertActive] = useState(false);
  const wsRef = useRef(null);
  const greeceWsRef = useRef(null);
  const chartRef = useRef(null);
  const dataBufferRef = useRef([]);
  const maxDataPoints = 1400; // ~1400 values per minute as per server

  useEffect(() => {
    if (!connectionId) return;

    const socket = new WebSocket(`ws://localhost:9679/ws/read_opcua_oee_nodes`);
    wsRef.current = socket;

    socket.onopen = () => {
      socket.send(JSON.stringify({
        connection_id: connectionId,
        interval: 1
      }));
    };

    socket.onmessage = (event) => {
      const res = JSON.parse(event.data);
      
      if (res.status === 'success' && res.data) {
        const d = res.data;
        setLiveOeeData({
          availability: d.availability?.value || 0,
          performance: d.performance?.value || 0,
          quality: d.quality?.value || 0,
          overall: d.total_oee?.value || 0
        });
      }
    };

    socket.onerror = (err) => console.error("WebSocket Error:", err);

    return () => {
      if (wsRef.current) wsRef.current.close();
    };
  }, [connectionId]);

  useEffect(() => {
    if (!connectionId) return;

    const greeceSocket = new WebSocket(`ws://localhost:9679/ws/opcua/monitor-greece/`);
    greeceWsRef.current = greeceSocket;

    greeceSocket.onopen = () => {
      greeceSocket.send(JSON.stringify({
        connection_id: connectionId,
        interval: 0.04 // Match server interval
      }));
      dataBufferRef.current = [];
    };

    greeceSocket.onmessage = (event) => {
      const res = JSON.parse(event.data);
      
      if (res.status === 'success') {
        const timestamp = new Date(res.timestamp);
        const timeStr = timestamp.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit', 
          second: '2-digit',
          hour12: false 
        });

        const dataPoint = {
          time: timeStr,
          timestamp: timestamp,
          value: parseFloat(res.value.toFixed(6)),
          alert: res.alert,
          alert_message: res.alert_message
        };

        // Add to buffer
        dataBufferRef.current.push(dataPoint);

        // Keep only last 1 minute of data
        if (dataBufferRef.current.length > maxDataPoints) {
          dataBufferRef.current.shift();
        }

        // Update chart data
        setChartData([...dataBufferRef.current]);

        // Handle alert display
        if (res.alert) {
          setAlertMessage(res.alert_message);
          setAlertActive(true);
          
          // Auto-dismiss alert after 3 seconds
          setTimeout(() => {
            setAlertActive(false);
          }, 3000);
        }
      }
    };

    greeceSocket.onerror = (err) => console.error("Greece WebSocket Error:", err);

    return () => {
      if (greeceWsRef.current) greeceWsRef.current.close();
    };
  }, [connectionId]);

  // Update Plotly chart when data changes
  useEffect(() => {
    if (chartData.length === 0 || !chartRef.current) return;

    const times = chartData.map(d => d.time);
    const values = chartData.map(d => d.value);

    // Create trace for line chart with filled area
    const trace = {
      x: times,
      y: values,
      mode: 'lines',
      name: 'Greece Node Value',
      line: {
        color: '#ef4444',
        width: 2
      },
      fill: 'tozeroy',
      fillcolor: 'rgba(239, 68, 68, 0.4)',
      hovertemplate: '<b>Time:</b> %{x}<br><b>Value:</b> %{y:.6f}<extra></extra>'
    };

    const layout = {
      title: {
        text: 'Live Data Trend - Greece Node',
        font: { size: 18, color: '#1e293b', family: 'Arial, sans-serif' }
      },
      xaxis: {
        title: 'Time',
        showgrid: true,
        gridcolor: '#e2e8f0',
        showline: true,
        linewidth: 2,
        linecolor: '#e2e8f0',
        tickfont: { size: 12, color: '#64748b' },
        titlefont: { size: 12, color: '#64748b' }
      },
      yaxis: {
        title: 'Value',
        showgrid: true,
        gridcolor: '#e2e8f0',
        showline: true,
        linewidth: 2,
        linecolor: '#e2e8f0',
        zeroline: true,
        zerolinewidth: 2,
        zerolinecolor: '#e2e8f0',
        tickfont: { size: 12, color: '#64748b' },
        titlefont: { size: 12, color: '#64748b' }
      },
      plot_bgcolor: '#ffffff',
      paper_bgcolor: '#ffffff',
      margin: { l: 60, r: 30, t: 60, b: 60 },
      hovermode: 'x unified',
      responsive: true
    };

    const config = {
      responsive: true,
      displayModeBar: true,
      displaylogo: false,
      modeBarButtonsToRemove: ['lasso2d', 'select2d']
    };

    Plotly.newPlot(chartRef.current, [trace], layout, config);
  }, [chartData]);

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', flex: 1, border: `1px solid ${color}33` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <span style={{ color: '#64748b', fontSize: '14px', fontWeight: '600' }}>{title}</span>
        <div style={{ backgroundColor: `${color}15`, padding: '8px', borderRadius: '8px' }}>
          <Icon size={20} color={color} />
        </div>
      </div>
      <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{value}%</div>
      <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', marginTop: '15px' }}>
        <div style={{ width: `${Math.min(value, 100)}%`, height: '100%', backgroundColor: color, borderRadius: '4px', transition: 'width 0.5s ease' }} />
      </div>
    </div>
  );

  // Bar Chart Component
  const BarChart = () => {
    const maxValue = 100;
    const chartHeight = 300;
    
    const barChartData = [
      { label: 'Availability', value: liveOeeData.availability, color: '#3b82f6' },
      { label: 'Performance', value: liveOeeData.performance, color: '#f97316' },
      { label: 'Quality', value: liveOeeData.quality, color: '#10b981' },
      { label: 'Overall OEE', value: liveOeeData.overall, color: '#003B7B' }
    ];

    return (
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '12px', 
        padding: '32px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        border: '1px solid #e2e8f0'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '24px' }}>
          OEE Metrics Bar Chart
        </h3>
        
        <div style={{ display: 'flex', gap: '40px' }}>
          {/* Y-axis labels */}
          <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: `${chartHeight}px`,
            paddingTop: '0px',
            paddingBottom: '0px'
          }}>
            {[100, 75, 50, 25, 0].map((val) => (
              <div key={val} style={{ 
                fontSize: '12px',
                color: '#94a3b8',
                fontWeight: '600',
                textAlign: 'right',
                minWidth: '30px'
              }}>
                {val}
              </div>
            ))}
          </div>

          {/* Chart area */}
          <div style={{ flex: 1 }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'flex-end', 
              justifyContent: 'space-around',
              height: `${chartHeight}px`,
              borderBottom: '2px solid #e2e8f0',
              borderLeft: '2px solid #e2e8f0',
              paddingLeft: '20px',
              paddingRight: '20px',
              gap: '20px',
              position: 'relative'
            }}>
              {/* Horizontal grid lines */}
              {[75, 50, 25].map((val) => (
                <div key={val} style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: `${val}%`,
                  height: '1px',
                  backgroundColor: '#f1f5f9',
                  zIndex: 0
                }} />
              ))}

              {barChartData.map((item, index) => {
                const barHeight = (item.value / maxValue) * 100;
                
                return (
                  <div key={index} style={{ 
                    flex: 1, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    height: '100%',
                    justifyContent: 'flex-end',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    {/* Value label on top of bar */}
                    <div style={{ 
                      fontSize: '14px', 
                      fontWeight: 'bold', 
                      color: item.color,
                      marginBottom: '8px',
                      minHeight: '20px'
                    }}>
                      {item.value}%
                    </div>
                    
                    {/* Bar */}
                    <div style={{ 
                      width: '100%',
                      maxWidth: '60px',
                      height: `${barHeight}%`,
                      backgroundColor: item.color,
                      borderRadius: '8px 8px 0 0',
                      transition: 'height 0.5s ease',
                      minHeight: item.value > 0 ? '5px' : '0px'
                    }} />
                  </div>
                );
              })}
            </div>
            
            {/* X-axis labels */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-around',
              paddingLeft: '20px',
              paddingRight: '20px',
              gap: '20px',
              marginTop: '12px'
            }}>
              {barChartData.map((item, index) => (
                <div key={index} style={{ 
                  flex: 1,
                  fontSize: '12px', 
                  fontWeight: '600',
                  color: '#64748b',
                  textAlign: 'center',
                  maxWidth: '60px'
                }}>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ height: '100vh', backgroundColor: '#f8fafc', padding: '32px', display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
        <button onClick={onBack} style={{ background: 'white', border: '1px solid #e2e8f0', padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
          <ArrowLeft size={20} color="#64748b" />
        </button>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>OEE Analytics Dashboard</h1>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Connection ID: {connectionId} | Monitoring Live OEE Mapping</p>
        </div>
      </div>

      {/* Alert Message */}
      {alertActive && alertMessage && (
        <div style={{
          backgroundColor: '#fef3c7',
          border: '1px solid #fde68a',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          animation: 'slideDown 0.3s ease-in-out'
        }}>
          <AlertCircle size={20} color="#d97706" />
          <span style={{ color: '#92400e', fontWeight: '500', fontSize: '14px' }}>
            {alertMessage}
          </span>
        </div>
      )}

      {/* Main Stats Grid */}
      <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
        <StatCard title="Availability" value={liveOeeData.availability} icon={Clock} color="#3b82f6" />
        <StatCard title="Performance" value={liveOeeData.performance} icon={Activity} color="#f97316" />
        <StatCard title="Quality" value={liveOeeData.quality} icon={CheckCircle} color="#10b981" />
      </div>

      {/* Two Column Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', flex: 1 }}>
        {/* Bar Chart */}
        <BarChart />

        {/* Plotly Line Chart for Greece Node */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
          <div ref={chartRef} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>

      {/* Data Statistics */}
      <div style={{ marginTop: '24px', backgroundColor: 'white', borderRadius: '12px', padding: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
        <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>
          📊 Displaying <strong>{chartData.length}</strong> data points (Last 1 minute) | 
          Latest Value: <strong>{chartData.length > 0 ? chartData[chartData.length - 1].value.toFixed(6) : 'N/A'}</strong>
        </p>
      </div>
    </div>
  );
};

export default OeeAnalyticsView;