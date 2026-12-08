import Navbar from './Components/Navbar';
import Sidebar from './Components/Sidebar';
import CountryMaster from './pages/CountryMaster/CountryMaster';
import { StateMaster } from './pages/StateMaster/StateMaster';
import GroupMenuAccess from "./pages/UserManagement/GroupMenuAccess/GroupMenuAccess";
import Footer from './Components/Footer';
import './App.css';
import { PermissionProvider } from "./context/PermissionContext";

import {
  SidebarProvider,
  useSidebar
} from "@/Components/ui/shadcnsidebar";

import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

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
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/country-master" replace />}
            />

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

            <Route
              path="*"
              element={<h2>404 - Page Not Found</h2>}
            />
          </Routes>
        </div>

      </div>

      <div onClickCapture={closeSidebar}>
        <Footer />
      </div>

    </div>
  );
}



function App() {
  return (
    <PermissionProvider>

      <SidebarProvider
        defaultOpen={false}
        className="w-full min-h-screen"
      >

        <AppContent />

      </SidebarProvider>

    </PermissionProvider>
  );
}

export default App;