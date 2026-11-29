/* ==========================================================================
   js/animations.js
   Kunai & Sharingan Spring Cursor, Particle Trail, Hero Canvas & Chidori Surge
   ========================================================================== */

let surgeActiveUntil = 0;

function triggerChidoriSurge() {
  if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playChidoriSurge();
  surgeActiveUntil = performance.now() + 1200;

  const isSharingan = document.documentElement.getAttribute('data-shinobi-mode') === 'sharingan';
  const flash = document.getElementById('surge-flash');
  if (flash) {
    flash.style.backgroundColor = isSharingan ? 'rgba(239, 68, 68, 0.22)' : 'rgba(56, 189, 248, 0.22)';
    flash.style.opacity = '1';
    setTimeout(() => { flash.style.opacity = '0'; }, 240);
  }

  if (typeof showToast === 'function') {
    showToast(
      isSharingan ? 'Kamui Dimensional Warp' : 'Chidori: One Thousand Birds',
      isSharingan ? 'Space-time Sharingan vortex activated!' : 'High-voltage lightning chakra surge unleashed!'
    );
  }
}

function initShinobiAnimations() {
  // 1. Staggered Scroll Reveals & Animated Stat Counters
  const revealEls = document.querySelectorAll('.reveal-item');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        const counter = entry.target.querySelector('.stat-counter');
        if (counter && !counter.dataset.counted) {
          counter.dataset.counted = 'true';
          animateCounter(counter, Number(counter.dataset.countTarget || 0));
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealEls.forEach(el => revealObserver.observe(el));

  function animateCounter(el, target) {
    const duration = 950;
    const start = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  // 2. 3D Perspective Holographic Tilt & Specular Sheen on Cards
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 9;
      const rotateX = ((y / rect.height) - 0.5) * -9;
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
      card.style.setProperty('--sheen-x', `${x}px`);
      card.style.setProperty('--sheen-y', `${y}px`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  // 3. Custom Kunai & Sharingan Spring Cursor + Velocity Chakra Trail + Click Shockwaves
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cursorDot = document.getElementById('custom-cursor-dot');
  const cursorRing = document.getElementById('custom-cursor-ring');
  const cursorTag = document.getElementById('cursor-context-tag');
  const trailCanvas = document.getElementById('cursor-trail-canvas');
  const trailCtx = trailCanvas ? trailCanvas.getContext('2d') : null;

  let mouseX = -200;
  let mouseY = -200;
  let prevMouseX = -200;
  let prevMouseY = -200;
  let ringX = -200;
  let ringY = -200;
  const trailParticles = [];
  const shockwaves = [];

  function resizeOverlayCanvases() {
    if (trailCanvas) {
      trailCanvas.width = window.innerWidth;
      trailCanvas.height = window.innerHeight;
    }
    const surgeCanvas = document.getElementById('surge-canvas');
    if (surgeCanvas) {
      surgeCanvas.width = window.innerWidth;
      surgeCanvas.height = window.innerHeight;
    }
  }
  resizeOverlayCanvases();
  window.addEventListener('resize', resizeOverlayCanvases);

  if (isFinePointer && cursorDot && cursorRing) {
    document.body.classList.add('custom-cursor-enabled');

    window.addEventListener('pointermove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate3d(${mouseX - 5}px, ${mouseY - 5}px, 0)`;

      const targetInteractive = e.target.closest('[data-cursor-label], button, a, .cert-card, .module-card, .pillar-card, input');
      if (targetInteractive) {
        cursorRing.classList.add('cursor-hover');
        const label = targetInteractive.getAttribute('data-cursor-label') ||
          (targetInteractive.tagName === 'INPUT' ? 'TYPE' : 'SEAL');
        if (cursorTag) {
          cursorTag.textContent = label;
          cursorTag.classList.add('has-label');
        }
      } else {
        cursorRing.classList.remove('cursor-hover');
        if (cursorTag) {
          cursorTag.classList.remove('has-label');
        }
      }

      if (!prefersReducedMotion && prevMouseX > 0) {
        const dx = mouseX - prevMouseX;
        const dy = mouseY - prevMouseY;
        const speed = Math.hypot(dx, dy);
        if (speed > 2.5) {
          const count = Math.min(3, Math.ceil(speed / 14));
          for (let i = 0; i < count; i++) {
            trailParticles.push({
              x: mouseX + (Math.random() - 0.5) * 10,
              y: mouseY + (Math.random() - 0.5) * 10,
              vx: -dx * 0.12 + (Math.random() - 0.5) * 2.4,
              vy: -dy * 0.12 + (Math.random() - 0.5) * 2.4,
              life: 1.0,
              decay: 0.045 + Math.random() * 0.03,
              angle: Math.random() * Math.PI * 2,
              jagX: (Math.random() - 0.5) * 18,
              jagY: (Math.random() - 0.5) * 18
            });
          }
        }
      }
      prevMouseX = mouseX;
      prevMouseY = mouseY;
    }, { passive: true });

    window.addEventListener('pointerdown', (e) => {
      if (prefersReducedMotion) return;
      const forks = [];
      for (let f = 0; f < 6; f++) {
        const baseAngle = (Math.PI * 2 * f) / 6 + Math.random() * 0.4;
        const pts = [{ x: e.clientX, y: e.clientY }];
        let cx = e.clientX;
        let cy = e.clientY;
        for (let s = 0; s < 4; s++) {
          const dist = 12 + Math.random() * 14;
          const jitter = (Math.random() - 0.5) * 0.85;
          cx += Math.cos(baseAngle + jitter) * dist;
          cy += Math.sin(baseAngle + jitter) * dist;
          pts.push({ x: cx, y: cy });
        }
        forks.push(pts);
      }

      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 68,
        life: 1.0,
        forks
      });
    }, { passive: true });
  }

  // 4. Multi-Layer Hero Chakra Canvas (Konoha Leaf Petals, Interactive Nodes & Lightning)
  const chakraCanvas = document.getElementById('chakra-canvas');
  const chakraCtx = chakraCanvas ? chakraCanvas.getContext('2d') : null;
  const surgeCanvas = document.getElementById('surge-canvas');
  const surgeCtx = surgeCanvas ? surgeCanvas.getContext('2d') : null;

  function resizeChakraCanvas() {
    if (!chakraCanvas || !chakraCanvas.parentElement) return;
    chakraCanvas.width = chakraCanvas.parentElement.clientWidth;
    chakraCanvas.height = chakraCanvas.parentElement.clientHeight;
  }
  resizeChakraCanvas();
  window.addEventListener('resize', resizeChakraCanvas);

  const petals = [];
  const nodes = [];
  const heroBolts = [];

  if (chakraCanvas && !prefersReducedMotion) {
    for (let i = 0; i < 22; i++) {
      petals.push({
        x: Math.random() * chakraCanvas.width,
        y: Math.random() * chakraCanvas.height,
        vx: 0.35 + Math.random() * 0.55,
        vy: 0.45 + Math.random() * 0.65,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        size: 4 + Math.random() * 4
      });
    }
    for (let i = 0; i < 28; i++) {
      nodes.push({
        x: Math.random() * chakraCanvas.width,
        y: Math.random() * chakraCanvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: 1.6 + Math.random() * 1.6
      });
    }
  }

  function spawnHeroBolt() {
    if (!chakraCanvas || heroBolts.length > 4) return;
    const startX = Math.random() * chakraCanvas.width;
    const startY = Math.random() * (chakraCanvas.height * 0.55);
    const segments = [];
    let cx = startX;
    let cy = startY;
    const steps = 6 + Math.floor(Math.random() * 6);
    for (let i = 0; i < steps; i++) {
      cx += (Math.random() - 0.5) * 52;
      cy += 14 + Math.random() * 24;
      segments.push({ x: cx, y: cy });
    }
    heroBolts.push({ startX, startY, segments, life: 1.0, decay: 0.045 });
  }

  function masterAnimationLoop(now) {
    const isSharingan = document.documentElement.getAttribute('data-shinobi-mode') === 'sharingan';
    const rgb = isSharingan ? '239, 68, 68' : '56, 189, 248';

    // Interpolate Outer Cursor Ring
    if (isFinePointer && cursorRing) {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      const half = cursorRing.offsetWidth / 2;
      cursorRing.style.transform = `translate3d(${ringX - half}px, ${ringY - half}px, 0)`;
    }

    // Render Cursor Velocity Chakra Trail & Click Shockwaves
    if (trailCtx && trailCanvas) {
      trailCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);

      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const p = trailParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.angle += 0.16;
        p.life -= p.decay;

        if (p.life <= 0) {
          trailParticles.splice(i, 1);
          continue;
        }

        trailCtx.save();
        if (isSharingan) {
          trailCtx.translate(p.x, p.y);
          trailCtx.rotate(p.angle);
          trailCtx.fillStyle = `rgba(239, 68, 68, ${p.life * 0.85})`;
          trailCtx.beginPath();
          trailCtx.arc(0, 0, 2.8 * p.life, 0, Math.PI * 2);
          trailCtx.fill();
        } else {
          trailCtx.strokeStyle = `rgba(56, 189, 248, ${p.life * 0.85})`;
          trailCtx.lineWidth = 1.4;
          trailCtx.beginPath();
          trailCtx.moveTo(p.x, p.y);
          trailCtx.lineTo(p.x + p.jagX * 0.5, p.y + p.jagY * 0.5);
          trailCtx.lineTo(p.x + p.jagX, p.y + p.jagY);
          trailCtx.stroke();
        }
        trailCtx.restore();
      }

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += (sw.maxRadius - sw.radius) * 0.14;
        sw.life -= 0.045;
        if (sw.life <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }

        trailCtx.beginPath();
        trailCtx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        trailCtx.strokeStyle = `rgba(${rgb}, ${sw.life * 0.7})`;
        trailCtx.lineWidth = 1.8;
        trailCtx.stroke();

        sw.forks.forEach(pts => {
          trailCtx.beginPath();
          trailCtx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k < pts.length; k++) {
            trailCtx.lineTo(pts[k].x, pts[k].y);
          }
          trailCtx.strokeStyle = `rgba(${rgb}, ${sw.life * 0.85})`;
          trailCtx.lineWidth = 1.3;
          trailCtx.stroke();
        });
      }
    }

    // Render Multi-Layer Hero Chakra Canvas
    if (chakraCtx && chakraCanvas && !prefersReducedMotion) {
      chakraCtx.clearRect(0, 0, chakraCanvas.width, chakraCanvas.height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > chakraCanvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > chakraCanvas.height) n.vy *= -1;

        chakraCtx.fillStyle = `rgba(${rgb}, 0.45)`;
        chakraCtx.beginPath();
        chakraCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        chakraCtx.fill();

        const distMouse = Math.hypot(n.x - mouseX, n.y - (mouseY + window.scrollY));
        if (distMouse < 165) {
          chakraCtx.strokeStyle = `rgba(${rgb}, ${(1 - distMouse / 165) * 0.35})`;
          chakraCtx.lineWidth = 1;
          chakraCtx.beginPath();
          chakraCtx.moveTo(n.x, n.y);
          chakraCtx.lineTo(mouseX, mouseY + window.scrollY);
          chakraCtx.stroke();
        }
      }

      petals.forEach(pt => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.rot += pt.vRot;
        if (pt.x > chakraCanvas.width + 20) pt.x = -10;
        if (pt.y > chakraCanvas.height + 20) {
          pt.y = -10;
          pt.x = Math.random() * chakraCanvas.width;
        }

        chakraCtx.save();
        chakraCtx.translate(pt.x, pt.y);
        chakraCtx.rotate(pt.rot);
        chakraCtx.fillStyle = isSharingan ? 'rgba(239, 68, 68, 0.28)' : 'rgba(52, 211, 153, 0.28)';
        chakraCtx.beginPath();
        chakraCtx.ellipse(0, 0, pt.size, pt.size * 0.48, 0, 0, Math.PI * 2);
        chakraCtx.fill();
        chakraCtx.restore();
      });

      if (Math.random() < 0.04) spawnHeroBolt();
      for (let i = heroBolts.length - 1; i >= 0; i--) {
        const b = heroBolts[i];
        chakraCtx.beginPath();
        chakraCtx.moveTo(b.startX, b.startY);
        b.segments.forEach(s => chakraCtx.lineTo(s.x, s.y));
        chakraCtx.strokeStyle = `rgba(${rgb}, ${b.life * 0.5})`;
        chakraCtx.lineWidth = 1.4;
        chakraCtx.stroke();
        b.life -= b.decay;
        if (b.life <= 0) heroBolts.splice(i, 1);
      }
    }

    // Full-Screen Chidori / Kamui Surge Storm (1.2s when triggered)
    if (surgeCtx && surgeCanvas) {
      surgeCtx.clearRect(0, 0, surgeCanvas.width, surgeCanvas.height);
      if (now < surgeActiveUntil && !prefersReducedMotion) {
        const remaining = (surgeActiveUntil - now) / 1200;
        if (isSharingan) {
          const cx = surgeCanvas.width / 2;
          const cy = surgeCanvas.height / 2;
          for (let r = 0; r < 6; r++) {
            surgeCtx.save();
            surgeCtx.translate(cx, cy);
            surgeCtx.rotate(now * 0.008 + r * 0.9);
            surgeCtx.strokeStyle = `rgba(239, 68, 68, ${remaining * 0.55})`;
            surgeCtx.lineWidth = 2.5;
            surgeCtx.beginPath();
            surgeCtx.arc(0, 0, 60 + r * 65 * remaining, 0, Math.PI * 1.4);
            surgeCtx.stroke();
            surgeCtx.restore();
          }
        } else {
          for (let b = 0; b < 5; b++) {
            let lx = Math.random() * surgeCanvas.width;
            let ly = 0;
            surgeCtx.beginPath();
            surgeCtx.moveTo(lx, ly);
            for (let s = 0; s < 10; s++) {
              lx += (Math.random() - 0.5) * 110;
              ly += surgeCanvas.height / 9;
              surgeCtx.lineTo(lx, ly);
            }
            surgeCtx.strokeStyle = `rgba(56, 189, 248, ${remaining * 0.78})`;
            surgeCtx.lineWidth = 2.2;
            surgeCtx.shadowBlur = 16;
            surgeCtx.shadowColor = '#38BDF8';
            surgeCtx.stroke();
            surgeCtx.shadowBlur = 0;
          }
        }
      }
    }

    requestAnimationFrame(masterAnimationLoop);
  }

  requestAnimationFrame(masterAnimationLoop);
}
