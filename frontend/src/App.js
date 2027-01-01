import "@/App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { AppFrame } from "./components/AppFrame";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import PublicPage from "./pages/public/PublicPage";
import Login from "@/pages/Login";
import CustomerProfile from "@/pages/customer/CustomerProfile";
import CustomerHome from "@/pages/customer/CustomerHome";
import ChargerPage from "@/pages/customer/ChargerPage";
import LivePage from "@/pages/customer/LivePage";
import WalletPage from "@/pages/customer/WalletPage";
import HistoryPage from "@/pages/customer/HistoryPage";
import RepairEntry from "./pages/customer/GuestRepairEnquiry";
import RepairDetail from "@/pages/customer/RepairDetail";
import RepairsList from "@/pages/customer/RepairsList";
import OwnerDashboard from "@/pages/owner/OwnerDashboard";
import AdminDashboard from "@/pages/admin/AdminDashboard";

import { FEATURES } from "./config/features";

function App({ initialTheme } = {}) {
  return (
    <AppFrame initialTheme={initialTheme}>
      <Routes>
        <Route path="/login" element={<Login />} />
        {["/", "/nexon-ev-charger-repair", "/tiago-ev-charger-repair", "/punch-ev-charger-repair", "/mg-windsor-ev-charger-repair", "/services", "/about", "/how-it-works", "/faq", "/privacy-policy", "/data-deletion"].map(path => <Route key={path} path={path} element={<PublicPage />} />)}

        <Route path="/app" element={<ProtectedRoute roles={["customer", "admin", "owner"]}><CustomerHome /></ProtectedRoute>} />
        <Route path="/app/profile" element={<ProtectedRoute roles={["customer"]}><CustomerProfile /></ProtectedRoute>} />
        <Route path="/app/wallet" element={<ProtectedRoute roles={["customer", "admin", "owner"]}>{FEATURES.wallet ? <WalletPage /> : <Navigate to="/app" replace />}</ProtectedRoute>} />
        <Route path="/app/history" element={<ProtectedRoute roles={["customer", "admin", "owner"]}>{FEATURES.charging ? <HistoryPage /> : <Navigate to="/app" replace />}</ProtectedRoute>} />
        <Route path="/app/charger/:id" element={<ProtectedRoute roles={["customer", "admin", "owner"]}>{FEATURES.charging ? <ChargerPage /> : <Navigate to="/app" replace />}</ProtectedRoute>} />
        <Route path="/app/live/:id" element={<ProtectedRoute roles={["customer", "admin", "owner"]}>{FEATURES.charging ? <LivePage /> : <Navigate to="/app" replace />}</ProtectedRoute>} />

        <Route path="/repairs" element={<ProtectedRoute roles={["customer", "admin", "owner"]}>{FEATURES.repair ? <RepairsList /> : <Navigate to="/app" replace />}</ProtectedRoute>} />
        <Route path="/repairs/new" element={FEATURES.repair ? <RepairEntry /> : <Navigate to="/app" replace />} />
        <Route path="/repairs/:id" element={<ProtectedRoute roles={["customer", "admin", "owner"]}>{FEATURES.repair ? <RepairDetail /> : <Navigate to="/app" replace />}</ProtectedRoute>} />

        <Route path="/owner" element={<ProtectedRoute roles={["owner", "admin"]}><OwnerDashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/app" replace />} />
      </Routes>
    </AppFrame>
  );
}

export default App;
