/* study.js: محرك صفحات المحاضرات (تصميم Vitals). يقرأ صفحة HTML بسيطة من Gemini ويبني منها الواجهة التفاعلية كاملة. */
(function () {
  'use strict';

  var FONTS = 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700;800&family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap';

  var CSS = `
:root{color-scheme:light;
--background:#ffffff;--surface-container-low:#f1f7f8;--surface-container:#e3f1f3;--surface-container-high:#d5e9ec;
--on-surface:#1b2b33;--on-surface-variant:#46585f;--outline:#7b9198;--outline-variant:#d5e3e5;
--primary:#0f7c8a;--on-primary:#ffffff;--primary-container:#e3f1f3;--on-primary-container:#0a5560;
--secondary:#1d5e3a;--tertiary:#2e7d4f;--error:#b3261e;--on-error:#ffffff;
--data-1:#0f7c8a;--data-2:#2e7d4f;--data-3:#b86e00;--data-4:#5c5fb0;
--warning:#b86e00;--focus:#0f7c8a;
--ok-tint:color-mix(in srgb,var(--tertiary) 12%,var(--background));
--warning-tint:color-mix(in srgb,var(--data-3) 10%,var(--background));
--error-tint:color-mix(in srgb,var(--error) 10%,var(--background));
--primary-tint-hover:color-mix(in srgb,var(--primary) 88%,var(--on-surface));
--font-headline:'Noto Sans Arabic','Figtree',Tahoma,sans-serif;
--font-body:'Noto Sans Arabic','Figtree',Tahoma,sans-serif;
--font-label:'Noto Sans Arabic','Figtree',Tahoma,sans-serif;
--rounded:.625rem;--rounded-lg:.875rem;--rounded-full:9999px;
--top-bar:6px solid var(--primary);--status-bar-width:4px;
--card-border:1px solid var(--outline-variant);
--card-lift:0 1px 2px rgb(27 43 51 / .05),0 6px 16px rgb(27 43 51 / .05);
--display-size:clamp(2rem,1.4rem + 2.6vw,3.1rem);
--headline-size:clamp(1.35rem,1.15rem + 1vw,1.75rem);
--subhead-size:clamp(1.1rem,1.02rem + .4vw,1.3rem);
--body-size:clamp(1.0625rem,1rem + .22vw,1.15rem);
--label-size:clamp(.78rem,.75rem + .12vw,.85rem);
--space-xs:.25rem;--space-sm:.5rem;--space-md:1rem;--space-lg:1.5rem;--space-xl:2.5rem;--space-2xl:4rem;
--ease-out:cubic-bezier(.16,1,.3,1);--ease-in-out:cubic-bezier(.65,0,.35,1);
--dur-micro:140ms;--dur-short:240ms}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;overflow-x:clip;margin:0;padding:0;scroll-padding-top:84px}
body{overflow-x:clip;margin:0;padding:0;background-color:var(--surface-container-low);color:var(--on-surface);font-family:var(--font-body);font-size:var(--body-size);line-height:1.7;letter-spacing:0;border-top:var(--top-bar);-webkit-font-smoothing:antialiased}
button,input,select,textarea{font-family:inherit}
:focus-visible{outline:3px solid var(--focus);outline-offset:2px}

.top-nav{position:sticky;top:0;z-index:20;display:flex;gap:var(--space-sm);padding:var(--space-sm) var(--space-md);background:var(--background);border-bottom:1px solid var(--outline-variant);overflow-x:auto}
.nav-link{flex:1 0 auto;text-decoration:none}
.nav-link[aria-current="page"]{background:var(--primary);color:var(--on-primary);border-color:var(--primary)}

.page-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-xl);padding:var(--space-xl) var(--space-lg) var(--space-2xl);max-width:1080px;margin:0 auto}
.page-grid *{min-width:0}
.view{display:none}
.view.on{display:grid;gap:var(--space-xl)}

.hero-block{background:var(--background);border:var(--card-border);border-radius:var(--rounded-lg);padding:var(--space-xl);box-shadow:var(--card-lift)}
.hero-meta-row{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-md)}
.chip{display:inline-flex;align-items:center;gap:var(--space-xs);font-family:var(--font-label);font-weight:600;font-size:var(--label-size);line-height:1.4;padding:var(--space-xs) var(--space-md);border-radius:var(--rounded-full);background:var(--ok-tint);color:var(--secondary)}
.chip[data-status="info"]{background:var(--primary-container);color:var(--on-primary-container)}
.chip[data-status="watch"]{background:var(--warning-tint);color:var(--on-surface)}
.chip[data-status="alert"]{background:var(--error-tint);color:var(--error)}
.title{font-family:var(--font-headline);font-weight:800;font-size:var(--display-size);line-height:1.18;color:var(--on-surface);margin:0}
.lede{font-size:1.06em;line-height:1.7;color:var(--on-surface-variant);max-width:65ch;margin:var(--space-md) 0 0}
.level-row{margin-top:var(--space-lg)}
.level-row .chips{display:flex;flex-wrap:wrap;gap:var(--space-sm);margin-top:var(--space-xs)}
.study-controls{margin-top:var(--space-lg);padding-top:var(--space-lg);border-top:1px solid var(--outline-variant);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--space-md)}
.progress-group{display:flex;align-items:center;gap:var(--space-md);flex:1 1 280px}
.progress-text{font-family:var(--font-label);font-weight:700;font-size:var(--label-size);color:var(--on-surface);white-space:nowrap;font-variant-numeric:tabular-nums}
.progress-track{flex:1 1 140px;height:10px;background:var(--surface-container-low);border:1px solid var(--outline-variant);border-radius:var(--rounded-full);overflow:hidden}
.progress-fill{height:100%;width:0%;background:var(--tertiary);border-radius:var(--rounded-full);transition:width var(--dur-short) var(--ease-out)}
.controls-actions{display:flex;flex-wrap:wrap;gap:var(--space-sm)}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--space-sm);min-height:44px;padding:var(--space-sm) var(--space-lg);border-radius:var(--rounded);font-family:var(--font-label);font-weight:600;font-size:.95rem;cursor:pointer;border:1px solid transparent;transition:background-color var(--dur-micro) var(--ease-out),color var(--dur-micro) var(--ease-out),border-color var(--dur-micro) var(--ease-out)}
.btn-primary{background:var(--primary);color:var(--on-primary)}
.btn-primary:hover{background:var(--primary-tint-hover)}
.btn-secondary{background:var(--background);color:var(--primary);border-color:var(--primary)}
.btn-secondary:hover{background:var(--surface-container-low)}
.btn-secondary[aria-pressed="true"]{background:var(--primary-container);color:var(--on-primary-container);border-color:var(--primary)}
.btn-ghost{background:var(--surface-container-low);color:var(--on-surface);border-color:var(--outline-variant)}
.btn-ghost:hover{background:var(--surface-container)}
.btn-ghost[data-done="true"]{background:var(--ok-tint);color:var(--secondary);border-color:var(--tertiary)}
.btn-ok{background:var(--ok-tint);color:var(--secondary);border-color:var(--tertiary)}
.btn-bad{background:var(--error-tint);color:var(--error);border-color:var(--error)}
.btn:disabled{opacity:.55;cursor:not-allowed}
.level-btn{border-radius:var(--rounded-full)}

.roadmap-section{background:var(--background);border:var(--card-border);border-radius:var(--rounded-lg);padding:var(--space-lg) var(--space-xl)}
.section-kicker{font-family:var(--font-label);font-weight:700;font-size:var(--label-size);color:var(--on-surface-variant);margin:0 0 var(--space-xs)}
.section-heading{font-family:var(--font-headline);font-weight:800;font-size:var(--headline-size);line-height:1.25;color:var(--on-surface);margin:0 0 var(--space-md)}
.roadmap-tree{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:var(--space-sm)}
.roadmap-node{display:flex;align-items:center;gap:var(--space-sm);min-height:44px;padding:var(--space-sm) var(--space-md);background:var(--surface-container-low);border:1px solid var(--outline-variant);border-radius:var(--rounded);color:var(--on-surface);text-decoration:none;font-weight:600;font-size:.92rem;transition:background-color var(--dur-micro) var(--ease-out),border-color var(--dur-micro) var(--ease-out)}
.roadmap-node:hover{background:var(--surface-container);border-color:var(--primary)}
.roadmap-node[data-done="true"]{background:var(--ok-tint);border-color:var(--tertiary);color:var(--secondary)}
.node-num{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;flex-shrink:0;border-radius:var(--rounded-full);background:var(--primary);color:var(--on-primary);font-weight:700;font-size:.8rem;font-variant-numeric:tabular-nums}
.roadmap-node[data-done="true"] .node-num{background:var(--tertiary)}

.hierarchy-spine{position:relative;display:grid;gap:var(--space-lg);padding-inline-start:var(--space-lg);border-inline-start:2px solid var(--outline-variant)}
.study-card{position:relative;background:var(--background);border:var(--card-border);border-inline-start:var(--status-bar-width) solid var(--primary);border-radius:var(--rounded-lg);padding:var(--space-lg) var(--space-xl);box-shadow:var(--card-lift)}
.study-card[data-done="true"]{border-inline-start-color:var(--tertiary)}
.spine-marker{position:absolute;inset-inline-start:calc(-1 * var(--space-lg) - 15px);top:var(--space-lg);width:28px;height:28px;border-radius:var(--rounded-full);background:var(--primary);color:var(--on-primary);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.82rem;font-variant-numeric:tabular-nums;border:2px solid var(--surface-container-low)}
.study-card[data-done="true"] .spine-marker{background:var(--tertiary)}
.card-header{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:var(--space-md)}
.card-title-wrap{flex:1 1 300px}
.card-level-label{display:inline-block;font-family:var(--font-label);font-weight:700;font-size:var(--label-size);color:var(--primary);margin-bottom:var(--space-xs)}
.card-heading{font-family:var(--font-headline);font-weight:800;font-size:var(--headline-size);line-height:1.28;color:var(--on-surface);margin:0}
.card-heading-en{display:inline-block;font-family:'Figtree',sans-serif;font-weight:600;font-size:.78em;color:var(--on-surface-variant);margin-inline-start:var(--space-xs)}

.core-summary-wrap{margin-top:var(--space-md);padding:var(--space-md) var(--space-lg);background:var(--surface-container-low);border-radius:var(--rounded);border:1px solid var(--outline-variant)}
.core-summary-label{font-family:var(--font-label);font-weight:700;font-size:var(--label-size);color:var(--on-surface-variant);margin-bottom:var(--space-xs);display:flex;align-items:center;justify-content:space-between;gap:var(--space-sm)}
.core-summary-text{margin:0;color:var(--on-surface);font-size:var(--body-size);line-height:1.72;max-width:72ch;transition:filter var(--dur-short) var(--ease-in-out),opacity var(--dur-short) var(--ease-in-out)}
.reveal-hint-btn{display:none;margin-top:var(--space-sm)}
.recall-active .study-card:not(.shown) .core-summary-text,.recall-active .study-card:not(.shown) .sub-branches{filter:blur(6px);opacity:.45;user-select:none;cursor:pointer}
.recall-active .study-card:not(.shown) .reveal-hint-btn{display:inline-flex}

.sub-branches{margin-top:var(--space-md);padding-top:var(--space-md);border-top:1px solid var(--outline-variant);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:var(--space-md);transition:filter var(--dur-short) var(--ease-in-out),opacity var(--dur-short) var(--ease-in-out)}
.sub-branches.stack{grid-template-columns:1fr}
.branch-tile{background:var(--background);border:1px solid var(--outline-variant);border-inline-start:3px solid var(--primary);border-radius:var(--rounded);padding:var(--space-md)}
.branch-tile[data-tone="watch"]{border-inline-start-color:var(--data-3)}
.branch-tile-title{font-family:var(--font-headline);font-weight:700;font-size:.98rem;color:var(--on-surface);margin:0 0 var(--space-xs);display:flex;align-items:center;justify-content:space-between;gap:var(--space-xs)}
.branch-tile-body{margin:0;font-size:.94rem;line-height:1.7;color:var(--on-surface-variant)}
.rich p{margin:.35rem 0}
.rich ul,.rich ol{margin:.35rem 0;padding-inline-start:1.4rem}
.rich li{margin:.15rem 0}
.rich strong{color:var(--on-surface)}
.rich img{max-width:100%;height:auto;border:var(--card-border);border-radius:var(--rounded);background:#fff;margin:var(--space-sm) 0}
.rich figure{margin:var(--space-sm) 0}
.rich figcaption{font-size:.85em;color:var(--on-surface-variant)}
body[data-level="1"] .sub-branches,body[data-level="1"] .tile-l2,body[data-level="1"] .tile-l3,body[data-level="2"] .tile-l3{display:none}

.clinical-table-wrap{margin-top:var(--space-sm);overflow-x:auto;border:1px solid var(--outline-variant);border-radius:var(--rounded)}
table.clinical-table{width:100%;border-collapse:collapse;background:var(--background);font-size:.94rem}
table.clinical-table th,table.clinical-table td{text-align:start;padding:var(--space-sm) var(--space-md);border-bottom:1px solid var(--outline-variant);vertical-align:top}
table.clinical-table th{background:var(--surface-container-low);font-family:var(--font-label);font-weight:700;font-size:var(--label-size);color:var(--on-surface-variant)}
table.clinical-table tr:last-child td{border-bottom:none}

.quiz-section{background:var(--background);border:var(--card-border);border-inline-start:var(--status-bar-width) solid var(--primary);border-radius:var(--rounded-lg);padding:var(--space-xl);box-shadow:var(--card-lift)}
.quiz-header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--space-md);margin-bottom:var(--space-lg);padding-bottom:var(--space-md);border-bottom:1px solid var(--outline-variant)}
.quiz-score-bar{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-sm)}
.quiz-list{display:grid;gap:var(--space-lg)}
.quiz-card{background:var(--surface-container-low);border:1px solid var(--outline-variant);border-radius:var(--rounded-lg);padding:var(--space-lg)}
.quiz-q-meta{display:flex;align-items:center;justify-content:space-between;gap:var(--space-sm);margin-bottom:var(--space-sm)}
.quiz-q-title{font-family:var(--font-headline);font-weight:700;font-size:var(--subhead-size);line-height:1.45;color:var(--on-surface);margin:0 0 var(--space-md)}
.quiz-options{display:grid;gap:var(--space-sm)}
.quiz-option-btn{width:100%;min-height:46px;text-align:start;display:flex;align-items:center;justify-content:space-between;gap:var(--space-md);padding:var(--space-sm) var(--space-md);background:var(--background);color:var(--on-surface);border:1px solid var(--outline-variant);border-radius:var(--rounded);font-size:.98rem;font-weight:500;cursor:pointer;transition:background-color var(--dur-micro) var(--ease-out),border-color var(--dur-micro) var(--ease-out)}
.quiz-option-btn:hover:not(:disabled){background:var(--surface-container);border-color:var(--primary)}
.quiz-option-btn[data-state="selected"]{background:var(--primary-container);border-color:var(--primary);color:var(--on-primary-container);font-weight:700}
.quiz-option-btn[data-state="correct"]{background:var(--ok-tint);border-color:var(--tertiary);color:var(--secondary);font-weight:700}
.quiz-option-btn[data-state="wrong"]{background:var(--error-tint);border-color:var(--error);color:var(--error);font-weight:700}
.quiz-option-btn:disabled{cursor:default}
.quiz-feedback{display:none;margin-top:var(--space-md);padding:var(--space-md);border-radius:var(--rounded);border-inline-start:4px solid var(--tertiary);background:var(--background);font-size:.95rem;line-height:1.65}
.quiz-feedback[data-visible="true"]{display:block}
.quiz-feedback[data-outcome="wrong"]{border-inline-start-color:var(--error)}

.flash{min-height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--space-sm);text-align:center;padding:var(--space-xl);background:var(--surface-container-low);border:1px solid var(--outline-variant);border-radius:var(--rounded-lg);font-family:var(--font-headline);font-weight:700;font-size:var(--subhead-size);line-height:1.6;cursor:pointer}
.flash-actions{display:flex;flex-wrap:wrap;gap:var(--space-sm);justify-content:center;margin-top:var(--space-md)}
.hint{color:var(--on-surface-variant);font-size:var(--label-size);text-align:center;margin:var(--space-md) 0 0}
.search{width:100%;padding:10px 14px;font-size:1rem;margin-bottom:var(--space-md);border:1px solid var(--outline);border-radius:var(--rounded);background:var(--background);color:var(--on-surface);min-height:44px}
.form-row{display:flex;flex-wrap:wrap;gap:var(--space-md);align-items:center;margin:var(--space-md) 0}
.form-row label{display:flex;gap:var(--space-sm);align-items:center;font-weight:600}
.form-row select,.form-row input{padding:8px 12px;border:1px solid var(--outline);border-radius:var(--rounded);min-height:44px;background:var(--background);color:var(--on-surface);font-size:1rem}
.exam-bar{position:sticky;top:66px;z-index:10;display:flex;flex-wrap:wrap;gap:var(--space-sm);align-items:center;justify-content:space-between;background:var(--background);border:var(--card-border);border-radius:var(--rounded);padding:var(--space-sm) var(--space-md);box-shadow:var(--card-lift);margin-bottom:var(--space-lg)}
.warnbox{background:var(--error-tint);border:1px solid var(--error);border-radius:var(--rounded-lg);padding:var(--space-md) var(--space-lg)}
.warnbox ul{margin:var(--space-sm) 0 0;padding-inline-start:1.4rem}
.source-footer{text-align:start;padding:var(--space-md) var(--space-lg);color:var(--on-surface-variant);font-size:var(--label-size);border-top:1px solid var(--outline-variant)}

@media (max-width:640px){
.page-grid{padding:var(--space-md);gap:var(--space-lg)}
.view.on{gap:var(--space-lg)}
.hero-block,.roadmap-section,.study-card,.quiz-section{padding:var(--space-md)}
.hierarchy-spine{padding-inline-start:0;border-inline-start:none}
.spine-marker{position:static;margin-bottom:var(--space-sm)}
.core-summary-wrap{padding:var(--space-md)}
.exam-bar{top:62px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;

  var UI = `
<nav class="top-nav" id="nav" aria-label="أقسام الصفحة">
  <a class="btn btn-secondary nav-link" href="#study" data-v="study">الدراسة</a>
  <a class="btn btn-secondary nav-link" href="#cards" data-v="cards">البطاقات</a>
  <a class="btn btn-secondary nav-link" href="#numbers" data-v="numbers">الأرقام</a>
  <a class="btn btn-secondary nav-link" href="#exam" data-v="exam">الامتحان</a>
</nav>
<main class="page-grid" id="app-root">

<div class="view" id="v-study">
  <div id="warn"></div>
  <header class="hero-block">
    <div class="hero-meta-row" id="meta"></div>
    <h1 class="title" id="t"></h1>
    <p class="lede" id="lede"></p>
    <div class="level-row">
      <p class="section-kicker">مستوى التفصيل</p>
      <div class="chips" id="levels" role="group" aria-label="مستوى التفصيل"></div>
    </div>
    <div class="study-controls">
      <div class="progress-group" aria-live="polite">
        <span class="progress-text" id="pl"></span>
        <div class="progress-track" role="progressbar" aria-valuemin="0" id="ptrack"><div class="progress-fill" id="pf"></div></div>
      </div>
      <div class="controls-actions">
        <button type="button" class="btn btn-secondary" id="recallBtn" aria-pressed="false"></button>
      </div>
    </div>
  </header>
  <section class="roadmap-section" aria-labelledby="roadmap-title">
    <p class="section-kicker">التسلسل الهرمي للمحاضرة</p>
    <h2 class="section-heading" id="roadmap-title">الخريطة الذهنية السريعة</h2>
    <ol class="roadmap-tree" id="map"></ol>
  </section>
  <section class="hierarchy-spine" id="secs" aria-label="محاور المحاضرة"></section>
  <section class="quiz-section" id="quiz-section" aria-labelledby="quiz-heading">
    <div class="quiz-header">
      <div><p class="section-kicker">التثبيت والتقويم الذاتي</p><h2 class="section-heading" id="quiz-heading" style="margin-bottom:0">اختبار ذاتي سريع</h2></div>
      <div class="quiz-score-bar">
        <span class="chip" id="qscore" data-status="info"></span>
        <button type="button" class="btn btn-secondary" id="qreset">إعادة الاختبار</button>
        <a class="btn btn-primary" href="#exam">امتحان كامل</a>
      </div>
    </div>
    <div class="quiz-list" id="qlist"></div>
  </section>
  <footer class="source-footer" id="foot"></footer>
</div>

<div class="view" id="v-cards">
  <section class="quiz-section">
    <div class="quiz-header">
      <div><p class="section-kicker">المراجعة بالتكرار المتباعد</p><h2 class="section-heading" style="margin-bottom:0">بطاقات المراجعة</h2></div>
      <span class="chip" id="cstat" data-status="info"></span>
    </div>
    <div id="cardbox"></div>
  </section>
</div>

<div class="view" id="v-numbers">
  <section class="quiz-section">
    <div class="quiz-header">
      <div><p class="section-kicker">مرجع سريع قبل الامتحان</p><h2 class="section-heading" style="margin-bottom:0">الأرقام والتصنيفات</h2></div>
    </div>
    <input class="search" type="search" id="nfilter" placeholder="ابحث بين الأرقام والقواعد" autocomplete="off">
    <div class="clinical-table-wrap"><table class="clinical-table"><thead><tr><th>الموضوع</th><th>الرقم / القاعدة</th><th>المعنى</th></tr></thead><tbody id="ntb"></tbody></table></div>
  </section>
</div>

<div class="view" id="v-exam"><div id="ebox"></div></div>

</main>
`;

  function fail(msg) {
    document.body.insertAdjacentHTML('afterbegin', '<div dir="rtl" style="max-width:700px;margin:30px auto;padding:18px;border:2px solid #b3261e;border-radius:12px;font:17px/1.8 Tahoma,sans-serif"><b>تعذر بناء الصفحة</b><p>' + msg + '</p></div>');
  }

  function boot() {
    var root = document.getElementById('lecture');
    if (!root) { fail('ما لقيت العنصر <code>&lt;main id="lecture"&gt;</code> بالصفحة.'); return; }

    /* ---------- قراءة المحتوى من صفحة Gemini ---------- */
    var txt = function (e) { return e ? e.textContent.trim() : ''; };
    var htm = function (e) { return e ? e.innerHTML.trim() : ''; };
    var D = {
      id: 'p' + location.pathname,
      title: root.getAttribute('data-title') || txt(root.querySelector('h1')) || document.title || 'محاضرة',
      subtitle: root.getAttribute('data-subtitle') || '',
      sections: [], numbers: [], cards: [], quiz: []
    };
    var warns = [];

    root.querySelectorAll('.sec').forEach(function (s, i) {
      var t = s.getAttribute('data-title') || txt(s.querySelector('h2,h3')) || ('محور ' + (i + 1));
      var l1 = s.querySelector('.l1'), l2 = s.querySelector('.l2'), l3 = s.querySelector('.l3');
      if (!l1) warns.push('المحور «' + t + '» ينقصه <code>.l1</code> (الفكرة الأساسية).');
      if (!l2) warns.push('المحور «' + t + '» ينقصه <code>.l2</code> (التفاصيل).');
      D.sections.push({title: t, en: s.getAttribute('data-en') || '', l1: htm(l1), l2: htm(l2), l3: htm(l3)});
    });
    root.querySelectorAll('#numbers tr').forEach(function (tr) {
      var c = [].slice.call(tr.querySelectorAll('td')).map(htm);
      if (c.length >= 3) D.numbers.push({topic: c[0], value: c[1], meaning: c[2]});
      else if (c.length === 2) D.numbers.push({topic: '', value: c[0], meaning: c[1]});
    });
    root.querySelectorAll('#cards .card').forEach(function (c) {
      var q = htm(c.querySelector('.q')), a = htm(c.querySelector('.a'));
      if (q && a) D.cards.push({q: q, a: a});
    });
    root.querySelectorAll('#quiz .qz').forEach(function (z, i) {
      var opts = [].slice.call(z.querySelectorAll('li'));
      var ok = opts.filter(function (li) { return li.classList.contains('correct'); });
      if (opts.length < 2 || ok.length !== 1) { warns.push('السؤال ' + (i + 1) + ' تم تجاهله: لازم خيارات <code>li</code> وخيار واحد بالضبط عليه <code>class="correct"</code>.'); return; }
      D.quiz.push({topic: z.getAttribute('data-topic') || '', q: htm(z.querySelector('.q')), options: opts.map(htm), answer: opts.indexOf(ok[0]), explain: htm(z.querySelector('.why'))});
    });
    if (D.sections.length < 3) warns.push('عدد المحاور (' + D.sections.length + ') قليل، المتوقع من 5 إلى 12.');
    if (!D.numbers.length) warns.push('جدول الأرقام والتصنيفات فارغ أو غير موجود (<code>#numbers</code>).');
    if (D.cards.length < 10) warns.push('عدد البطاقات (' + D.cards.length + ') أقل من 10 (<code>#cards</code>).');
    if (D.quiz.length < 10) warns.push('عدد الأسئلة الصالحة (' + D.quiz.length + ') أقل من 10 (<code>#quiz</code>).');
    root.remove();

    /* ---------- تهيئة الصفحة ---------- */
    var head = document.head;
    ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'].forEach(function (h) {
      var l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; if (h.indexOf('gstatic') > 0) l.crossOrigin = ''; head.appendChild(l);
    });
    var fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.href = FONTS; head.appendChild(fl);
    var st = document.createElement('style'); st.textContent = CSS; head.appendChild(st);
    if (!document.querySelector('meta[name=viewport]')) {
      var mv = document.createElement('meta'); mv.name = 'viewport'; mv.content = 'width=device-width,initial-scale=1'; head.appendChild(mv);
    }
    document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl';
    document.title = D.title;
    document.body.setAttribute('data-level', '1');
    document.body.insertAdjacentHTML('afterbegin', UI);

    var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); };
    var shuf = function (a) { return a.map(function (x) { return [Math.random(), x]; }).sort(function (p, q) { return p[0] - q[0]; }).map(function (x) { return x[1]; }); };
    var LET = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

    var KEY = 'lec:' + D.id;
    var S = {level: 1, done: [], recall: false, quick: {}, cards: {}, tick: 0, best: null};
    try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
    var save = function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

    /* ---------- الدراسة ---------- */
    $('#t').textContent = D.title;
    var parts = D.subtitle.split(/\s*[—–\/|]\s*/).filter(Boolean);
    $('#meta').innerHTML = '<span class="chip" data-status="info">' + esc(parts[0] || 'طب الأسنان') + '</span>' +
      parts.slice(1).map(function (p) { return '<span class="chip" data-status="watch">' + esc(p) + '</span>'; }).join('') +
      '<span class="chip">' + D.sections.length + ' محاور</span>';
    $('#lede').textContent = 'اختر مستوى التفصيل من الأزرار، وعلّم كل محور بعد مراجعته. بعدها جرّب البطاقات والامتحان.';
    $('#foot').textContent = 'المصدر العلمي: ' + D.title + (D.subtitle ? ' (' + D.subtitle + ')' : '');
    if (warns.length) {
      $('#warn').innerHTML = '<div class="warnbox"><b>تنبيه: الصفحة ناقصة أو فيها أخطاء بنيوية</b><ul>' + warns.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul></div>';
    }

    var LV = [['1', '١ — الخريطة'], ['2', '٢ — التفاصيل'], ['3', '٣ — الشامل']];
    $('#levels').innerHTML = LV.map(function (l) { return '<button type="button" class="btn btn-secondary level-btn" data-l="' + l[0] + '" aria-pressed="false">' + l[1] + '</button>'; }).join('');
    function setLevel(n) {
      S.level = n; document.body.setAttribute('data-level', n);
      $$('#levels button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') == n)); });
      save();
    }

    $('#map').innerHTML = D.sections.map(function (s, i) {
      return '<li><a class="roadmap-node" href="#sec-' + i + '" data-i="' + i + '" data-done="false"><span class="node-num">' + (i + 1) + '</span><span>' + esc(s.title) + '</span></a></li>';
    }).join('') + '<li><a class="roadmap-node" href="#quiz-section" data-quiz="1"><span class="node-num">؟</span><span>اختبار ذاتي سريع</span></a></li>';

    $('#secs').innerHTML = D.sections.map(function (s, i) {
      var tiles = '';
      if (s.l2) tiles += '<div class="branch-tile tile-l2"><h3 class="branch-tile-title"><span>تفاصيل إضافية</span><span class="chip" data-status="info">المستوى ٢</span></h3><div class="branch-tile-body rich">' + s.l2 + '</div></div>';
      if (s.l3) tiles += '<div class="branch-tile tile-l3" data-tone="watch"><h3 class="branch-tile-title"><span>الشامل: استثناءات وحالات خاصة</span><span class="chip" data-status="watch">المستوى ٣</span></h3><div class="branch-tile-body rich">' + s.l3 + '</div></div>';
      return '<article class="study-card" id="sec-' + i + '" data-i="' + i + '" data-done="false">' +
        '<span class="spine-marker" aria-hidden="true">' + (i + 1) + '</span>' +
        '<div class="card-header"><div class="card-title-wrap"><span class="card-level-label">المحور ' + (i + 1) + '</span>' +
        '<h2 class="card-heading">' + esc(s.title) + (s.en ? '<span class="card-heading-en"><bdi dir="ltr">' + esc(s.en) + '</bdi></span>' : '') + '</h2></div>' +
        '<button type="button" class="btn btn-ghost done" data-i="' + i + '" data-done="false"></button></div>' +
        '<div class="core-summary-wrap"><div class="core-summary-label"><span>الفكرة الأساسية والتعريف</span><span class="chip" data-status="info">المستوى ١</span></div>' +
        '<div class="core-summary-text rich">' + s.l1 + '</div>' +
        '<button type="button" class="btn btn-secondary reveal-hint-btn">كشف المحتوى للمراجعة</button></div>' +
        (tiles ? '<div class="sub-branches stack">' + tiles + '</div>' : '') + '</article>';
    }).join('');

    $$('.rich table').forEach(function (t) {
      var w = document.createElement('div'); w.className = 'clinical-table-wrap';
      t.parentNode.insertBefore(w, t); w.appendChild(t); t.classList.add('clinical-table');
    });

    function paint() {
      var n = D.sections.length, d = S.done.length;
      $('#pl').textContent = 'إنجاز الخريطة: ' + d + ' / ' + n + ' محاور';
      $('#pf').style.width = (n ? Math.round(d / n * 100) : 0) + '%';
      $('#ptrack').setAttribute('aria-valuemax', n); $('#ptrack').setAttribute('aria-valuenow', d);
      $$('.study-card').forEach(function (a) {
        var on = S.done.indexOf(+a.getAttribute('data-i')) >= 0;
        a.setAttribute('data-done', on ? 'true' : 'false');
        var b = a.querySelector('.done'); b.setAttribute('data-done', on ? 'true' : 'false'); b.textContent = on ? 'تمت المراجعة ✓' : 'تحديد كمُراجَع';
      });
      $$('#map a[data-i]').forEach(function (a) { a.setAttribute('data-done', S.done.indexOf(+a.getAttribute('data-i')) >= 0 ? 'true' : 'false'); });
    }
    function setRecall(on) {
      S.recall = on; document.body.classList.toggle('recall-active', on);
      $$('.study-card').forEach(function (a) { a.classList.remove('shown'); });
      var b = $('#recallBtn'); b.setAttribute('aria-pressed', String(on));
      b.textContent = on ? 'إظهار كل المحتوى' : 'وضع التسميع السريع (إخفاء المحتوى)';
      save();
    }
    $('#levels').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setLevel(+b.getAttribute('data-l')); });
    $('#recallBtn').onclick = function () { setRecall(!S.recall); };
    $('#map').addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      e.preventDefault();
      var el = a.hasAttribute('data-quiz') ? $('#quiz-section') : $('#sec-' + a.getAttribute('data-i'));
      if (el && el.scrollIntoView) el.scrollIntoView({behavior: 'smooth'});
    });
    $('#secs').addEventListener('click', function (e) {
      var b = e.target.closest('.done');
      if (b) {
        var i = +b.getAttribute('data-i'), k = S.done.indexOf(i);
        if (k < 0) S.done.push(i); else S.done.splice(k, 1);
        paint(); save(); return;
      }
      var card = e.target.closest('.study-card');
      if (card && S.recall && !card.classList.contains('shown') && (e.target.closest('.reveal-hint-btn') || e.target.closest('.core-summary-text') || e.target.closest('.sub-branches'))) {
        card.classList.add('shown');
      }
    });

    /* ---------- الاختبار السريع ---------- */
    var QN = Math.min(4, D.quiz.length);
    function drawQuick() {
      var ok = 0, answered = 0;
      $('#qlist').innerHTML = D.quiz.slice(0, QN).map(function (q, i) {
        var ch = S.quick[i], has = typeof ch === 'number';
        if (has) { answered++; if (ch === q.answer) ok++; }
        var badge = has ? (ch === q.answer ? '<span class="chip">إجابة صحيحة</span>' : '<span class="chip" data-status="alert">تحتاج مراجعة</span>') : '<span class="chip" data-status="info">' + esc(q.topic || 'سؤال') + '</span>';
        return '<div class="quiz-card"><div class="quiz-q-meta"><span class="section-kicker" style="margin:0">السؤال ' + (i + 1) + ' من ' + QN + '</span>' + badge + '</div>' +
          '<h3 class="quiz-q-title">' + q.q + '</h3><div class="quiz-options">' +
          q.options.map(function (o, j) {
            var state = has ? (j === q.answer ? 'correct' : (j === ch ? 'wrong' : '')) : '';
            return '<button type="button" class="quiz-option-btn"' + (state ? ' data-state="' + state + '"' : '') + (has ? ' disabled' : '') + ' data-q="' + i + '" data-o="' + j + '"><span><strong>' + (LET[j] || (j + 1)) + ')</strong> ' + o + '</span></button>';
          }).join('') + '</div>' +
          '<div class="quiz-feedback" data-visible="' + (has && q.explain ? 'true' : 'false') + '" data-outcome="' + (has && ch === q.answer ? 'ok' : 'wrong') + '"><strong>' + (has && ch === q.answer ? 'أحسنت — ' : 'التصحيح العلمي — ') + '</strong>' + q.explain + '</div></div>';
      }).join('') || '<p class="hint">لا أسئلة لهذه المحاضرة.</p>';
      var sc = $('#qscore');
      sc.textContent = 'النتيجة: ' + ok + ' / ' + QN;
      sc.setAttribute('data-status', answered === QN && ok === QN && QN ? 'ok' : (answered > 0 && ok < answered ? 'watch' : 'info'));
    }
    $('#qlist').addEventListener('click', function (e) {
      var b = e.target.closest('.quiz-option-btn'); if (!b || b.disabled) return;
      S.quick[+b.getAttribute('data-q')] = +b.getAttribute('data-o'); save(); drawQuick();
    });
    $('#qreset').onclick = function () { S.quick = {}; save(); drawQuick(); };

    /* ---------- البطاقات ---------- */
    var cur = -1, flipped = false;
    var boxOf = function (i) { return S.cards[i] || [0, 0]; };
    function dueList() {
      return D.cards.map(function (_, i) { return i; }).filter(function (i) { return boxOf(i)[0] < 3; })
        .sort(function (a, b) { return (boxOf(a)[0] - boxOf(b)[0]) || (boxOf(a)[1] - boxOf(b)[1]) || (a - b); });
    }
    function showCard(prev) {
      var box = $('#cardbox'), d = dueList();
      $('#cstat').textContent = 'متقنة: ' + (D.cards.length - d.length) + ' / ' + D.cards.length;
      if (!D.cards.length) { box.innerHTML = '<p class="hint">لا بطاقات لهذه المحاضرة.</p>'; return; }
      if (!d.length) { box.innerHTML = '<div class="flash" style="cursor:default">🎉 أتقنت كل البطاقات</div><div class="flash-actions"><button type="button" class="btn btn-secondary" id="creset">إعادة من البداية</button></div>'; return; }
      var next = d.filter(function (i) { return i !== prev; })[0];
      cur = next === undefined ? d[0] : next; flipped = false; drawCard();
    }
    function drawCard() {
      var c = D.cards[cur];
      $('#cardbox').innerHTML = '<div class="flash" id="fc"><span class="chip" data-status="' + (flipped ? 'watch' : 'info') + '">' + (flipped ? 'الجواب' : 'السؤال') + '</span><div>' + (flipped ? c.a : c.q) + '</div></div>' +
        (flipped ? '<div class="flash-actions"><button type="button" class="btn btn-bad" id="cno">ما عرفتها</button><button type="button" class="btn btn-ok" id="cyes">عرفتها</button></div>' : '<p class="hint">اضغط على البطاقة لقلبها. البطاقة اللي ما عرفتها بترجع لك بعد شوي، واللي عرفتها 3 مرات بتصير متقنة.</p>');
    }
    $('#cardbox').addEventListener('click', function (e) {
      if (e.target.closest('#fc')) { flipped = !flipped; drawCard(); return; }
      if (e.target.closest('#creset')) { S.cards = {}; S.tick = 0; save(); showCard(-1); return; }
      var yes = e.target.closest('#cyes'), no = e.target.closest('#cno');
      if (yes || no) { S.tick++; S.cards[cur] = [yes ? Math.min(3, boxOf(cur)[0] + 1) : 0, S.tick]; save(); showCard(cur); }
    });

    /* ---------- الأرقام ---------- */
    function drawNums(f) {
      f = (f || '').trim();
      var rows = D.numbers.filter(function (n) { return (n.topic + ' ' + n.value + ' ' + n.meaning).indexOf(f) >= 0; });
      $('#ntb').innerHTML = rows.map(function (n) { return '<tr><td>' + n.topic + '</td><td dir="auto"><strong>' + n.value + '</strong></td><td>' + n.meaning + '</td></tr>'; }).join('') || '<tr><td colspan="3">لا نتائج</td></tr>';
    }
    $('#nfilter').addEventListener('input', function (e) { drawNums(e.target.value); });

    /* ---------- الامتحان ---------- */
    var E = null, timer = null;
    function examSetup() {
      clearInterval(timer); E = null;
      var n = D.quiz.length;
      if (!n) { $('#ebox').innerHTML = '<section class="quiz-section"><p class="hint">لا أسئلة لهذه المحاضرة.</p></section>'; return; }
      var counts = [10, 15, 20, n].filter(function (x, i, a) { return x <= n && a.indexOf(x) === i; });
      var def = counts[counts.length - 1];
      $('#ebox').innerHTML = '<section class="quiz-section"><div class="quiz-header"><div><p class="section-kicker">اختبار بدون تلميحات</p><h2 class="section-heading" style="margin-bottom:0">امتحان المحاضرة</h2></div>' +
        (S.best != null ? '<span class="chip" data-status="info">أفضل نتيجة: ' + S.best + '%</span>' : '') + '</div>' +
        '<p class="lede" style="margin-top:0">أسئلة بترتيب عشوائي، والتصحيح والشرح بالنهاية.</p>' +
        '<div class="form-row"><label>عدد الأسئلة <select id="ecount">' + counts.map(function (c) { return '<option value="' + c + '"' + (c === def ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></label>' +
        '<label>الوقت بالدقائق (0 = بدون مؤقت) <input id="emin" type="number" min="0" value="' + def + '" style="width:90px"></label></div>' +
        '<button type="button" class="btn btn-primary" id="estart">ابدأ الامتحان</button></section>';
      $('#ecount').onchange = function (e) { $('#emin').value = e.target.value; };
    }
    function startExam(ids, min) {
      clearInterval(timer);
      E = {min: min, end: min ? Date.now() + min * 60000 : 0, done: false, wrong: [],
        qs: ids.map(function (i) { var q = D.quiz[i]; return {i: i, q: q.q, explain: q.explain, ch: null, opts: shuf(q.options.map(function (t, j) { return {t: t, ok: j === q.answer}; }))}; })};
      $('#ebox').innerHTML = '<div class="exam-bar"><div class="quiz-score-bar">' + (min ? '<span class="chip" data-status="watch">⏱ <span id="etime"></span></span>' : '') + '<span class="chip" data-status="info" id="ecnt"></span></div><button type="button" class="btn btn-primary" id="efin">إنهاء وتصحيح</button></div>' +
        '<div class="quiz-list">' + E.qs.map(function (q, i) {
          return '<div class="quiz-card"><div class="quiz-q-meta"><span class="section-kicker" style="margin:0">السؤال ' + (i + 1) + ' من ' + E.qs.length + '</span></div><h3 class="quiz-q-title">' + q.q + '</h3><div class="quiz-options">' +
            q.opts.map(function (o, j) { return '<button type="button" class="quiz-option-btn" data-q="' + i + '" data-o="' + j + '"><span><strong>' + (LET[j] || (j + 1)) + ')</strong> ' + o.t + '</span></button>'; }).join('') + '</div></div>';
        }).join('') + '</div>';
      countAnswered();
      if (min) { timer = setInterval(tickExam, 1000); tickExam(); }
      window.scrollTo(0, 0);
    }
    function countAnswered() { var el = $('#ecnt'); if (el && E) el.textContent = 'أجبت: ' + E.qs.filter(function (q) { return q.ch !== null; }).length + ' / ' + E.qs.length; }
    function tickExam() {
      if (!E || E.done) return;
      var left = Math.max(0, Math.round((E.end - Date.now()) / 1000)), el = $('#etime');
      if (el) el.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
      if (left <= 0) finishExam();
    }
    function finishExam() {
      if (!E || E.done) return;
      E.done = true; clearInterval(timer);
      var right = function (q) { return q.ch !== null && q.opts[q.ch].ok; };
      var ok = E.qs.filter(right).length, n = E.qs.length, pct = Math.round(ok / n * 100);
      if (S.best == null || pct > S.best) S.best = pct;
      save();
      E.wrong = E.qs.filter(function (q) { return !right(q); }).map(function (q) { return q.i; });
      $('#ebox').innerHTML = '<section class="quiz-section"><div class="quiz-header"><div><p class="section-kicker">نتيجة الامتحان</p><h2 class="section-heading" style="margin-bottom:0">' + ok + ' / ' + n + ' (' + pct + '%)</h2></div>' +
        '<div class="quiz-score-bar">' + (E.wrong.length ? '<button type="button" class="btn btn-primary" id="eretry">إعادة الأخطاء فقط (' + E.wrong.length + ')</button>' : '') + '<button type="button" class="btn btn-secondary" id="enew">امتحان جديد</button></div></div>' +
        '<div class="quiz-list">' + E.qs.map(function (q, i) {
          var good = right(q);
          return '<div class="quiz-card"><div class="quiz-q-meta"><span class="section-kicker" style="margin:0">السؤال ' + (i + 1) + '</span>' + (good ? '<span class="chip">إجابة صحيحة</span>' : '<span class="chip" data-status="alert">' + (q.ch === null ? 'بدون إجابة' : 'تحتاج مراجعة') + '</span>') + '</div>' +
            '<h3 class="quiz-q-title">' + q.q + '</h3><div class="quiz-options">' +
            q.opts.map(function (o, j) { var s = o.ok ? 'correct' : (q.ch === j ? 'wrong' : ''); return '<button type="button" disabled class="quiz-option-btn"' + (s ? ' data-state="' + s + '"' : '') + '><span><strong>' + (LET[j] || (j + 1)) + ')</strong> ' + o.t + '</span></button>'; }).join('') + '</div>' +
            (q.explain ? '<div class="quiz-feedback" data-visible="true" data-outcome="' + (good ? 'ok' : 'wrong') + '"><strong>' + (good ? 'أحسنت — ' : 'التصحيح العلمي — ') + '</strong>' + q.explain + '</div>' : '') + '</div>';
        }).join('') + '</div></section>';
      window.scrollTo(0, 0);
    }
    $('#ebox').addEventListener('click', function (e) {
      if (e.target.closest('#estart')) { startExam(shuf(D.quiz.map(function (_, i) { return i; })).slice(0, +$('#ecount').value), Math.max(0, +$('#emin').value || 0)); return; }
      if (e.target.closest('#efin')) { finishExam(); return; }
      if (e.target.closest('#enew')) { examSetup(); return; }
      if (e.target.closest('#eretry')) { var w = E.wrong.slice(); startExam(shuf(w), E.min ? w.length : 0); return; }
      var b = e.target.closest('.quiz-option-btn');
      if (b && E && !E.done && b.getAttribute('data-q') !== null) {
        var qi = +b.getAttribute('data-q'); E.qs[qi].ch = +b.getAttribute('data-o');
        $$('#ebox .quiz-option-btn[data-q="' + qi + '"]').forEach(function (x) { if (x === b) x.setAttribute('data-state', 'selected'); else x.removeAttribute('data-state'); });
        countAnswered();
      }
    });

    /* ---------- التنقل ---------- */
    var VIEWS = ['study', 'cards', 'numbers', 'exam'];
    function route() {
      var h = (location.hash || '#study').slice(1), v = VIEWS.indexOf(h) >= 0 ? h : 'study';
      $$('.view').forEach(function (x) { x.classList.toggle('on', x.id === 'v-' + v); });
      $$('#nav a').forEach(function (a) { if (a.getAttribute('data-v') === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      if (v === 'cards') showCard(-1);
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', route);

    setLevel(S.level || 1); setRecall(!!S.recall);
    paint(); drawQuick(); drawNums(''); examSetup(); route();
  }

  function start() { try { boot(); } catch (e) { console.error(e); try { fail('خطأ برمجي: ' + String(e.message).replace(/</g, '&lt;')); } catch (e2) {} } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();