import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useRef } from "react";
import { AuthProvider, useAuth } from "./contexts/authContext";
import { MitraAuthProvider, useMitraAuth } from "./contexts/mitraAuthContext.jsx";
import Login from "./pages/Login";
import MitraLogin from "./pages/MitraLogin";
import Mitra from "./pages/Mitra";
import Logout from "./pages/Logout";
import Home from "./pages/Home";
import ExecutiveOverviewDashboard from "./pages/ExecutiveOverviewDashboard";
import CostAndFinancialIntelligence from "./pages/CostAndFinancialIntelligence";
import OrdersManagement from "./pages/OrdersManagement";
import InventoryControl from "./pages/InventoryControl";
import DriverPerformance from "./pages/DriverPerformance";
import FleetManagement from "./pages/FleetManagement";
import MitraPerformance from "./pages/MitraPerformance";
import MitraAccount from "./pages/MitraAccount";
import AllMitraPerformanceDashboard from "./pages/AllMitraPerformanceDashboard";
import ShipmentPerformance from "./pages/ShipmentPerformance";
import TaskManagement from "./pages/TaskManagement";
import AttendanceTracking from "./pages/AttendanceTracking";
import TrainingCertification from "./pages/TrainingCertification";
import MessageDispatcher from "./pages/MessageDispatcher";
import MitraMobileSelling from "./pages/MitraMobileSelling";
import CareerCenter from "./pages/public/CareerCenter";
import RideExperience from "./pages/public/RideExperience";
import Inbox from "./pages/Inbox";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Contact from "./pages/Contact";
import Scrappy from "./pages/Scrappy";
import { DefaultSidebar } from "./components/DefaultSidebar";

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function MitraProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useMitraAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/mitra-login" replace />;
  }

  return children;
}

function MainLayout({ tagFilterProps }) {
  return (
    <div className="flex min-h-screen">
      <DefaultSidebar tagFilterProps={tagFilterProps} />
      <div className="p-4 w-full mt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pms" element={<Home />} />
          <Route path="/analytics/executive-overview-dashboard" element={<ExecutiveOverviewDashboard />} />
          <Route path="/analytics/cost-and-financial-intelligence" element={<CostAndFinancialIntelligence tagFilterProps={tagFilterProps} />} />
          <Route path="/operations/orders-management" element={<OrdersManagement />} />
          <Route path="/operations/inventory-control" element={<InventoryControl />} />
          <Route path="/resources/mitra-operations" element={<DriverPerformance />} />
          <Route path="/resources/fleet-management" element={<FleetManagement />} />
          <Route path="/driver-management/mitra-performance" element={<MitraPerformance />} />
          <Route path="/driver-management/mitra-account/:driverId" element={<MitraAccount />} />
          <Route path="/driver-management/all-mitra-analytics" element={<AllMitraPerformanceDashboard />} />
          <Route path="/driver-management/shipment-performance" element={<ShipmentPerformance />} />
          <Route path="/driver-management/task-management" element={<TaskManagement />} />
          <Route path="/driver-management/attendance-tracking" element={<AttendanceTracking />} />
          <Route path="/driver-management/training-certification" element={<TrainingCertification />} />
          <Route path="/driver-management/message-dispatcher" element={<MessageDispatcher />} />
          <Route path="/mobile-selling/mitra-mobile-selling" element={<MitraMobileSelling />} />
          <Route path="/inbox" element={<Inbox />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/scrappy" element={<Scrappy />} />
        </Routes>
      </div>
    </div>
  );
}

function AppContent() {
  const [selectedTags, setSelectedTags] = useState([]);
  const [tagQuery, setTagQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [filteredTags, setFilteredTags] = useState([]);
  const inputRef = useRef(null);

  const addTag = (tag) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags([...selectedTags, tag]);
    }
    setTagQuery("");
    setMenuOpen(false);
  };

  const removeTag = (tag) => {
    setSelectedTags(selectedTags.filter(t => t !== tag));
  };

  const clearAllTags = () => {
    setSelectedTags([]);
  };

  const tagFilterProps = {
    selectedTags,
    tagQuery,
    setTagQuery,
    menuOpen,
    setMenuOpen,
    filteredTags,
    addTag,
    removeTag,
    clearAllTags,
    inputRef,
    setFilteredTags
  };

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/mitra-login" element={<MitraLogin />} />
      <Route path="/career-center" element={<CareerCenter />} />
      <Route path="/ride-experience" element={<RideExperience />} />
      <Route 
        path="/mitra" 
        element={
          <MitraProtectedRoute>
            <Mitra />
          </MitraProtectedRoute>
        } 
      />
      <Route 
        path="/*" 
        element={
          <ProtectedRoute>
            <MainLayout tagFilterProps={tagFilterProps} />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <MitraAuthProvider>
        <Router>
          <AppContent />
        </Router>
      </MitraAuthProvider>
    </AuthProvider>
  );
}

export default App;