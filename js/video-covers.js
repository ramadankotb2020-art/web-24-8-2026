/**
 * RK DESIGN Studio — Video Cover System (Interior Only) v2.1
 * الآن projects.js هو المسؤول الأساسي عن رندر الفيديو في الكارت.
 * هذا الملف أصبح fallback + يعالج الحالات القديمة + يضمن أن الفيديوهات
 * اللي جاية من projects-data (حتى لو الاسم 1.mp4) تشتغل.
 * - ديسكتوب: hover يشغل الفيديو
 * - موبايل: ضغط على شارة "▶ فيديو" يشغل/يوقف
 */
(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return; // احترام reduced-motion

    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    function attachFallback(card, project) {
        const mediaEl = card.querySelector('.project-card-media');
        if (!mediaEl) return;
        // لو فيه فيديو أصلاً من projects.js، لا تضيف تاني
        if (mediaEl.querySelector('video[data-rk-card-video], video.project-video')) return;

        const mp4 = project.video || (project.gallery ? project.gallery.find(s => /\.mp4$/i.test(s)) : null);
        if (!mp4) return;

        // badge لو مش موجود
        if (!mediaEl.querySelector('.project-video-badge')) {
            const badge = document.createElement('span');
            badge.className = 'project-video-badge';
            badge.textContent = '▶ فيديو';
            mediaEl.appendChild(badge);
        }

        const poster = project.cover || '';
        const vid = document.createElement('video');
        vid.className = 'project-video';
        vid.setAttribute('data-rk-card-video','');
        vid.src = mp4;
        vid.poster = poster;
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.preload = 'metadata';
        vid.style.opacity = '0';
        vid.style.transition = 'opacity 0.45s ease';

        const img = mediaEl.querySelector('.project-img');
        if (img) mediaEl.insertBefore(vid, img);
        else mediaEl.prepend(vid);

        // mark card
        card.classList.add('has-video');
        if (!card.dataset.video) card.dataset.video = mp4;

        vid.addEventListener('error', () => {
            vid.style.display = 'none';
            const b = mediaEl.querySelector('.project-video-badge');
            if (b) b.style.display = 'none';
        });
    }

    function initFallback() {
        if (typeof projectsData === 'undefined' && typeof PROJECTS_FALLBACK === 'undefined') return;
        const data = window.projectsData || window.PROJECTS_FALLBACK || [];
        document.querySelectorAll('.project-card').forEach(card => {
            const href = card.getAttribute('href') || '';
            const m = href.match(/[?&]id=([^&]+)/);
            if (!m) return;
            let id = '';
            try { id = decodeURIComponent(m[1]); } catch(e){ id = m[1]; }
            const project = data.find(p => String(p.id) === String(id));
            if (!project) return;
            attachFallback(card, project);
        });

        // بعد إضافة fallback، شغّل محرك الفيديو الأساسي لو موجود
        if (window.rkInitCardVideos) window.rkInitCardVideos();
        // trigger event for projects.js engine
        document.dispatchEvent(new CustomEvent('rk:projects-rendered-fallback'));
    }

    // استمع لنفس الأحداث
    document.addEventListener('rk:projects-rendered', initFallback);
    document.addEventListener('DOMContentLoaded', () => setTimeout(initFallback, 600));
    window.rkInitVideoCovers = initFallback;

})();
