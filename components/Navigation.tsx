'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

function isWithin(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navigation() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const calculatorToggleRef = useRef<HTMLButtonElement>(null);
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCalculatorOpen, setMobileCalculatorOpen] = useState(false);

  const calculatorActive =
    pathname === '/calculator-baterie' || isWithin(pathname, '/calculatoare');

  useEffect(() => {
    setCalculatorOpen(false);
    setMobileOpen(false);
    setMobileCalculatorOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!calculatorOpen && !mobileOpen) return;

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setCalculatorOpen(false);
        setMobileOpen(false);
        setMobileCalculatorOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (mobileOpen) {
        setMobileOpen(false);
        setMobileCalculatorOpen(false);
        mobileToggleRef.current?.focus();
      } else {
        setCalculatorOpen(false);
        calculatorToggleRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [calculatorOpen, mobileOpen]);

  function closeMenus() {
    setCalculatorOpen(false);
    setMobileOpen(false);
    setMobileCalculatorOpen(false);
  }

  return (
    <nav ref={navRef} className="main-nav" aria-label="Navigație principală">
      <div className="nav-desktop">
        <div className={`nav-calculators ${calculatorActive ? 'is-active' : ''}`}>
          <Link
            className="nav-link"
            href="/calculatoare"
            aria-current={pathname === '/calculatoare' ? 'page' : undefined}
            onClick={closeMenus}
          >
            Calculatoare
          </Link>
          <button
            ref={calculatorToggleRef}
            className="nav-dropdown-toggle"
            type="button"
            aria-label="Deschide submeniul calculatoarelor"
            aria-expanded={calculatorOpen}
            aria-controls="desktop-calculator-links"
            onClick={() => setCalculatorOpen((open) => !open)}
          >
            <Icon name="chevron" size={15} />
          </button>
          <div id="desktop-calculator-links" className="nav-dropdown" hidden={!calculatorOpen}>
            <Link
              href="/calculator-baterie"
              aria-current={pathname === '/calculator-baterie' ? 'page' : undefined}
              onClick={closeMenus}
            >
              Calculator baterie
            </Link>
          </div>
        </div>
        <Link
          className="nav-link"
          href="/ghiduri"
          aria-current={pathname === '/ghiduri' ? 'page' : undefined}
          onClick={closeMenus}
        >
          Ghiduri
        </Link>
        <Link
          className="nav-link"
          href="/comparatii"
          aria-current={pathname === '/comparatii' ? 'page' : undefined}
          onClick={closeMenus}
        >
          Comparații
        </Link>
        <Link
          className="nav-link"
          href="/prosumator"
          aria-current={pathname === '/prosumator' ? 'page' : undefined}
          onClick={closeMenus}
        >
          Prosumator
        </Link>
        <Link
          className="button small nav-cta"
          href="/verifica-oferta"
          aria-current={pathname === '/verifica-oferta' ? 'page' : undefined}
          onClick={closeMenus}
        >
          Verifică oferta <Icon name="arrow" size={15} />
        </Link>
      </div>

      <button
        ref={mobileToggleRef}
        type="button"
        className="button secondary small nav-mobile-toggle"
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation-links"
        onClick={() => {
          setMobileOpen((open) => !open);
          setCalculatorOpen(false);
        }}
      >
        <span className={`menu-icon ${mobileOpen ? 'is-open' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        {mobileOpen ? 'Închide' : 'Meniu'}
      </button>

      <div id="mobile-navigation-links" className="nav-mobile-panel" hidden={!mobileOpen}>
        <div className={`mobile-calculator-group ${calculatorActive ? 'is-active' : ''}`}>
          <div className="mobile-calculator-row">
            <Link
              className="mobile-nav-link"
              href="/calculatoare"
              aria-current={pathname === '/calculatoare' ? 'page' : undefined}
              onClick={closeMenus}
            >
              Calculatoare
            </Link>
            <button
              className="mobile-submenu-toggle"
              type="button"
              aria-label="Deschide submeniul calculatoarelor"
              aria-expanded={mobileCalculatorOpen}
              aria-controls="mobile-calculator-links"
              onClick={() => setMobileCalculatorOpen((open) => !open)}
            >
              <Icon name="chevron" size={16} />
            </button>
          </div>
          <div
            id="mobile-calculator-links"
            className="mobile-submenu"
            hidden={!mobileCalculatorOpen}
          >
            <Link
              href="/calculator-baterie"
              aria-current={pathname === '/calculator-baterie' ? 'page' : undefined}
              onClick={closeMenus}
            >
              Calculator baterie
            </Link>
          </div>
        </div>
        <Link
          className="mobile-nav-link"
          href="/ghiduri"
          aria-current={pathname === '/ghiduri' ? 'page' : undefined}
          onClick={closeMenus}
        >
          Ghiduri
        </Link>
        <Link
          className="mobile-nav-link"
          href="/comparatii"
          aria-current={pathname === '/comparatii' ? 'page' : undefined}
          onClick={closeMenus}
        >
          Comparații
        </Link>
        <Link
          className="mobile-nav-link"
          href="/prosumator"
          aria-current={pathname === '/prosumator' ? 'page' : undefined}
          onClick={closeMenus}
        >
          Prosumator
        </Link>
        <Link
          className="button nav-mobile-cta"
          href="/verifica-oferta"
          aria-current={pathname === '/verifica-oferta' ? 'page' : undefined}
          onClick={closeMenus}
        >
          Verifică oferta <Icon name="arrow" size={17} />
        </Link>
      </div>
    </nav>
  );
}
