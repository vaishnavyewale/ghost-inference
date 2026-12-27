"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { sections } from "./content";

export function Header({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function update() {
      const bottom =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      const current = sections
        .filter(
          (s) =>
            (document.getElementById(s.toLowerCase())?.getBoundingClientRect()
              .top ?? Infinity) <= 125,
        )
        .pop();
      setActive(bottom ? "Contact" : (current ?? "Home"));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);
  function theme() {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", html.dataset.theme);
    } catch {}
  }
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap bar">
        {children}
        <button
          className="mobile js"
          ref={toggle}
          aria-expanded={open}
          aria-label="Navigation menu"
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Primary" className={open ? "open" : ""}>
          {sections.map((s) => (
            <a
              key={s}
              aria-current={
                (path === "/" ? active : "Projects") === s
                  ? "location"
                  : undefined
              }
              href={"/#" + s.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {s}
            </a>
          ))}
        </nav>
        <button
          className="theme js"
          onClick={theme}
          aria-label="Switch light or dark theme"
        >
          <Sun />
          <Moon />
        </button>
      </div>
    </header>
  );
}
