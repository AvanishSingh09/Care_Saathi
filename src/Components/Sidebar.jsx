import {useState} from 'react';
import {
  FiSettings,
  FiGlobe,
  FiChevronDown,
  FiChevronRight
} from 'react-icons/fi';
import {
  GlobeIcon,
  StateIcon,
  MapIcon
} from "./Common/CommonIcons";
import { NavLink } from "react-router-dom";
import './Sidebar.css';

function Sidebar({isOpen,setIsOpen}) {
   const [mastersOpen, setMastersOpen] = useState(false);
     function handleMastersToggle() {
    if (!isOpen) {
      setIsOpen(true);
      setMastersOpen(true);
      return;
    }
     setMastersOpen(prev => !prev);
  }
  return (
    <aside className={`sidebar ${isOpen ? 'expanded' : 'collapsed'}`}>

      {/* Logo Section */}

      <div className="sidebar-logo">
        {isOpen ? (
          <div>
            <h1>CareSaathi</h1>
            <p>Care Beyond Distance</p>
          </div>
        ) : (
          <h2>CS</h2>
        )}
      </div>

      {/* Navigation Section */}

      <nav className="sidebar-nav">

        {/* Masters Section */}

        <button
          className="sidebar-menu"
          onClick={handleMastersToggle}
          aria-expanded={isOpen && mastersOpen}
          title="Masters"
        >
          <FiSettings size={20} />

          {isOpen && (
            <>
              <span>Masters</span>

              {mastersOpen ? (
                <FiChevronDown className="menu-arrow" />
              ) : (
                <FiChevronRight className="menu-arrow" />
              )}
            </>
          )}
        </button>

        {/* Masters Submenu */}

       {isOpen && mastersOpen && (
  <div className="sidebar-submenu">

    <NavLink
      to="/country-master"
      className={({ isActive }) =>
        `submenu-item ${isActive ? "active" : ""}`
      }
    >
      <GlobeIcon size={18} />
      <span>Country Master</span>
    </NavLink>

    <NavLink
      to="/state-master"
      className={({ isActive }) =>
        `submenu-item ${isActive ? "active" : ""}`
      }
    >
      <MapIcon size={18} />
      <span>State Master</span>
    </NavLink>

  </div>
)}

      </nav>

    </aside>
  );
}

export default Sidebar;