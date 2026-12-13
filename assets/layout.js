// =========================================================================
// SPHERE LAB — SHARED MULTI-PAGE NAVIGATION, THEME, SEARCH MODAL & FOOTER
// =========================================================================

(function () {
  const D = window.SPHERE_DATA;
  const page = document.body.dataset.page || "home";

  // Color Palettes (Switch in assets/data.js -> theme: "tsu" | "navy" | "teal" | "soil")
  const PALETTES = {
    tsu: {
      50: "239 246 255", 100: "219 234 254", 200: "191 219 254", 300: "147 197 253",
      400: "59 130 246", 500: "14 107 196", 600: "0 83 155", 700: "0 69 130",
      800: "0 56 107", 900: "0 45 87", 950: "0 31 63"
    },
    navy: {
      50: "240 245 250", 100: "221 232 243", 200: "187 210 232", 300: "139 178 214",
      400: "86 139 191", 500: "46 102 158", 600: "27 77 128", 700: "19 59 92",
      800: "15 41 66", 900: "11 31 51", 950: "7 20 34"
    },
    teal: {
      50: "240 253 250", 100: "204 251 241", 200: "153 246 228", 300: "94 234 212",
      400: "45 212 191", 500: "20 184 166", 600: "13 148 136", 700: "15 118 110",
      800: "17 94 89", 900: "19 78 74", 950: "4 47 46"
    },
    soil: {
      50: "245 247 242", 100: "231 237 224", 200: "207 220 194", 300: "173 195 152",
      400: "133 163 107", 500: "95 128 70", 600: "73 101 52", 700: "57 79 42",
      800: "47 64 36", 900: "39 53 31", 950: "25 36 19"
    }
  };

  const chosen = PALETTES[D.theme] || PALETTES.tsu;
  Object.entries(chosen).forEach(([k, v]) => {
    document.documentElement.style.setProperty(`--brand-${k}`, v);
  });

  function navCls(key) {
    return page === key
      ? "text-white font-bold border-b-2 border-amber-300 pb-1"
      : "text-brand-100 hover:text-white transition pb-1 border-b-2 border-transparent hover:border-amber-300/80";
  }

  // Inject Top Institutional Bar & Sticky Main Navbar
  const headerMount = document.getElementById("site-header");
  if (headerMount) {
    headerMount.innerHTML = `
      <div class="bg-brand-800 text-brand-100 text-[11px] border-b border-brand-700/80">
        <div class="max-w-6xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="font-bold text-white">${D.institution}</span>
            <span class="text-brand-300">|</span>
            <span class="hidden sm:inline">${D.department}</span>
          </div>
          <div class="flex items-center gap-4">
            <a href="${D.scholarUrl}" target="_blank" rel="noopener" class="hover:text-white transition">Google Scholar ↗</a>
            <a href="${D.coursesUrl}" target="_blank" rel="noopener" class="text-amber-300 hover:text-amber-200 font-bold transition">Courses Hub ↗</a>
          </div>
        </div>
      </div>

      <header class="bg-brand-600/95 backdrop-blur text-white shadow-md border-b-2 border-amber-400/80">
        <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <a href="index.html" class="flex items-center gap-3 min-w-0 group">
            <img src="images/sphere-logo.png" alt="SPHERE Lab Logo"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                 class="w-11 h-11 rounded-full bg-white p-0.5 object-contain shrink-0 shadow-sm group-hover:scale-105 transition" />
            <div style="display:none" class="w-11 h-11 rounded-full bg-white/15 border border-amber-300/60 items-center justify-center text-xl shrink-0">🌍</div>
            <div class="min-w-0">
              <div class="font-extrabold text-lg sm:text-xl leading-tight tracking-tight truncate">SPHERE Lab</div>
              <div class="text-[11px] text-brand-100 truncate">Soil Physics, Hydrology &amp; Environmental Research</div>
            </div>
          </a>

          <nav class="hidden lg:flex items-center gap-5 text-sm font-medium">
            <a href="index.html" class="${navCls('home')}">Home</a>
            <a href="research.html" class="${navCls('research')}">Research</a>
            <a href="people.html" class="${navCls('people')}">People</a>
            <a href="publications.html" class="${navCls('publications')}">Publications</a>

            <div class="relative group">
              <a href="teaching.html" class="${navCls('teaching')} inline-flex items-center gap-1">
                Teaching <span class="text-[10px] opacity-90">▾</span>
              </a>
              <div class="hidden group-hover:block absolute left-0 top-full pt-2 w-72 z-50">
                <div class="bg-white text-slate-800 rounded-xl shadow-xl border border-amber-200 py-2 overflow-hidden">
                  <a href="teaching.html" class="block px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-600 hover:bg-amber-50 border-b border-amber-100">
                    All Courses &amp; Workshops
                  </a>
                  ${D.courses.map(c => `
                    <a href="teaching.html#${c.slug}" class="block px-4 py-2.5 hover:bg-amber-50/70 transition">
                      <div class="text-xs font-bold text-slate-900">${c.code}</div>
                      <div class="text-[11px] text-slate-500">${c.title}</div>
                    </a>
                  `).join("")}
                  <a href="${D.coursesUrl}" target="_blank" rel="noopener" class="block px-4 py-2.5 bg-brand-50 text-xs font-bold text-brand-700 hover:bg-brand-100 border-t border-amber-100">
                    Open Interactive Courses Hub ↗
                  </a>
                </div>
              </div>
            </div>

            <a href="outreach.html" class="${navCls('outreach')}">Grants &amp; Outreach</a>
            <a href="gallery.html" class="${navCls('gallery')}">Gallery</a>
            <a href="news.html" class="${navCls('news')}">News</a>
            <a href="contact.html" class="${navCls('contact')}">Contact</a>

            <button id="openSearchBtn" type="button" title="Search Site (/)"
                    class="ml-1 px-2.5 py-1.5 rounded-lg bg-brand-700 hover:bg-brand-800 border border-brand-400/50 text-xs text-white flex items-center gap-1.5 transition">
              <span>🔍</span><span class="hidden xl:inline">Search</span>
            </button>
          </nav>

          <div class="flex lg:hidden items-center gap-2">
            <button id="openSearchBtnMobile" type="button" class="p-2 rounded-lg bg-brand-700 text-white hover:bg-brand-800" aria-label="Search">🔍</button>
            <button id="mobileMenuBtn" type="button" class="p-2 rounded-lg bg-brand-700 text-white hover:bg-brand-800 text-lg leading-none" aria-label="Toggle Menu">☰</button>
          </div>
        </div>

        <div id="mobileMenu" class="hidden lg:hidden bg-brand-800 border-t border-brand-700 px-4 py-3 space-y-1 text-sm">
          <a href="index.html" class="block py-1.5 text-brand-100 hover:text-white">Home</a>
          <a href="research.html" class="block py-1.5 text-brand-100 hover:text-white">Research</a>
          <a href="people.html" class="block py-1.5 text-brand-100 hover:text-white">People</a>
          <a href="publications.html" class="block py-1.5 text-brand-100 hover:text-white">Publications</a>
          <a href="teaching.html" class="block py-1.5 text-brand-100 hover:text-white">Teaching</a>
          <a href="outreach.html" class="block py-1.5 text-brand-100 hover:text-white">Grants &amp; Outreach</a>
          <a href="gallery.html" class="block py-1.5 text-brand-100 hover:text-white">Gallery</a>
          <a href="news.html" class="block py-1.5 text-brand-100 hover:text-white">News &amp; Openings</a>
          <a href="contact.html" class="block py-1.5 text-brand-100 hover:text-white">Contact</a>
          <a href="${D.coursesUrl}" target="_blank" rel="noopener" class="block py-2 font-bold text-amber-300 border-t border-brand-700 mt-2">Courses Hub App ↗</a>
        </div>
      </header>

      <div id="siteSearchModal" class="hidden fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24">
        <div class="bg-white rounded-2xl shadow-2xl border-2 border-amber-300 max-w-2xl w-full overflow-hidden">
          <div class="flex items-center gap-3 px-4 py-3 border-b border-amber-100 bg-amber-50/40">
            <span class="text-brand-600 text-lg">🔍</span>
            <input id="siteSearchInput" type="search" placeholder="Search publications, grants, courses, people, or news..."
                   class="flex-1 text-sm sm:text-base outline-none bg-transparent text-slate-900 placeholder:text-slate-400" />
            <button id="closeSearchModal" type="button" class="text-xs font-semibold text-slate-600 hover:text-slate-900 px-2 py-1 rounded bg-white border border-slate-200">ESC</button>
          </div>
          <div id="siteSearchResults" class="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 p-2 text-sm">
            <div class="p-6 text-center text-xs text-slate-400">Type a keyword like "Geoderma", "SSARE", "AGSC 2200", "ERT", or "nitrate"...</div>
          </div>
        </div>
      </div>
    `;
  }

  const footerMount = document.getElementById("site-footer");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="bg-brand-800 text-brand-100 border-t-4 border-amber-400 mt-auto">
        <div class="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div class="space-y-2">
            <div class="font-extrabold text-white text-base">SPHERE Lab</div>
            <p class="text-xs text-brand-200 leading-relaxed">${D.labFull}. ${D.tagline}</p>
          </div>
          <div class="space-y-1.5 text-xs">
            <div class="font-bold text-amber-300 uppercase tracking-wider mb-2">Quick Links</div>
            <div class="grid grid-cols-2 gap-1.5">
              <a href="research.html" class="hover:text-white">Research</a>
              <a href="people.html" class="hover:text-white">People</a>
              <a href="publications.html" class="hover:text-white">Publications</a>
              <a href="teaching.html" class="hover:text-white">Teaching</a>
              <a href="outreach.html" class="hover:text-white">Grants &amp; Outreach</a>
              <a href="gallery.html" class="hover:text-white">Photo Gallery</a>
              <a href="news.html" class="hover:text-white">News &amp; Openings</a>
              <a href="${D.coursesUrl}" target="_blank" rel="noopener" class="text-amber-300 hover:text-amber-200 font-semibold">Courses Hub ↗</a>
            </div>
          </div>
          <div class="space-y-1.5 text-xs">
            <div class="font-bold text-amber-300 uppercase tracking-wider mb-2">Contact</div>
            <div class="font-semibold text-white">${D.piName}</div>
            <div>${D.office}</div>
            <div>${D.address}</div>
            <div class="pt-1">
              <a href="mailto:${D.email}" class="underline hover:text-white">${D.email}</a> • ${D.phone}
            </div>
          </div>
        </div>
        <div class="bg-brand-900 py-4 text-center text-[11px] text-brand-200">
          © ${new Date().getFullYear()} SPHERE Lab — ${D.institution}. All rights reserved.
        </div>
      </footer>
    `;
  }

  const mobBtn = document.getElementById("mobileMenuBtn");
  const mobMenu = document.getElementById("mobileMenu");
  if (mobBtn && mobMenu) mobBtn.onclick = () => mobMenu.classList.toggle("hidden");

  const searchIndex = [
    ...D.publications.map(p => ({ type: "Publication", title: p.title, sub: `${p.year} • ${p.venue}`, text: `${p.title} ${p.authors} ${p.venue} ${p.year}`, url: "publications.html" })),
    ...D.grants.map(g => ({ type: "Grant", title: g.title, sub: `${g.sponsor} (${g.amount})`, text: `${g.title} ${g.sponsor} ${g.role} ${g.period}`, url: "outreach.html" })),
    ...D.researchAreas.map(r => ({ type: "Research", title: r.title, sub: r.tag, text: `${r.title} ${r.summary} ${r.methods.join(" ")}`, url: `research.html#${r.id}` })),
    ...D.courses.map(c => ({ type: "Course", title: `${c.code}: ${c.title}`, sub: c.level, text: `${c.code} ${c.title} ${c.description} ${c.topics.join(" ")}`, url: `teaching.html#${c.slug}` })),
    ...D.people.map(m => ({ type: "People", title: m.name, sub: m.role, text: `${m.name} ${m.role} ${m.bio || ""}`, url: "people.html" })),
    ...D.news.map(n => ({ type: "News", title: n.title, sub: `${n.date} • ${n.tag}`, text: `${n.title} ${n.summary}`, url: "news.html" }))
  ];

  const modal = document.getElementById("siteSearchModal");
  const input = document.getElementById("siteSearchInput");
  const results = document.getElementById("siteSearchResults");

  function openSearch() {
    modal.classList.remove("hidden");
    input.value = "";
    input.focus();
    renderSearch("");
  }
  function closeSearch() { modal.classList.add("hidden"); }
  function renderSearch(q) {
    const query = q.trim().toLowerCase();
    if (!query) {
      results.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">Type a keyword like "Geoderma", "SSARE", "AGSC 2200", "ERT", or "nitrate"...</div>`;
      return;
    }
    const matches = searchIndex.filter(item => item.text.toLowerCase().includes(query)).slice(0, 14);
    if (!matches.length) {
      results.innerHTML = `<div class="p-6 text-center text-xs text-slate-500">No matches found for "${query}".</div>`;
      return;
    }
    results.innerHTML = matches.map(m => `
      <a href="${m.url}" class="block px-3.5 py-2.5 rounded-xl hover:bg-amber-50 transition">
        <div class="flex items-center gap-2">
          <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-brand-100 text-brand-700">${m.type}</span>
          <span class="text-xs text-slate-500 truncate">${m.sub}</span>
        </div>
        <div class="font-semibold text-slate-900 text-sm mt-0.5">${m.title}</div>
      </a>
    `).join("");
  }

  const sBtn = document.getElementById("openSearchBtn");
  const sBtnMob = document.getElementById("openSearchBtnMobile");
  const sClose = document.getElementById("closeSearchModal");
  if (sBtn) sBtn.onclick = openSearch;
  if (sBtnMob) sBtnMob.onclick = openSearch;
  if (sClose) sClose.onclick = closeSearch;
  if (modal) modal.onclick = (e) => { if (e.target === modal) closeSearch(); };
  if (input) input.oninput = (e) => renderSearch(e.target.value);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) closeSearch();
    if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });
})();
