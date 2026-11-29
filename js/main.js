
/* ==========================================================================
   js/main.js
   Core Application Controller: Toast UI, Sharingan Mode, ANBU Terminal,
   JSE 1 Sandbox, Track Filters, Security Lens & Initialization
   ========================================================================== */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// 1. Toast Notification System
let toastTimeoutId = null;
function showToast(title, message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  const titleEl = document.getElementById('toast-title');
  const msgEl = document.getElementById('toast-message');
  if (titleEl) titleEl.textContent = title || 'Notification';
  if (msgEl) msgEl.textContent = message || '';

  toastEl.classList.remove('hidden');
  toastEl.classList.add('flex');

  if (toastTimeoutId) clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    hideToast();
  }, 3400);
}

function hideToast() {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.classList.add('hidden');
  toastEl.classList.remove('flex');
}

function copyTextToClipboard(text, titleLabel) {
  if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playExecuteChime(false);
  try {
    const tempArea = document.createElement('textarea');
    tempArea.value = text;
    tempArea.style.position = 'fixed';
    tempArea.style.left = '-9999px';
    document.body.appendChild(tempArea);
    tempArea.select();
    document.execCommand('copy');
    document.body.removeChild(tempArea);
    showToast(titleLabel || 'Copied', text);
  } catch (err) {
    showToast('Ready to Copy', text);
  }
}

// 2. Navigation & Sharingan Mode Switcher
function toggleMobileMenu() {
  if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playSealClick();
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}

// Chidori Voice Recording
// Required file: assets/chidori-voice.mp3

let chidoriVoiceAudio = null;

function playChidoriVoice() {
  if (!chidoriVoiceAudio) {
    chidoriVoiceAudio = new Audio('assets/chidori-voice.mp3');
    chidoriVoiceAudio.preload = 'auto';
  }

  // Restart recording every time Chidori Mode is selected
  chidoriVoiceAudio.pause();
  chidoriVoiceAudio.currentTime = 0;

  const playPromise = chidoriVoiceAudio.play();

  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch((error) => {
      console.error('Could not play Chidori voice:', error);
      showToast(
        'Chidori Voice Unavailable',
        'Check that assets/chidori-voice.mp3 exists in your GitHub repository.'
      );
    });
  }
}

function toggleSharinganMode(forceMode) {
  const htmlEl = document.documentElement;
  const currentMode = htmlEl.getAttribute('data-shinobi-mode') || 'chidori';
  const nextMode = forceMode || (currentMode === 'chidori' ? 'sharingan' : 'chidori');
  htmlEl.setAttribute('data-shinobi-mode', nextMode);

  if (nextMode === 'sharingan') {
    // Stop Chidori voice when switching to Sharingan
    if (chidoriVoiceAudio) {
      chidoriVoiceAudio.pause();
      chidoriVoiceAudio.currentTime = 0;
    }

    if (typeof ShinobiAudio !== 'undefined') {
      ShinobiAudio.playSharinganToggle(true);
    }
  } else {
    // Play your recorded voice instead of synthetic Chidori sound
    playChidoriVoice();
  }

  const labelEl = document.getElementById('sharingan-mode-label');

  if (nextMode === 'sharingan') {
    if (labelEl) labelEl.textContent = 'Sharingan Active';
    showToast('Mangekyō Sharingan Activated', 'Visual acuity & Red Team crimson telemetry engaged.');
  } else {
    if (labelEl) labelEl.textContent = 'Chidori Mode';
    showToast('Chidori Lightning Mode', 'Electric cyan code architecture telemetry engaged.');
  }
}

// 3. Portfolio View Focus Switcher
function setPortfolioView(mode) {
  if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playSealClick();
  const mainSections = document.querySelectorAll('.portfolio-main-section');
  const btnFull = document.getElementById('view-btn-full');
  const btnIntro = document.getElementById('view-btn-intro');

  if (mode === 'intro') {
    mainSections.forEach(sec => sec.classList.add('hidden'));
    if (btnIntro) {
      btnIntro.classList.add('bg-[#1E3A2F]', 'text-emerald-300', 'border', 'border-[#2D5A47]');
      btnIntro.classList.remove('text-slate-400');
    }
    if (btnFull) {
      btnFull.classList.remove('bg-[#1E3A2F]', 'text-emerald-300', 'border', 'border-[#2D5A47]');
      btnFull.classList.add('text-slate-400');
    }
  } else {
    mainSections.forEach(sec => sec.classList.remove('hidden'));
    if (btnFull) {
      btnFull.classList.add('bg-[#1E3A2F]', 'text-emerald-300', 'border', 'border-[#2D5A47]');
      btnFull.classList.remove('text-slate-400');
    }
    if (btnIntro) {
      btnIntro.classList.remove('bg-[#1E3A2F]', 'text-emerald-300', 'border', 'border-[#2D5A47]');
      btnIntro.classList.add('text-slate-400');
    }
  }
}

