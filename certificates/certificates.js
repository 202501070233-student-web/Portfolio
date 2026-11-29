/* ==========================================================================
   certificates/certificates.js
   Verified Credentials Data Store, Dynamic Card Renderer, Search/Filter & Modal
   ========================================================================== */

const CERTIFICATES_DATA = [
  {
    id: 0,
    category: 'js',
    org: 'cisco',
    searchKeywords: 'javascript essentials 1 cisco networking academy js institute lynn bloomer 27 jun 2026 94d16285-c03a-4c66-b9de-bb4731fd6d19',
    title: 'JavaScript Essentials 1',
    issuer: 'Cisco Networking Academy × JS Institute',
    date: '27 Jun 2026',
    certId: '94d16285-c03a-4c66-b9de-bb4731fd6d19',
    hoverBorder: 'hover:border-sky-400/70',
    replicaHtml: `
      <div class="cert-guilloche-bg text-slate-900 rounded-2xl border-4 border-slate-200 p-5 sm:p-7 shadow-inner cursor-pointer relative overflow-hidden">
        <div class="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div class="flex items-center gap-3">
            <div class="text-left">
              <div class="flex items-center gap-1 text-[#049FD9] font-extrabold text-xs tracking-widest">
                <span>|</span><span>|</span><span class="text-sm">|</span><span>|</span><span>|</span>
              </div>
              <p class="font-extrabold text-[11px] text-slate-900 leading-tight">Cisco<br/>Networking<br/>Academy</p>
            </div>
            <div class="h-8 w-px bg-slate-300"></div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-1 rounded bg-amber-400 text-slate-950 font-black text-xs">JS</span>
              <div>
                <p class="font-extrabold text-xs text-slate-900 tracking-tight leading-none">INSTITUTE</p>
                <p class="text-[8px] text-slate-500 mt-0.5">Open Education &amp; Development Group</p>
              </div>
            </div>
          </div>
          <span class="font-mono text-[10px] font-bold px-2 py-1 rounded bg-sky-50 text-sky-700 border border-sky-200">JSE 1</span>
        </div>

        <div class="text-center py-6 space-y-2.5">
          <p class="text-xs text-slate-600">This certificate is awarded to</p>
          <h3 class="text-lg sm:text-2xl font-extrabold tracking-wide text-[#0B4F9F] uppercase">SAWANT SHIVAM MAHENDRA</h3>
          <p class="text-xs text-slate-600">for successfully completing</p>
          <p class="text-base sm:text-xl font-extrabold text-[#0B4F9F]">JavaScript Essentials 1</p>
          <p class="text-[11px] text-slate-600 leading-relaxed">
            offered by Networking Academy<br/>through the Cisco Networking Academy program.
          </p>
        </div>

        <div class="border-t border-slate-200 pt-3 flex items-end justify-between text-[11px]">
          <div>
            <p class="font-display italic text-base text-slate-800 leading-none mb-1">Lynn Bloomer</p>
            <p class="font-bold text-slate-800">Lynn Bloomer</p>
            <p class="text-[10px] text-slate-500">Director, Cisco Networking Academy</p>
          </div>
          <div class="text-right">
            <p class="font-bold text-slate-900">27 Jun 2026</p>
            <p class="text-[10px] text-slate-500">Completion Date</p>
          </div>
        </div>

        <p class="text-center font-mono text-[9px] text-slate-500 mt-3 pt-2 border-t border-slate-100">
          Cert ID: 94d16285-c03a-4c66-b9de-bb4731fd6d19
        </p>
      </div>
    `,
    footerHtml: `
      <button type="button" data-cursor-label="COPY" onclick="copyTextToClipboard('94d16285-c03a-4c66-b9de-bb4731fd6d19', 'JSE 1 Cert ID Copied')" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B0F17] hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300 transition cursor-pointer">
        <i class="fa-regular fa-copy text-sky-400"></i>
        <span>Copy ID</span>
      </button>
      <button type="button" data-cursor-label="INSPECT" onclick="openCertModal(0)" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-xs font-mono font-bold text-sky-300 transition cursor-pointer">
        <i class="fa-solid fa-expand"></i>
        <span>Inspect Scroll</span>
      </button>
    `
  },
  {
    id: 1,
    category: 'js',
    org: 'cisco',
    searchKeywords: 'javascript essentials 2 cisco networking academy js institute lynn bloomer 27 jun 2026 b62966c3-8b78-4419-b0bf-8cae92281e70',
    title: 'JavaScript Essentials 2',
    issuer: 'Cisco Networking Academy × JS Institute',
    date: '27 Jun 2026',
    certId: 'b62966c3-8b78-4419-b0bf-8cae92281e70',
    hoverBorder: 'hover:border-sky-400/70',
    replicaHtml: `
      <div class="cert-guilloche-bg text-slate-900 rounded-2xl border-4 border-slate-200 p-5 sm:p-7 shadow-inner cursor-pointer relative overflow-hidden">
        <div class="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div class="flex items-center gap-3">
            <div class="text-left">
              <div class="flex items-center gap-1 text-[#049FD9] font-extrabold text-xs tracking-widest">
                <span>|</span><span>|</span><span class="text-sm">|</span><span>|</span><span>|</span>
              </div>
              <p class="font-extrabold text-[11px] text-slate-900 leading-tight">Cisco<br/>Networking<br/>Academy</p>
            </div>
            <div class="h-8 w-px bg-slate-300"></div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-1 rounded bg-amber-400 text-slate-950 font-black text-xs">JS</span>
              <div>
                <p class="font-extrabold text-xs text-slate-900 tracking-tight leading-none">INSTITUTE</p>
                <p class="text-[8px] text-slate-500 mt-0.5">Open Education &amp; Development Group</p>
              </div>
            </div>
          </div>
          <span class="font-mono text-[10px] font-bold px-2 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">JSE 2</span>
        </div>

        <div class="text-center py-6 space-y-2.5">
          <p class="text-xs text-slate-600">This certificate is awarded to</p>
          <h3 class="text-lg sm:text-2xl font-extrabold tracking-wide text-[#0B4F9F] uppercase">SAWANT SHIVAM MAHENDRA</h3>
          <p class="text-xs text-slate-600">for successfully completing</p>
          <p class="text-base sm:text-xl font-extrabold text-[#0B4F9F]">JavaScript Essentials 2</p>
          <p class="text-[11px] text-slate-600 leading-relaxed">
            offered by Networking Academy<br/>through the Cisco Networking Academy program.
          </p>
        </div>

        <div class="border-t border-slate-200 pt-3 flex items-end justify-between text-[11px]">
          <div>
            <p class="font-display italic text-base text-slate-800 leading-none mb-1">Lynn Bloomer</p>
            <p class="font-bold text-slate-800">Lynn Bloomer</p>
            <p class="text-[10px] text-slate-500">Director, Cisco Networking Academy</p>
          </div>
          <div class="text-right">
            <p class="font-bold text-slate-900">27 Jun 2026</p>
            <p class="text-[10px] text-slate-500">Completion Date</p>
          </div>
        </div>

        <p class="text-center font-mono text-[9px] text-slate-500 mt-3 pt-2 border-t border-slate-100">
          Cert ID: b62966c3-8b78-4419-b0bf-8cae92281e70
        </p>
      </div>
    `,
    footerHtml: `
      <button type="button" data-cursor-label="COPY" onclick="copyTextToClipboard('b62966c3-8b78-4419-b0bf-8cae92281e70', 'JSE 2 Cert ID Copied')" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B0F17] hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300 transition cursor-pointer">
        <i class="fa-regular fa-copy text-emerald-400"></i>
        <span>Copy ID</span>
      </button>
      <button type="button" data-cursor-label="INSPECT" onclick="openCertModal(1)" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-xs font-mono font-bold text-emerald-300 transition cursor-pointer">
        <i class="fa-solid fa-expand"></i>
        <span>Inspect Scroll</span>
      </button>
    `
  },
  {
    id: 2,
    category: 'ai',
    org: 'cisco',
    searchKeywords: 'introduction to modern ai cisco networking academy lynn bloomer jun 10 2026 llm machine learning multimodal',
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    date: '10 Jun 2026',
    certId: 'Cisco Verified Student Credential',
    hoverBorder: 'hover:border-emerald-400/70',
    replicaHtml: `
      <div class="cert-guilloche-bg text-slate-900 rounded-2xl border-4 border-slate-200 p-5 sm:p-6 shadow-inner cursor-pointer relative overflow-hidden">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="text-[#049FD9] font-black text-xs tracking-widest">||l|l||</span>
            <div>
              <p class="text-[10px] text-slate-500 leading-none">Networking</p>
              <p class="font-extrabold text-sm text-slate-900 leading-tight">CISCO Academy</p>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded bg-emerald-600 text-white font-mono text-[10px] font-bold">VERIFIED</span>
        </div>

        <div class="mt-3 space-y-1.5">
          <h3 class="text-base sm:text-lg font-extrabold text-[#0F172A]">Certificate of Course Completion</h3>
          <p class="text-sm sm:text-base font-extrabold text-[#0284C7] tracking-wide">SAWANT SHIVAM MAHENDRA</p>
          <p class="text-[11px] text-slate-600">
            has successfully achieved student level credential for completing the <strong class="text-slate-900">Introduction to Modern AI</strong> course.
          </p>
        </div>

        <div class="mt-2.5 bg-slate-50/90 border border-slate-200/90 rounded-xl p-2.5">
          <p class="text-[10px] font-bold text-slate-700 mb-1">The student was able to proficiently:</p>
          <ul class="text-[9.5px] text-slate-600 space-y-0.5 list-disc pl-3.5 leading-snug">
            <li>Explain basic concepts in AI and Machine Learning.</li>
            <li>Use photo apps to classify objects, blur backgrounds, and explain object detection &amp; image segmentation.</li>
            <li>Use machine translation and explain nuances &amp; limitations of AI translation.</li>
            <li>Explain fundamentals of Large Language Models (LLMs) and prompt engineering.</li>
            <li>Demonstrate LLM chatbot workflows: idea generation, summarization, rewording, and grading.</li>
            <li>Utilize two-way chatbot dialogue &amp; multi-chatbot collaboration to achieve goals.</li>
            <li>Use LLMs with web tools (search, scraping) and multimodal image + text prompting.</li>
          </ul>
        </div>

        <div class="mt-3 pt-2.5 border-t border-slate-200 flex items-end justify-between text-[10px]">
          <div class="flex items-center gap-2">
            <span class="px-2 py-1 rounded bg-emerald-600 text-white font-bold text-[9px]">Cisco Verified</span>
            <span class="text-slate-500 font-mono">Issued on: <strong class="text-slate-800">Jun 10, 2026</strong></span>
          </div>
          <div class="text-right">
            <p class="font-display italic text-sm text-slate-800 leading-none">Lynn Bloomer</p>
            <p class="text-[9px] text-slate-500">Director, Cisco Networking Academy</p>
          </div>
        </div>
      </div>
    `,
    footerHtml: `
      <span class="font-mono text-xs text-slate-400">Issued: Jun 10, 2026</span>
      <button type="button" data-cursor-label="INSPECT" onclick="openCertModal(2)" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-xs font-mono font-bold text-emerald-300 transition cursor-pointer">
        <i class="fa-solid fa-expand"></i>
        <span>Inspect Scroll</span>
      </button>
    `
  },
  {
    id: 3,
    category: 'ai',
    org: 'mit',
    searchKeywords: 'data analytics essentials cisco networking academy mit academy of engineering alandi pune anuradha pawar 09 jun 2026 a0a88ac8-6d33-40af-a71d-f3f1502b8c90',
    title: 'Data Analytics Essentials',
    issuer: 'MIT Academy of Engineering, Alandi Pune (Cisco NetAcad)',
    date: '09 Jun 2026',
    certId: 'a0a88ac8-6d33-40af-a71d-f3f1502b8c90',
    hoverBorder: 'hover:border-sky-400/70',
    replicaHtml: `
      <div class="cert-guilloche-bg text-slate-900 rounded-2xl border-4 border-slate-200 p-5 sm:p-7 shadow-inner cursor-pointer relative overflow-hidden">
        <div class="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <p class="font-extrabold text-[11px] text-slate-900 leading-tight">Cisco<br/>Networking<br/>Academy</p>
          </div>
          <div class="flex items-center gap-2 text-right">
            <span class="font-black text-base tracking-tight text-[#0F172A]">MIT</span>
            <div class="h-6 w-px bg-slate-300"></div>
            <p class="text-[10px] font-bold text-slate-800 leading-tight text-left">Academy of<br/>Engineering</p>
          </div>
        </div>

        <div class="text-center py-6 space-y-2.5">
          <p class="text-xs text-slate-600">This certificate is awarded to</p>
          <h3 class="text-lg sm:text-2xl font-extrabold tracking-wide text-[#0B4F9F] uppercase">SAWANT SHIVAM MAHENDRA</h3>
          <p class="text-xs text-slate-600">for successfully completing</p>
          <p class="text-base sm:text-xl font-extrabold text-[#0B4F9F]">Data Analytics Essentials</p>
          <p class="text-[11px] text-slate-600 leading-relaxed">
            offered by <strong class="text-slate-800">MIT Academy of Engineering, alandi Pune</strong><br/>through the Cisco Networking Academy program.
          </p>
        </div>

        <div class="border-t border-slate-200 pt-3 flex items-end justify-between text-[11px]">
          <div>
            <p class="font-display italic text-base text-slate-800 leading-none mb-1">Anuradha Pawar</p>
            <p class="font-bold text-slate-800">Anuradha Pawar</p>
            <p class="text-[10px] text-slate-500">Instructor • MIT AOE, alandi Pune</p>
          </div>
          <div class="text-right">
            <p class="font-bold text-slate-900">09 Jun 2026</p>
            <p class="text-[10px] text-slate-500">Completion Date</p>
          </div>
        </div>

        <p class="text-center font-mono text-[9px] text-slate-500 mt-3 pt-2 border-t border-slate-100">
          Cert ID: a0a88ac8-6d33-40af-a71d-f3f1502b8c90
        </p>
      </div>
    `,
    footerHtml: `
      <button type="button" data-cursor-label="COPY" onclick="copyTextToClipboard('a0a88ac8-6d33-40af-a71d-f3f1502b8c90', 'Data Analytics Cert ID Copied')" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B0F17] hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300 transition cursor-pointer">
        <i class="fa-regular fa-copy text-sky-400"></i>
        <span>Copy ID</span>
      </button>
      <button type="button" data-cursor-label="INSPECT" onclick="openCertModal(3)" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-xs font-mono font-bold text-sky-300 transition cursor-pointer">
        <i class="fa-solid fa-expand"></i>
        <span>Inspect Scroll</span>
      </button>
    `
  },
  {
    id: 4,
    category: 'ai',
    org: 'mit',
    searchKeywords: 'apply ai analyze customer reviews cisco networking academy mit academy of engineering alandi pune anuradha pawar 09 jun 2026 f6e8cb02-4790-48e3-885f-a6a9aa61be65',
    title: 'Apply AI: Analyze Customer Reviews',
    issuer: 'MIT Academy of Engineering, Alandi Pune (Cisco NetAcad)',
    date: '09 Jun 2026',
    certId: 'f6e8cb02-4790-48e3-885f-a6a9aa61be65',
    hoverBorder: 'hover:border-sky-400/70',
    replicaHtml: `
      <div class="cert-guilloche-bg text-slate-900 rounded-2xl border-4 border-slate-200 p-5 sm:p-7 shadow-inner cursor-pointer relative overflow-hidden">
        <div class="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <p class="font-extrabold text-[11px] text-slate-900 leading-tight">Cisco<br/>Networking<br/>Academy</p>
          </div>
          <div class="flex items-center gap-2 text-right">
            <span class="font-black text-base tracking-tight text-[#0F172A]">MIT</span>
            <div class="h-6 w-px bg-slate-300"></div>
            <p class="text-[10px] font-bold text-slate-800 leading-tight text-left">Academy of<br/>Engineering</p>
          </div>
        </div>

        <div class="text-center py-6 space-y-2.5">
          <p class="text-xs text-slate-600">This certificate is awarded to</p>
          <h3 class="text-lg sm:text-2xl font-extrabold tracking-wide text-[#0B4F9F] uppercase">SAWANT SHIVAM MAHENDRA</h3>
          <p class="text-xs text-slate-600">for successfully completing</p>
          <p class="text-base sm:text-xl font-extrabold text-[#0B4F9F]">Apply AI: Analyze Customer Reviews</p>
          <p class="text-[11px] text-slate-600 leading-relaxed">
            offered by <strong class="text-slate-800">MIT Academy of Engineering, alandi Pune</strong><br/>through the Cisco Networking Academy program.
          </p>
        </div>

        <div class="border-t border-slate-200 pt-3 flex items-end justify-between text-[11px]">
          <div>
            <p class="font-display italic text-base text-slate-800 leading-none mb-1">Anuradha Pawar</p>
            <p class="font-bold text-slate-800">Anuradha Pawar</p>
            <p class="text-[10px] text-slate-500">Instructor • MIT AOE, alandi Pune</p>
          </div>
          <div class="text-right">
            <p class="font-bold text-slate-900">09 Jun 2026</p>
            <p class="text-[10px] text-slate-500">Completion Date</p>
          </div>
        </div>

        <p class="text-center font-mono text-[9px] text-slate-500 mt-3 pt-2 border-t border-slate-100">
          Cert ID: f6e8cb02-4790-48e3-885f-a6a9aa61be65
        </p>
      </div>
    `,
    footerHtml: `
      <button type="button" data-cursor-label="COPY" onclick="copyTextToClipboard('f6e8cb02-4790-48e3-885f-a6a9aa61be65', 'Apply AI Cert ID Copied')" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B0F17] hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300 transition cursor-pointer">
        <i class="fa-regular fa-copy text-sky-400"></i>
        <span>Copy ID</span>
      </button>
      <button type="button" data-cursor-label="INSPECT" onclick="openCertModal(4)" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-xs font-mono font-bold text-sky-300 transition cursor-pointer">
        <i class="fa-solid fa-expand"></i>
        <span>Inspect Scroll</span>
      </button>
    `
  },
  {
    id: 5,
    category: 'ai',
    org: 'ey-ms',
    searchKeywords: 'ai skills passport ey microsoft building a better working world sustainability business entrepreneurship technology',
    title: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    date: '2026 Verified Completion',
    certId: 'EY & Microsoft Joint Credential',
    hoverBorder: 'hover:border-amber-400/70',
    replicaHtml: `
      <div class="rounded-2xl bg-gradient-to-br from-[#061329] via-[#0B2347] to-[#061329] p-3.5 sm:p-5 shadow-inner cursor-pointer">
        <div class="bg-white text-slate-900 rounded-xl p-5 sm:p-6 border-b-8 border-slate-300">
          <div class="flex items-center gap-4 pb-4 border-b border-slate-100">
            <div>
              <div class="w-8 h-1.5 bg-amber-400 -skew-y-12 mb-0.5"></div>
              <p class="font-black text-xl tracking-tight text-slate-900 leading-none">EY</p>
              <p class="text-[8px] text-slate-600 leading-tight mt-0.5">Building a better<br/>working world</p>
            </div>
            <div class="h-8 w-px bg-slate-200"></div>
            <div class="flex items-center gap-2">
              <div class="grid grid-cols-2 gap-0.5 w-4 h-4">
                <span class="bg-[#F25022] block"></span>
                <span class="bg-[#7FBA00] block"></span>
                <span class="bg-[#00A4EF] block"></span>
                <span class="bg-[#FFB900] block"></span>
              </div>
              <span class="font-bold text-sm text-slate-700">Microsoft</span>
            </div>
          </div>

          <div class="text-center py-6 space-y-2">
            <h3 class="text-xl sm:text-2xl font-black tracking-tight text-slate-900 leading-none">CERTIFICATE</h3>
            <p class="text-sm sm:text-base font-medium tracking-widest text-slate-700">OF COMPLETION</p>
            <p class="text-xs text-slate-600 pt-1">This is to certify that</p>
            <p class="text-lg sm:text-2xl font-black text-slate-950 tracking-wide">SAWANT SHIVAM MAHENDRA</p>
            <p class="text-xs text-slate-600">has successfully completed the course</p>
            <p class="text-base sm:text-lg font-extrabold text-slate-900">AI Skills Passport</p>
            <p class="text-xs text-slate-700">offered by EY and Microsoft</p>
          </div>

          <p class="text-center text-[9.5px] text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
            Participant has completed both the general and employability sections and at least one of the employability sections covering Sustainability, Business &amp; Entrepreneurship, or Technology
          </p>
        </div>
      </div>
    `,
    footerHtml: `
      <span class="font-mono text-xs text-amber-300">EY × Microsoft Joint Credential</span>
      <button type="button" data-cursor-label="INSPECT" onclick="openCertModal(5)" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-xs font-mono font-bold text-amber-300 transition cursor-pointer">
        <i class="fa-solid fa-expand"></i>
        <span>Inspect Scroll</span>
      </button>
    `
  }
];

