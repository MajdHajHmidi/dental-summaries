(function () {
  'use strict';
  var CSS = ":root{--bg:#eef3f5;--card:#fff;--text:#16262d;--muted:#5b6d75;--line:#d5e0e4;--pri:#0e6f7c;--on-pri:#fff;--pri-soft:#e1f0f2;--ok:#26734a;--ok-soft:#e3f2e9;--bad:#b3261e;--bad-soft:#fbe8e6;--warn:#a85f00}\n@media(prefers-color-scheme:dark){:root{--bg:#0e171b;--card:#162125;--text:#e5eef1;--muted:#9bb0b8;--line:#2a3b41;--pri:#56c4d2;--on-pri:#06262c;--pri-soft:#16373d;--ok:#6fcf97;--ok-soft:#173226;--bad:#ff8f86;--bad-soft:#3a1e1b;--warn:#f0b35a}}\n*{box-sizing:border-box}\nhtml{scroll-padding-top:70px}\nbody{margin:0;background:var(--bg);color:var(--text);font-family:\"Segoe UI\",Tahoma,\"Noto Sans Arabic\",Arial,sans-serif;font-size:17px;line-height:1.85}\n.muted{color:var(--muted);font-size:.9em}\n.ctr{text-align:center}\nnav{position:sticky;top:0;z-index:5;display:flex;gap:6px;padding:8px 12px;background:var(--card);border-bottom:1px solid var(--line);overflow-x:auto}\nnav a{flex:1;white-space:nowrap;text-align:center;padding:8px 14px;border-radius:10px;text-decoration:none;color:var(--text);font-weight:600;font-size:15px}\nnav a.on{background:var(--pri);color:var(--on-pri)}\n.wrap{max-width:860px;margin:0 auto;padding:14px 14px 70px}\n.view{display:none}.view.on{display:block}\n.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin:0 0 14px}\nh1{font-size:1.7em;line-height:1.35;margin:0}\nh2{font-size:1.2em;margin:0 0 6px;line-height:1.5}\nh3{font-size:1.05em;margin:4px 0 8px;line-height:1.6}\nh2 small{font-weight:400;color:var(--muted);font-size:.7em;margin-inline-start:6px}\n.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}\n.btn{min-height:44px;padding:8px 16px;border-radius:10px;border:1px solid var(--pri);background:var(--card);color:var(--pri);font:inherit;font-weight:600;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}\n.btn.pri{background:var(--pri);color:var(--on-pri)}\n.btn.ok{background:var(--ok-soft);color:var(--ok);border-color:var(--ok)}\n.btn.bad{background:var(--bad-soft);color:var(--bad);border-color:var(--bad)}\n.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}\n.chips button{min-height:44px;padding:6px 18px;border-radius:999px;border:1px solid var(--pri);background:var(--card);color:var(--pri);font:inherit;font-weight:600;cursor:pointer}\n.chips button[aria-pressed=true]{background:var(--pri);color:var(--on-pri)}\n.prog{flex:1 1 160px;height:10px;border-radius:999px;background:var(--pri-soft);overflow:hidden}\n.prog div{height:100%;width:0;background:var(--ok);transition:width .25s}\nol.map{list-style:none;margin:8px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}\nol.map a{display:flex;gap:8px;align-items:center;min-height:44px;padding:6px 12px;border:1px solid var(--line);border-radius:10px;color:var(--text);text-decoration:none;font-weight:600;font-size:.92em}\nol.map a.isdone{background:var(--ok-soft);border-color:var(--ok)}\n.num{display:inline-flex;width:26px;height:26px;border-radius:50%;background:var(--pri);color:var(--on-pri);font-size:.8em;align-items:center;justify-content:center;flex:none;font-weight:700}\n.sec .sh{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:flex-start}\n.sec .sh>div{display:flex;gap:10px;align-items:flex-start;flex:1 1 260px}\n.sec.isdone{border-inline-start:5px solid var(--ok)}\n.body table{border-collapse:collapse;display:block;overflow-x:auto;margin:8px 0}\n.body th,.body td{border:1px solid var(--line);padding:6px 10px;text-align:start}\n.body th{background:var(--pri-soft)}\n.body ul,.body ol{padding-inline-start:22px;margin:6px 0}\n.body p{margin:6px 0}\n.lv2,.lv3{margin-top:12px;padding-inline-start:12px}\n.lv2{border-inline-start:3px solid var(--pri)}\n.lv3{border-inline-start:3px solid var(--warn)}\nbody[data-level=\"1\"] .lv2,body[data-level=\"1\"] .lv3,body[data-level=\"1\"] .imgs,body[data-level=\"2\"] .lv3{display:none}\n.imgs figure{margin:14px 0 0}\n.imgs img{max-width:100%;height:auto;border:1px solid var(--line);border-radius:10px;background:#fff}\n.imgs figcaption{color:var(--muted);font-size:.88em;margin-top:4px}\nbody.recall .sec:not(.shown) .body{filter:blur(8px);cursor:pointer;user-select:none}\n.recall-hint{display:none}\nbody.recall .sec:not(.shown) .recall-hint{display:block}\n.opt{display:block;width:100%;text-align:start;margin:6px 0;padding:10px 14px;min-height:44px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--text);font:inherit;cursor:pointer}\ndiv.opt{cursor:default}\n.opt.sel{border-color:var(--pri);background:var(--pri-soft)}\n.opt.right{background:var(--ok-soft);border-color:var(--ok);color:var(--ok);font-weight:700}\n.opt.wrong{background:var(--bad-soft);border-color:var(--bad);color:var(--bad);font-weight:700}\n.fb{margin-top:8px;padding:10px 12px;border-radius:10px;background:var(--pri-soft);font-size:.95em}\n.fc{min-height:210px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;font-size:1.2em;cursor:pointer;padding:24px}\n.tw{overflow-x:auto}\ntable.nums{border-collapse:collapse;width:100%;background:var(--card)}\ntable.nums th,table.nums td{border:1px solid var(--line);padding:8px 12px;text-align:start;vertical-align:top}\ntable.nums th{background:var(--pri-soft)}\ninput[type=text],input[type=number],select{font:inherit;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--text);min-height:44px}\ninput[type=text]{width:100%;margin-bottom:10px}\nlabel{display:block;margin:10px 0}\nlabel select,label input{margin-inline-start:8px}\n.ebar{position:sticky;top:60px;z-index:4;display:flex;gap:12px;align-items:center;justify-content:space-between;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px 14px;margin-bottom:12px}\n:focus-visible{outline:3px solid var(--pri);outline-offset:2px}";
  var EXTRA = '.body img{max-width:100%;height:auto;border:1px solid var(--line);border-radius:10px;background:#fff;margin:8px 0}' +
    '.body figure{margin:10px 0}.body figcaption{color:var(--muted);font-size:.88em}' +
    '.warnbox{background:var(--bad-soft);border:1px solid var(--bad);border-radius:12px;padding:10px 16px;margin:0 0 14px}' +
    '.warnbox ul{margin:6px 0;padding-inline-start:22px}';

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

    /* ---------- الواجهة ---------- */
    var st = document.createElement('style'); st.textContent = CSS + EXTRA; document.head.appendChild(st);
    if (!document.querySelector('meta[name=viewport]')) {
      var mv = document.createElement('meta'); mv.name = 'viewport'; mv.content = 'width=device-width,initial-scale=1'; document.head.appendChild(mv);
    }
    document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl';
    document.title = D.title;
    document.body.setAttribute('data-level', '1');
    document.body.insertAdjacentHTML('afterbegin', UI);

    var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); };
    var shuf = function (a) { return a.map(function (x) { return [Math.random(), x]; }).sort(function (p, q) { return p[0] - q[0]; }).map(function (x) { return x[1]; }); };

    var KEY = 'lec:' + D.id;
    var S = {level: 1, done: [], recall: false, quick: {}, cards: {}, tick: 0, best: null};
    try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
    var save = function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

    /* ---------- الدراسة ---------- */
    $('#t').textContent = D.title;
    $('#sub').textContent = D.subtitle;
    if (warns.length) {
      $('#warn').innerHTML = '<div class="warnbox"><b>تنبيه: الصفحة ناقصة أو فيها أخطاء بنيوية</b><ul>' + warns.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul></div>';
    }
    var LV = [['1', '١ — الخريطة'], ['2', '٢ — التفاصيل'], ['3', '٣ — الشامل']];
    $('#levels').innerHTML = LV.map(function (l) { return '<button type="button" data-l="' + l[0] + '" aria-pressed="false">' + l[1] + '</button>'; }).join('');
    function setLevel(n) {
      S.level = n; document.body.setAttribute('data-level', n);
      $$('#levels button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') == n)); });
      save();
    }
    $('#map').innerHTML = D.sections.map(function (s, i) { return '<li><a href="#" data-i="' + i + '"><span class="num">' + (i + 1) + '</span><span>' + esc(s.title) + '</span></a></li>'; }).join('');
    $('#secs').innerHTML = D.sections.map(function (s, i) {
      return '<article class="card sec" id="sec-' + i + '" data-i="' + i + '"><div class="sh"><div><span class="num">' + (i + 1) + '</span><h2>' + esc(s.title) + (s.en ? ' <small dir="ltr">' + esc(s.en) + '</small>' : '') + '</h2></div>' +
        '<button type="button" class="btn done" data-i="' + i + '"></button></div>' +
        '<p class="muted recall-hint">اضغط على المحتوى لإظهاره بعد ما تحاول تتذكره</p>' +
        '<div class="body"><div class="lv1">' + s.l1 + '</div>' + (s.l2 ? '<div class="lv2">' + s.l2 + '</div>' : '') + (s.l3 ? '<div class="lv3">' + s.l3 + '</div>' : '') + '</div></article>';
    }).join('');

    function paint() {
      var n = D.sections.length, d = S.done.length;
      $('#pl').textContent = 'المراجَع: ' + d + ' / ' + n;
      $('#pf').style.width = (n ? d / n * 100 : 0) + '%';
      $$('.sec').forEach(function (a) {
        var on = S.done.indexOf(+a.getAttribute('data-i')) >= 0;
        a.classList.toggle('isdone', on);
        a.querySelector('.done').textContent = on ? 'تمت المراجعة ✓' : 'تحديد كمُراجَع';
      });
      $$('#map a').forEach(function (a) { a.classList.toggle('isdone', S.done.indexOf(+a.getAttribute('data-i')) >= 0); });
    }
    function setRecall(on) {
      S.recall = on; document.body.classList.toggle('recall', on);
      $$('.sec').forEach(function (a) { a.classList.remove('shown'); });
      $('#recallBtn').textContent = on ? 'إيقاف وضع التسميع' : 'وضع التسميع (طمس المحتوى)';
      save();
    }
    $('#levels').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setLevel(+b.getAttribute('data-l')); });
    $('#recallBtn').onclick = function () { setRecall(!S.recall); };
    $('#map').addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      e.preventDefault();
      var el = $('#sec-' + a.getAttribute('data-i')); if (el && el.scrollIntoView) el.scrollIntoView({behavior: 'smooth'});
    });
    $('#secs').addEventListener('click', function (e) {
      var b = e.target.closest('.done');
      if (b) {
        var i = +b.getAttribute('data-i'), k = S.done.indexOf(i);
        if (k < 0) S.done.push(i); else S.done.splice(k, 1);
        paint(); save(); return;
      }
      var body = e.target.closest('.body');
      if (body && S.recall) { var sec = body.closest('.sec'); if (!sec.classList.contains('shown')) { sec.classList.add('shown'); e.preventDefault(); } }
    });

    /* ---------- الاختبار السريع ---------- */
    var QN = Math.min(4, D.quiz.length);
    function drawQuick() {
      var ok = 0;
      $('#qlist').innerHTML = D.quiz.slice(0, QN).map(function (q, i) {
        var ch = S.quick[i], has = typeof ch === 'number';
        if (has && ch === q.answer) ok++;
        return '<div class="qc"><div class="muted">' + esc(q.topic) + '</div><h3>' + (i + 1) + '. ' + q.q + '</h3>' +
          q.options.map(function (o, j) { return '<button type="button" class="opt ' + (has ? (j === q.answer ? 'right' : (j === ch ? 'wrong' : '')) : '') + '" ' + (has ? 'disabled' : '') + ' data-q="' + i + '" data-o="' + j + '">' + o + '</button>'; }).join('') +
          (has && q.explain ? '<div class="fb">' + q.explain + '</div>' : '') + '</div>';
      }).join('') || '<p class="muted">لا أسئلة لهذه المحاضرة.</p>';
      $('#qscore').textContent = QN ? 'النتيجة: ' + ok + ' / ' + QN : '';
    }
    $('#qlist').addEventListener('click', function (e) {
      var b = e.target.closest('.opt'); if (!b || b.disabled) return;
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
      if (!D.cards.length) { box.innerHTML = '<div class="card">لا بطاقات لهذه المحاضرة.</div>'; return; }
      if (!d.length) { box.innerHTML = '<div class="card fc">🎉 أتقنت كل البطاقات</div><div class="row"><button type="button" class="btn" id="creset">إعادة من البداية</button></div>'; return; }
      var next = d.filter(function (i) { return i !== prev; })[0];
      cur = next === undefined ? d[0] : next; flipped = false; drawCard();
    }
    function drawCard() {
      var c = D.cards[cur];
      $('#cardbox').innerHTML = '<div class="card fc" id="fc">' + (flipped ? '<div class="muted">الجواب</div>' + c.a : '<div class="muted">السؤال</div>' + c.q) + '</div>' +
        (flipped ? '<div class="row"><button type="button" class="btn bad" id="cno">ما عرفتها</button><button type="button" class="btn ok" id="cyes">عرفتها</button></div>' : '<p class="muted ctr">اضغط على البطاقة لقلبها</p>');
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
      $('#ntb').innerHTML = rows.map(function (n) { return '<tr><td>' + n.topic + '</td><td dir="auto"><b>' + n.value + '</b></td><td>' + n.meaning + '</td></tr>'; }).join('') || '<tr><td colspan="3">لا نتائج</td></tr>';
    }
    $('#nfilter').addEventListener('input', function (e) { drawNums(e.target.value); });

    /* ---------- الامتحان ---------- */
    var E = null, timer = null;
    function examSetup() {
      clearInterval(timer); E = null;
      var n = D.quiz.length;
      if (!n) { $('#ebox').innerHTML = '<div class="card">لا أسئلة لهذه المحاضرة.</div>'; return; }
      var counts = [10, 15, 20, n].filter(function (x, i, a) { return x <= n && a.indexOf(x) === i; });
      var def = counts[counts.length - 1];
      $('#ebox').innerHTML = '<div class="card"><h2>امتحان</h2><p class="muted">أسئلة بترتيب عشوائي وبدون تلميحات، والتصحيح بالنهاية.' + (S.best != null ? ' أفضل نتيجة لك: ' + S.best + '%' : '') + '</p>' +
        '<label>عدد الأسئلة <select id="ecount">' + counts.map(function (c) { return '<option value="' + c + '"' + (c === def ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></label>' +
        '<label>الوقت بالدقائق (0 = بدون مؤقت) <input id="emin" type="number" min="0" value="' + def + '"></label>' +
        '<button type="button" class="btn pri" id="estart">ابدأ الامتحان</button></div>';
      $('#ecount').onchange = function (e) { $('#emin').value = e.target.value; };
    }
    function startExam(ids, min) {
      clearInterval(timer);
      E = {min: min, end: min ? Date.now() + min * 60000 : 0, done: false, wrong: [],
        qs: ids.map(function (i) { var q = D.quiz[i]; return {i: i, q: q.q, explain: q.explain, ch: null, opts: shuf(q.options.map(function (t, j) { return {t: t, ok: j === q.answer}; }))}; })};
      $('#ebox').innerHTML = '<div class="ebar"><span>' + (min ? '⏱ <b id="etime"></b>' : '') + '</span><span id="ecnt"></span><button type="button" class="btn pri" id="efin">إنهاء وتصحيح</button></div>' +
        E.qs.map(function (q, i) {
          return '<div class="card qc"><div class="muted">سؤال ' + (i + 1) + '</div><h3>' + q.q + '</h3>' +
            q.opts.map(function (o, j) { return '<button type="button" class="opt" data-q="' + i + '" data-o="' + j + '">' + o.t + '</button>'; }).join('') + '</div>';
        }).join('');
      countAnswered();
      if (min) { timer = setInterval(tickExam, 1000); tickExam(); }
      window.scrollTo(0, 0);
    }
    function countAnswered() { var el = $('#ecnt'); if (el && E) el.textContent = E.qs.filter(function (q) { return q.ch !== null; }).length + ' / ' + E.qs.length; }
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
      $('#ebox').innerHTML = '<div class="card"><h2>النتيجة: ' + ok + ' / ' + n + ' (' + pct + '%)</h2><div class="row">' +
        (E.wrong.length ? '<button type="button" class="btn pri" id="eretry">إعادة الأخطاء فقط (' + E.wrong.length + ')</button>' : '') +
        '<button type="button" class="btn" id="enew">امتحان جديد</button></div></div>' +
        E.qs.map(function (q, i) {
          return '<div class="card qc"><div class="muted">سؤال ' + (i + 1) + ' — ' + (right(q) ? '✓ صحيح' : (q.ch === null ? '✗ بدون إجابة' : '✗ خطأ')) + '</div><h3>' + q.q + '</h3>' +
            q.opts.map(function (o, j) { return '<div class="opt ' + (o.ok ? 'right' : (q.ch === j ? 'wrong' : '')) + '">' + o.t + '</div>'; }).join('') +
            (q.explain ? '<div class="fb">' + q.explain + '</div>' : '') + '</div>';
        }).join('');
      window.scrollTo(0, 0);
    }
    $('#ebox').addEventListener('click', function (e) {
      if (e.target.closest('#estart')) { startExam(shuf(D.quiz.map(function (_, i) { return i; })).slice(0, +$('#ecount').value), Math.max(0, +$('#emin').value || 0)); return; }
      if (e.target.closest('#efin')) { finishExam(); return; }
      if (e.target.closest('#enew')) { examSetup(); return; }
      if (e.target.closest('#eretry')) { var w = E.wrong.slice(); startExam(shuf(w), E.min ? w.length : 0); return; }
      var b = e.target.closest('.opt');
      if (b && E && !E.done && b.getAttribute('data-q') !== null) {
        var qi = +b.getAttribute('data-q'); E.qs[qi].ch = +b.getAttribute('data-o');
        $$('#ebox .opt[data-q="' + qi + '"]').forEach(function (x) { x.classList.toggle('sel', x === b); });
        countAnswered();
      }
    });

    /* ---------- التنقل ---------- */
    var VIEWS = ['study', 'cards', 'numbers', 'exam'];
    function route() {
      var h = (location.hash || '#study').slice(1), v = VIEWS.indexOf(h) >= 0 ? h : 'study';
      $$('.view').forEach(function (x) { x.classList.toggle('on', x.id === 'v-' + v); });
      $$('#nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-v') === v); });
      if (v === 'cards') showCard(-1);
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', route);

    setLevel(S.level || 1); setRecall(!!S.recall);
    paint(); drawQuick(); drawNums(''); examSetup(); route();
  }

  var UI = "<nav id=\"nav\">\n  <a href=\"#study\" data-v=\"study\">الدراسة</a>\n  <a href=\"#cards\" data-v=\"cards\">البطاقات</a>\n  <a href=\"#numbers\" data-v=\"numbers\">الأرقام</a>\n  <a href=\"#exam\" data-v=\"exam\">الامتحان</a>\n</nav>\n<div class=\"wrap\">\n\n<section class=\"view\" id=\"v-study\">\n  <div id=\"warn\"></div>\n  <header class=\"card\">\n    <h1 id=\"t\"></h1>\n    <p class=\"muted\" id=\"sub\" style=\"margin:4px 0 0\"></p>\n    <div class=\"chips\" id=\"levels\" role=\"group\" aria-label=\"مستوى التفصيل\"></div>\n    <div class=\"row\">\n      <div class=\"prog\"><div id=\"pf\"></div></div>\n      <span id=\"pl\" class=\"muted\"></span>\n    </div>\n    <div class=\"row\"><button class=\"btn\" id=\"recallBtn\"></button></div>\n  </header>\n  <div class=\"card\">\n    <h2>خريطة المحاضرة</h2>\n    <ol class=\"map\" id=\"map\"></ol>\n  </div>\n  <div id=\"secs\"></div>\n  <div class=\"card\" id=\"quick\">\n    <div class=\"row\" style=\"justify-content:space-between;margin:0 0 6px\"><h2 style=\"margin:0\">اختبار سريع</h2><span class=\"muted\" id=\"qscore\"></span></div>\n    <div id=\"qlist\"></div>\n    <div class=\"row\"><button class=\"btn\" id=\"qreset\">إعادة الاختبار</button><a class=\"btn pri\" href=\"#exam\">امتحان كامل</a></div>\n  </div>\n</section>\n\n<section class=\"view\" id=\"v-cards\">\n  <div class=\"card\">\n    <div class=\"row\" style=\"justify-content:space-between;margin:0\"><h2 style=\"margin:0\">البطاقات</h2><span class=\"muted\" id=\"cstat\"></span></div>\n    <p class=\"muted\" style=\"margin:6px 0 0\">البطاقة اللي ما عرفتها بترجع لك بعد شوي، واللي عرفتها 3 مرات بتصير متقنة.</p>\n  </div>\n  <div id=\"cardbox\"></div>\n</section>\n\n<section class=\"view\" id=\"v-numbers\">\n  <div class=\"card\">\n    <h2>الأرقام والتصنيفات</h2>\n    <input type=\"text\" id=\"nfilter\" placeholder=\"ابحث بين الأرقام والقواعد\">\n    <div class=\"tw\"><table class=\"nums\"><thead><tr><th>الموضوع</th><th>الرقم / القاعدة</th><th>المعنى</th></tr></thead><tbody id=\"ntb\"></tbody></table></div>\n  </div>\n</section>\n\n<section class=\"view\" id=\"v-exam\">\n  <div id=\"ebox\"></div>\n</section>\n\n</div>";
  function start() { try { boot(); } catch (e) { console.error(e); try { fail('خطأ برمجي: ' + String(e.message).replace(/</g, '&lt;')); } catch (e2) {} } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