// 4. Interactive ANBU Shinobi Terminal
const terminalJutsuMap = {
  'whoami': '<span class="text-white font-semibold">sawant_shivam_mahendra</span> — Copy Ninja | Full-Stack JS &amp; Ethical Hacker (MIT AOE, Pune)',
  'ls jutsu/': '<span class="text-sky-400">lightning-js/</span> (JSE 1 &amp; 2) &nbsp; <span class="text-rose-400">anbu-pentest/</span> (10 Ethical Hacker modules) &nbsp; <span class="text-emerald-400">applied-ai/</span> (4 AI/Data certs)',
  'sharingan --scan': '<span class="text-rose-400 font-bold">[SHARINGAN SCAN]</span> 20/20 modules verified • 0 unpatched criticals • 6 official scrolls authenticated.',
  'chidori': '<span class="text-sky-400 font-bold">[CHIDORI // 1,000 BIRDS]</span> High-voltage lightning chakra surge unleashed across perimeter!',
  'certs --count': '<span class="text-amber-300 font-semibold">6 verified scrolls, 20 curriculum modules mastered</span> (Cisco, JS Institute, MIT AOE, EY &amp; Microsoft)',
  'cat mission.txt': '<span class="text-emerald-300">"Build it. Break it. Defend it. — Applying JS, Ethical Hacking &amp; AI to real-world systems."</span>',
  'help': '<span class="text-slate-300">Commands: <span class="text-sky-300">whoami</span>, <span class="text-sky-300">ls jutsu/</span>, <span class="text-rose-300">sharingan --scan</span>, <span class="text-sky-300">chidori</span>, <span class="text-amber-300">certs --count</span>, <span class="text-emerald-300">cat mission.txt</span>, <span class="text-slate-400">clear</span></span>'
};

function runTerminalCmd(rawCmd) {
  const cmd = String(rawCmd || '').trim();
  if (!cmd) return;

  const log = document.getElementById('terminal-dynamic-log');
  const body = document.getElementById('terminal-body');

  if (cmd.toLowerCase() === 'clear') {
    if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playSealClick();
    if (log) log.innerHTML = '';
    return;
  }

  if (cmd.toLowerCase() === 'sharingan --scan') {
    toggleSharinganMode('sharingan');
  } else if (cmd.toLowerCase() === 'chidori') {
    if (typeof triggerChidoriSurge === 'function') triggerChidoriSurge();
  } else {
    if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playExecuteChime(!terminalJutsuMap[cmd]);
  }

  const outputHtml = terminalJutsuMap[cmd] ||
    `<span class="text-rose-400">zsh: command not found: ${escapeHtml(cmd)}. Type <span class="underline">help</span> for available jutsu.</span>`;

  if (log) {
    const entry = document.createElement('div');
    entry.className = 'space-y-1 pt-1 border-t border-slate-800/70';
    entry.innerHTML = `
      <p><span class="text-emerald-400">anbu@konoha:~$</span> <span class="text-white">${escapeHtml(cmd)}</span></p>
      <p class="pl-2">${outputHtml}</p>
    `;
    log.appendChild(entry);
  }

  if (body) body.scrollTop = body.scrollHeight;
}

// 5. Jutsu Track Filter Tabs
function filterTrackView(selectedTrack) {
  if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playSealClick();
  const panels = document.querySelectorAll('.track-panel');
  const buttons = document.querySelectorAll('.track-tab-btn');

  panels.forEach(panel => {
    if (selectedTrack === 'all' || panel.dataset.track === selectedTrack) {
      panel.classList.remove('hidden');
    } else {
      panel.classList.add('hidden');
    }
  });

  buttons.forEach(btn => {
    const btnTrack = btn.dataset.trackTab || btn.dataset.track;
    if (btnTrack === selectedTrack) {
      btn.classList.add('bg-[#1E3A2F]', 'text-emerald-300', 'border', 'border-[#2D5A47]');
      btn.classList.remove('text-slate-400', 'hover:text-white');
    } else {
      btn.classList.remove('bg-[#1E3A2F]', 'text-emerald-300', 'border', 'border-[#2D5A47]');
      btn.classList.add('text-slate-400', 'hover:text-white');
    }
  });
}

