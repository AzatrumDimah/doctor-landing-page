/* Premium Doctor Portal — shared header/footer */
(function () {
  const cfg = window.SITE_CONFIG;
  const PAGE = window.ARC_PAGE || '';
  const L = cfg.links || {};

  const NAV = [
    { id: 'home',     label: 'Home',     href: 'index.html'    },
    { id: 'about',    label: 'About',    href: 'about.html'    },
    cfg.projects && cfg.projects.items && cfg.projects.items.length
      ? { id: 'projects', label: 'Services', href: 'services.html' } : null,
    { id: 'activities', label: 'Activities', href: 'activities.html' },
    cfg.gallery && cfg.gallery.length ? { id: 'gallery', label: cfg.galleryNavLabel || 'Gallery', href: 'gallery.html' } : null,
    { id: 'contact',  label: 'Contact',  href: 'contact.html'  },
  ].filter(Boolean);

  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="header-inner">
      <a href="index.html" class="header-brand">
        <div class="header-brand-dot"></div>
        <span class="header-brand-name">${cfg.brand.name}</span>
      </a>
      <nav class="site-nav">
        ${NAV.map(n => `<a href="${n.href}" class="nav-link${n.id === PAGE ? ' active' : ''}">${n.label}</a>`).join('')}
      </nav>
      <a href="contact.html" class="btn btn-dark header-cta">Book Appointment</a>
    </div>`;
  document.body.prepend(header);

  const socialLinks = [
    L.instagram && { label: 'Instagram', href: L.instagram },
    L.linkedin  && { label: 'LinkedIn',  href: L.linkedin  },
  ].filter(Boolean);

  const year = new Date().getFullYear();
  const copyrightRange = cfg.brand.foundedYear && cfg.brand.foundedYear < year
    ? `${cfg.brand.foundedYear}–${year}` : `${year}`;

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-brand">
        <span class="footer-brand-name">${cfg.brand.name}</span>
        ${cfg.brand.shortDescription ? `<p>${cfg.brand.shortDescription}</p>` : ''}
        ${cfg.brand.location ? `<p style="margin-top:10px;font-size:12px;color:rgba(255,255,255,0.3)">${cfg.brand.location}</p>` : ''}
      </div>
      <div>
        <p class="footer-col-title">Navigation</p>
        <nav class="footer-nav">
          ${NAV.map(n => `<a href="${n.href}">${n.label}</a>`).join('')}
        </nav>
      </div>
      <div>
        <p class="footer-col-title">Connect</p>
        <nav class="footer-nav">
          ${socialLinks.map(l => `<a href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`).join('')}
          ${cfg.brand.email ? `<a href="mailto:${cfg.brand.email}">${cfg.brand.email}</a>` : ''}
          ${cfg.brand.phone ? `<a href="tel:${cfg.brand.phone.replace(/\s/g,'')}">${cfg.brand.phone}</a>` : ''}
        </nav>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${copyrightRange} ${cfg.brand.legalName || cfg.brand.name}</p>
      <p>${cfg.brand.specialty || ''}</p>
    </div>`;
  document.body.appendChild(footer);
})();
