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
        <img src="images/kubri-mark.png" alt="${cfg.brand.name} — Online Clinic" class="header-brand-logo">
        <span class="header-brand-name">${cfg.brand.name}</span>
      </a>
      <button class="mobile-menu-toggle" aria-label="Toggle Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav class="site-nav">
        ${NAV.map(n => `<a href="${n.href}" class="nav-link${n.id === PAGE ? ' active' : ''}">${n.label}</a>`).join('')}
        <a href="contact.html" class="btn btn-dark mobile-nav-cta">Book Appointment</a>
      </nav>
      <a href="contact.html" class="btn btn-dark header-cta">Book Appointment</a>
    </div>`;
  document.body.prepend(header);

  const toggleBtn = header.querySelector('.mobile-menu-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      header.classList.toggle('mobile-open');
    });
  }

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
          ${cfg.brand.phone ? `<a href="tel:${cfg.brand.phone.replace(/[^+\d]/g,'')}">${cfg.brand.phone}</a>` : ''}
          ${cfg.brand.whatsapp ? `<a href="https://wa.me/${cfg.brand.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>` : ''}
        </nav>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${copyrightRange} ${cfg.brand.legalName || cfg.brand.name}</p>
      <p>${cfg.brand.specialty || ''}</p>
    </div>`;
  document.body.appendChild(footer);

  /* Floating WhatsApp "Get in Touch" button (all pages) */
  if (cfg.brand.whatsapp) {
    const wa = document.createElement('a');
    wa.className = 'whatsapp-fab';
    wa.href = 'https://wa.me/' + cfg.brand.whatsapp;
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.setAttribute('aria-label', 'Get in touch on WhatsApp');
    wa.innerHTML = `
      <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L4 29l7.3-2.3c1.9 1 3.9 1.5 4.7 1.5 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.6c-1.1 0-2.9-.5-4.4-1.4l-.5-.3-4 1.3 1.3-3.9-.3-.5c-1.3-1.8-2-3.8-2-5.9C6.1 9.4 10.5 5 16 5s9.9 4.4 9.9 9.9-4.4 9.7-9.9 9.7zm5.5-7.2c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.4-.3z"/>
      </svg>
      <span class="whatsapp-fab-label">Get in Touch</span>`;
    document.body.appendChild(wa);
  }
})();
