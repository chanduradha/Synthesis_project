// // LoginPage.jsx
// import React, { useState } from 'react';
// import { Eye, EyeOff } from 'lucide-react';

// const Login = ({ onLoginSuccess, onSwitchToRegister }) => {
//   const [formData, setFormData] = useState({
//     username: '',
//     password: '',
//     role: 'Admin'
//   });
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//     setError('');
//   };

//   const handleSubmit = async () => {
//     setLoading(true);
//     setError('');

//     try {
//       const response = await fetch('http://localhost:9679/login', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         credentials: 'include',
//         body: JSON.stringify(formData)
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.detail || 'Login failed');
//       }

//       // Call the success callback to navigate to dashboard
//       onLoginSuccess(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{
//       minHeight: '100vh',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       background: 'linear-gradient(135deg, #129990 0%, #096B68 100%)'
//     }}>
//       <div style={{
//         backgroundColor: 'white',
//         padding: '40px',
//         borderRadius: '12px',
//         boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
//         width: '100%',
//         maxWidth: '400px'
//       }}>
//         <h2 style={{
//           textAlign: 'center',
//           marginBottom: '30px',
//           color: '#333',
//           fontSize: '28px',
//           fontWeight: '600'
//         }}>Welcome Back</h2>

//         <div>
//           <div style={{ marginBottom: '20px' }}>
//             <label style={{
//               display: 'block',
//               marginBottom: '8px',
//               color: '#555',
//               fontWeight: '500'
//             }}>Username</label>
//             <input
//               type="text"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               style={{
//                 width: '100%',
//                 padding: '12px',
//                 border: '2px solid #e0e0e0',
//                 borderRadius: '8px',
//                 fontSize: '14px',
//                 transition: 'border-color 0.3s',
//                 boxSizing: 'border-box'
//               }}
//               onFocus={(e) => e.target.style.borderColor = '#129990'}
//               onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
//             />
//           </div>

//           <div style={{ marginBottom: '20px' }}>
//             <label style={{
//               display: 'block',
//               marginBottom: '8px',
//               color: '#555',
//               fontWeight: '500'
//             }}>Password</label>
//             <div style={{ position: 'relative' }}>
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
//                 style={{
//                   width: '100%',
//                   padding: '12px',
//                   paddingRight: '45px',
//                   border: '2px solid #e0e0e0',
//                   borderRadius: '8px',
//                   fontSize: '14px',
//                   transition: 'border-color 0.3s',
//                   boxSizing: 'border-box'
//                 }}
//                 onFocus={(e) => e.target.style.borderColor = '#129990'}
//                 onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 style={{
//                   position: 'absolute',
//                   right: '12px',
//                   top: '50%',
//                   transform: 'translateY(-50%)',
//                   background: 'none',
//                   border: 'none',
//                   cursor: 'pointer',
//                   padding: '4px',
//                   display: 'flex',
//                   alignItems: 'center',
//                   color: '#666'
//                 }}
//               >
//                 {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
//               </button>
//             </div>
//           </div>

//           <div style={{ marginBottom: '20px' }}>
//             <label style={{
//               display: 'block',
//               marginBottom: '8px',
//               color: '#555',
//               fontWeight: '500'
//             }}>Role</label>
//             <select
//               name="role"
//               value={formData.role}
//               onChange={handleChange}
//               style={{
//                 width: '100%',
//                 padding: '12px',
//                 border: '2px solid #e0e0e0',
//                 borderRadius: '8px',
//                 fontSize: '14px',
//                 backgroundColor: 'white',
//                 boxSizing: 'border-box',
//                 cursor: 'pointer'
//               }}
//             >
//               <option value="Admin">Admin</option>
//               <option value="Operator">Operator</option>
//             </select>
//           </div>

//           {error && (
//             <div style={{
//               padding: '12px',
//               backgroundColor: '#fee',
//               color: '#c33',
//               borderRadius: '8px',
//               marginBottom: '20px',
//               fontSize: '14px',
//               textAlign: 'center'
//             }}>
//               {error}
//             </div>
//           )}

//           <button
//             onClick={handleSubmit}
//             disabled={loading}
//             style={{
//               width: '100%',
//               padding: '14px',
//               backgroundColor: loading ? '#ccc' : '#129990',
//               color: 'white',
//               border: 'none',
//               borderRadius: '8px',
//               fontSize: '16px',
//               fontWeight: '600',
//               cursor: loading ? 'not-allowed' : 'pointer',
//               transition: 'background-color 0.3s',
//               boxSizing: 'border-box'
//             }}
//             onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = '#096B68')}
//             onMouseLeave={(e) => !loading && (e.target.style.backgroundColor = '#129990')}
//           >
//             {loading ? 'Logging in...' : 'Login'}
//           </button>
//         </div>

//         <div style={{
//           marginTop: '20px',
//           textAlign: 'center',
//           color: '#666'
//         }}>
//           Don't have an account?{' '}
//           <button
//             onClick={onSwitchToRegister}
//             style={{
//               background: 'none',
//               border: 'none',
//               color: '#129990',
//               cursor: 'pointer',
//               fontWeight: '600',
//               textDecoration: 'underline'
//             }}
//           >
//             Register
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;



// LoginPage.jsx
import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Login = ({ onLoginSuccess, onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'Admin'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async () => {
    if (!formData.username || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:9679/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // ✅ Send cookies with request
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Login failed');
      }

      // Call the success callback to navigate to dashboard
      onLoginSuccess(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #129990 0%, #096B68 100%)'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <h2 style={{
          textAlign: 'center',
          marginBottom: '30px',
          color: '#333',
          fontSize: '28px',
          fontWeight: '600'
        }}>Welcome Back</h2>

        <div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#555',
              fontWeight: '500'
            }}>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '14px',
                transition: 'border-color 0.3s',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#129990'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#555',
              fontWeight: '500'
            }}>Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                style={{
                  width: '100%',
                  padding: '12px',
                  paddingRight: '45px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  transition: 'border-color 0.3s',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#129990'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  color: '#666'
                }}
              >
                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#555',
              fontWeight: '500'
            }}>Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '14px',
                backgroundColor: 'white',
                boxSizing: 'border-box',
                cursor: 'pointer'
              }}
            >
              <option value="Admin">Admin</option>
              <option value="Operator">Operator</option>
            </select>
          </div>

          {error && (
            <div style={{
              padding: '12px',
              backgroundColor: '#fee',
              color: '#c33',
              borderRadius: '8px',
              marginBottom: '20px',
              fontSize: '14px',
              textAlign: 'center'
            }}>
              {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: loading ? '#ccc' : '#129990',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.3s',
              boxSizing: 'border-box'
            }}
            onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = '#096B68')}
            onMouseLeave={(e) => !loading && (e.target.style.backgroundColor = '#129990')}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>

        <div style={{
          marginTop: '20px',
          textAlign: 'center',
          color: '#666'
        }}>
          Don't have an account?{' '}
          <button
            onClick={onSwitchToRegister}
            style={{
              background: 'none',
              border: 'none',
              color: '#129990',
              cursor: 'pointer',
              fontWeight: '600',
              textDecoration: 'underline'
            }}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;