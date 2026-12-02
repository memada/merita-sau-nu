import Link from 'next/link';
import Icon from './Icon';
import AnalyticsPreferences from './AnalyticsPreferences';
import Navigation from './Navigation';
export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Merită sau Nu, pagina principală">
      <span className="brand-mark">
        <Icon name="bolt" size={20} />
      </span>
      merită<span className="brand-light">sau</span>nu<span className="brand-dot">.</span>
    </Link>
  );
}
export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <Navigation />
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row">
          <Brand />
          <div className="footer-links">
            <Link href="/calculatoare">Calculatoare</Link>
            <Link href="/ghiduri">Ghiduri</Link>
            <Link href="/comparatii">Comparații</Link>
            <Link href="/prosumator">Prosumator</Link>
            <Link href="/verifica-oferta">Verifică oferta</Link>
            <Link href="/confidentialitate">Confidențialitate</Link>
            <Link href="/termeni">Termeni</Link>
            <AnalyticsPreferences />
          </div>
        </div>
        <p>
          Informațiile și estimările prezentate sunt orientative și nu înlocuiesc proiectarea sau
          recomandarea unui specialist autorizat.
        </p>
        <span className="micro">
          Un instrument pentru decizii mai informate. © {new Date().getFullYear()} Merită sau Nu
        </span>
      </div>
    </footer>
  );
}
