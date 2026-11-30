export const header = `
  <header class="site-header">
    <div class="header-container">
      <a class="site-logo" href="index.html" aria-label="Ir al inicio">JISM</a>

      <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Abrir menú">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav class="main-nav" aria-label="Navegación principal">
        <ul class="nav-links">
          <li><a href="index.html">Inicio</a></li>
          <li><a href="index.html#cheatsheets">Cheatsheets</a></li>
          <li><a href="recursos.html">Recursos</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contacto.html">Contacto</a></li>
        </ul>
      </nav>

      <button class="theme-toggle" type="button" aria-label="Activar modo oscuro" aria-pressed="false">
        <span class="sun-icon" aria-hidden="true">☀</span>
        <span class="moon-icon" aria-hidden="true">☾</span>
      </button>
    </div>
  </header>
`;

export const footer = `
  <footer class="footer">
    <p>&copy; 2026 Mi Página Personal | Todos los derechos reservados.</p>
  </footer>
`;
