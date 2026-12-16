import { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/events", label: "All events" },
  { to: "/my-registrations", label: "My registrations" },
  { to: "/admin", label: "Admin" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative bg-ink text-white border-b-4 border-gold">
      <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
        <span className="font-display text-xl font-bold">Campus Events</span>
        <button
          className="md:hidden rounded-md border border-white px-3 py-1.5 text-sm cursor-pointer"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          className={`${open ? "flex" : "hidden"} md:flex absolute md:static top-full left-0 right-0 z-10 bg-ink border-t border-white/20 md:border-0 flex-col md:flex-row gap-1 md:gap-6 px-4 py-2 md:p-0`}
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-2 md:py-1 border-b-2 ${isActive ? "border-gold text-gold font-semibold" : "border-transparent hover:text-gold"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
