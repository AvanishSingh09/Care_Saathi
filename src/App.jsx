import Navbar from './Components/Navbar';
import Sidebar from './Components/Sidebar';
import CountryMaster from './pages/CountryMaster/CountryMaster';
import {StateMaster} from './pages/StateMaster/StateMaster';
import Footer from './Components/Footer';
import './App.css';
import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  function toggleSidebar() {
    setIsOpen(prev => !prev);
  }
 

  return (
    <div className="app-wrapper">
      <Navbar toggleSidebar={toggleSidebar}  isOpen={isOpen}/>
      <div className="layout">
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
        <div className="content-area">
            <Routes>

            <Route
              path="/"
              element={
                <Navigate to="/country-master" replace />
              }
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
              path="*"
              element={<h2>404 - Page Not Found</h2>}
            />

          </Routes>

        </div>
      </div>
    <Footer />
  </div>
  );
}

export default App;
