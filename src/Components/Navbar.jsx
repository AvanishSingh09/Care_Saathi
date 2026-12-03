import { FaBars } from "react-icons/fa";
import { FiBell, FiMaximize } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

function Navbar({ toggleSidebar, isOpen }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="toggle-btn text-slate-200 hover:bg-white/10 hover:text-white rounded-lg"
          onClick={toggleSidebar}
          aria-expanded={isOpen}
          aria-label="Toggle sidebar"
        >
          <FaBars size={18} />
        </Button>
        <span className="hidden sm:inline-block text-sm font-semibold tracking-wide text-slate-100">
          CareSaathi Admin
        </span>
      </div>

      <div className="navbar-right">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="nav-icon-btn text-slate-200 hover:bg-white/10 hover:text-white rounded-lg"
          title="Notifications"
        >
          <FiBell size={18} />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="nav-icon-btn text-slate-200 hover:bg-white/10 hover:text-white rounded-lg"
          title="Fullscreen"
        >
          <FiMaximize size={16} />
        </Button>

        <Separator orientation="vertical" className="h-6 bg-white/15" />

        <div className="flex items-center gap-2.5">
          <Avatar className="size-8 ring-2 ring-teal-400/40">
            <AvatarFallback className="bg-teal-600 text-xs font-bold text-white">
              SA
            </AvatarFallback>
          </Avatar>
          <div className="nav-user-info">
            <span className="nav-user-name text-white">System Administrator</span>
            <span className="nav-user-role">SUPER ADMIN</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
