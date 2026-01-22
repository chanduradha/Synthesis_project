// import React, { useState, useEffect } from 'react';
// import { ArrowLeft, Loader } from 'lucide-react';

// const MachineStandards = ({ connectionId, onBack }) => {
//   const [programData, setProgramData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (connectionId) {
//       loadProgramData();
//     }
//   }, [connectionId]);

//   const loadProgramData = async () => {
//     setLoading(true);
//     setError(null);
//     console.log('✅ Loading program data for connection ID:', connectionId);
    
//     try {
//       const url = `http://localhost:9679/program-data/${connectionId}`;
//       console.log('📡 Fetching from URL:', url);
      
//       const response = await fetch(url, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         credentials: 'include'
//       });

//       console.log('📊 Response Status:', response.status);
//       const data = await response.json();
//       console.log('📦 Response Data:', data);

//       if (response.ok && data.program_data && Array.isArray(data.program_data)) {
//         setProgramData(data.program_data);
//         console.log('✅ Program data loaded successfully:', data.program_data.length, 'rows');
//       } else {
//         setError('No program data found or invalid response format');
//         console.error('❌ Error: Invalid response format', data);
//       }
//     } catch (err) {
//       console.error('❌ Error loading program data:', err);
//       setError(`Failed to load program data: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{
//       height: '100vh',
//       backgroundColor: '#f0f9f8',
//       display: 'flex',
//       flexDirection: 'column',
//       overflow: 'hidden'
//     }}>
//       {/* Header */}
//       <div style={{
//         display: 'flex',
//         alignItems: 'center',
//         gap: '12px',
//         padding: '20px 32px',
//         backgroundColor: '#f0f9f8',
//         borderBottom: '1px solid #d1e9e6',
//         flexShrink: 0
//       }}>
//         <button
//           onClick={onBack}
//           style={{
//             background: 'none',
//             border: 'none',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '8px',
//             color: '#096B68',
//             fontWeight: '500',
//             fontSize: '16px',
//             padding: '8px 12px',
//             borderRadius: '6px',
//             transition: 'background-color 0.2s'
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e8f8f6'}
//           onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//         >
//           <ArrowLeft size={20} />
//           Back to Dashboard
//         </button>
//       </div>

//       {/* Main Content */}
//       <div style={{
//         flex: 1,
//         overflow: 'hidden',
//         padding: '24px 32px'
//       }}>
//         <div style={{
//           backgroundColor: 'white',
//           borderRadius: '8px',
//           boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
//           height: '100%',
//           display: 'flex',
//           flexDirection: 'column',
//           overflow: 'hidden'
//         }}>
//           {/* Table Header */}
//           <div style={{
//             padding: '20px 24px',
//             borderBottom: '1px solid #d1e9e6',
//             flexShrink: 0
//           }}>
//             <h2 style={{
//               fontSize: '20px',
//               fontWeight: 'bold',
//               color: '#096B68',
//               margin: '0 0 4px 0'
//             }}>
//               Machine Standards / Program Data
//             </h2>
//             <p style={{
//               fontSize: '12px',
//               color: '#6b7280',
//               margin: '0'
//             }}>
//               Connection ID: {connectionId}
//             </p>
//           </div>

//           {/* Loading State */}
//           {loading && (
//             <div style={{
//               flex: 1,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               gap: '12px',
//               flexDirection: 'column'
//             }}>
//               <div style={{ animation: 'spin 1s linear infinite' }}>
//                 <Loader size={32} color="#129990" />
//               </div>
//               <span style={{ color: '#6b7280', fontSize: '14px' }}>Loading program data...</span>
//             </div>
//           )}

