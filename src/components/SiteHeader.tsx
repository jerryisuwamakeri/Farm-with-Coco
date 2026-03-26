"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useMemo, useState } from "react"

type NavItem = {
  href: string
  label: string
}

const NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/operations", label: "Operations" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" }
]

export default function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const activeHref = useMemo(() => {
    if (!pathname) return "/"
    const exact = NAV.find((n) => n.href === pathname)
    if (exact) return exact.href
    return "/"
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Farmwithcoco home">
          Farmwithcoco
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              className={item.href === "/contact" ? "btn btn-primary" : "btn btn-ghost"}
              href={item.href}
              aria-current={item.href === activeHref ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>

      <div
        className={open ? "menu-overlay open" : "menu-overlay"}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        <div
          className="menu-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          id="mobile-menu"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="menu-top">
            <span style={{ fontWeight: 600, fontSize: '1.25rem' }}>Menu</span>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>

          <div className="menu-links" role="navigation" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.href}
                className="menu-link"
                href={item.href}
                aria-current={item.href === activeHref ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
