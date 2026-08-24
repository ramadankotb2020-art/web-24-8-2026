/* ================================================================
   RK Interior Studio — About Portrait Dynamic v1.0
   الصورة الجانبية في قسم "عن رمضان" تتغير كل ساعة من صور المشاريع
   مع اختيار المقاس المناسب (نسبة 4/5 = 0.8) أو أقرب صورة لها
================================================================ */
(function () {
  'use strict';

  const imgEl = document.getElementById('about-portrait-img');
  const wrapEl = document.querySelector('.about-img-wrap');
  if (!imgEl) return;

  const HOUR = 60 * 60 * 1000;
  const TARGET_RATIO = 0.8; // 4/5

  // قائمة الصور المناسبة (portrait + أقرب نسبة لـ 0.8) — تم توليدها من Python بتحليل أبعاد كل صور المشاريع
  // هذه الصور هي الأنسب لمقاس about-portrait (1000x1250)
  const PORTRAIT_POOL = [
    "images/projects-by-name/interior/مطبخ نيو كلاسيكي/12-photo.webp",
    "images/projects-by-name/interior/مطبخ صغير/PHOTO- (4).webp",
    "images/projects-by-name/interior/مطبخ صغير/01-cover.webp",
    "images/projects-by-name/interior/مطبخ صغير/PHOTO- (3).webp",
    "images/projects-by-name/interior/مطبخ صغير/PHOTO- (2).webp",
    "images/projects-by-name/interior/كتالوج حمام ماستر/حمام ماستر  (2).webp",
    "images/projects-by-name/interior/كتالوج حمام ماستر/حمام ماستر  (3).webp",
    "images/projects-by-name/interior/صالة استقبال بسيطة — عين شمس/01-cover.webp",
    "images/projects-by-name/interior/صالة استقبال بسيطة — عين شمس/1 (3).webp",
    "images/projects-by-name/interior/صالة استقبال بسيطة — عين شمس/1 (4).webp",
    "images/projects-by-name/interior/مطبخ نيو كلاسيكي/01-cover.webp"
  ];

  const enc = (s) => {
    try { return encodeURI(s).replace(/&/g, '%26').replace(/#/g, '%23'); } catch(e){ return s; }
  };

  function getAllProjectImages() {
    const data = window.projectsData || window.PROJECTS_FALLBACK || [];
    const all = [];
    data.forEach(p => {
      if (p.cover) all.push(p.cover);
      if (p.gallery) p.gallery.forEach(g => { if (/\.webp$/i.test(g)) all.push(g); });
    });
    // إزالة المكرر
    return [...new Set(all)];
  }

  // فلترة الصور المناسبة عن طريق تحميلها وفحص النسبة (مرة واحدة فقط)
  function filterSuitable(images, cb) {
    const suitable = [];
    let checked = 0;
    const total = Math.min(images.length, 60); // افحص أول 60 بس عشان الأداء

    if (total === 0) return cb(PORTRAIT_POOL);

    images.slice(0, total).forEach(src => {
      const im = new Image();
      im.onload = () => {
        const w = im.naturalWidth, h = im.naturalHeight;
        if (w && h) {
          const ratio = w / h;
          const diff = Math.abs(ratio - TARGET_RATIO);
          // مقبول: portrait (h>w) أو نسبة قريبة من 0.8 (فرق <0.35)
          if (h > w || diff < 0.35) {
            suitable.push({src, ratio, diff, h});
          }
        }
        done();
      };
      im.onerror = done;
      im.src = enc(src);
    });

    function done() {
      checked++;
      if (checked >= total) {
        // رتب حسب قرب النسبة + تفضيل الطول الأكبر (أوضح)
        suitable.sort((a,b) => {
          if (Math.abs(a.diff - b.diff) > 0.05) return a.diff - b.diff;
          return b.h - a.h;
        });
        const list = suitable.length >= 4 ? suitable.map(s=>s.src) : PORTRAIT_POOL;
        cb(list);
      }
    }
  }

  function pickByHour(arr) {
    if (!arr.length) return null;
    const hour = Math.floor(Date.now() / HOUR);
    return arr[hour % arr.length];
  }

  function setPortrait(src, fade) {
    if (!src) return;
    const finalSrc = enc(src);
    if (fade) {
      imgEl.style.transition = 'opacity 0.8s ease';
      imgEl.style.opacity = '0';
      setTimeout(() => {
        imgEl.src = finalSrc;
        imgEl.style.opacity = '1';
      }, 400);
    } else {
      imgEl.src = finalSrc;
    }
  }

  function init() {
    const allImages = getAllProjectImages();
    // جرب الفلترة الديناميكية، ولو فشلت استخدم الـ pool الجاهز
    filterSuitable(allImages, (suitableList) => {
      const chosen = pickByHour(suitableList);
      if (chosen) {
        // حمّل الصورة أولاً للتأكد
        const tester = new Image();
        tester.onload = () => setPortrait(chosen, false);
        tester.onerror = () => setPortrait(PORTRAIT_POOL[0], false);
        tester.src = enc(chosen);
      }

      // كل ساعة غيّر الصورة
      setInterval(() => {
        const next = pickByHour(suitableList);
        if (next) setPortrait(next, true);
      }, HOUR);
    });
  }

  // استنى projectsData
  function tryInit() {
    if (window.projectsData || window.PROJECTS_FALLBACK) {
      // شغل لما القسم يدخل الشاشة (أداء)
      const section = document.getElementById('about-section');
      if (section && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            init();
            obs.disconnect();
          }
        }, {threshold:0.1});
        obs.observe(section);
      } else {
        init();
      }
    } else {
      setTimeout(tryInit, 150);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tryInit);
  } else {
    tryInit();
  }

})();
