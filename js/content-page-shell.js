(() => {
  const header = `
    <header class="header" id="header">
      <div class="container header__container">
        <a href="index.html#hero" class="brand-logo" aria-label="Rahala Through History Homepage">
          <span class="brand-logo__symbol"><img src="images/logo.jpg" alt="" class="brand-logo__img" width="56" height="56"></span>
          <span class="brand-logo__text"><span class="brand-logo__title" data-i18n="brand_name">رحّالة عبر التاريخ</span><span class="brand-logo__subtitle" data-i18n="brand_subtitle">Rahala Through History</span></span>
        </a>
        <nav class="nav" id="nav-menu" aria-label="Main Navigation">
          <ul class="nav__list">
            <li class="nav__item"><a href="index.html#hero" class="nav__link" data-i18n="nav_home">الرئيسية</a></li>
            <li class="nav__item"><a href="index.html#about" class="nav__link" data-i18n="nav_about">من نحن</a></li>
            <li class="nav__item"><a href="index.html#services" class="nav__link" data-i18n="nav_services">خدماتنا</a></li>
            <li class="nav__item"><a href="index.html#destinations" class="nav__link" data-i18n="nav_destinations">وجهاتنا</a></li>
            <li class="nav__item"><a href="articles.html" class="nav__link nav__link--highlight" data-i18n="nav_blog">المقالات</a></li>
            <li class="nav__item"><a href="books.html" class="nav__link" data-i18n="book_blog_nav">الكتب</a></li>
            <li class="nav__item"><a href="articles.html" class="nav__link" data-i18n="nav_latest_posts">أحدث المقالات</a></li>
            <li class="nav__item"><a href="books.html" class="nav__link" data-i18n="nav_library">المكتبة</a></li>
            <li class="nav__item"><a href="index.html#experiences" class="nav__link" data-i18n="nav_experiences">تجاربنا</a></li>
            <li class="nav__item"><a href="index.html#why-us" class="nav__link" data-i18n="nav_why_us">لماذا رحّالة</a></li>
            <li class="nav__item"><a href="index.html#timeline" class="nav__link" data-i18n="nav_timeline">المسيرة</a></li>
            <li class="nav__item"><a href="index.html#contact" class="nav__link" data-i18n="nav_contact">تواصل معنا</a></li>
          </ul>
        </nav>
        <div class="header__actions">
          <a href="articles.html" class="btn btn--header-blog" aria-label="Visit Articles / زيارة المقالات" title="مقالات رحّالة عبر التاريخ / Articles">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            <span data-i18n="nav_blog">المقالات</span>
          </a>
          <a href="books.html" class="btn btn--header-library" aria-label="Visit Library / زيارة المكتبة" title="مكتبة رحّالة عبر التاريخ / Library">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
            <span data-i18n="nav_library">المكتبة</span>
          </a>
          <button type="button" class="ctrl-btn lang-toggle" id="lang-toggle" aria-label="Switch Language / تغيير اللغة" title="تغيير اللغة / Switch Language">
            <span class="lang-text" id="lang-label">EN</span>
            <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          </button>
          <button type="button" class="ctrl-btn theme-toggle" id="theme-toggle" aria-label="Toggle Theme / تغيير المظهر">
            <svg class="theme-icon theme-icon--sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            <svg class="theme-icon theme-icon--moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </button>
          <a href="index.html#contact" class="btn btn--header-cta"><span data-i18n="header_cta_btn">احجز رحلتك</span><svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>
          <button type="button" class="mobile-toggle" id="mobile-toggle" aria-label="Toggle Navigation Menu" aria-expanded="false"><span class="bar bar-1"></span><span class="bar bar-2"></span><span class="bar bar-3"></span></button>
        </div>
      </div>
    </header>
    <div class="mobile-overlay" id="mobile-overlay"></div>
    <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation">
      <div class="mobile-drawer__header">
        <a href="index.html#hero" class="brand-logo"><span class="brand-logo__symbol"><img src="images/logo.jpg" alt="" class="brand-logo__img" width="48" height="48"></span><span class="brand-logo__text"><span class="brand-logo__title" data-i18n="brand_name">رحّالة عبر التاريخ</span><span class="brand-logo__subtitle" data-i18n="brand_subtitle">Rahala Through History</span></span></a>
        <button type="button" class="mobile-close" id="mobile-close" aria-label="Close menu">&times;</button>
      </div>
      <ul class="mobile-nav__list">
        <li><a href="index.html#hero" class="mobile-nav__link" data-i18n="nav_home">الرئيسية</a></li>
        <li><a href="index.html#about" class="mobile-nav__link" data-i18n="nav_about">من نحن</a></li>
        <li><a href="index.html#services" class="mobile-nav__link" data-i18n="nav_services">خدماتنا</a></li>
        <li><a href="index.html#destinations" class="mobile-nav__link" data-i18n="nav_destinations">وجهاتنا</a></li>
        <li><a href="articles.html" class="mobile-nav__link" data-i18n="nav_blog">المقالات</a></li>
        <li><a href="books.html" class="mobile-nav__link" data-i18n="book_blog_nav">الكتب</a></li>
        <li><a href="articles.html" class="mobile-nav__link" data-i18n="nav_latest_posts">أحدث المقالات</a></li>
        <li><a href="books.html" class="mobile-nav__link" data-i18n="nav_library">المكتبة</a></li>
        <li><a href="index.html#experiences" class="mobile-nav__link" data-i18n="nav_experiences">تجاربنا</a></li>
        <li><a href="index.html#why-us" class="mobile-nav__link" data-i18n="nav_why_us">لماذا رحّالة</a></li>
        <li><a href="index.html#timeline" class="mobile-nav__link" data-i18n="nav_timeline">المسيرة</a></li>
        <li><a href="index.html#contact" class="mobile-nav__link" data-i18n="nav_contact">تواصل معنا</a></li>
      </ul>
      <div class="mobile-drawer__footer"><a href="https://wa.me/201016643479" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--full"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.3C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.06 7.74C8.9 7.74 8.64 7.8 8.42 8.04C8.2 8.27 7.58 8.85 7.58 10.04C7.58 11.22 8.44 12.36 8.56 12.52C8.68 12.68 10.23 15.19 12.67 16.14C14.7 16.93 15.11 16.77 15.55 16.73C16 16.69 17 16.14 17.2 15.58C17.41 15.01 17.41 14.53 17.35 14.43C17.29 14.33 17.13 14.27 16.89 14.15C16.65 14.03 15.48 13.45 15.26 13.37C15.04 13.29 14.88 13.25 14.72 13.49C14.56 13.73 14.1 14.27 13.96 14.43C13.82 14.59 13.68 14.61 13.44 14.49C13.2 14.37 12.43 14.12 11.51 13.3C10.79 12.66 10.3 11.87 10.16 11.63C10.02 11.39 10.15 11.26 10.27 11.14C10.38 11.03 10.51 10.85 10.63 10.71C10.75 10.57 10.79 10.47 10.87 10.31C10.95 10.15 10.91 10.01 10.85 9.89C10.79 9.77 10.33 8.65 10.14 8.19C9.95 7.74 9.76 7.8 9.62 7.79C9.48 7.79 9.32 7.74 9.06 7.74Z"/></svg><span data-i18n="cta_whatsapp_now">تواصل عبر واتساب</span></a><p class="mobile-drawer__contact-info"><span data-i18n="contact_phone_val">01016643479</span></p></div>
    </aside>`;

  const footer = `
    <footer class="footer">
      <div class="container footer__container">
        <div class="footer__grid">
          <div class="footer__col footer__col--brand">
            <div class="brand-logo"><span class="brand-logo__symbol"><img src="images/logo.jpg" alt="رحّالة عبر التاريخ | Rahala Through History" class="brand-logo__img" width="52" height="52" loading="lazy"></span><span class="brand-logo__text"><span class="brand-logo__title" data-i18n="brand_name">رحّالة عبر التاريخ</span><span class="brand-logo__subtitle" data-i18n="brand_subtitle">Rahala Through History</span></span></div>
            <p class="footer__desc" data-i18n="footer_desc">شركة سياحة وتوعية أثرية متخصصة في صناعة تجارب استكشافية تربط الإنسان بتاريخ مصر وآثارها وثقافتها وتراثها العريق.</p>
            <div class="footer__social"><span class="social-label" data-i18n="footer_social_label">تابعنا على وسائل التواصل:</span><span class="social-brand">Rahala Through History | رحّالة عبر التاريخ</span></div>
          </div>
          <div class="footer__col">
            <h4 class="footer__title" data-i18n="footer_links_title">روابط سريعة</h4>
            <ul class="footer__links">
              <li><a href="index.html#hero" data-i18n="nav_home">الرئيسية</a></li>
              <li><a href="index.html#about" data-i18n="nav_about">من نحن</a></li>
              <li><a href="index.html#services" data-i18n="nav_services">خدماتنا</a></li>
              <li><a href="index.html#destinations" data-i18n="nav_destinations">وجهاتنا</a></li>
              <li><a href="index.html#experiences" data-i18n="nav_experiences">تجاربنا</a></li>
              <li><a href="articles.html" data-i18n="nav_latest_posts">أحدث المقالات</a></li>
              <li><a href="articles.html" data-i18n="nav_blog">المقالات</a></li>
              <li><a href="books.html" data-i18n="book_blog_nav">الكتب</a></li>
              <li><a href="index.html#why-us" data-i18n="nav_why_us">لماذا رحّالة</a></li>
              <li><a href="index.html#timeline" data-i18n="nav_timeline">المسيرة</a></li>
              <li><a href="index.html#contact" data-i18n="nav_contact">تواصل معنا</a></li>
            </ul>
          </div>
          <div class="footer__col">
            <h4 class="footer__title" data-i18n="footer_services_title">خدماتنا</h4>
            <ul class="footer__links">
              <li><a href="index.html#services" data-i18n="service_1_title">جولات تاريخية</a></li>
              <li><a href="index.html#services" data-i18n="service_2_title">التوعية الأثرية</a></li>
              <li><a href="index.html#services" data-i18n="service_3_title">جولات ثقافية</a></li>
              <li><a href="index.html#services" data-i18n="service_4_title">رحلات تعليمية</a></li>
              <li><a href="index.html#services" data-i18n="service_5_title">تجارب التراث</a></li>
              <li><a href="index.html#services" data-i18n="service_6_title">رحلات ترفيهية واستكشافية</a></li>
            </ul>
          </div>
          <div class="footer__col footer__col--contact">
            <h4 class="footer__title" data-i18n="footer_contact_title">معلومات الاتصال</h4>
            <ul class="footer__contact-list">
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span data-i18n="contact_address_val">٧٣ شارع أبو داوود الظاهري، بجوار النادي الأهلي، مدينة نصر، القاهرة</span></li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg><a href="tel:01016643479" dir="ltr">01016643479</a></li>
              <li><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg><span data-i18n="footer_est">تأسست: 25 سبتمبر 2023</span></li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <p class="footer__copyright">&copy; <span id="current-year">2026</span> <strong data-i18n="brand_name">رحّالة عبر التاريخ</strong>. <span data-i18n="footer_rights">جميع الحقوق محفوظة.</span></p>
          <div class="footer__tagline"><span data-i18n="footer_slogan">رحّالة عبر التاريخ — سافر، اكتشف، وعش الحكاية.</span></div>
        </div>
      </div>
    </footer>`;

  const modals = `
    <div class="modal modal--article" id="article-modal" aria-hidden="true" role="dialog" aria-modal="true">
      <div class="modal__overlay" id="article-modal-overlay"></div>
      <div class="modal__dialog modal__dialog--article">
        <button type="button" class="modal__close" id="article-modal-close" aria-label="Close article">&times;</button>
        <div class="article-modal__header">
          <div class="article-modal__media"><img id="article-modal-img" src="" alt=""><span class="article-badge" id="article-modal-category"></span></div>
          <div class="article-modal__meta"><div class="article-meta-row"><span class="article-meta-item"><span id="article-modal-date"></span></span><span class="article-meta-item"><span id="article-modal-author"></span></span><span class="article-meta-item"><span id="article-modal-readtime"></span></span></div><h2 class="article-modal__title" id="article-modal-title"></h2></div>
        </div>
        <div class="article-modal__body"><div class="article-modal__content" id="article-modal-content"></div><div class="article-modal__footer"><div class="article-share"><span class="article-share__label" data-i18n="article_share_label">مشاركة المقال أو الاستفسار:</span><a href="#" id="article-share-wa" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp"><span data-i18n="article_share_btn">تواصل معنا حول هذا المقال</span></a></div></div></div>
      </div>
    </div>
    <div class="modal modal--pdf-reader" id="pdf-reader-modal" aria-hidden="true" role="dialog" aria-modal="true">
      <div class="modal__overlay" id="pdf-reader-overlay"></div>
      <div class="modal__dialog modal__dialog--pdf-reader">
        <div class="pdf-reader__header"><h3 class="pdf-reader__title" id="pdf-reader-title"></h3><div class="pdf-reader__header-actions"><a class="btn btn--primary btn--sm" id="pdf-reader-download" href="#" download><span data-i18n="book_pdf_download">تحميل PDF</span></a><a class="btn btn--secondary btn--sm" id="pdf-reader-open" href="#" target="_blank" rel="noopener"><span data-i18n="book_pdf_open">فتح في نافذة جديدة</span></a><button type="button" class="modal__close" id="pdf-reader-close" aria-label="Close PDF reader">&times;</button></div></div>
        <div class="pdf-reader__body">
          <div class="pdf-reader__toolbar" id="pdf-reader-toolbar" hidden><button type="button" class="pdf-reader__tool" id="pdf-reader-prev" aria-label="Previous page">&#8249;</button><input class="pdf-reader__page-input" id="pdf-reader-page" type="number" min="1" value="1" aria-label="Page number"><span class="pdf-reader__pages" id="pdf-reader-pages">/ 0</span><span class="pdf-reader__toolbar-sep"></span><span class="pdf-reader__zoom-label" id="pdf-reader-zoom-label">100%</span><button type="button" class="pdf-reader__tool" id="pdf-reader-zoom-in" aria-label="Zoom in">+</button><button type="button" class="pdf-reader__tool" id="pdf-reader-zoom-out" aria-label="Zoom out">&#8722;</button><button type="button" class="pdf-reader__tool" id="pdf-reader-next" aria-label="Next page">&#8250;</button></div>
          <div class="pdf-reader__stage"><div class="pdf-reader__scroll" id="pdf-reader-scroll" hidden><canvas class="pdf-reader__canvas" id="pdf-reader-canvas"></canvas></div><div class="pdf-reader__loading" id="pdf-reader-loading" hidden><div class="pdf-reader__spinner"></div><span>Loading…</span></div><div class="pdf-reader__fallback" id="pdf-reader-fallback" hidden><p id="pdf-reader-fallback-msg"></p><a class="btn btn--primary" id="pdf-reader-fallback-open" href="#" target="_blank" rel="noopener">Open PDF</a></div><iframe id="pdf-reader-iframe" title="PDF Viewer" allowfullscreen hidden></iframe></div>
        </div>
      </div>
    </div>
    <div class="toast" id="toast-notification" aria-live="polite"><div class="toast__icon">✓</div><div class="toast__msg" id="toast-msg"></div></div>
    <a href="https://wa.me/201016643479" target="_blank" rel="noopener noreferrer" class="floating-whatsapp" id="floating-whatsapp" aria-label="Chat on WhatsApp" title="تواصل معنا عبر واتساب"><span class="floating-whatsapp__tooltip" data-i18n="float_wa_tooltip">تحدث معنا على واتساب</span></a>
    <button type="button" class="scroll-top" id="scroll-top" aria-label="Scroll to top" title="العودة للأعلى">↑</button>`;

  const headerRoot = document.querySelector('[data-page-shell="header"]');
  const tickerRoot = document.querySelector('[data-page-shell="ticker"]');
  const footerRoot = document.querySelector('[data-page-shell="footer"]');
  const modalRoot = document.querySelector('[data-page-shell="modals"]');
  if (headerRoot) headerRoot.innerHTML = header;
  if (tickerRoot) tickerRoot.innerHTML = `
    <div class="news-ticker" id="news-ticker" aria-label="أحدث أخبار رحّالة عبر التاريخ">
      <div class="ticker__label"><span class="ticker__label-icon">📢</span><span class="ticker__label-text" data-i18n="ticker_label">آخر الأخبار</span></div>
      <div class="ticker__track-wrapper"><div class="ticker__track" id="ticker-track"></div></div>
      <button type="button" class="ticker__close" id="ticker-close" aria-label="إغلاق شريط الأخبار" title="إغلاق"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>`;
  if (footerRoot) footerRoot.innerHTML = footer;
  if (modalRoot) modalRoot.innerHTML = modals;
})();
