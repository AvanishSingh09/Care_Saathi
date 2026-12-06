import { useState,useMemo } from 'react';

import {
  FiChevronDown,
  FiChevronRight
} from 'react-icons/fi';

import { NavLink } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { useSidebar } from "@/Components/ui/shadcnsidebar";
import CommonSearch from "./Common/CommonSearch";
import sidebarItems from "../utils/SideBarItems";

function Sidebar() {

 const [activeSection, setActiveSection] = useState(null);

  const [search, setSearch] = useState("");

  const { open, setOpen } = useSidebar();

  const filteredItems = useMemo(() => {

  const query = open
  ? search.trim().toLowerCase()
  : "";

  if (!query) return sidebarItems;

  return sidebarItems
    .map(item => {

      if (item.label.toLowerCase().includes(query)) {
        return item;
      }

      const matchedChildren = item.children?.filter(
        child =>
          child.label.toLowerCase().includes(query)
      );

      if (matchedChildren?.length) {
        return {
          ...item,
          children: matchedChildren
        };
      }

      return null;

    })
    .filter(Boolean);

}, [search,open]);

  function handleSectionToggle(sectionId) {

  if (!open) {
    setOpen(true);
    setActiveSection(sectionId);
    return;
  }

  setActiveSection(prev =>
    prev === sectionId ? null : sectionId
  );
}

   
  function handlePageSelect(sectionId = null) {
    setActiveSection(sectionId);
    setOpen(false);
    setSearch("");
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


       {/* searchbar */}  

       {open && (
        <div className="sidebar-search">

          <CommonSearch
            value={search}
            onChange={setSearch}
            placeholder="Search modules..."
          />

        </div>
      )}
      

      {/* Navigation Section */}

      <nav className="sidebar-nav">

       
        {filteredItems.map(item => {

          const Icon = item.icon;

          const hasChildren = Boolean(item.children?.length);

          const isExpanded =
            activeSection === item.id ||
            (search.trim() !== "" && hasChildren);

          return (

            <div
              key={item.id}
              className="sidebar-section"
            >

              {/* Main Section */}

              {item.children ? (

                <button
                  type="button"
                  className={`sidebar-menu ${
                    open && isExpanded ? "active" : ""
                  }`}
                  onClick={() =>
                    handleSectionToggle(item.id)
                  }
                  aria-expanded={open && isExpanded}
                  title={item.label}
                  disabled={!hasChildren}
                >

                  <Icon size={18} />

                  {open && (
                    <>
                      <span>{item.label}</span>

                      {isExpanded ? (
                        <FiChevronDown className="menu-arrow" />
                      ) : (
                        <FiChevronRight className="menu-arrow" />
                      )}
                    </>
                  )}

                </button>

              ) : (

                <NavLink
                  to={item.path}
                  onClick={handlePageSelect}
                  title={item.label}
                  className={({ isActive }) =>
                    `sidebar-menu ${isActive ? "active" : ""}`
                  }
                >

                  <Icon size={18} />

                  {open && <span>{item.label}</span>}

                </NavLink>

              )}


              {/* Submenu */}

              {open && isExpanded && hasChildren && (

                <div className="sidebar-submenu">

                  {item.children.map(child => {

                    const ChildIcon = child.icon;

                    return (

                      <NavLink
                        key={child.id}
                        to={child.path}
                        onClick={handlePageSelect}
                        className={({ isActive }) =>
                          `submenu-item ${
                            isActive ? "active" : ""
                          }`
                        }
                      >

                        {ChildIcon && (
                          <ChildIcon size={16} />
                        )}

                        <span>{child.label}</span>

                      </NavLink>

                    );

                  })}

                </div>

              )}

            </div>
               );

        })}

         {open && filteredItems.length === 0 && (
          <p className="sidebar-empty">
            No modules found
          </p>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;