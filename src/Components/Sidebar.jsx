import { useState } from 'react';

import {
  FiSettings,
  FiChevronDown,
  FiChevronRight
} from 'react-icons/fi';

import {
  GlobeIcon,
  MapIcon
} from "./Common/CommonIcons";

import { NavLink } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { useSidebar } from "@/Components/ui/shadcnsidebar";

function Sidebar() {

  const [mastersOpen, setMastersOpen] = useState(false);

  const { open, setOpen } = useSidebar();

  function handleMastersToggle() {
    if (!open) {
      setOpen(true);
      setMastersOpen(true);
      return;
    }

    setMastersOpen(prev => !prev);
  }

  return (
    <aside
      className={`sidebar ${open ? 'expanded' : 'collapsed'}`}
    >

      {/* Logo Section */}

      <div className="sidebar-logo">
        {open ? (
          <div className="text-center">
            <h1>CareSaathi</h1>
            <p>Care Beyond Distance</p>
          </div>
        ) : (
          <h2 className="text-lg font-bold tracking-wider text-teal-300">
            CS
          </h2>
        )}
      </div>

      <Separator className="bg-white/10" />

      {/* Navigation Section */}

      <nav className="sidebar-nav">

        {/* Masters Section */}

        <button
          type="button"
          className="sidebar-menu"
          onClick={handleMastersToggle}
          aria-expanded={open && mastersOpen}
          title="Masters"
        >
          <FiSettings size={18} />

          {open && (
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

        {open && mastersOpen && (
          <div className="sidebar-submenu">

            <NavLink
              to="/country-master"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `submenu-item ${isActive ? "active" : ""}`
              }
            >
              <GlobeIcon size={16} />
              <span>Country Master</span>
            </NavLink>

            <NavLink
              to="/state-master"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `submenu-item ${isActive ? "active" : ""}`
              }
            >
              <MapIcon size={16} />
              <span>State Master</span>
            </NavLink>

          </div>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;