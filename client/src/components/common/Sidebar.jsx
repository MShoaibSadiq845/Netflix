import { NavLink } from "react-router-dom";
import { Home, Compass, Sparkles, User, ShieldAlert, Film } from "lucide-react";

export const Sidebar = ({ isAdmin }) => {
  const navItems = [
    { label: "Home", path: "/", icon: Home },
    { label: "Browse", path: "/browse", icon: Compass },
    { label: "Plans", path: "/plans", icon: Sparkles },
    { label: "Profile", path: "/profile", icon: User },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 min-h-screen p-6 flex flex-col justify-between hidden md:flex">
      <div className="space-y-8">
        <div className="flex items-center gap-2 text-2xl font-black text-red-600">
          <Film className="w-8 h-8" /> OTT STREAM
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition ${
                  isActive
                    ? "bg-red-600 text-white font-bold shadow-lg shadow-red-900/40"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}

          {isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition mt-6 ${
                  isActive
                    ? "bg-purple-600 text-white font-bold"
                    : "text-purple-400 hover:bg-purple-950/40"
                }`
              }
            >
              <ShieldAlert className="w-5 h-5" />
              Admin Panel
            </NavLink>
          )}
        </nav>
      </div>
    </aside>
  );
};