let activeCertCategory = 'all';

function renderCertificatesGrid() {
  const grid = document.getElementById('certificates-grid');
  if (!grid) return;

  grid.innerHTML = CERTIFICATES_DATA.map((cert, idx) => `
    <div
      data-cert-category="${cert.category}"
      data-cert-org="${cert.org}"
      data-cert-search="${cert.searchKeywords}"
      data-cursor-label="INSPECT"
      class="cert-card tilt-card reveal-item group rounded-3xl bg-[#161F30] border border-slate-700/80 ${cert.hoverBorder} p-4 sm:p-6 flex flex-col justify-between shadow-xl transition-all"
    >
      <div class="tilt-sheen"></div>
      <div id="cert-replica-${idx}" onclick="openCertModal(${idx})">
        ${cert.replicaHtml}
      </div>
      <div class="no-print mt-4 flex flex-wrap items-center justify-between gap-2">
        ${cert.footerHtml}
      </div>
    </div>
  `).join('');
}

function setCertCategory(category) {
  if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playSealClick();
  activeCertCategory = category;
  const buttons = document.querySelectorAll('.cert-filter-btn');

  buttons.forEach(btn => {
    if (btn.dataset.certFilter === category) {
      btn.classList.remove('text-slate-400', 'hover:text-white');
      btn.classList.add('bg-[#1E3A2F]', 'text-emerald-300', 'border', 'border-[#2D5A47]');
    } else {
      btn.classList.remove('bg-[#1E3A2F]', 'text-emerald-300', 'border', 'border-[#2D5A47]');
      btn.classList.add('text-slate-400', 'hover:text-white');
    }
  });

  applyCertFilters();
}

