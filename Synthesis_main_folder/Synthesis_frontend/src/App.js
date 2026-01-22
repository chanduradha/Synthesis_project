
// import ProductionReport from './components/ProductionReport';

// App.js
// import React, { useState } from 'react';
// import HeaderSection from "./components/HeaderSection";
// import VerticalNavbar from "./components/VerticalNavbar";
// import Dashboard from "./components/Dashboard";
// import OEEAnalytics from "./components/OEEAnalytics";

// function App() {
//   const [currentView, setCurrentView] = useState('dashboard');

//   return (
//     <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
//       <HeaderSection />
//       <div style={{ display: 'flex' }}>
//         <VerticalNavbar onNavigate={setCurrentView} />
//         <div style={{ marginLeft: '160px', width: 'calc(100% - 160px)', marginTop: '60px' }}>
//           {currentView === 'dashboard' ? <Dashboard /> : <OEEAnalytics />}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;













// // App.js
// import React, { useState } from 'react';
// import HeaderSection from "./components/HeaderSection";
// import VerticalNavbar from "./components/VerticalNavbar";
// import Dashboard from "./components/Dashboard";
// import OEEAnalytics from "./components/OEEAnalytics";
// import Login from "./components/LoginPage";
// import Register from "./components/RegisterPage";

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [showLogin, setShowLogin] = useState(true);
//   const [currentView, setCurrentView] = useState('dashboard');

//   const handleLoginSuccess = (userData) => {
//     setIsAuthenticated(true);
//   };

//   const handleRegisterSuccess = () => {
//     alert('Registration successful! Please login.');
//     setShowLogin(true);
//   };

//   const handleLogout = () => {
//     setIsAuthenticated(false);
//     setCurrentView('dashboard');
//   };

//   // Show Login/Register if not authenticated
//   if (!isAuthenticated) {
//     return showLogin ? (
//       <Login 
//         onLoginSuccess={handleLoginSuccess}
//         onSwitchToRegister={() => setShowLogin(false)}
//       />
//     ) : (
//       <Register 
//         onRegisterSuccess={handleRegisterSuccess}
//         onSwitchToLogin={() => setShowLogin(true)}
//       />
//     );
//   }

//   // Show main app if authenticated
//   return (
//     <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
//       <HeaderSection />
//       <div style={{ display: 'flex' }}>
//         <VerticalNavbar onNavigate={setCurrentView} onLogout={handleLogout} />
//         <div style={{ marginLeft: '160px', width: 'calc(100% - 160px)', marginTop: '60px' }}>
//           {currentView === 'dashboard' ? <Dashboard /> : <OEEAnalytics />}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;




///''''''correct working code below''''''''////
// App.js
// import React, { useState, useEffect } from 'react';
// import HeaderSection from "./components/HeaderSection";
// import VerticalNavbar from "./components/VerticalNavbar";
// import Dashboard from "./components/Dashboard";
// import OEEAnalytics from "./components/OEEAnalytics";
// import Login from "./components/LoginPage";
// import Register from "./components/RegisterPage";

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [showLogin, setShowLogin] = useState(true);
//   const [currentView, setCurrentView] = useState('dashboard');
//   const [loading, setLoading] = useState(true);
//   const [user, setUser] = useState(null);

//   // Verify session on app mount
//   useEffect(() => {
//     const verifySession = async () => {
//       try {
//         const response = await fetch('http://localhost:9679/verify-session', {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           credentials: 'include' // ✅ Send cookies with request
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setIsAuthenticated(true);
//           setUser(data);
//           setCurrentView('dashboard');
//         } else {
//           setIsAuthenticated(false);
//         }
//       } catch (error) {
//         console.log('Session verification failed:', error);
//         setIsAuthenticated(false);
//       } finally {
//         setLoading(false);
//       }
//     };

//     verifySession();
//   }, []);

//   const handleLoginSuccess = (userData) => {
//     setIsAuthenticated(true);
//     setUser(userData);
//     setCurrentView('dashboard');
//   };

