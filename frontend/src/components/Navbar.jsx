import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/predict", label: "Check Risk" },
  { to: "/trends", label: "Trends" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  return (
    <header className="bg-ink text-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-2 px-4 py-3">
        <span className="text-lg font-bold">FloodWatch</span>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold underline"
                    : "opacity-80 hover:opacity-100"
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
