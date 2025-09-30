import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Tasks from "./pages/Tasks.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import { useAuth } from "./auth/AuthContext.jsx";
export default function App() {
 const { user, logout } = useAuth();
 return (
 <div style={{ maxWidth: 720, margin: "0 auto", padding: 16 }}>
 <nav style={{ display: "flex", gap: 12, marginBottom: 16 }}>
 <Link to="/tasks">Tasks</Link>
 {user ? (
 <button onClick={logout}>Logout</button>
 ) : (
 <Link to="/login">Login</Link>
 )}
 </nav>
 <Routes>
 <Route path="/login" element={<Login />} />
 <Route path="/tasks" element={<ProtectedRoute><Tasks
/></ProtectedRoute>} />
 <Route path="*" element={<Login />} />
 </Routes>
 </div>
 );
}