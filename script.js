/**
 * Gushwork Assignment - Vanilla JS
 * - Sticky header: appears when scrolling past first fold, hides when scrolling up
 * - Image carousel with hover zoom preview
 */

(function () {
  'use strict';

  // --- Sticky header ---
  var stickyHeader = document.getElementById('stickyHeader');
  var mainNav = document.getElementById('mainNav');
  var hero = document.getElementById('hero');

  if (stickyHeader && mainNav && hero) {
    var lastScrollY = window.scrollY || 0;
    var firstFoldHeight = 0;
    var ticking = false;

    function getFirstFoldHeight() {
      var navRect = mainNav.getBoundingClientRect();
      var heroRect = hero.getBoundingClientRect();
      return navRect.height + Math.min(heroRect.height, window.innerHeight - navRect.height);
    }

    function updateStickyHeader() {
      var scrollY = window.scrollY || window.pageYOffset;
      firstFoldHeight = getFirstFoldHeight();

      if (scrollY > firstFoldHeight) {
        stickyHeader.classList.add('visible');
        stickyHeader.setAttribute('aria-hidden', 'false');
      } else {
        stickyHeader.classList.remove('visible');
        stickyHeader.setAttribute('aria-hidden', 'true');
      }
      lastScrollY = scrollY;
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(updateStickyHeader);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      firstFoldHeight = getFirstFoldHeight();
      updateStickyHeader();
    });
    updateStickyHeader();
  }

  // --- Carousel: thumbnails + slide index ---
  var track = document.querySelector('.carousel-track');
  var thumbs = document.querySelectorAll('.carousel-thumb');
  var slides = document.querySelectorAll('.carousel-slide');
  var currentIndex = 0;

  function setSlide(index) {
    if (!track || !slides.length) return;
    currentIndex = Math.max(0, Math.min(index, slides.length - 1));
    track.style.transform = 'translateX(-' + currentIndex * 100 + '%)';
    thumbs.forEach(function (thumb, i) {
      thumb.classList.toggle('active', i === currentIndex);
      thumb.setAttribute('aria-selected', i === currentIndex);
    });
  }

  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener('click', function () {
      setSlide(i);
    });
    var slide = slides[i];
    var img = slide ? slide.querySelector('.carousel-img') : null;
    if (thumb && img && img.src) {
      thumb.style.backgroundImage = 'url(' + img.src + ')';
    }
  });

  var prevBtn = document.querySelector('.carousel-prev');
  var nextBtn = document.querySelector('.carousel-next');
  if (prevBtn) prevBtn.addEventListener('click', function () { setSlide(currentIndex - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { setSlide(currentIndex + 1); });

  // --- Carousel: hover zoom preview ---
  var viewport = document.querySelector('.carousel-viewport');
  var zoomEl = document.getElementById('carouselZoom');
  var imageWraps = document.querySelectorAll('.carousel-image-wrap');

  if (viewport && zoomEl && imageWraps.length) {
    function showZoom(e, img) {
      var src = img.getAttribute('data-zoom-src') || img.getAttribute('src');
      if (!src) return;
      zoomEl.style.backgroundImage = 'url(' + src + ')';
      zoomEl.classList.add('visible');
      zoomEl.setAttribute('aria-hidden', 'false');
      updateZoomPosition(e);
    }

    function hideZoom() {
      zoomEl.classList.remove('visible');
      zoomEl.setAttribute('aria-hidden', 'true');
    }

    function updateZoomPosition(e) {
      if (!zoomEl.classList.contains('visible')) return;
      var rect = viewport.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width;
      var y = (e.clientY - rect.top) / rect.height;
      var bgX = (x * 100).toFixed(2) + '%';
      var bgY = (y * 100).toFixed(2) + '%';
      zoomEl.style.backgroundPosition = bgX + ' ' + bgY;
      zoomEl.style.backgroundSize = '200% 200%';
    }

    imageWraps.forEach(function (wrap) {
      var img = wrap.querySelector('.carousel-img');
      if (!img) return;

      wrap.addEventListener('mouseenter', function (e) {
        showZoom(e, img);
      });
      wrap.addEventListener('mousemove', function (e) {
        updateZoomPosition(e);
      });
      wrap.addEventListener('mouseleave', hideZoom);
    });

    viewport.addEventListener('mouseleave', hideZoom);
  }

  // Optional: keyboard and touch for carousel
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') setSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') setSlide(currentIndex + 1);
  });

  // Contact form: prevent default submit (no backend)
  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
    });
  }

  // Catalogue request form: prevent default submit
  var catalogueForm = document.querySelector('.faq-catalogue-form');
  if (catalogueForm) {
    catalogueForm.addEventListener('submit', function (e) {
      e.preventDefault();
    });
  }

  // Process section: tab switching and image arrows (Figma UI)
  var processSteps = document.querySelectorAll('.process-step');
  processSteps.forEach(function (step) {
    step.addEventListener('click', function () {
      processSteps.forEach(function (s) {
        s.classList.remove('process-step-active');
        s.removeAttribute('aria-current');
      });
      this.classList.add('process-step-active');
      this.setAttribute('aria-current', 'true');
    });
  });

  var processPrev = document.querySelector('.process-detail-prev');
  var processNext = document.querySelector('.process-detail-next');
  if (processPrev) processPrev.addEventListener('click', function () { /* optional: cycle process images */ });
  if (processNext) processNext.addEventListener('click', function () { /* optional: cycle process images */ });
})();
