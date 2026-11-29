document.documentElement.classList.replace('no-js', 'js');

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== HEADER SCROLL ===== */
  const header = document.querySelector('.site-header');
  if (header) {
    const syncHeaderState = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    syncHeaderState();
    window.addEventListener('scroll', syncHeaderState, { passive: true });
  }

  /* ===== ACCESSIBLE MOBILE MENU ===== */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function setMenuOpen(open, restoreFocus = false) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.toggle('active', open);
    mobileMenu.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);

    if (open && mobileNavLinks.length > 0) {
      mobileNavLinks[0].focus();
    } else if (!open && restoreFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.classList.contains('active');
      setMenuOpen(!isOpen, isOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false, false));
    });

    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) {
        setMenuOpen(false, true);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        setMenuOpen(false, true);
      }
    });
  }

  /* ===== REVEAL ON SCROLL ===== */
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('in'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
      );
      revealItems.forEach((el) => io.observe(el));
    }
  }

  /* ===== PLANTEL FILTER ===== */
  const filterBar = document.getElementById('plantelFilters');
  const dogCards = Array.from(document.querySelectorAll('.dog-card'));
  const plantelCount = document.getElementById('plantelCount');

  if (filterBar && dogCards.length > 0) {
    const filterButtons = Array.from(filterBar.querySelectorAll('.filter-btn'));
    const totalCards = dogCards.length;

    const applyPlantelFilter = (filterValue, labelText) => {
      let visibleCount = 0;
      dogCards.forEach((card) => {
        const matches =
          filterValue === 'all' ||
          card.dataset.sex === filterValue ||
          card.dataset.coat === filterValue;
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      filterButtons.forEach((btn) => {
        const isActive = btn.dataset.filter === filterValue;
        btn.setAttribute('aria-pressed', String(isActive));
      });

      if (plantelCount) {
        plantelCount.textContent =
          filterValue === 'all'
            ? `Exibindo ${visibleCount} de ${totalCards} exemplares`
            : `Exibindo ${visibleCount} de ${totalCards} exemplares · ${labelText}`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filterValue = btn.dataset.filter || 'all';
        const labelText = btn.dataset.label || btn.textContent.trim();
        applyPlantelFilter(filterValue, labelText);
      });
    });
  }

  /* ===== EDITORIAL CAROUSEL & ACCESSIBLE LIGHTBOX (9 REAL PHOTOS ONLY) ===== */
  const galleryData = [
    {
      src: '/assets/img/web/fila-brasileiro-eitan-macho-dourado-retrato-guardioes-do-conduru.webp',
      alt: 'Retrato do Fila Brasileiro macho dourado Eitan Faruck do Maranguape — Guardiões do Conduru',
      cap: 'Eitan Faruck do Maranguape · Dourado · Nobreza de expressão',
      posClass: 'pos-eitan-retrato',
      vogue: false
    },
    {
      src: '/assets/img/web/fila-brasileiro-isis-femea-baio-sol-guardioes-do-conduru.webp',
      alt: 'Matriz de Fila Brasileiro baia Isis Faruck do Maranguape sob luz natural na Mata Atlântica baiana',
      cap: 'Isis Faruck do Maranguape · Baio · Serenidade na Mata Atlântica',
      posClass: '',
      vogue: true
    },
    {
      src: '/assets/img/web/fila-brasileiro-balthazar-macho-tigrado-perfil-guardioes-do-conduru.webp',
      alt: 'Fila Brasileiro macho tigrado Balthazar Faruck do Maranguape em postura atenta à beira da lagoa — Guardiões do Conduru',
      cap: 'Balthazar Faruck do Maranguape · Tigrado · Presença à beira da lagoa',
      posClass: 'pos-balthazar-perfil',
      vogue: false
    },
    {
      src: '/assets/img/web/fila-brasileiro-eitan-macho-dourado-lagoa-guardioes-do-conduru.webp',
      alt: 'Fila Brasileiro dourado Eitan Faruck do Maranguape caminhando livre às margens da lagoa natural na Bahia',
      cap: 'Eitan Faruck do Maranguape · Liberdade na Lagoa Encantada',
      posClass: 'pos-eitan-lagoa',
      vogue: false
    },
    {
      src: '/assets/img/web/fila-brasileiro-athena-femea-tigrado-gramado-guardioes-do-conduru.webp',
      alt: 'Fila Brasileiro fêmea tigrada Athena Faruck do Maranguape em área verde livre em Aritaguá, Ilhéus, Bahia',
      cap: 'Athena Faruck do Maranguape · Tigrado · Vigilância em solo natural',
      posClass: 'pos-athena-gramado',
      vogue: false
    },
    {
      src: '/assets/img/web/fila-brasileiro-esmeralda-femea-dourado-lagoa-guardioes-do-conduru.webp',
      alt: 'Fila Brasileiro fêmea dourada Esmeralda do Sumauma observando a lagoa natural em Aritaguá, Ilhéus, Bahia',
      cap: 'Esmeralda do Sumauma · Dourado · Outcross estratégico diante da lagoa',
      posClass: 'pos-esmeralda-lagoa',
      vogue: false
    },
    {
      src: '/assets/img/web/fila-brasileiro-eitan-macho-dourado-deitado-guardioes-do-conduru.webp',
      alt: 'Fila Brasileiro dourado Eitan Faruck do Maranguape em repouso na propriedade em Aritaguá, Ilhéus, Bahia',
      cap: 'Eitan Faruck do Maranguape · Ossatura densa e pelagem assentada',
      posClass: 'pos-eitan-retrato',
      vogue: false
    },
    {
      src: '/assets/img/web/fila-brasileiro-isis-femea-baio-perfil-guardioes-do-conduru.webp',
      alt: 'Perfil da fêmea baia Isis Faruck do Maranguape com registro CBKC e FCI — Guardiões do Conduru',
      cap: 'Isis Faruck do Maranguape · Perfil clássico e equilíbrio nervoso',
      posClass: 'pos-isis-perfil',
      vogue: false
    },
    {
      src: '/assets/img/web/fila-brasileiro-balthazar-macho-tigrado-lagoa-guardioes-do-conduru.webp',
      alt: 'Fila Brasileiro tigrado Balthazar Faruck do Maranguape caminhando na margem da lagoa em Aritaguá, Bahia',
      cap: 'Balthazar Faruck do Maranguape · Passo fluido e território vivo',
      posClass: 'pos-balthazar-lagoa',
      vogue: false
    }
  ];

  const carousel = document.getElementById('carouselGaleria');
  const galleryTrack = document.getElementById('carouselTrack');
  const progress = document.getElementById('carouselProgress');
  const carouselPrev = document.getElementById('carouselPrev');
  const carouselNext = document.getElementById('carouselNext');

  const lb = document.getElementById('lightbox');
  const lbFigure = lb ? lb.querySelector('.lightbox-figure') : null;
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbCounter = document.getElementById('lightboxCounter');
  const lbThumbsContainer = document.getElementById('lightboxThumbs');

  let lbIndex = 0;
  let lastFocusedTrigger = null;

  function selectLightboxImage(index) {
    if (!lbImg || !lbCap || !lbCounter || !lbFigure || !lbThumbsContainer) return;
    const item = galleryData[index];
    if (!item) return;

    lbIndex = index;
    lbFigure.classList.toggle('vogue-lightbox', Boolean(item.vogue));
    lbImg.classList.remove('active');

    const applyMedia = () => {
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbCap.textContent = item.cap;
      lbCounter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(galleryData.length).padStart(2, '0')}`;

      const thumbBtns = lbThumbsContainer.querySelectorAll('.lightbox-thumb-btn');
      thumbBtns.forEach((btn, idx) => {
        const active = idx === index;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-current', active ? 'true' : 'false');
      });

      const activeBtn = thumbBtns[index];
      if (activeBtn) {
        activeBtn.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }

      lbImg.classList.add('active');
    };

    if (prefersReducedMotion) {
      applyMedia();
    } else {
      window.setTimeout(applyMedia, 110);
    }
  }

  function initLightboxThumbs() {
    if (!lbThumbsContainer) return;
    const thumbNodes = galleryData.map((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lightbox-thumb-btn';
      btn.setAttribute('aria-label', `Ver foto ${idx + 1}: ${item.cap}`);

      const thumb = document.createElement('img');
      thumb.src = item.src;
      thumb.alt = '';
      thumb.width = 44;
      thumb.height = 44;
      thumb.className = 'lightbox-thumb';
      thumb.loading = 'lazy';
      thumb.decoding = 'async';

      btn.appendChild(thumb);
      btn.addEventListener('click', () => selectLightboxImage(idx));
      return btn;
    });

    lbThumbsContainer.replaceChildren(...thumbNodes);
  }

  function openLightbox(index, triggerEl) {
    if (!lb) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    initLightboxThumbs();
    selectLightboxImage(index);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
    lastFocusedTrigger = null;
  }

  function stepLightbox(delta) {
    const nextIdx = (lbIndex + delta + galleryData.length) % galleryData.length;
    selectLightboxImage(nextIdx);
  }

  if (lb) {
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

    if (lbFigure) {
      lbFigure.addEventListener('click', (e) => {
        e.stopPropagation();
        stepLightbox(1);
      });
    }

    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target.classList.contains('lightbox-content-wrapper')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      }
    });

    let lbTouchX = 0;
    lb.addEventListener(
      'touchstart',
      (e) => {
        lbTouchX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    lb.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].screenX - lbTouchX;
        if (Math.abs(dx) > 50) {
          stepLightbox(dx > 0 ? -1 : 1);
        }
      },
      { passive: true }
    );
  }

  if (carousel && galleryTrack) {
    const cloneCount = 3;
    const totalSlides = galleryData.length;
    let isDown = false;
    let isDragging = false;
    let startX = 0;
    let startDragX = 0;
    let initialScrollLeft = 0;
    let currentActiveIndex = cloneCount;
    let autoplayTimer = null;
    let isJumping = false;

    const createSlideElement = (item, index, isClone) => {
      const slide = document.createElement('figure');
      slide.className = 'carousel-slide';

      if (isClone) {
        slide.classList.add('clone');
        slide.setAttribute('aria-hidden', 'true');
      } else {
        slide.tabIndex = 0;
        slide.setAttribute('role', 'button');
        slide.setAttribute('aria-label', `Ampliar fotografia ${index + 1}: ${item.cap}`);
      }

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = isClone ? '' : item.alt;
      img.width = 400;
      img.height = 500;
      img.loading = 'lazy';
      img.decoding = 'async';
      if (item.posClass) img.classList.add(item.posClass);

      const caption = document.createElement('figcaption');
      caption.className = 'carousel-caption';
      caption.textContent = item.cap;

      slide.appendChild(img);
      slide.appendChild(caption);

      if (item.vogue) {
        slide.classList.add('vogue-card');
        const vogueTitle = document.createElement('div');
        vogueTitle.className = 'vogue-title';
        vogueTitle.textContent = 'CONDURU';
        const vogueSub = document.createElement('div');
        vogueSub.className = 'vogue-sub';
        vogueSub.textContent = 'CRIAÇÃO ESPECIALIZADA';
        slide.appendChild(vogueTitle);
        slide.appendChild(vogueSub);
      }

      slide.addEventListener('click', (e) => {
        if (isDragging) {
          e.preventDefault();
          return;
        }
        openLightbox(index, slide);
      });

      if (!isClone) {
        slide.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(index, slide);
          }
        });
      }

      return slide;
    };

    const slidesFragment = [];

    for (let i = totalSlides - cloneCount; i < totalSlides; i++) {
      slidesFragment.push(createSlideElement(galleryData[i], i, true));
    }
    galleryData.forEach((item, i) => {
      slidesFragment.push(createSlideElement(item, i, false));
    });
    for (let i = 0; i < cloneCount; i++) {
      slidesFragment.push(createSlideElement(galleryData[i], i, true));
    }

    galleryTrack.replaceChildren(...slidesFragment);

    const getStepMetrics = () => {
      const slides = galleryTrack.children;
      if (slides.length === 0) return { slideWidth: 0, step: 0 };
      const slideWidth = slides[0].offsetWidth;
      const gap = parseFloat(window.getComputedStyle(galleryTrack).gap) || 0;
      return { slideWidth, step: slideWidth + gap };
    };

    const scrollToSlide = (index, behavior = 'smooth') => {
      const slides = galleryTrack.children;
      if (slides.length === 0 || !slides[index]) return;
      const { slideWidth, step } = getStepMetrics();
      const targetScroll = index * step - (carousel.clientWidth - slideWidth) / 2;
      carousel.scrollTo({
        left: targetScroll,
        behavior: prefersReducedMotion ? 'auto' : behavior
      });
      currentActiveIndex = index;
    };

    const updateActiveSlide = () => {
      const slides = galleryTrack.children;
      if (slides.length === 0) return;

      const carouselRect = carousel.getBoundingClientRect();
      const carouselCenter = carouselRect.left + carouselRect.width / 2;

      let closestSlide = null;
      let minDistance = Infinity;
      let closestIndex = cloneCount;

      for (let idx = 0; idx < slides.length; idx++) {
        const slide = slides[idx];
        const rect = slide.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const distance = Math.abs(center - carouselCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestSlide = slide;
          closestIndex = idx;
        }
      }

      for (let idx = 0; idx < slides.length; idx++) {
        slides[idx].classList.toggle('active', slides[idx] === closestSlide);
      }

      currentActiveIndex = closestIndex;

      if (progress) {
        const realIndex = (closestIndex - cloneCount + totalSlides) % totalSlides;
        const pct = totalSlides > 1 ? (realIndex / (totalSlides - 1)) * 100 : 100;
        progress.style.width = `${pct}%`;
      }
    };

    const stopAutoplay = () => {
      if (autoplayTimer) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const stepCarousel = (delta) => {
      const targetIndex = currentActiveIndex + delta;
      if (targetIndex >= totalSlides + cloneCount) {
        scrollToSlide(cloneCount - 1, 'auto');
        window.requestAnimationFrame(() => scrollToSlide(cloneCount, 'smooth'));
      } else if (targetIndex < cloneCount) {
        scrollToSlide(totalSlides + cloneCount, 'auto');
        window.requestAnimationFrame(() => scrollToSlide(totalSlides + cloneCount - 1, 'smooth'));
      } else {
        scrollToSlide(targetIndex, 'smooth');
      }
    };

    const startAutoplay = () => {
      if (prefersReducedMotion) return;
      stopAutoplay();
      autoplayTimer = window.setInterval(() => stepCarousel(1), 4500);
    };

    if (carouselPrev) {
      carouselPrev.addEventListener('click', () => {
        stopAutoplay();
        stepCarousel(-1);
      });
    }

    if (carouselNext) {
      carouselNext.addEventListener('click', () => {
        stopAutoplay();
        stepCarousel(1);
      });
    }

    carousel.addEventListener('mousedown', (e) => {
      isDown = true;
      isDragging = false;
      stopAutoplay();
      carousel.classList.add('dragging');
      startDragX = e.pageX;
      startX = e.pageX - carousel.getBoundingClientRect().left;
      initialScrollLeft = carousel.scrollLeft;
    });

    const releaseDrag = () => {
      if (!isDown) return;
      isDown = false;
      carousel.classList.remove('dragging');
      scrollToSlide(currentActiveIndex, 'smooth');
      startAutoplay();
    };

    carousel.addEventListener('mouseleave', releaseDrag);
    carousel.addEventListener('mouseup', releaseDrag);

    carousel.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - carousel.getBoundingClientRect().left;
      if (Math.abs(e.pageX - startDragX) > 6) {
        isDragging = true;
      }
      const walk = (x - startX) * 1.65;
      carousel.scrollLeft = initialScrollLeft - walk;
    });

    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('focusin', stopAutoplay);
    carousel.addEventListener('focusout', startAutoplay);
    carousel.addEventListener('touchstart', stopAutoplay, { passive: true });
    carousel.addEventListener('touchend', startAutoplay, { passive: true });

    let scrollSettleTimer = null;

    carousel.addEventListener('scroll', () => {
      updateActiveSlide();
      if (isJumping) return;

      const { slideWidth, step } = getStepMetrics();
      if (!step) return;

      const virtualCenterLeft = carousel.scrollLeft + (carousel.clientWidth - slideWidth) / 2;

      if (virtualCenterLeft >= step * (totalSlides + cloneCount + 1.4)) {
        isJumping = true;
        carousel.scrollLeft -= step * totalSlides;
        isJumping = false;
        updateActiveSlide();
        return;
      }

      if (virtualCenterLeft <= step * (cloneCount - 2.4)) {
        isJumping = true;
        carousel.scrollLeft += step * totalSlides;
        isJumping = false;
        updateActiveSlide();
        return;
      }

      window.clearTimeout(scrollSettleTimer);
      scrollSettleTimer = window.setTimeout(() => {
        if (isDown || isJumping) return;
        if (currentActiveIndex >= totalSlides + cloneCount) {
          isJumping = true;
          scrollToSlide(currentActiveIndex - totalSlides, 'auto');
          isJumping = false;
          updateActiveSlide();
        } else if (currentActiveIndex < cloneCount) {
          isJumping = true;
          scrollToSlide(currentActiveIndex + totalSlides, 'auto');
          isJumping = false;
          updateActiveSlide();
        }
      }, 150);
    });

    window.addEventListener('resize', () => {
      scrollToSlide(currentActiveIndex, 'auto');
    });

    window.setTimeout(() => {
      scrollToSlide(cloneCount, 'auto');
      updateActiveSlide();
      startAutoplay();
    }, 120);
  }
})();
