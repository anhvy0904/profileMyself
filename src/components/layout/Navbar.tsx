"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { GitHubIcon } from "../ui/Icons";
import { ThemeToggle } from "./ThemeToggle";

const sections = ["Home", "Projects", "About", "Contact"].map(label => ({
  label,
  id: label.toLowerCase(),
}));

export function Navbar() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const targets = sections.map(({ id }) => document.getElementById(id));
    function updateSection() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      let current = "home";
      for (const section of targets) {
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = section.id;
        }
      }
      setActive(atEnd ? "contact" : current);
    }
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, [pathname]);

  return (
    <header className="site-header no-print">
      <Link href="/#home" aria-label="Anh Vy home" className="brand">
        <svg width="52" height="42" aria-hidden="true" viewBox="0 0 52 42">
          <use href="/favicon.svg#wave" />
        </svg>
      </Link>
      <div className="header-tools">
        <a href={profileData.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
          <GitHubIcon className="size-5" />
          <span>GitHub</span>
          <ArrowUpRight size={15} />
        </a>
        <ThemeToggle />
      </div>
      {pathname === "/" && (
        <nav aria-label="Main" className="dock">
          {sections.map(({ label, id }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
