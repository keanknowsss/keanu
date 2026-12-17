const links = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#connect", label: "Contact" },
];

function Nav() {
  return (
    <nav className="site-nav" aria-label="Main">
      <div className="site-nav-inner">
        <a href="#main-content" className="site-nav-brand">
          Keanu<span className="hidden sm:inline"> Dwight</span>
        </a>
        <ul className="site-nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
          <li>
            <a className="site-nav-cta" href="/Keanu_Dwight_CV.pdf" target="_blank" rel="noopener noreferrer">
              CV<span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
export default Nav;
