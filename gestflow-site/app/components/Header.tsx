"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV } from "../data";
import Icon from "./Icons";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [open, setOpen] = useState<string | null>(null); // desktop dropdown
  const [drawer, setDrawer] = useState(false); // mobile drawer
  const [section, setSection] = useState<string | null>("downloads"); // mobile accordion
  const navRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setDrawer((d) => {
          if (d) burgerRef.current?.focus();
          return false;
        });
      }
    };
    const onResize = () => window.innerWidth > 900 && setDrawer(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // lock page scroll while the drawer is open
  useEffect(() => {
    document.documentElement.classList.toggle("no-scroll", drawer);
    return () => document.documentElement.classList.remove("no-scroll");
  }, [drawer]);

  // move focus into the panel when it opens
  useEffect(() => {
    if (drawer) closeRef.current?.focus();
  }, [drawer]);

  const closeDrawer = () => setDrawer(false);

  // keep Tab inside the open panel
  const trapFocus = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const els = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    if (!els.length) return;
    const first = els[0];
    const last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  // swipe right to close
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = Math.abs(e.changedTouches[0].clientY - start.y);
    if (dx > 70 && dx > dy * 1.5) closeDrawer();
  };

  return (
    <>
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="logo" onClick={closeDrawer}>
          <span className="logo__prompt">&gt;_</span>gestflow
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="main-nav" ref={navRef}>
          {NAV.map((group) => {
            const isOpen = open === group.key;
            return (
              <div className="nav-item" key={group.key}>
                <button
                  className="nav-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : group.key)}
                >
                  {group.label}
                  <Icon name="chevron" size={12} className="nav-trigger__chev" />
                </button>
                {isOpen && (
                  <div className="nav-menu">
                    {group.links.map((link) => (
                      <Link key={link.title} href={link.href} className="menu-link" onClick={() => setOpen(null)}>
                        <span className="menu-link__text">
                          <span className="menu-link__title">{link.title}</span>
                          <span className="menu-link__desc">{link.desc}</span>
                        </span>
                        {link.soon && <span className="badge badge-soon">Soon</span>}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <Link href="/sign-in" className="signin-link">Sign in</Link>
          <Link href="/#download" className="btn btn-primary btn-small header-cta">Get GestFlow</Link>
          <button
            ref={burgerRef}
            type="button"
            className="icon-btn burger"
            aria-label={drawer ? "Close menu" : "Open menu"}
            aria-expanded={drawer}
            aria-controls="mobile-menu"
            onClick={() => setDrawer(!drawer)}
          >
            <Icon name={drawer ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>

      <span className="scroll-progress" aria-hidden="true" />
    </header>

      {/* Mobile side menu: slides in from the right */}
      <div className={`drawer${drawer ? " is-open" : ""}`}>
        <div className="drawer__backdrop" onClick={closeDrawer} aria-hidden="true" />
        <div
          ref={panelRef}
          id="mobile-menu"
          className="drawer__panel"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!drawer}
          onKeyDown={trapFocus}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="drawer__head">
            <Link href="/" className="logo" onClick={closeDrawer}>
              <span className="logo__prompt">&gt;_</span>gestflow
            </Link>
            <button ref={closeRef} type="button" className="icon-btn" aria-label="Close menu" onClick={closeDrawer}>
              <Icon name="close" size={24} />
            </button>
          </div>

          <nav aria-label="Mobile" className="drawer__nav">
            {NAV.map((group) => {
              const isOpen = section === group.key;
              return (
                <div className="acc" key={group.key}>
                  <button
                    className="acc__head"
                    aria-expanded={isOpen}
                    onClick={() => setSection(isOpen ? null : group.key)}
                  >
                    <span className="acc__icon"><Icon name={group.icon} /></span>
                    <span className="acc__label">{group.label}</span>
                    <Icon name="chevron" size={18} className="acc__chev" />
                  </button>
                  {isOpen && (
                    <div className="acc__body">
                      {group.links.map((link) => (
                        <Link key={link.title} href={link.href} className="menu-link" onClick={closeDrawer}>
                          <span className="menu-link__text">
                            <span className="menu-link__title">{link.title}</span>
                            <span className="menu-link__desc">{link.desc}</span>
                          </span>
                          {link.soon && <span className="badge badge-soon">Soon</span>}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="drawer__actions">
            <Link href="/#download" className="btn btn-primary btn-wide" onClick={closeDrawer}>
              Get GestFlow <Icon name="arrow" size={18} />
            </Link>
            <Link href="/sign-in" className="btn btn-ghost btn-wide" onClick={closeDrawer}>Sign in</Link>
            <div className="drawer__theme"><span>Theme</span><ThemeToggle /></div>
          </div>
        </div>
      </div>
    </>
  );
}