function applyCertFilters() {
  const searchInput = document.getElementById('cert-search-input');
  const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
  const cards = document.querySelectorAll('.cert-card');
  let visibleCount = 0;

  cards.forEach(card => {
    let matchesCat = false;
    if (activeCertCategory === 'all') {
      matchesCat = true;
    } else if (activeCertCategory === 'mit') {
      matchesCat = card.dataset.certOrg === 'mit';
    } else {
      matchesCat = card.dataset.certCategory === activeCertCategory;
    }
    const searchableText = (card.dataset.certSearch || '').toLowerCase();
    const matchesQuery = !query || searchableText.includes(query);

    if (matchesCat && matchesQuery) {
      card.classList.remove('hidden');
      visibleCount++;
    } else {
      card.classList.add('hidden');
    }
  });

  const emptyState = document.getElementById('cert-empty-state');
  if (emptyState) {
    if (visibleCount === 0) emptyState.classList.remove('hidden');
    else emptyState.classList.add('hidden');
  }
}

function openCertModal(index) {
  if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playScrollUnfurl(true);
  const entry = CERTIFICATES_DATA[index] || CERTIFICATES_DATA[0];
  const modal = document.getElementById('cert-modal');
  const modalBody = document.getElementById('modal-cert-body');
  const modalTitle = document.getElementById('modal-cert-title');
  const modalMeta = document.getElementById('modal-cert-meta');
  const modalCopyBtn = document.getElementById('modal-copy-id-btn');

  if (modalTitle) modalTitle.textContent = entry.title;
  if (modalMeta) modalMeta.textContent = `${entry.issuer} • ${entry.date} • ID: ${entry.certId}`;
  if (modalCopyBtn && typeof copyTextToClipboard === 'function') {
    modalCopyBtn.onclick = () => copyTextToClipboard(entry.certId, `${entry.title} Credential ID Copied`);
  }

  if (modalBody) {
    modalBody.innerHTML = entry.replicaHtml;
  }

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }
}

function closeCertModal() {
  const modal = document.getElementById('cert-modal');
  if (modal && !modal.classList.contains('hidden')) {
    if (typeof ShinobiAudio !== 'undefined') ShinobiAudio.playScrollUnfurl(false);
  }
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  document.body.style.overflow = '';
}
