document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 2. Back to Top
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            backToTopBtn.classList.toggle('show', window.scrollY > 300);
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
    }

    // 3. Portfolio Filters & Carousel
    const track = document.getElementById('portfolioTrack');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const items = Array.from(document.querySelectorAll('.portfolio-item'));

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            items.forEach((item) => {
                const match = filter === 'all' || item.dataset.category === filter;
                item.style.display = match ? '' : 'none';
            });

            if (track) track.scrollLeft = 0;
        });
    });

    const step = () => (track ? Math.max(300, track.clientWidth * 0.75) : 320);
    prevBtn?.addEventListener('click', () => {
        if (track) track.scrollLeft -= step();
    });
    nextBtn?.addEventListener('click', () => {
        if (track) track.scrollLeft += step();
    });

    // 4. Lightbox Gallery
    const lightbox = document.getElementById('portfolioLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let gallery = [];
    let galleryIndex = 0;
    let activeTitle = '';

    const renderSlide = () => {
        if (!gallery.length || !lightboxImg || !lightboxCaption) return;
        lightboxImg.src = gallery[galleryIndex];
        lightboxImg.alt = activeTitle;
        lightboxCaption.textContent = `${activeTitle} (${galleryIndex + 1} / ${gallery.length})`;
    };

    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
    };

    items.forEach((item) => {
        item.addEventListener('click', () => {
            const raw = item.dataset.gallery || item.querySelector('img')?.src || '';
            gallery = raw.split('|').map((s) => s.trim()).filter(Boolean);
            galleryIndex = 0;
            activeTitle = item.dataset.title || item.querySelector('h3')?.textContent || 'Έργο';
            renderSlide();
            if (lightbox) {
                lightbox.classList.add('open');
                lightbox.setAttribute('aria-hidden', 'false');
            }
        });
    });

    lightboxClose?.addEventListener('click', closeLightbox);

    lightboxPrev?.addEventListener('click', () => {
        if (!gallery.length) return;
        galleryIndex = (galleryIndex - 1 + gallery.length) % gallery.length;
        renderSlide();
    });

    lightboxNext?.addEventListener('click', () => {
        if (!gallery.length) return;
        galleryIndex = (galleryIndex + 1) % gallery.length;
        renderSlide();
    });

    lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox?.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lightboxPrev?.click();
        if (e.key === 'ArrowRight') lightboxNext?.click();
    });
});