//           {/* Error State */}
//           {error && !loading && (
//             <div style={{
//               flex: 1,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               padding: '24px'
//             }}>
//               <div style={{
//                 backgroundColor: '#fee',
//                 color: '#c33',
//                 padding: '16px 20px',
//                 borderRadius: '8px',
//                 textAlign: 'center',
//                 fontSize: '14px',
//                 maxWidth: '400px'
//               }}>
//                 <p style={{ margin: '0 0 12px 0' }}>{error}</p>
//                 <button
//                   onClick={loadProgramData}
//                   style={{
//                     backgroundColor: '#c33',
//                     color: 'white',
//                     padding: '8px 16px',
//                     borderRadius: '6px',
//                     border: 'none',
//                     cursor: 'pointer',
//                     fontSize: '12px',
//                     fontWeight: '500'
//                   }}
//                 >
//                   Retry
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Table */}
//           {!loading && !error && programData.length > 0 && (
//             <div style={{
//               flex: 1,
//               overflowY: 'auto',
//               overflowX: 'auto'
//             }}>
//               <table style={{
//                 width: '100%',
//                 borderCollapse: 'collapse',
//                 fontSize: '12px'
//               }}>
//                 <thead>
//                   <tr style={{
//                     backgroundColor: '#f3f4f6',
//                     borderBottom: '2px solid #d1e9e6',
//                     position: 'sticky',
//                     top: 0,
//                     zIndex: 10
//                   }}>
//                     <th style={{
//                       padding: '12px 16px',
//                       textAlign: 'left',
//                       color: '#096B68',
//                       fontWeight: '600',
//                       borderRight: '1px solid #d1e9e6',
//                       minWidth: '30px'
//                     }}>
//                       #
//                     </th>
//                     <th style={{
//                       padding: '12px 16px',
//                       textAlign: 'left',
//                       color: '#096B68',
//                       fontWeight: '600',
//                       borderRight: '1px solid #d1e9e6',
//                       minWidth: '220px'
//                     }}>
//                       Stator
//                     </th>
//                     <th style={{
//                       padding: '12px 16px',
//                       textAlign: 'left',
//                       color: '#096B68',
//                       fontWeight: '600',
//                       borderRight: '1px solid #d1e9e6',
//                       minWidth: '280px'
//                     }}>
//                       Tooling
//                     </th>
//                     <th style={{
//                       padding: '12px 16px',
//                       textAlign: 'left',
//                       color: '#096B68',
//                       fontWeight: '600',
//                       borderRight: '1px solid #d1e9e6',
//                       minWidth: '150px'
//                     }}>
//                       Wire Spool
//                     </th>
//                     <th style={{
//                       padding: '12px 16px',
//                       textAlign: 'left',
//                       color: '#096B68',
//                       fontWeight: '600',
//                       minWidth: '180px'
//                     }}>
//                       Winding Program
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {programData.map((row, index) => (
//                     <tr
//                       key={row.id}
//                       style={{
//                         borderBottom: '1px solid #e5e7eb',
//                         backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb',
//                         transition: 'background-color 0.2s'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.currentTarget.style.backgroundColor = '#f0f9f8';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#ffffff' : '#f9fafb';
//                       }}
//                     >
//                       <td style={{
//                         padding: '12px 16px',
//                         borderRight: '1px solid #e5e7eb',
//                         color: '#096B68',
//                         fontWeight: '600'
//                       }}>
//                         {index + 1}
//                       </td>
//                       <td style={{
//                         padding: '12px 16px',
//                         borderRight: '1px solid #e5e7eb',
//                         color: '#374151',
//                         fontWeight: '500'
//                       }}>
//                         {row.stator}
//                       </td>
//                       <td style={{
//                         padding: '12px 16px',
//                         borderRight: '1px solid #e5e7eb',
//                         color: '#374151',
//                         fontSize: '11px'
//                       }}>
//                         {row.tooling}
//                       </td>
//                       <td style={{
//                         padding: '12px 16px',
//                         borderRight: '1px solid #e5e7eb',
//                         color: '#374151',
//                         fontSize: '11px'
//                       }}>
//                         {row.spool}
//                       </td>
//                       <td style={{
//                         padding: '12px 16px',
//                         color: '#374151',
//                         fontFamily: 'monospace',
//                         fontSize: '11px'
//                       }}>
//                         {row.winding_program}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}

//           {/* Empty State */}
//           {!loading && !error && programData.length === 0 && (
//             <div style={{
//               flex: 1,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               padding: '24px'
//             }}>
//               <div style={{
//                 textAlign: 'center',
//                 color: '#6b7280'
//               }}>
//                 <p style={{ fontSize: '14px', marginBottom: '16px' }}>
//                   No program data available for this connection
//                 </p>
//                 <button
//                   onClick={loadProgramData}
//                   style={{
//                     backgroundColor: '#129990',
//                     color: 'white',
//                     padding: '10px 20px',
//                     borderRadius: '6px',
//                     border: 'none',
//                     cursor: 'pointer',
//                     fontSize: '13px',
//                     fontWeight: '500'
//                   }}
//                 >
//                   Reload Data
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       <style>{`
//         @keyframes spin {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default MachineStandards;


import React, { useState, useEffect } from 'react';
import { ArrowLeft, Loader, Plus, Edit2, Trash2, X, Check } from 'lucide-react';

const MachineStandards = ({ connectionId, onBack }) => {
  const [programData, setProgramData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // State for Create/Edit Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentRecordId, setCurrentRecordId] = useState(null);
  const [formData, setFormData] = useState({
    stator: '',
    tooling: '',
    spool: '',
    winding_program: ''
  });

  useEffect(() => {
    if (connectionId) {
      loadProgramData();
    } else {
      setError("No Connection ID provided");
      setLoading(false);
    }
  }, [connectionId]);

  const loadProgramData = async () => {
    setLoading(true);
    setError(null);
    try {
      const url = `http://localhost:9679/program-data/${connectionId}`;
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok && data.program_data) {
        setProgramData(data.program_data);
      } else if (response.status === 404) {
        setProgramData([]); // Valid state: just no data yet
      } else {
        setError(data.detail || 'Failed to fetch data');
      }
    } catch (err) {
      setError(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openCreateModal = () => {
    setIsEditing(false);
    setFormData({ stator: '', tooling: '', spool: '', winding_program: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (row) => {
    setIsEditing(true);
    setCurrentRecordId(row.id);
    setFormData({
      stator: row.stator,
      tooling: row.tooling,
      spool: row.spool,
      winding_program: row.winding_program
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const submitData = new FormData();
    
    // Auto-passing connectionId as integer
    if (!isEditing) {
        submitData.append('opcua_connection_id', parseInt(connectionId));
    }
    
    submitData.append('stator', formData.stator || "");
    submitData.append('tooling', formData.tooling || "");
    submitData.append('spool', formData.spool || "");
    submitData.append('winding_program', formData.winding_program || "");

    const url = isEditing 
      ? `http://localhost:9679/program-data/${currentRecordId}` 
      : `http://localhost:9679/program-data/`;
    
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, { method, body: submitData });
      if (response.ok) {
        setIsModalOpen(false);
        loadProgramData();
      } else {
        const errorData = await response.json();
        alert(`Action failed: ${JSON.stringify(errorData.detail)}`);
      }
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleDelete = async (row) => {
    if (!window.confirm("Are you sure you want to delete this standard?")) return;

    const deleteData = new FormData();
    deleteData.append('opcua_connection_id', parseInt(connectionId));
    deleteData.append('stator', row.stator);
    deleteData.append('tooling', row.tooling);
    deleteData.append('spool', row.spool);
    deleteData.append('winding_program', row.winding_program);

    try {
      const response = await fetch(`http://localhost:9679/program-data/`, {
        method: 'DELETE',
        body: deleteData
      });
      if (response.ok) {
          loadProgramData();
      } else {
          alert("Delete failed.");
      }
    } catch (err) {
      alert(`Delete error: ${err.message}`);
    }
  };

  return (
    <div style={{ height: '100vh', backgroundColor: '#f0f9f8', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 32px', borderBottom: '1px solid #d1e9e6', backgroundColor: '#f0f9f8' }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', color: '#096B68', fontWeight: '500', fontSize: '16px' }}>
          <ArrowLeft size={20} /> Back to Dashboard
        </button>
        <button 
          onClick={openCreateModal}
          style={{ backgroundColor: '#129990', color: 'white', border: 'none', padding: '10px 18px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '500', fontSize: '14px' }}
        >
          <Plus size={18} /> Create New Machine Standard
        </button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflow: 'hidden', padding: '24px 32px' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #d1e9e6' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#096B68', margin: '0' }}>Machine Standards / Program Data</h2>
            <p style={{ fontSize: '12px', color: '#6b7280', margin: '4px 0 0 0' }}>Connection ID: {connectionId}</p>
          </div>

          {loading ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '12px' }}>
              <Loader size={32} color="#129990" className="animate-spin" />
              <span style={{ color: '#6b7280', fontSize: '14px' }}>Loading program data...</span>
            </div>
          ) : error ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
               <div style={{ textAlign: 'center', color: '#ef4444' }}>{error}</div>
            </div>
          ) : programData.length > 0 ? (
            <div style={{ flex: 1, overflow: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                <thead style={{ backgroundColor: '#f3f4f6', position: 'sticky', top: 0, zIndex: 10 }}>
                  <tr>
                    <th style={tableHeaderStyle}>#</th>
                    <th style={tableHeaderStyle}>Stator</th>
                    <th style={tableHeaderStyle}>Tooling</th>
                    <th style={tableHeaderStyle}>Wire Spool</th>
                    <th style={tableHeaderStyle}>Winding Program</th>
                    <th style={{ ...tableHeaderStyle, textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {programData.map((row, index) => (
                    <tr key={row.id} style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb' }}>
                      <td style={tableCellStyle}>{index + 1}</td>
                      <td style={tableCellStyle}>{row.stator}</td>
                      <td style={tableCellStyle}>{row.tooling}</td>
                      <td style={tableCellStyle}>{row.spool}</td>
                      <td style={tableCellStyle}>{row.winding_program}</td>
                      <td style={{ ...tableCellStyle, textAlign: 'center' }}>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
                          <button onClick={() => openEditModal(row)} style={actionBtnStyle} title="Edit"><Edit2 size={16} color="#096B68" /></button>
                          <button onClick={() => handleDelete(row)} style={actionBtnStyle} title="Delete"><Trash2 size={16} color="#ef4444" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
              No standards found. Click "Create New" to begin.
            </div>
          )}
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ margin: 0, color: '#096B68' }}>{isEditing ? 'Update Standard' : 'Create New Standard'}</h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={labelStyle}>Stator</label>
                <input style={inputStyle} name="stator" value={formData.stator} onChange={handleInputChange} required />
              </div>
              <div>
                <label style={labelStyle}>Tooling</label>
                <input style={inputStyle} name="tooling" value={formData.tooling} onChange={handleInputChange} required />
              </div>
              <div>
                <label style={labelStyle}>Wire Spool</label>
                <input style={inputStyle} name="spool" value={formData.spool} onChange={handleInputChange} required />
              </div>
              <div>
                <label style={labelStyle}>Winding Program</label>
                <input style={inputStyle} name="winding_program" value={formData.winding_program} onChange={handleInputChange} required />
              </div>
              <button type="submit" style={{ ...submitBtnStyle, backgroundColor: '#129990' }}>
                <Check size={18} /> {isEditing ? 'Save Changes' : 'Create Standard'}
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

const tableHeaderStyle = { padding: '12px 16px', textAlign: 'left', color: '#096B68', fontWeight: '600', borderBottom: '2px solid #d1e9e6' };
const tableCellStyle = { padding: '12px 16px', color: '#374151', borderBottom: '1px solid #e5e7eb' };
const actionBtnStyle = { background: 'none', border: 'none', cursor: 'pointer', padding: '4px', borderRadius: '4px', display: 'flex', alignItems: 'center' };
const modalOverlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 };
const modalContentStyle = { backgroundColor: 'white', padding: '30px', borderRadius: '12px', width: '400px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' };
const labelStyle = { display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#374151' };
const inputStyle = { width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1e9e6', boxSizing: 'border-box' };
const submitBtnStyle = { marginTop: '10px', padding: '12px', borderRadius: '6px', color: 'white', border: 'none', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' };

export default MachineStandards;