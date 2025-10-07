// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './contexts/AuthContext';
// import Registration from './components/Registration';
// import Login from './components/Login';
// import Dashboard from './components/Dashboard';
// import { Toaster } from 'react-hot-toast';
// import { PanelProvider } from './contexts/PanelContext';

// function App() {
//   return (
//     <AuthProvider>
//       <PanelProvider>
//       <Router>
//         <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
//           <Routes>
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Registration />} />
//             <Route path="/dashboard/*" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
//             <Route path="/" element={<Navigate to="/login" replace />} />
//           </Routes>
//           <Toaster position="top-right" />
//         </div>
//       </Router>
//       </PanelProvider>
//     </AuthProvider>
//   );
// }

// function ProtectedRoute({ children }: { children: React.ReactNode }) {
//   const { isAuthenticated } = useAuth();
//   return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
// }

// export default App;




import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Registration from './components/Registration';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AgentDashboard from './components/AgentDashboard'; // ⬅️ New
import { Toaster } from 'react-hot-toast';
import { PanelProvider } from './contexts/PanelContext';

function App() {
  return (
    <AuthProvider>
      <PanelProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Registration />} />

              {/* User Dashboard */}
              <Route
                path="/dashboard/*"
                element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
              />

              {/* Agent Dashboard */}
              <Route
                path="/agent/*"
                element={<ProtectedRoute><AgentDashboard /></ProtectedRoute>}
              />

              {/* Default redirect */}
              <Route path="/" element={<Navigate to="/login" replace />} />
            </Routes>
            <Toaster position="top-right" />
          </div>
        </Router>
      </PanelProvider>
    </AuthProvider>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

export default App;
