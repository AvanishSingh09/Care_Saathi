import { FiBell, FiMaximize, FiLogOut } from "react-icons/fi";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

import {
  SidebarTrigger,
  useSidebar
} from "@/Components/ui/shadcnsidebar";

import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const { open } = useSidebar();

  // Generate initials from username
  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .map(word => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "U";

  // Logout
  function handleLogout() {

    logout();

    navigate("/login", {
      replace: true
    });

  }

  return (
    <header className="navbar">

      <div className="navbar-brand">

        {!open && <SidebarTrigger />}

        <span className="hidden sm:inline-block text-sm font-semibold tracking-wide text-slate-100">
          CareSaathi Admin
        </span>

      </div>

      <div className="navbar-right">

        {/* Notifications */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="nav-icon-btn text-slate-200 hover:bg-white/10 hover:text-white rounded-lg"
          title="Notifications"
        >
          <FiBell size={18} />
        </Button>

        {/* Fullscreen */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="nav-icon-btn text-slate-200 hover:bg-white/10 hover:text-white rounded-lg"
          title="Fullscreen"
        >
          <FiMaximize size={16} />
        </Button>

        <Separator
          orientation="vertical"
          className="h-6 bg-white/15"
        />

        {/* Authenticated User */}
        <div className="flex items-center gap-2.5">

          <Avatar className="size-8 ring-2 ring-teal-400/40">

            <AvatarFallback className="bg-teal-600 text-xs font-bold text-white">
              {initials}
            </AvatarFallback>

          </Avatar>

          <div className="nav-user-info">

            <span className="nav-user-name text-white">
              {user?.name || "User"}
            </span>

            <span className="nav-user-role">
              {user?.role?.toUpperCase()}
            </span>

          </div>

        </div>

        <Separator
          orientation="vertical"
          className="h-6 bg-white/15"
        />

        {/* Logout */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          className="nav-icon-btn text-slate-200 hover:bg-red-500/20 hover:text-red-400 rounded-lg"
          title="Logout"
          aria-label="Logout"
        >
          <FiLogOut size={18} />
        </Button>

      </div>

    </header>
  );
}

export default Navbar;