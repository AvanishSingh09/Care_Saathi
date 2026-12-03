import { FaBars, } from "react-icons/fa";
import { FiBell, FiMaximize } from "react-icons/fi";

import App from "../App";
function Navbar({toggleSidebar,isOpen}) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        {/* hamburger / logo */}
       <button className="toggle-btn" onClick={toggleSidebar}>
       <FaBars size={24} />
       </button>
      </div>

      <div className="navbar-right">
        {/* bell */}
        <button className="nav-icon-btn" title="Notifications">
         <FiBell size={20} />
        </button>

        {/* expand */}
        <button className="nav-icon-btn" title="Fullscreen">
        <FiMaximize size={18} />
        </button>

        {/* avatar + name */}
        <div className="nav-avatar">SA</div>
        <div className="nav-user-info">
          <span className="nav-user-name">System Administrator</span>
          <span className="nav-user-role">SUPER ADMIN</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
