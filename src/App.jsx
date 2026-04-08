import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


// Styles
import './assets/css/style.css';

// Context
import { AuthProvider } from './context/AuthContext';

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import FindDoctors from "./pages/FindDoctors";
import Dashboard from "./pages/Dashboard";

// Feature
import ScrollToTop from "./ScrollToTop";

function App() {

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/find-doctors" element={<FindDoctors />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App