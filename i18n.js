/* Covenant CachyOS — detecção de idioma + tradução PT/EN
 * O português é o conteúdo original das páginas; aqui ficam só as traduções para inglês.
 * Ordem de decisão: ?lang=pt|en  →  escolha salva  →  fuso horário do Brasil  →  idioma do navegador.
 */
(function () {
  'use strict';

  var EN = {
    cmp_title: "Balanced or Max?",
    cmp_shared: "Both include Covenant theming, the Calamares installer, Pamac and Secure Boot support. Choose the profile when building the ISO.",
    cmp_area: "Area",
    cmp_balanced: "Balanced",
    cmp_0_0: "CPU",
    cmp_0_2: "CachyOS power management",
    cmp_0_4: "Performance governor and EPP, Intel Turbo where available and C-state limits",
    cmp_1_0: "GPU",
    cmp_1_2: "Driver defaults",
    cmp_1_4: "High DPM on supported GPUs and NVIDIA persistence mode",
    cmp_2_0: "Kernel",
    cmp_2_2: "Preserves CPU mitigations",
    cmp_2_4: "<code>preempt=full</code> and <code>mitigations=off</code>. Less protection against CPU vulnerabilities.",
    cmp_3_0: "Memory",
    cmp_3_2: "Keeps existing ZRAM and swap",
    cmp_3_4: "Disables ZRAM, preserves disk swap and sets swappiness to 10",
    cmp_4_0: "Storage",
    cmp_4_2: "Keeps schedulers and mount options",
    cmp_4_4: "Uses none for NVMe, mq-deadline for SATA SSDs and bfq for HDDs. Tunes fstab.",
    cmp_5_0: "Network",
    cmp_5_2: "CachyOS defaults",
    cmp_5_4: "TCP BBR, fq_pie, TCP Fast Open and buffers up to 128 MiB",
    cmp_6_0: "Audio",
    cmp_6_2: "Default PipeWire settings",
    cmp_6_4: "48 kHz, 512-sample quantum and a range of 64 to 1024",
    cmp_7_0: "Compilation",
    cmp_7_2: "Keeps makepkg.conf",
    cmp_7_4: "Parallel builds and native tuning for C and Rust. Optional GCC LTO or Clang ThinLTO.",
    cmp_8_0: "MachCtrl",
    cmp_8_2: "Standard package when available",
    cmp_8_4: "Standard package or optional PGO and ThinLTO version selected at ISO build time",
    cmp_9_0: "Tools",
    cmp_9_2: "System checks with <code>covenant-check.sh</code>",
    cmp_9_4: "System checks, package auditing, benchmarks and selective compilation",
    cmp_10_0: "Diagnostics",
    cmp_10_2: "System log defaults",
    cmp_10_4: "Up to 256 MB of journal logs for one week. Core dumps disabled.",
    cmp_tools: "Max tools",
    cmp_tool0: "Check architecture, package source priority and the versions of Bash, Git, Fish, Gzip and SQLite.",
    cmp_tool1: "Measure CPU, memory, compression and compilation. Add <code>--disk \"$PWD\"</code> to include disk writes.",
    cmp_tool2: "Choose GCC with LTO or Clang with ThinLTO for one build without changing other projects.",
    cmp_pgo: "Optional MachCtrl PGO",
    cmp_explain: "The compiler uses a profile trained on actual MachCtrl dashboard readings. To include this version, first build the portable binary with Rust, LLVM and Node.js. BOLT is experimental and stays out of the ISO.",
    cmp_path: "Replace <code>DIRECTORY</code> with the path printed at the end of the build.",
    cmp_command: "bash build-iso.sh --performance-max --machctrl-pgo=DIRECTORY",

    walls: 'Wallpapers',
    release: 'Download dated Nov 22, 2026. Build a new ISO for the December profiles and features.',
    light0: "Profiles",
    light1: "Installation",
    light2: "Tuning",
    light3: "Build your own CachyOS ISO with the Covenant look. Keep the original settings or pick Max to prioritize performance.",
    light4: "Download ISO",
    light5: "Compare profiles",
    light6: "Build profiles",
    light7: "Choose your profile",
    light8: "To build your own ISO, run the profile command in the project folder.",
    light9: "Balanced",
    light10: "Default",
    light11: "Keeps CachyOS power management, CPU mitigations, ZRAM and storage settings.",
    light12: "Prioritizes CPU and GPU, tunes networking and disks, and disables ZRAM and CPU mitigations. Uses more power and reduces protection.",
    light13: "Installation guide",
    light14: "From ISO to first boot",
    light15: "Download the provided image or use the builder on a compatible Arch system. Add <code>-r</code> to your command to build in RAM.",
    light16: "Find your ISO in <code>cachyos-live-iso/out/desktop/</code>. Back up your files before flashing a USB drive and installing through Calamares with internet access.",
    light17: "On first boot, let the service finish setting up themes and packages before restarting or updating. Check its status below.",
    light18: "Inside the Max profile",
    light19: "Settings depend on drivers and hardware. Run <code>covenant-check.sh</code> to check your active configuration.",
    light20: "CPU / GPU",
    light21: "Kernel",
    light22: "Memory",
    light23: "Network",
    light24: "Storage and IRQ",
    light25: "Audio",
    light26: "Compilation",
    light27: "Performance governor and EPP even on laptops. Enables Intel Turbo where available, requests high DPM on supported GPUs and enables NVIDIA persistence.",
    light28: "Sets preempt=full, limits C-states and disables CPU mitigations with mitigations=off. This reduces protection against CPU vulnerabilities.",
    light29: "Disables ZRAM and sets swappiness to 10. Preserves disk swap, reserves Huge Pages based on RAM and sets transparent_hugepage=always.",
    light30: "Configures TCP BBR, fq_pie, TCP Fast Open and TCP buffers up to 128 MiB.",
    light31: "Selects none for NVMe, mq-deadline for SATA SSDs and bfq for HDDs. Tunes interrupt affinity and mount options for Btrfs, Ext4, F2FS and XFS.",
    light32: "Sets PipeWire to 48 kHz with a default quantum of 512 samples and a range of 64 to 1024.",
    light33: "Configures makepkg to use available processors and target the local CPU for C and Rust.",
    light34: "Both profiles",
    light35: "The Covenant look",
    light36: "Both profiles include GRUB and Plymouth themes, a Plasma splash screen and 20 wallpapers. First boot installs Pamac and, when bundled with the ISO, MachCtrl for monitoring sensors and fans.",
    light37: "Explore MachCtrl",

    // README updates — Covenant-CachyOs-Builder

    m_windows_download: `Download for Windows`,

    d_skip: `Skip to content`,

    d_watch: `Watch the presentation`,

    d_mach_tagline: `Every detail. Under your control.`,

    // ───── index.html ─────

    i020: `Copy`,

    // ───── machctrl.html ─────
    m001: `← Back to Home`,
    m002: `Available on Covenant CachyOS`,
    m004: `Hardware Monitor and Optimizer for Linux — native version built with Rust + Tauri v2 + React.<br> Modern dark/light look, with a Rust backend reading sensors straight from <code>/proc</code> and <code>/sys</code> (no sysinfo, no Electron, no heavy WebView — it uses the system's own WebKitGTK).`,
    m005: `Overview`,
    m006: `CPU/Memory/GPU cards with live charts, Top Processes (RAM) and Network`,
    m008: `Multi-socket (one card per physical CPU), core grid with activity + temperature`,
    m009: `Memory`,
    m010: `Usage + DIMM modules (via dmidecode)`,
    m011: `Disks`,
    m012: `All partitions with a usage bar`,
    m014: `RPM/PWM with a control slider and Auto mode`,
    m015: `Power`,
    m016: `Economy / Balanced / Performance profiles`,
    m017: `Cleanup`,
    m018: `System cleanup tasks`,
    m019: `Tuning`,
    m020: `System optimizations`,
    m021: `under construction`,
    m023: `Detailed View`,
    m024: `System Overview`,
    m025: `Central dashboard summarizing CPU, RAM, GPU, Network and Top Processes. It adapts to different setups, from laptops to Xeon workstations.`,
    m027: `Alternative Dashboard (Laptop)`,
    m028: `Overview detailing battery status, voltage and frequencies on setups focused on efficiency.`,
    m030: `Advanced CPU Monitoring`,
    m031: `Per-thread and per-core usage, temperature and frequency of the processor.`,
    m033: `Memory Management`,
    m034: `View of the installed modules, speed (MT/s), voltage and free motherboard slots.`,
    m035: `<i></i><i></i><i></i><span class="win-title">machctrl — memory</span>`,
    m036: `Storage Metrics (Disks)`,
    m037: `Real-time read and write rates, total capacity and filesystems (F2FS, BTRFS, NTFS3, etc.) of every mapped drive.`,
    m038: `<i></i><i></i><i></i><span class="win-title">machctrl — disks</span>`,
    m039: `Power Profiles`,
    m040: `Simplified switching between Performance, Balanced and Battery Saver modes, with cell health details.`,
    m041: `<i></i><i></i><i></i><span class="win-title">machctrl — power</span>`,
    m042: `Fan Control`,
    m043: `Precise RPM control with support for custom curves and Automatic, Manual and Maximum modes via PWM.`,
    m045: `System Cleanup`,
    m046: `Quick maintenance to remove orphaned packages, empty the Pacman cache, clear Journal logs and more in one click.`,
    m047: `<i></i><i></i><i></i><span class="win-title">machctrl — cleanup</span>`,
    m048: `Settings`,
    m049: `A few tweaks to get more out of your hardware, network, disks, services and memory.`,
    m050: `<i></i><i></i><i></i><span class="win-title">machctrl — settings</span>`,
    m052: `Built for Arch`
  };

  // Atributos (alt, aria-label, data-title), título e meta description — chave = texto em português
  var ATTR = {
    'Logo MachCtrl': 'MachCtrl logo',
    'Voltar ao topo': 'Back to top',
    'Logo Covenant': 'Covenant logo',
    'Imagem ampliada': 'Enlarged image',
    'Fechar': 'Close',
    'Anterior': 'Previous',
    'Próxima': 'Next',
    'Builder de ISO customizada do CachyOS com branding próprio e otimizações de performance com detecção automática de hardware.':
      'Custom CachyOS ISO builder with its own branding and performance optimizations, with automatic hardware detection.',
    'MachCtrl - Detalhes e Prints': 'MachCtrl - Details & Screenshots',
    // alt das capturas
    'Visão Geral - Xeon': 'Overview - Xeon',
    'Visão Geral - Inspiron': 'Overview - Inspiron',
    'Monitoramento de CPU': 'CPU Monitoring',
    'Gestão de Memória': 'Memory Management',
    'Métricas de Discos': 'Disk Metrics',
    'Perfis de Energia': 'Power Profiles',
    'Controle de Ventoinhas': 'Fan Control',
    'Limpeza do Sistema': 'System Cleanup',
    'Ajustes': 'Settings',
    // legendas do lightbox (data-title)
    'Visão Geral do Sistema': 'System Overview',
    'Dashboard Alternativo (Notebook)': 'Alternative Dashboard (Laptop)',
    'Monitoramento de CPU Avançado': 'Advanced CPU Monitoring',
    'Métricas de Armazenamento (Discos)': 'Storage Metrics (Disks)',
    'Controle de Ventoinhas (Fans)': 'Fan Control'
  };

  var KEY = 'covenant-lang';
  var BR_TZ = /^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Araguaina|Maceio|Santarem|Noronha|Eirunepe)$/;
  var ATTRS = ['alt', 'aria-label', 'data-title'];

  var origHtml = new Map();
  var origAttr = new Map();
  var origTitle = document.title;
  var meta = document.querySelector('meta[name="description"]');
  var origMeta = meta ? meta.getAttribute('content') : null;

  function store(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }

  function detect() {
    var m = /[?&]lang=(pt|en)\b/i.exec(location.search);
    if (m) { var q = m[1].toLowerCase(); store(q); return q; }
    try {
      var s = localStorage.getItem(KEY);
      if (s === 'pt' || s === 'en') return s;
    } catch (e) {}
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (BR_TZ.test(tz)) return 'pt';
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    return /^pt/i.test(langs[0] || '') ? 'pt' : 'en';
  }

  function tr(map, v, en) { return (en && map[v] !== undefined) ? map[v] : v; }

  function apply(l) {
    var en = l === 'en';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (!origHtml.has(el)) origHtml.set(el, el.innerHTML);
      var t = EN[el.getAttribute('data-i18n')];
      el.innerHTML = (en && t !== undefined) ? t : origHtml.get(el);
    });

    ATTRS.forEach(function (a) {
      document.querySelectorAll('[' + a + ']').forEach(function (el) {
        var o = origAttr.get(el);
        if (!o) { o = {}; origAttr.set(el, o); }
        if (!(a in o)) o[a] = el.getAttribute(a);
        el.setAttribute(a, tr(ATTR, o[a], en));
      });
    });

    document.title = tr(ATTR, origTitle, en);
    if (meta) meta.setAttribute('content', tr(ATTR, origMeta, en));
    document.documentElement.lang = en ? 'en' : 'pt-BR';

    var sw = document.querySelector('.lang');
    if (sw) {
      sw.setAttribute('data-l', l);
      sw.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-l') === l ? 'true' : 'false');
      });
    }
  }

  function injectStyle() {
    var css =
      '.nav-right{display:flex;align-items:center;gap:10px}' +
      '.lang{position:relative;display:inline-flex;padding:3px;border-radius:12px;flex-shrink:0;' +
      'background:rgba(255,255,255,.05);border:1px solid var(--border-strong,rgba(255,255,255,.16));backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}' +
      '.lang button{position:relative;z-index:1;font:700 .74rem/1 var(--font,system-ui,sans-serif);letter-spacing:.07em;' +
      'color:var(--text-muted,#a0a9bd);background:none;border:0;padding:9px 12px;border-radius:9px;cursor:pointer;transition:color .25s}' +
      '.lang button:hover,.lang button[aria-pressed="true"]{color:#fff}' +
      '.lang button:focus-visible{outline:2px solid var(--accent-2,#a78bfa);outline-offset:1px}' +
      '.lang-glider{position:absolute;top:3px;left:3px;bottom:3px;width:calc(50% - 3px);border-radius:9px;' +
      'background:linear-gradient(135deg,rgba(124,92,255,.55),rgba(34,211,238,.3));box-shadow:0 0 18px rgba(124,92,255,.35);' +
      'transition:transform .35s cubic-bezier(.16,1,.3,1)}' +
      '.lang[data-l="en"] .lang-glider{transform:translateX(100%)}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
  }

  var api = {
    lang: 'pt',
    set: function (l, persist) {
      if (l !== 'pt' && l !== 'en') return;
      api.lang = l;
      if (persist) store(l);
      apply(l);
      try { window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: l } })); } catch (e) {}
    }
  };
  window.i18n = api;

  function buildSwitch() {
    var host = document.getElementById('langSwitch');
    if (!host) return;
    host.innerHTML =
      '<div class="lang" role="group" aria-label="Language / Idioma" data-l="pt">' +
      '<span class="lang-glider"></span>' +
      '<button type="button" data-l="pt" title="Português" aria-pressed="true">BR</button>' +
      '<button type="button" data-l="en" title="English" aria-pressed="false">EN</button>' +
      '</div>';
    host.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { api.set(b.getAttribute('data-l'), true); });
    });
  }

  injectStyle();
  buildSwitch();
  api.lang = detect();
  apply(api.lang);
  try { window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: api.lang } })); } catch (e) {}
})();