// 6. JSE 1 Live Runtime Sandbox (parseQuota)
function parseQuota(rawInput) {
  const trimmed = String(rawInput).trim();
  if (trimmed === '') throw new TypeError('Empty input');
  const limit = Number(trimmed);
  if (Number.isNaN(limit)) throw new TypeError('Invalid number');
  return limit * 2;
}

function executeParseQuota(rawVal) {
  const inputField = document.getElementById('quota-custom-input');
  const outputBox = document.getElementById('quota-output');
  if (inputField) inputField.value = rawVal;
  if (!outputBox) return;

  try {
    const result = parseQuota(rawVal);
    if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playExecuteChime(false);
    outputBox.innerHTML = `
      <span class="text-slate-400">// parseQuota("${escapeHtml(String(rawVal))}")</span>
      <span class="text-emerald-400 font-bold">⚡ → ${result} (${typeof result})</span>
    `;
  } catch (err) {
    if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playExecuteChime(true);
    outputBox.innerHTML = `
      <span class="text-slate-400">// parseQuota("${escapeHtml(String(rawVal))}")</span>
      <span class="text-rose-400 font-bold">✕ ${err.name}: "${err.message}"</span>
    `;
  }
}

// 7. Red Team / Blue Team Security Lens Switcher
function setSecurityLens(lens) {
  if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playSealClick();
  const redNotes = document.querySelectorAll('.red-team-note');
  const blueNotes = document.querySelectorAll('.blue-team-note');
  const buttons = document.querySelectorAll('.sec-lens-btn');

  redNotes.forEach(el => {
    if (lens === 'blue') el.classList.add('hidden');
    else el.classList.remove('hidden');
  });

  blueNotes.forEach(el => {
    if (lens === 'red') el.classList.add('hidden');
    else el.classList.remove('hidden');
  });

  buttons.forEach(btn => {
    if (btn.dataset.lens === lens) {
      btn.classList.add('bg-[#1E3A2F]', 'text-emerald-300', 'border', 'border-[#2D5A47]');
      btn.classList.remove('text-slate-400', 'hover:text-white');
    } else {
      btn.classList.remove('bg-[#1E3A2F]', 'text-emerald-300', 'border', 'border-[#2D5A47]');
      btn.classList.add('text-slate-400', 'hover:text-white');
    }
  });
}

// 8. Global Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && typeof closeCertModal === 'function') {
    closeCertModal();
  }
  const tag = (document.activeElement && document.activeElement.tagName) || '';
  if ((e.key === 'k' || e.key === 'K') && tag !== 'INPUT' && tag !== 'TEXTAREA') {
    if (typeof triggerChidoriSurge === 'function') triggerChidoriSurge();
  }
});

// 9. Bootstrap on Window Load
window.addEventListener('load', () => {
  // Dismiss Konoha Boot Overlay
  setTimeout(() => {
    const bootEl = document.getElementById('shinobi-boot-overlay');
    if (bootEl) bootEl.classList.add('boot-complete');
  }, 880);

  // Render Dynamic Certificates Grid from certificates/certificates.js
  if (typeof renderCertificatesGrid === 'function') {
    renderCertificatesGrid();
  }

  // Initialize Animations, Cursor & Canvas Effects from js/animations.js
  if (typeof initShinobiAnimations === 'function') {
    initShinobiAnimations();
  }

  // Terminal & Sandbox Input Listeners
  const termInput = document.getElementById('terminal-input');
  const termBody = document.getElementById('terminal-body');
  const quotaInput = document.getElementById('quota-custom-input');

  if (termInput) {
    termInput.addEventListener('keydown', (e) => {
      if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playKeyClick();
      if (e.key === 'Enter') {
        e.preventDefault();
        runTerminalCmd(termInput.value);
        termInput.value = '';
      }
    });
  }
  if (termBody && termInput) {
    termBody.addEventListener('click', () => termInput.focus());
  }
  if (quotaInput) {
    quotaInput.addEventListener('keydown', (e) => {
      if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playKeyClick();
      if (e.key === 'Enter') {
        e.preventDefault();
        executeParseQuota(quotaInput.value);
      }
    });
  }

  // Scroll Progress Chakra Bar
  const scrollBar = document.getElementById('scroll-chakra-bar');
  window.addEventListener('scroll', () => {
    if (!scrollBar) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    scrollBar.style.width = pct + '%';
  }, { passive: true });

  // Global Hover Sound Delegation
  document.addEventListener('pointerover', (e) => {
    const interactive = e.target.closest('button, a, .cert-card, .module-card, .pillar-card, input');
    if (interactive && !interactive.contains(e.relatedTarget)) {
      if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playKunaiHover();
    }
  });
});
