/* Wydarzenia Radomsko i okolice – lekka PWA bez frameworków i bez serwera. */
(function () {
  'use strict';

  var TZ = 'Europe/Warsaw';
  var MAIL = 'kontakt@radomskolastminute.pl';
  var SITE = 'https://wydarzenia.radomskolastminute.pl/';
  var LS_KEY = 'wr_saved_v1';

  var CATS = {
    koncert: '🎵 Koncerty',
    teatr: '🎭 Teatr i kabaret',
    wystawa: '🖼️ Wystawy',
    kino: '🎬 Kino',
    sport: '🏃 Sport i rekreacja',
    dzieci: '🧸 Dla dzieci',
    spotkanie: '💬 Spotkania',
    warsztaty: '✂️ Warsztaty',
    inne: '✨ Inne'
  };
  var DAYS = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
  var DAYS_SHORT = ['nd', 'pn', 'wt', 'śr', 'czw', 'pt', 'sb'];
  var MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];

  var state = { events: [], updated: null, when: 'dzis', cat: 'all', today: todayStr() };
  var $ = function (s) { return document.querySelector(s); };

  /* ---------- daty (wszystko liczone w czasie polskim) ---------- */
  function todayStr() {
    var q = new URLSearchParams(location.search).get('dzis'); // np. ?dzis=2026-12-05 do testów
    if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }
  function parseD(s) { var p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function fmtD(d) { return d.toISOString().slice(0, 10); }
  function addDays(s, n) { var d = parseD(s); d.setUTCDate(d.getUTCDate() + n); return fmtD(d); }
  function dow(s) { return parseD(s).getUTCDay(); }
  function niceDate(s) { var d = parseD(s); return DAYS[d.getUTCDay()] + ', ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; }
  function shortDate(s) { var d = parseD(s); return d.getUTCDate() + '.' + String(d.getUTCMonth() + 1).padStart(2, '0'); }

  // Zamiana „data + godzina w Polsce” na prawdziwy moment w czasie (obsługa czasu letniego/zimowego).
  function warsawToDate(dateStr, timeStr) {
    var p = dateStr.split('-').map(Number), t = (timeStr || '00:00').split(':').map(Number);
    var guess = Date.UTC(p[0], p[1] - 1, p[2], t[0], t[1]);
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date(guess));
    var g = {}; parts.forEach(function (x) { g[x.type] = +x.value; });
    var asLocal = Date.UTC(g.year, g.month - 1, g.day, g.hour, g.minute);
    return new Date(guess - (asLocal - guess));
  }

  function span(e) {
    var start = e.date || state.updated || state.today;
    var end = e.endDate || e.date || start;
    return { start: start, end: end };
  }
  function isOngoing(e) { var s = span(e); return s.start !== s.end; }

  function rangeFor(when) {
    var t = state.today, d = dow(t);
    if (when === 'dzis') return [t, t];
    if (when === 'jutro') return [addDays(t, 1), addDays(t, 1)];
    if (when === 'weekend') {
      if (d === 0) return [t, t];
      if (d === 6) return [t, addDays(t, 1)];
      if (d === 5) return [t, addDays(t, 2)];
      var fri = addDays(t, 5 - d);
      return [fri, addDays(fri, 2)];
    }
    return [t, '9999-12-31'];
  }

  /* ---------- zapisane ---------- */
  function getSaved() { try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch (e) { return {}; } }
  function setSaved(o) { try { localStorage.setItem(LS_KEY, JSON.stringify(o)); } catch (e) { toast('Nie udało się zapisać na tym urządzeniu'); } }
  function isSaved(id) { return !!getSaved()[id]; }
  function toggleSaved(e) {
    var s = getSaved();
    if (s[e.id]) { delete s[e.id]; toast('Usunięto z zapisanych'); }
    else { s[e.id] = e; toast('Zapisano ⭐'); }
    setSaved(s); renderAll();
  }

  /* ---------- widoki ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function cardHTML(e, showDay) {
    var box;
    if (isOngoing(e)) box = '<b>🖼️</b><small>do ' + shortDate(span(e).end) + '</small>';
    else if (showDay) box = '<b>' + shortDate(e.date) + '</b><small>' + DAYS_SHORT[dow(e.date)] + (e.time ? ' ' + e.time : '') + '</small>';
    else box = '<b>' + (e.time || '—') + '</b><small>' + (e.time ? DAYS_SHORT[dow(e.date)] : 'godz. u org.') + '</small>';
    var on = isSaved(e.id);
    return '<div class="card" role="button" tabindex="0" data-id="' + esc(e.id) + '">' +
      '<div class="when-box">' + box + '</div>' +
      '<div class="card-main"><h3>' + esc(e.title) + '</h3><p>' + esc(e.place) + '</p>' +
      '<span class="tag">' + esc(CATS[e.category] || CATS.inne) + '</span></div>' +
      '<button class="star' + (on ? ' on' : '') + '" data-star="' + esc(e.id) + '" aria-label="' + (on ? 'Usuń z zapisanych' : 'Zapisz') + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>';
  }

  function sortEvents(a, b) {
    var A = (a.date || '0000') + (a.time || '99'), B = (b.date || '0000') + (b.time || '99');
    return A < B ? -1 : A > B ? 1 : 0;
  }

  function renderCats() {
    var present = {};
    state.events.forEach(function (e) { present[e.category || 'inne'] = true; });
    var html = '<button class="chip' + (state.cat === 'all' ? ' active' : '') + '" data-cat="all">Wszystkie</button>';
    Object.keys(CATS).forEach(function (k) {
      if (present[k]) html += '<button class="chip' + (state.cat === k ? ' active' : '') + '" data-cat="' + k + '">' + CATS[k] + '</button>';
    });
    $('#cats').innerHTML = html;
  }

  function renderList() {
    var r = rangeFor(state.when);
    var items = state.events.filter(function (e) {
      var s = span(e);
      if (s.end < state.today) return false;
      if (state.cat !== 'all' && (e.category || 'inne') !== state.cat) return false;
      return s.start <= r[1] && s.end >= r[0];
    }).sort(sortEvents);

    var label = {
      dzis: 'Dziś, ' + niceDate(r[0]),
      jutro: 'Jutro, ' + niceDate(r[0]),
      weekend: r[0] === r[1] ? 'Weekend: ' + niceDate(r[0]) : 'Weekend: ' + shortDate(r[0]) + '–' + shortDate(r[1]),
      wszystko: 'Wszystkie nadchodzące'
    }[state.when];
    $('#rangeLabel').textContent = label;

    if (!items.length) {
      var next = state.when !== 'wszystko' ? '<br><button class="btn ghost" data-goto="wszystko">Pokaż wszystkie nadchodzące</button>' : '';
      $('#list').innerHTML = '<div class="empty">Brak wydarzeń w tym terminie' + (state.cat !== 'all' ? ' i kategorii' : '') + '.' + next + '</div>';
      return;
    }

    var ongoing = items.filter(isOngoing), single = items.filter(function (e) { return !isOngoing(e); });
    var html = '', multiDay = r[0] !== r[1], last = null;
    single.forEach(function (e) {
      if (multiDay && e.date !== last) { html += '<div class="daylabel">' + niceDate(e.date) + '</div>'; last = e.date; }
      html += cardHTML(e, false);
    });
    if (ongoing.length) {
      html += '<div class="daylabel">Trwa – wystawy</div>';
      ongoing.forEach(function (e) { html += cardHTML(e, false); });
    }
    $('#list').innerHTML = html;
  }

  function renderSaved() {
    var s = getSaved(), ids = Object.keys(s);
    // odśwież dane zapisanych, jeśli wydarzenie nadal jest w events.json
    var byId = {}; state.events.forEach(function (e) { byId[e.id] = e; });
    var list = ids.map(function (id) { return byId[id] || s[id]; }).sort(sortEvents);
    var future = list.filter(function (e) { return span(e).end >= state.today; });
    var past = list.filter(function (e) { return span(e).end < state.today; });

    var badge = $('#savedCount');
    badge.hidden = !future.length; badge.textContent = future.length;
    $('#icsAll').hidden = future.length < 2;

    if (!list.length) {
      $('#savedList').innerHTML = '<div class="empty">Nic jeszcze nie zapisano.<br>Stuknij ☆ przy wydarzeniu w zakładce Odkrywaj.</div>';
      return;
    }
    var html = future.map(function (e) { return cardHTML(e, true); }).join('');
    if (past.length) html += '<div class="daylabel">Minione</div>' + past.map(function (e) { return cardHTML(e, true); }).join('');
    $('#savedList').innerHTML = html;
  }

  function renderMeta() {
    if (state.updated) $('#meta').innerHTML = 'Dane z oficjalnych stron: MDK, MOSiR, Muzeum Regionalne, MBP, Starostwo.<br>Aktualizacja: ' + esc(niceDate(state.updated)) + '. Zawsze sprawdź szczegóły u organizatora.';
  }

  function renderAll() { renderCats(); renderList(); renderSaved(); }

  /* ---------- szczegóły ---------- */
  function findEvent(id) {
    for (var i = 0; i < state.events.length; i++) if (state.events[i].id === id) return state.events[i];
    return getSaved()[id] || null;
  }

  function whenText(e) {
    if (isOngoing(e)) return (e.date ? 'od ' + niceDate(e.date) + ' ' : '') + 'do ' + niceDate(span(e).end);
    return niceDate(e.date) + (e.time ? ', godz. ' + e.time : ' (godzina – u organizatora)');
  }

  function openDetail(id) {
    var e = findEvent(id); if (!e) return;
    var on = isSaved(e.id);
    var timed = !!(e.time && e.date);
    var opts = timed
      ? '<option value="-P1D">1 dzień wcześniej</option><option value="-PT2H" selected>2 godziny wcześniej</option><option value="-PT30M">30 minut wcześniej</option><option value="">bez alarmu</option>'
      : '<option value="-PT15H" selected>dzień wcześniej o 9:00</option><option value="PT8H">tego dnia o 8:00</option><option value="">bez alarmu</option>';
    var html =
      '<button class="close" aria-label="Zamknij" data-close>✕</button>' +
      '<span class="tag">' + esc(CATS[e.category] || CATS.inne) + '</span>' +
      '<h2>' + esc(e.title) + '</h2>' +
      '<dl><dt>Kiedy</dt><dd>' + esc(whenText(e)) + '</dd>' +
      '<dt>Gdzie</dt><dd>' + esc(e.place) + (e.address ? '<br><small>' + esc(e.address) + '</small>' : '') + '</dd>' +
      (e.organizer ? '<dt>Organizator</dt><dd>' + esc(e.organizer) + '</dd>' : '') +
      '<dt>Wstęp</dt><dd>' + esc(e.price || 'sprawdź u organizatora') + '</dd></dl>' +
      (e.description ? '<p>' + esc(e.description) + '</p>' : '') +
      '<div class="btns"><button class="btn' + (on ? '' : ' ghost') + '" data-star="' + esc(e.id) + '">' + (on ? '★ Zapisane' : '☆ Zapisz') + '</button>' +
      '<button class="btn ghost" data-share="' + esc(e.id) + '">Udostępnij</button></div>' +
      '<div class="remind"><label>Przypomnienie w kalendarzu<select id="alarm">' + opts + '</select></label>' +
      '<button class="btn wide" data-ics="' + esc(e.id) + '">📅 Przypomnij (plik .ics)</button>' +
      '<a class="btn ghost wide" target="_blank" rel="noopener" href="' + esc(googleCalUrl(e)) + '">Dodaj w Kalendarzu Google</a></div>' +
      '<p class="source">Źródło: <a href="' + esc(e.source && e.source.url) + '" target="_blank" rel="noopener">' + esc(e.source && e.source.name) + '</a></p>';
    $('#detailBody').innerHTML = html;
    var dlg = $('#detail');
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
    history.replaceState(null, '', '#e=' + encodeURIComponent(e.id));
  }
  function closeDetail() {
    var dlg = $('#detail'); if (dlg.open) dlg.close ? dlg.close() : dlg.removeAttribute('open');
    history.replaceState(null, '', location.pathname + location.search);
  }

  /* ---------- kalendarz (.ics) ---------- */
  function icsEsc(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function utcStamp(d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  function fold(line) {
    var enc = new TextEncoder(), out = [], cur = '', bytes = 0;
    for (var ch of line) {
      var b = enc.encode(ch).length;
      if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
      cur += ch; bytes += b;
    }
    out.push(cur);
    return out.join('\r\n ');
  }
  function vevent(e, trigger) {
    var L = ['BEGIN:VEVENT', 'UID:' + e.id + '@wydarzenia.radomskolastminute.pl', 'DTSTAMP:' + utcStamp(new Date())];
    var s = span(e);
    if (e.time && e.date && !isOngoing(e)) {
      var st = warsawToDate(e.date, e.time);
      var en = e.endTime ? warsawToDate(e.date, e.endTime) : new Date(st.getTime() + 2 * 3600e3);
      L.push('DTSTART:' + utcStamp(st), 'DTEND:' + utcStamp(en));
    } else {
      var from = s.start < state.today ? state.today : s.start;
      L.push('DTSTART;VALUE=DATE:' + from.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + addDays(s.end, 1).replace(/-/g, ''));
    }
    L.push('SUMMARY:' + icsEsc(e.title));
    L.push('LOCATION:' + icsEsc([e.place, e.address].filter(Boolean).join(', ')));
    L.push('DESCRIPTION:' + icsEsc([e.description, e.price ? 'Wstęp/bilety: ' + e.price : '', 'Źródło: ' + (e.source ? e.source.url : '')].filter(Boolean).join('\n')));
    if (e.source && e.source.url) L.push('URL:' + e.source.url);
    if (trigger) L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(e.title), 'TRIGGER:' + trigger, 'END:VALARM');
    L.push('END:VEVENT');
    return L;
  }
  function downloadIcs(events, trigger, name) {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//radomskolastminute.pl//Wydarzenia//PL', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    events.forEach(function (e) {
      var tr = trigger === undefined ? ((e.time && e.date && !isOngoing(e)) ? '-PT2H' : '-PT15H') : trigger;
      lines = lines.concat(vevent(e, tr));
    });
    lines.push('END:VCALENDAR');
    var text = lines.map(fold).join('\r\n') + '\r\n';
    var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIOS) { location.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(text); return; }
    var blob = new Blob([text], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name + '.ics';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast('Pobrano plik – otwórz go, by dodać do kalendarza');
  }
  function googleCalUrl(e) {
    var s = span(e), dates;
    if (e.time && e.date && !isOngoing(e)) {
      var st = warsawToDate(e.date, e.time), en = e.endTime ? warsawToDate(e.date, e.endTime) : new Date(st.getTime() + 2 * 3600e3);
      dates = utcStamp(st) + '/' + utcStamp(en);
    } else {
      var from = s.start < state.today ? state.today : s.start;
      dates = from.replace(/-/g, '') + '/' + addDays(s.end, 1).replace(/-/g, '');
    }
    var p = new URLSearchParams({
      action: 'TEMPLATE', text: e.title, dates: dates, ctz: TZ,
      location: [e.place, e.address].filter(Boolean).join(', '),
      details: [e.description, e.source ? 'Źródło: ' + e.source.url : ''].filter(Boolean).join('\n')
    });
    return 'https://calendar.google.com/calendar/render?' + p.toString();
  }

  /* ---------- udostępnianie ---------- */
  function share(e) {
    var url = SITE + '#e=' + encodeURIComponent(e.id);
    var text = e.title + ' – ' + whenText(e) + ', ' + e.place;
    if (navigator.share) { navigator.share({ title: e.title, text: text, url: url }).catch(function () {}); return; }
    copy(text + '\n' + url, 'Skopiowano link');
  }
  function copy(text, msg) {
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { toast(msg); }, function () { prompt('Skopiuj:', text); });
    else prompt('Skopiuj:', text);
  }

  /* ---------- formularz „Dodaj” ---------- */
  function formText(f) {
    var d = new FormData(f), g = function (k) { return (d.get(k) || '').toString().trim(); };
    return [
      'Zgłoszenie wydarzenia – Wydarzenia Radomsko i okolice',
      '',
      'Nazwa: ' + g('title'),
      'Data: ' + g('date') + (g('time') ? ', godz. ' + g('time') : ''),
      'Miejsce: ' + g('place'),
      'Kategoria: ' + (CATS[g('category')] || g('category')),
      'Organizator: ' + g('organizer'),
      'Oficjalne ogłoszenie: ' + g('source'),
      'Cena / bilety: ' + (g('price') || '-'),
      'Opis: ' + (g('description') || '-'),
      'Kontakt do zgłaszającego: ' + (g('contact') || '-')
    ].join('\n');
  }
  function validate(f) {
    var bad = [];
    ['title', 'date', 'place', 'organizer', 'source'].forEach(function (k) { if (!f.elements[k].value.trim()) bad.push(k); });
    if (f.elements.source.value && !/^https?:\/\/\S+\.\S+/.test(f.elements.source.value.trim())) bad.push('source');
    if (!f.elements.ok.checked) bad.push('ok');
    var err = $('#formErr');
    if (bad.length) {
      err.textContent = bad.indexOf('ok') > -1 && bad.length === 1 ? 'Zaznacz potwierdzenie.' : 'Uzupełnij pola oznaczone * (link musi zaczynać się od https://).';
      err.hidden = false; f.elements[bad[0]].focus(); return false;
    }
    err.hidden = true; return true;
  }

  /* ---------- zakładki ---------- */
  function showTab(name) {
    ['odkrywaj', 'zapisane', 'dodaj'].forEach(function (t) {
      $('#tab-' + t).hidden = t !== name;
      document.querySelector('.tabbtn[data-tab="' + t + '"]').classList.toggle('active', t === name);
    });
    window.scrollTo(0, 0);
  }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- zdarzenia ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-star],[data-share],[data-ics],[data-close],[data-when],[data-cat],[data-tab],[data-goto],.card');
    if (!el) { if (ev.target === $('#detail')) closeDetail(); return; }
    if (el.dataset.star) { ev.stopPropagation(); var e1 = findEvent(el.dataset.star); toggleSaved(e1); if ($('#detail').open) openDetail(e1.id); return; }
    if (el.dataset.share) { share(findEvent(el.dataset.share)); return; }
    if (el.dataset.ics) { var e2 = findEvent(el.dataset.ics); downloadIcs([e2], $('#alarm').value, e2.id); if (!isSaved(e2.id)) toggleSaved(e2); return; }
    if (el.hasAttribute('data-close')) { closeDetail(); return; }
    if (el.dataset.when || el.dataset.goto) {
      state.when = el.dataset.when || el.dataset.goto;
      document.querySelectorAll('.pill').forEach(function (p) { p.classList.toggle('active', p.dataset.when === state.when); });
      renderList(); return;
    }
    if (el.dataset.cat) { state.cat = el.dataset.cat; renderCats(); renderList(); return; }
    if (el.dataset.tab) { showTab(el.dataset.tab); return; }
    if (el.classList.contains('card')) openDetail(el.dataset.id);
  });
  document.addEventListener('keydown', function (ev) {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList && ev.target.classList.contains('card')) { ev.preventDefault(); openDetail(ev.target.dataset.id); }
  });
  $('#detail').addEventListener('close', function () { history.replaceState(null, '', location.pathname + location.search); });

  $('#icsAll').addEventListener('click', function () {
    var s = getSaved(), list = Object.keys(s).map(findEvent).filter(function (e) { return e && span(e).end >= state.today; });
    downloadIcs(list, undefined, 'zapisane-wydarzenia');
  });

  var form = $('#addForm');
  var sel = $('#formCat');
  sel.innerHTML = Object.keys(CATS).map(function (k) { return '<option value="' + k + '">' + CATS[k] + '</option>'; }).join('');
  sel.value = 'inne';
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (!validate(form)) return;
    var subject = 'Zgłoszenie wydarzenia: ' + form.elements.title.value.trim();
    location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(formText(form));
    toast('Otwieram pocztę…');
  });
  $('#copyForm').addEventListener('click', function () {
    if (!validate(form)) return;
    copy(formText(form), 'Skopiowano zgłoszenie');
    $('#copyOk').hidden = false;
  });

  // instalacja (Android / Chrome)
  var deferred;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; $('#installBtn').hidden = false; });
  $('#installBtn').addEventListener('click', function () { if (!deferred) return; deferred.prompt(); deferred = null; $('#installBtn').hidden = true; });

  /* ---------- start ---------- */
  function load() {
    fetch('events.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        state.events = (data.events || []).filter(function (e) { return e && e.id && e.title && (e.date || e.endDate); });
        state.updated = data.updated || null;
        renderAll(); renderMeta();
        var m = location.hash.match(/^#e=(.+)$/);
        if (m) openDetail(decodeURIComponent(m[1]));
      })
      .catch(function () {
        $('#list').innerHTML = '<div class="empty">Nie udało się wczytać wydarzeń. Sprawdź internet i odśwież stronę.</div>';
        renderSaved();
      });
  }
  load();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
