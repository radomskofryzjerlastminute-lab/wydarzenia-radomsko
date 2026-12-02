/* Wydarzenia Radomsko i okolice – lekka PWA bez frameworków i bez serwera. */
(function () {
  'use strict';

  var TZ = 'Europe/Warsaw';
  var MAIL = 'kontakt@radomskolastminute.pl';
  var SITE = 'https://wydarzenia.radomskolastminute.pl/';
  var LS_KEY = 'wr_saved_v1';

  var CAT = {
    koncert:   { i: '🎵', n: 'Koncerty', c: '#7c3aed' },
    teatr:     { i: '🎭', n: 'Teatr i kabaret', c: '#db2777' },
    wystawa:   { i: '🖼️', n: 'Wystawy', c: '#0e7490' },
    kino:      { i: '🎬', n: 'Kino', c: '#ea580c' },
    sport:     { i: '🏃', n: 'Sport i rekreacja', c: '#2563eb' },
    dzieci:    { i: '🧸', n: 'Dla dzieci', c: '#ca8a04' },
    spotkanie: { i: '💬', n: 'Spotkania', c: '#16a34a' },
    warsztaty: { i: '✂️', n: 'Warsztaty', c: '#a16207' },
    inne:      { i: '✨', n: 'Inne', c: '#64748b' }
  };
  var CITIES = {
    radomsko:    { n: 'Radomsko', s: 'Radomsko' },
    belchatow:   { n: 'Bełchatów', s: 'Bełchatów' },
    piotrkow:    { n: 'Piotrków Trybunalski', s: 'Piotrków Tryb.' },
    czestochowa: { n: 'Częstochowa', s: 'Częstochowa' }
  };
  function cityOf(e) { return CITIES[e.city] ? e.city : 'radomsko'; }
  var CATS = {}; Object.keys(CAT).forEach(function (k) { CATS[k] = CAT[k].i + ' ' + CAT[k].n; });
  function cat(e) { return CAT[e.category] || CAT.inne; }
  var DAYS = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
  var DAYS_SHORT = ['nd', 'pn', 'wt', 'śr', 'czw', 'pt', 'sb'];
  var MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];

  var state = { events: [], updated: null, when: 'dzis', cat: 'all', city: 'all', today: todayStr() };
  try { var sc = localStorage.getItem('wr_city'); if (sc && (sc === 'all' || CITIES[sc])) state.city = sc; } catch (e) {}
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
    if (isOngoing(e)) box = '<b>' + cat(e).i + '</b><small>' + (span(e).start > state.today ? 'od ' + shortDate(span(e).start) : 'do ' + shortDate(span(e).end)) + '</small>';
    else if (showDay) box = '<b>' + shortDate(e.date) + '</b><small>' + DAYS_SHORT[dow(e.date)] + (e.time ? ' ' + e.time : '') + '</small>';
    else box = '<b>' + (e.time || '🕒') + '</b><small>' + (e.time ? DAYS_SHORT[dow(e.date)] : 'godz. u org.') + '</small>';
    var on = isSaved(e.id), c = cat(e);
    return '<div class="tile" role="button" tabindex="0" data-id="' + esc(e.id) + '" style="--c:' + c.c + '">' +
      '<div class="dd">' + box + '</div>' +
      '<div class="tb"><b>' + esc(e.title) + '</b><small>📍 ' + esc(e.place) + (state.city === 'all' || showDay ? ' · ' + esc(CITIES[cityOf(e)].s) : '') + '</small>' +
      '<span class="cat">' + c.i + ' ' + esc(c.n) + '</span></div>' +
      '<button type="button" class="star' + (on ? ' on' : '') + '" data-star="' + esc(e.id) + '" aria-label="' + (on ? 'Usuń z zapisanych' : 'Zapisz') + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>';
  }

  function sortEvents(a, b) {
    var A = (a.date || '0000') + (a.time || '99'), B = (b.date || '0000') + (b.time || '99');
    return A < B ? -1 : A > B ? 1 : 0;
  }

  function inRange(e, r) {
    var sp = span(e);
    return sp.end >= state.today && sp.start <= r[1] && sp.end >= r[0];
  }

  function cityOk(e) { return state.city === 'all' || cityOf(e) === state.city; }

  function renderCities() {
    var r = rangeFor(state.when), cnt = { all: 0 };
    state.events.forEach(function (e) {
      if (!inRange(e, r)) return;
      if (state.cat !== 'all' && (CAT[e.category] ? e.category : 'inne') !== state.cat) return;
      cnt[cityOf(e)] = (cnt[cityOf(e)] || 0) + 1; cnt.all++;
    });
    var tile = function (k, name, extra) {
      var n = cnt[k] || 0;
      return '<li class="' + (extra || '') + '"><button type="button" data-city="' + k + '" class="' + (state.city === k ? 'on' : '') + (n ? '' : ' zero') + '" aria-pressed="' + (state.city === k) + '">' +
        '<span class="ci" aria-hidden="true">📍</span><span class="cn">' + name + '</span><span class="cc">' + n + '</span></button></li>';
    };
    var html = tile('all', 'Wszystkie miasta', 'full');
    Object.keys(CITIES).forEach(function (k) { html += tile(k, CITIES[k].s); });
    $('#cities').innerHTML = html;
  }

  function renderCats() {
    renderCities();
    var r = rangeFor(state.when), cnt = { all: 0 };
    state.events.forEach(function (e) {
      if (!inRange(e, r) || !cityOk(e)) return;
      var k = CAT[e.category] ? e.category : 'inne';
      cnt[k] = (cnt[k] || 0) + 1; cnt.all++;
    });
    var tile = function (k, icon, name) {
      var n = cnt[k] || 0;
      return '<li><button type="button" data-cat="' + k + '" class="' + (state.cat === k ? 'on' : '') + (n ? '' : ' zero') + '" aria-pressed="' + (state.cat === k) + '">' +
        '<span class="ci" aria-hidden="true">' + icon + '</span><span class="cn">' + name + '</span><span class="cc">' + n + '</span></button></li>';
    };
    var html = tile('all', '📅', 'Wszystkie');
    Object.keys(CAT).forEach(function (k) { html += tile(k, CAT[k].i, CAT[k].n); });
    $('#cats').innerHTML = html;
  }

  function renderList() {
    var r = rangeFor(state.when);
    var items = state.events.filter(function (e) {
      if (state.cat !== 'all' && (CAT[e.category] ? e.category : 'inne') !== state.cat) return false;
      return cityOk(e) && inRange(e, r);
    }).sort(sortEvents);

    var label = {
      dzis: 'Dziś, ' + niceDate(r[0]),
      jutro: 'Jutro, ' + niceDate(r[0]),
      weekend: r[0] === r[1] ? 'Weekend: ' + niceDate(r[0]) : 'Weekend ' + shortDate(r[0]) + '–' + shortDate(r[1]),
      wszystko: 'Wszystkie nadchodzące'
    }[state.when];
    if (state.city !== 'all') label += ' · ' + CITIES[state.city].n;
    if (state.cat !== 'all') label += ' · ' + CAT[state.cat].n;
    $('#rangeLabel').textContent = label;

    if (!items.length) {
      var btns = '';
      if (state.city !== 'all') btns += '<button type="button" class="btn ghost" data-city="all">Pokaż wszystkie miasta</button> ';
      if (state.cat !== 'all') btns += '<button type="button" class="btn ghost" data-cat="all">Pokaż wszystkie kategorie</button> ';
      if (state.when !== 'wszystko') btns += '<button type="button" class="btn ghost" data-goto="wszystko">Pokaż wszystkie terminy</button>';
      $('#list').innerHTML = '<div class="empty">Brak wydarzeń w tym terminie' + (state.cat !== 'all' ? ' i kategorii' : '') + '.<br>' + btns + '</div>';
      return;
    }

    var ongoing = items.filter(isOngoing), single = items.filter(function (e) { return !isOngoing(e); });
    var multiDay = r[0] !== r[1], html = '', group = [], last = null;
    var flush = function () { if (group.length) html += '<div class="tiles">' + group.join('') + '</div>'; group = []; };
    single.forEach(function (e) {
      if (multiDay && e.date !== last) { flush(); html += '<p class="mh">' + niceDate(e.date) + '</p>'; last = e.date; }
      group.push(cardHTML(e, false));
    });
    flush();
    if (ongoing.length) {
      html += '<p class="mh">Kilkudniowe – jarmarki, wystawy, cykle</p>';
      ongoing.forEach(function (e) { group.push(cardHTML(e, false)); });
      flush();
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
      $('#savedList').innerHTML = '<div class="empty">Nic jeszcze nie zapisano.<br>Stuknij ☆ przy wydarzeniu w zakładce Odkrywaj.<br><button type="button" class="btn" data-tab="odkrywaj">🧭 Odkrywaj wydarzenia</button></div>';
      return;
    }
    var html = '<div class="tiles">' + future.map(function (e) { return cardHTML(e, true); }).join('') + '</div>';
    if (past.length) html += '<p class="mh">Minione</p><div class="tiles">' + past.map(function (e) { return cardHTML(e, true); }).join('') + '</div>';
    $('#savedList').innerHTML = html;
  }

  function renderMeta() {
    if (state.updated) $('#akt').textContent = ' Wydarzenia zaktualizowane ' + shortDate(state.updated) + '.' + state.updated.slice(0, 4) + '.';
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
    var c = cat(e);
    var html =
      '<div class="hero"><p class="hero-k">' + c.i + ' ' + esc(c.n) + '</p>' +
      '<h2>' + esc(e.title) + '</h2><p class="hero-d">' + esc(whenText(e)) + '</p>' +
      '<button type="button" class="close" aria-label="Zamknij" data-close>✕</button></div>' +
      '<ul class="info">' +
      '<li><span class="ii">📍</span><div><b>' + esc(e.place) + '</b><small>' + esc(e.address || CITIES[cityOf(e)].n) + '</small></div></li>' +
      (e.organizer ? '<li><span class="ii">🏛️</span><div><small>Organizator</small>' + esc(e.organizer) + '</div></li>' : '') +
      '<li><span class="ii">🎟️</span><div><small>Wstęp</small>' + esc(e.price || 'sprawdź u organizatora') + '</div></li></ul>' +
      (e.description ? '<p class="desc">' + esc(e.description) + '</p>' : '') +
      '<div class="acts"><button type="button" class="btn' + (on ? '' : ' ghost') + '" data-star="' + esc(e.id) + '">' + (on ? '★ Zapisane' : '☆ Zapisz') + '</button>' +
      '<button type="button" class="btn ghost" data-share="' + esc(e.id) + '">📤 Udostępnij</button></div>' +
      '<div class="rem"><label class="lbl">🔔 Przypomnienie w kalendarzu<select class="sel" id="alarm">' + opts + '</select></label>' +
      '<button type="button" class="btn wide" data-ics="' + esc(e.id) + '">📅 Przypomnij</button>' +
      '<a class="btn ghost wide" target="_blank" rel="noopener" href="' + esc(googleCalUrl(e)) + '">Dodaj w Kalendarzu Google</a></div>' +
      '<p class="src">Źródło: <a href="' + esc(e.source && e.source.url) + '" target="_blank" rel="noopener">' + esc(e.source && e.source.name) + '</a></p>';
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
      'Miasto: ' + (CITIES[g('city')] ? CITIES[g('city')].n : 'inna miejscowość'),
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

  /* ---------- wygląd: motywy i tła ---------- */
  var LOOK_KEY = 'wr_look';
  // sw = kolory na podglądzie: nagłówek, przyciski, akcent
  var THEMES = [
    { id: 'radosny',    n: 'Radosny',            d: 'Fiolet, róż i pomarańcz jak na naklejkach', sw: ['#7c3aed', '#db2777', '#f97316'] },
    { id: 'zielony',    n: 'Klasyczny',          d: 'Spokojna zieleń parku',                sw: ['#14532d', '#166534', '#facc15'] },
    { id: 'scena',      n: 'Scena MDK',          d: 'Teatralna kurtyna i złote reflektory',  sw: ['#5e1010', '#8b1a1a', '#f2b632'] },
    { id: 'koncert',    n: 'Koncert nocą',       d: 'Fiolet i róż scenicznych świateł',      sw: ['#2e1065', '#5b21b6', '#f472b6'] },
    { id: 'ratusz',     n: 'Muzeum w ratuszu',   d: 'Cegła, sepia i stare fotografie',       sw: ['#5a2d0c', '#7c3f12', '#e0b062'] },
    { id: 'aquara',     n: 'Aquara',             d: 'Błękit basenu i sportu',                sw: ['#0c4a6e', '#0b6a9a', '#5eead4'] },
    { id: 'jarmark',    n: 'Świąteczny jarmark', d: 'Czerwień, choinkowa zieleń i złoto',    sw: ['#b91c1c', '#15803d', '#fbbf24'] },
    { id: 'biblioteka', n: 'Biblioteka',         d: 'Granat okładek i ciepłe światło lampy', sw: ['#172554', '#1e3a8a', '#fcd34d'] },
    { id: 'stadion',    n: 'Stadion',            d: 'Wieczorny mecz i jasna murawa',         sw: ['#111827', '#0f5132', '#a3e635'] }
  ];
  var BGS = [
    { id: 'jasne',   n: 'Jasne',   c: '#f3f5f1' },
    { id: 'kremowe', n: 'Kremowe', c: '#f6efe0' },
    { id: 'bialy',   n: 'Białe',   c: '#ffffff' },
    { id: 'ciemne',  n: 'Ciemne',  c: '#1b1f1c' },
    { id: 'noc',     n: 'Noc',     c: '#000000' },
    { id: 'auto',    n: 'Jak telefon', c: 'linear-gradient(135deg,#f3f5f1 50%,#1b1f1c 50%)' }
  ];
  function getLook() { try { return JSON.parse(localStorage.getItem(LOOK_KEY)) || {}; } catch (e) { return {}; } }
  function applyLook(l) {
    var t = l.t || 'radosny', b = l.b || 'jasne', d = document.documentElement;
    if (b === 'auto') b = matchMedia('(prefers-color-scheme: dark)').matches ? 'ciemne' : 'jasne';
    d.setAttribute('data-theme', t); d.setAttribute('data-bg', b);
    var th = THEMES.filter(function (x) { return x.id === t; })[0] || THEMES[0];
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', th.sw[0]);
  }
  function saveLook(l) { try { localStorage.setItem(LOOK_KEY, JSON.stringify(l)); } catch (e) {} applyLook(l); renderLook(); }
  function renderLook() {
    var l = getLook(), t = l.t || 'radosny', b = l.b || 'jasne';
    $('#themes').innerHTML = THEMES.map(function (x) {
      return '<li><button type="button" data-theme-set="' + x.id + '" class="' + (x.id === t ? 'on' : '') + '" aria-pressed="' + (x.id === t) + '">' +
        '<span class="sw" aria-hidden="true"><i style="background:' + x.sw[0] + '"></i><i style="background:' + x.sw[1] + '"></i><i style="background:' + x.sw[2] + '"></i></span>' +
        '<span class="tn">' + esc(x.n) + '</span><span class="td">' + esc(x.d) + '</span></button></li>';
    }).join('');
    $('#bgs').innerHTML = BGS.map(function (x) {
      return '<li><button type="button" data-bg-set="' + x.id + '" class="' + (x.id === b ? 'on' : '') + '" aria-pressed="' + (x.id === b) + '">' +
        '<span class="dot" style="background:' + x.c + '"></span>' + esc(x.n) + '</button></li>';
    }).join('');
  }
  function openLook() { renderLook(); var d = $('#look'); if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); } }
  function closeLook() { var d = $('#look'); if (d.open) d.close ? d.close() : d.removeAttribute('open'); }
  applyLook(getLook());
  matchMedia('(prefers-color-scheme: dark)').addEventListener && matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { if (getLook().b === 'auto') applyLook(getLook()); });

  /* ---------- zakładki ---------- */
  var VIEWS = { odkrywaj: 'vOdkrywaj', zapisane: 'vZapisane', dodaj: 'vDodaj' };
  function showTab(name) {
    Object.keys(VIEWS).forEach(function (t) {
      $('#' + VIEWS[t]).hidden = t !== name;
      var b = document.querySelector('.tabbar [data-tab="' + t + '"]');
      b.classList.toggle('on', t === name);
      if (t === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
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
    var lk = ev.target.closest('[data-look],[data-lookclose],[data-theme-set],[data-bg-set],#lookReset');
    if (lk) {
      ev.preventDefault();
      var l = getLook();
      if (lk.hasAttribute('data-look')) openLook();
      else if (lk.hasAttribute('data-lookclose')) closeLook();
      else if (lk.dataset.themeSet) { l.t = lk.dataset.themeSet; saveLook(l); }
      else if (lk.dataset.bgSet) { l.b = lk.dataset.bgSet; saveLook(l); }
      else { saveLook({}); toast('Przywrócono domyślny wygląd'); }
      return;
    }
    if (ev.target === $('#look')) { closeLook(); return; }
    var el = ev.target.closest('[data-star],[data-share],[data-ics],[data-close],[data-when],[data-city],[data-cat],[data-tab],[data-goto],.tile');
    if (!el) { if (ev.target === $('#detail')) closeDetail(); return; }
    if (el.dataset.star) { ev.stopPropagation(); var e1 = findEvent(el.dataset.star); toggleSaved(e1); if ($('#detail').open) openDetail(e1.id); return; }
    if (el.dataset.share) { share(findEvent(el.dataset.share)); return; }
    if (el.dataset.ics) { var e2 = findEvent(el.dataset.ics); downloadIcs([e2], $('#alarm').value, e2.id); if (!isSaved(e2.id)) toggleSaved(e2); return; }
    if (el.hasAttribute('data-close')) { closeDetail(); return; }
    if (el.dataset.when || el.dataset.goto) {
      state.when = el.dataset.when || el.dataset.goto;
      document.querySelectorAll('.seg button').forEach(function (p) { p.classList.toggle('on', p.dataset.when === state.when); });
      renderCats(); renderList(); return;
    }
    if (el.dataset.city) {
      state.city = (el.dataset.city === state.city && el.closest('#cities')) ? 'all' : el.dataset.city;
      try { localStorage.setItem('wr_city', state.city); } catch (e2) {}
      renderCats(); renderList(); return;
    }
    if (el.dataset.cat) { state.cat = (el.dataset.cat === state.cat && el.closest('#cats')) ? 'all' : el.dataset.cat; renderCats(); renderList(); return; }
    if (el.dataset.tab) { ev.preventDefault(); showTab(el.dataset.tab); return; }
    if (el.classList.contains('tile')) openDetail(el.dataset.id);
  });
  document.addEventListener('keydown', function (ev) {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList && ev.target.classList.contains('tile')) { ev.preventDefault(); openDetail(ev.target.dataset.id); }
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
  $('#formCity').innerHTML = Object.keys(CITIES).map(function (k) { return '<option value="' + k + '">' + CITIES[k].n + '</option>'; }).join('') + '<option value="inne">Inna miejscowość</option>';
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
  if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) $('#instCard').hidden = true;
  var deferred;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; $('#installBtn').hidden = false; });
  window.addEventListener('appinstalled', function () { $('#instCard').hidden = true; });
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