//   const handleRegisterSuccess = () => {
//     alert('Registration successful! Please login.');
//     setShowLogin(true);
//   };

//   const handleLogout = async () => {
//     try {
//       await fetch('http://localhost:9679/logout', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         credentials: 'include'
//       });
//     } catch (error) {
//       console.error('Logout error:', error);
//     } finally {
//       setIsAuthenticated(false);
//       setUser(null);
//       setShowLogin(true);
//       setCurrentView('dashboard');
//     }
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <div style={{
//         minHeight: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: '#f3f4f6'
//       }}>
//         <div style={{
//           fontSize: '18px',
//           color: '#666',
//           fontWeight: '500'
//         }}>
//           Loading...
//         </div>
//       </div>
//     );
//   }

//   // Show Login/Register if not authenticated
//   if (!isAuthenticated) {
//     return showLogin ? (
//       <Login 
//         onLoginSuccess={handleLoginSuccess}
//         onSwitchToRegister={() => setShowLogin(false)}
//       />
//     ) : (
//       <Register 
//         onRegisterSuccess={handleRegisterSuccess}
//         onSwitchToLogin={() => setShowLogin(true)}
//       />
//     );
//   }

//   // Show main app if authenticated
//   return (
//     <div style={{ minHeight: '100vh', overflow: 'hidden', backgroundColor: '#f3f4f6' }}>
//       <HeaderSection user={user} />
//       <div style={{ display: 'flex' }}>
//         <VerticalNavbar onNavigate={setCurrentView} onLogout={handleLogout} />
//         <div style={{ marginLeft: '160px', width: 'calc(100% - 160px)', marginTop: '60px' }}>
//           {currentView === 'dashboard' ? <Dashboard /> : <OEEAnalytics />}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;






// App.js
import React, { useState, useEffect } from 'react';
import HeaderSection from "./components/HeaderSection";
import VerticalNavbar from "./components/VerticalNavbar";
import Dashboard from "./components/Dashboard";
import OEEAnalytics from "./components/OEEAnalytics";
import Login from "./components/LoginPage";
import Register from "./components/RegisterPage";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Verify session on app mount
  useEffect(() => {
    const verifySession = async () => {
      try {
        const response = await fetch('http://localhost:9679/verify-session', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include' // ✅ Send cookies with request
        });

        if (response.ok) {
          const data = await response.json();
          setIsAuthenticated(true);
          setUser(data);
          setCurrentView('dashboard');
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.log('Session verification failed:', error);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    verifySession();
  }, []);

  const handleLoginSuccess = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    setCurrentView('dashboard');
  };

  const handleRegisterSuccess = () => {
    alert('Registration successful! Please login.');
    setShowLogin(true);
  };

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:9679/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include'
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsAuthenticated(false);
      setUser(null);
      setShowLogin(true);
      setCurrentView('dashboard');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f3f4f6'
      }}>
        <div style={{
          fontSize: '18px',
          color: '#666',
          fontWeight: '500'
        }}>
          Loading...
        </div>
      </div>
    );
  }

  // Show Login/Register if not authenticated
  if (!isAuthenticated) {
    return showLogin ? (
      <Login 
        onLoginSuccess={handleLoginSuccess}
        onSwitchToRegister={() => setShowLogin(false)}
      />
    ) : (
      <Register 
        onRegisterSuccess={handleRegisterSuccess}
        onSwitchToLogin={() => setShowLogin(true)}
      />
    );
  }

  // Show main app if authenticated
  return (
    <div style={{ minHeight: '100vh', overflow: 'hidden', backgroundColor: '#f3f4f6' }}>
      <HeaderSection user={user} />
      <div style={{ display: 'flex' }}>
        <VerticalNavbar onNavigate={setCurrentView} onLogout={handleLogout} />
        <div style={{ marginLeft: '160px', width: 'calc(100% - 160px)', marginTop: '60px' }}>
          {currentView === 'dashboard' ? (
            <Dashboard userRole={user?.role || 'Admin'} />
          ) : (
            <OEEAnalytics />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
