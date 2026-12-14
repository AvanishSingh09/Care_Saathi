import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import Footer from "./Components/Footer";

import CountryMaster from "./pages/CountryMaster/CountryMaster";
import { StateMaster } from "./pages/StateMaster/StateMaster";
import GroupMenuAccess from "./pages/UserManagement/GroupMenuAccess/GroupMenuAccess";

import Login from "./pages/Auth/Login";

import { PermissionProvider } from "./context/PermissionContext";
import { AuthProvider } from "./context/AuthContext";

import AuthGuard from "./Components/AuthGuard";

import {
  SidebarProvider,
  useSidebar
} from "@/Components/ui/shadcnsidebar";

import {
  Routes,
  Route,
  Outlet
} from "react-router-dom";

import "./App.css";


/* ─── Dashboard Content ───────────────────── */

function AppContent() {

  const { open, setOpen } = useSidebar();

  function closeSidebar() {
    if (open) setOpen(false);
  }

  return (
    <div className="app-wrapper">

      <div onClickCapture={closeSidebar}>
        <Navbar />
      </div>

      <div className="layout">

        <Sidebar />

        <div
          className="content-area"
          onClickCapture={closeSidebar}
        >
          <Outlet />
        </div>

      </div>

      <div onClickCapture={closeSidebar}>
        <Footer />
      </div>

    </div>
  );
}


/* ─── Dashboard Layout ───────────────────── */

function DashboardLayout() {

  return (
    <SidebarProvider
      defaultOpen={false}
      className="w-full min-h-screen"
    >
      <AppContent />
    </SidebarProvider>
  );
}


/* ─── Application Routes ──────────────────── */

function App() {

  return (
    <AuthProvider>

      <PermissionProvider>

        <Routes>

          {/* Public Routes */}

          <Route path="/" element={<Login />} />

          <Route path="/login" element={<Login />} />


          {/* Authentication Protected Routes */}

          <Route element={<AuthGuard />}>

            <Route element={<DashboardLayout />}>

              <Route
                path="/country-master"
                element={<CountryMaster />}
              />

              <Route
                path="/state-master"
                element={<StateMaster />}
              />

              <Route
                path="/group-menu-access"
                element={<GroupMenuAccess />}
              />

            </Route>

          </Route>


          {/* Invalid Route */}

          <Route
            path="*"
            element={<h2>404 - Page Not Found</h2>}
          />

        </Routes>

      </PermissionProvider>

    </AuthProvider>
  );
}

export default App;