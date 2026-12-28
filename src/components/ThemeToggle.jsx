"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    let saved = false;
    try { saved = localStorage.getItem("theme") === "dark"; } catch {}
    setDark(saved); document.documentElement.classList.toggle("dark", saved);
  }, []);
  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
    setDark(next);
  }
  return <button type="button" onClick={toggle} className="flex items-center gap-2">{dark ? <><Sun size={18} /> Light mode</> : <><Moon size={18} /> Dark mode</>}</button>;
}
