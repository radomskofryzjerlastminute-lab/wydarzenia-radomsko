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
  var RYS = {
    koncert: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M18 9 40 4v7L18 16z" fill="#7c3aed"/><path d="M18 9h4v26h-4zM36 5h4v24h-4z" fill="#7c3aed"/><ellipse cx="15" cy="36" rx="8" ry="6.500" fill="#a78bfa"/><ellipse cx="33" cy="30" rx="8" ry="6.500" fill="#a78bfa"/></svg>',
    teatr: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 8c8 3 16 3 23 0v15c0 9-6 14-11.500 16C10 37 4 32 4 23z" fill="#ec4899"/><path d="M10 18h4M18 18h4" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M10 25c3 5 8 5 11 0z" fill="#fff"/><path d="M29 17c5 1 10 1 15-1v14c0 7-4 12-9 14-3-1-6-3-8-6 3-3 4-8 4-13z" fill="#fbcfe8"/><path d="M34 25h2M40 24h2M34 36c1-3 5-4 7-1" stroke="#9d174d" stroke-width="2.500" stroke-linecap="round" fill="none"/></svg>',
    wystawa: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 8h40v32H4z" fill="#b5784a"/><path d="M8 12h32v24H8z" fill="#bfe5fb"/><circle cx="32" cy="19" r="3.500" fill="#ffc62e"/><path d="M8 36l10-13 8 9 5-5 9 9z" fill="#2e9e57"/></svg>',
    kino: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 18h38v24a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#26313d"/><path d="m4 11 37-7 1.500 7-37 7z" fill="#5d6d7e"/><path d="m11 9.700 6-1.100 3 6.400-6 1.100zM23 7.400l6-1.100 3 6.400-6 1.100z" fill="#fff"/><path d="m20 25 10 6-10 6z" fill="#ff8a3d"/></svg>',
    sport: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#fff" stroke="#2563eb" stroke-width="3"/><path d="m24 15 8.500 6.200-3.200 10H18.700l-3.200-10z" fill="#2563eb"/><path d="M24 15V5M32.500 21.200l9.500-3M29.300 31.200l5.800 8.300M18.700 31.200l-5.800 8.300M15.500 21.200l-9.500-3" stroke="#2563eb" stroke-width="3"/></svg>',
    dzieci: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="#c98544"/><circle cx="36" cy="12" r="7" fill="#c98544"/><circle cx="24" cy="25" r="18" fill="#dfa062"/><ellipse cx="24" cy="32" rx="9" ry="7.500" fill="#f8dcb8"/><circle cx="17" cy="22" r="2.500" fill="#26313d"/><circle cx="31" cy="22" r="2.500" fill="#26313d"/><ellipse cx="24" cy="29" rx="3" ry="2.200" fill="#26313d"/><path d="M20 33.500c2 2.500 6 2.500 8 0" stroke="#26313d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    spotkanie: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 8a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H16l-8 7v-7a4 4 0 0 1-4-4z" fill="#22a55a"/><path d="M11 12h16M11 18h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M38 17h2a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4v7l-8-7H20a4 4 0 0 1-4-4v-1l3-4h12a7 7 0 0 0 7-7z" fill="#a7e8c1"/></svg>',
    warsztaty: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5C12 5 4 13 4 24s9 19 18 19c5 0 4-4 3-7s1-6 5-6h6c5 0 8-3 8-8C44 12 35 5 24 5z" fill="#e8c08a"/><circle cx="14" cy="20" r="4" fill="#e4572e"/><circle cx="24" cy="13" r="4" fill="#ffc62e"/><circle cx="34" cy="18" r="4" fill="#2f9be6"/><circle cx="14" cy="31" r="4" fill="#2e9e57"/></svg>',
    inne: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 3 6 13 14 2-10 10 2.500 14L24 35l-12.500 7L14 28 4 18l14-2z" fill="#ffc62e"/></svg>'
  };
  Object.keys(CAT).forEach(function (k) { CAT[k].s = RYS[k]; });
  var CITIES = {
    radomsko:    { n: 'Radomsko', s: 'Radomsko', g: 'Radomska', lat: 51.0669, lng: 19.4448 },
    belchatow:   { n: 'Bełchatów', s: 'Bełchatów', g: 'Bełchatowa', lat: 51.3677, lng: 19.3569 },
    piotrkow:    { n: 'Piotrków Trybunalski', s: 'Piotrków Tryb.', g: 'Piotrkowa Tryb.', lat: 51.4053, lng: 19.7031 },
    czestochowa: { n: 'Częstochowa', s: 'Częstochowa', g: 'Częstochowy', lat: 50.8118, lng: 19.1203 }
  };
  function cityOf(e) { return CITIES[e.city] ? e.city : 'radomsko'; }

  /* ---------- odległości (liczone tylko na telefonie) ---------- */
  var ORIGIN_KEY = 'wr_origin';
  function getOrigin() { try { var o = JSON.parse(localStorage.getItem(ORIGIN_KEY)); return o && o.m ? o : null; } catch (e) { return null; } }
  function setOrigin(o) { try { if (o) localStorage.setItem(ORIGIN_KEY, JSON.stringify(o)); else localStorage.removeItem(ORIGIN_KEY); } catch (e) {} }
  function originPoint() {
    var o = getOrigin(); if (!o || o.m === 'off') return null;
    if (o.m === 'city' && CITIES[o.c]) return { lat: CITIES[o.c].lat, lng: CITIES[o.c].lng, city: o.c };
    if (o.m === 'gps' && typeof o.lat === 'number') return { lat: o.lat, lng: o.lng };
    return null;
  }
  function originLabel() {
    var o = getOrigin(); if (!o || o.m === 'off') return '';
    return o.m === 'gps' ? 'Twojej lokalizacji' : (CITIES[o.c] ? CITIES[o.c].g : '');
  }
  function hav(a, b) {
    var R = 6371, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  function evPoint(e) {
    if (typeof e.lat === 'number' && typeof e.lng === 'number') return { lat: e.lat, lng: e.lng, exact: true };
    var c = CITIES[cityOf(e)]; return { lat: c.lat, lng: c.lng, exact: false };
  }
  function distKm(e) { var o = originPoint(); return o ? hav(o, evPoint(e)) : null; }
  function distLabel(e) {
    var o = originPoint(); if (!o) return '';
    var p = evPoint(e), d = hav(o, p);
    if (!p.exact && (o.city === cityOf(e) || d < 5)) return 'na miejscu';
    if (d < 1) return '< 1 km';
    return 'ok. ' + Math.round(d) + ' km';
  }
  function mapsUrl(e) {
    var p = evPoint(e);
    var q = p.exact ? p.lat + ',' + p.lng : [e.place, e.address || CITIES[cityOf(e)].n].filter(Boolean).join(', ');
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q);
  }
  var CATS = {}; Object.keys(CAT).forEach(function (k) { CATS[k] = CAT[k].i + ' ' + CAT[k].n; });
  function cat(e) { return CAT[e.category] || CAT.inne; }
  var DAYS = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
  var DAYS_SHORT = ['nd', 'pn', 'wt', 'śr', 'czw', 'pt', 'sb'];
  var MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];

  var state = { events: [], updated: null, when: 'dzis', cat: 'all', city: 'all', sort: 'czas', today: todayStr() };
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
    if (isOngoing(e)) box = cat(e).s + '<small>' + (span(e).start > state.today ? 'od ' + shortDate(span(e).start) : 'do ' + shortDate(span(e).end)) + '</small>';
    else if (showDay) box = '<b>' + shortDate(e.date) + '</b><small>' + DAYS_SHORT[dow(e.date)] + (e.time ? ' ' + e.time : '') + '</small>';
    else box = '<b>' + (e.time || '🕒') + '</b><small>' + (e.time ? DAYS_SHORT[dow(e.date)] : 'godz. u org.') + '</small>';
    var on = isSaved(e.id), c = cat(e);
    return '<div class="tile" role="button" tabindex="0" data-id="' + esc(e.id) + '" style="--c:' + c.c + '">' +
      '<div class="dd">' + (isOngoing(e) ? '' : c.s) + box + '</div>' +
      '<div class="tb"><b>' + esc(e.title) + '</b><small>📍 ' + esc(e.place) + (state.city === 'all' || showDay ? ' · ' + esc(CITIES[cityOf(e)].s) : '') + '</small>' +
      '<span class="cat">' + esc(c.n) + '</span>' + (distLabel(e) ? '<span class="km">' + distLabel(e) + '</span>' : '') + '</div>' +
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
    Object.keys(CAT).forEach(function (k) { html += tile(k, CAT[k].s, CAT[k].n); });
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
    renderOriginBar();

    if (!items.length) {
      var btns = '';
      if (state.city !== 'all') btns += '<button type="button" class="btn ghost" data-city="all">Pokaż wszystkie miasta</button> ';
      if (state.cat !== 'all') btns += '<button type="button" class="btn ghost" data-cat="all">Pokaż wszystkie kategorie</button> ';
      if (state.when !== 'wszystko') btns += '<button type="button" class="btn ghost" data-goto="wszystko">Pokaż wszystkie terminy</button>';
      $('#list').innerHTML = '<div class="empty">Brak wydarzeń w tym terminie' + (state.cat !== 'all' ? ' i kategorii' : '') + '.<br>' + btns + '</div>';
      return;
    }

    if (state.sort === 'blisko' && originPoint()) {
      items.sort(function (x, y) { return (distKm(x) - distKm(y)) || sortEvents(x, y); });
      $('#list').innerHTML = '<div class="tiles">' + items.map(function (e) { return cardHTML(e, true); }).join('') + '</div>';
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

  function renderOriginBar() {
    var lab = originLabel();
    $('#originBar').innerHTML = lab
      ? '<span>📍 od <b>' + esc(lab) + '</b></span><button type="button" class="chipBtn" data-origin-open>zmień</button>' +
        '<span class="sortSeg"><button type="button" data-sort="czas" class="' + (state.sort !== 'blisko' ? 'on' : '') + '">Wg czasu</button><button type="button" data-sort="blisko" class="' + (state.sort === 'blisko' ? 'on' : '') + '">Najbliżej</button></span>'
      : '<button type="button" class="chipBtn" data-origin-open>📍 Pokaż odległości</button>';
    var info = $('#originInfo');
    if (info) info.innerHTML = lab ? 'Odległości liczymy od <b>' + esc(lab) + '</b>. Lokalizacja zostaje tylko na Twoim telefonie.' : 'Pokażemy odległość do każdego wydarzenia. Lokalizacja zostaje tylko na Twoim telefonie.';
  }

  /* ---------- strona Start ---------- */
  function upcoming() {
    var now = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());
    return state.events.filter(function (e) {
      if (!cityOk(e) || isOngoing(e) || !e.date || e.date < state.today) return false;
      if (e.date === state.today && e.time && e.time < now && !new URLSearchParams(location.search).get('dzis')) return false;
      return true;
    }).sort(sortEvents);
  }
  function renderStart() {
    var cnt = function (w) { var r = rangeFor(w); return state.events.filter(function (e) { return cityOk(e) && inRange(e, r); }).length; };
    var q = [['dzis', '📅', 'Dziś'], ['jutro', '🌅', 'Jutro'], ['weekend', '🎉', 'Weekend'], ['wszystko', '🗓️', 'Wszystkie']];
    $('#quick').innerHTML = q.map(function (x) {
      var n = cnt(x[0]);
      return '<li><button type="button" data-quick="' + x[0] + '" class="' + (n ? '' : 'zero') + '"><b class="ile">' + n + '</b><span class="cn">' + x[2] + '</span></button></li>';
    }).join('');
    var ile = {}, rw = rangeFor('wszystko'); state.events.forEach(function (e) { if (cityOk(e) && inRange(e, rw)) { var k = CAT[e.category] ? e.category : 'inne'; ile[k] = (ile[k] || 0) + 1; } });
    $('#katS').innerHTML = Object.keys(CAT).filter(function (k) { return ile[k]; }).map(function (k) { return '<li><button type="button" data-quick="wszystko" data-qcat="' + k + '">' + CAT[k].s + '<b>' + CAT[k].n + '</b></button></li>'; }).join('');
    var nx = upcoming().slice(0, 4);
    $('#nextList').innerHTML = nx.length
      ? '<div class="tiles next">' + nx.map(function (e) { return cardHTML(e, true); }).join('') + '</div>' +
        '<button type="button" class="linkBtn" data-quick="wszystko">Zobacz wszystkie' + (state.city !== 'all' ? ' – ' + esc(CITIES[state.city].n) : '') + ' →</button>'
      : '<div class="empty">Brak nadchodzących wydarzeń.</div>';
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
      $('#savedList').innerHTML = '<div class="empty">Nic jeszcze nie zapisano.<br>Stuknij ☆ przy wydarzeniu w zakładce Szukaj.<br><button type="button" class="btn" data-tab="odkrywaj">Szukaj wydarzeń</button></div>';
      return;
    }
    var html = '<div class="tiles">' + future.map(function (e) { return cardHTML(e, true); }).join('') + '</div>';
    if (past.length) html += '<p class="mh">Minione</p><div class="tiles">' + past.map(function (e) { return cardHTML(e, true); }).join('') + '</div>';
    $('#savedList').innerHTML = html;
  }

  function fullDate(s) { return shortDate(s) + '.' + s.slice(0, 4); }
  function renderMeta() {
    if (!state.updated) return;
    document.querySelectorAll('.updDate').forEach(function (el) { el.textContent = fullDate(state.updated); });
  }

  /* ---------- przycisk „Aktualizuj aplikację” ----------
     Pobiera najnowszą wersję aplikacji i listy wydarzeń: sprawdza nowy service worker,
     czyści pamięć podręczną i przeładowuje stronę. Bez internetu nic nie kasuje. */
  var UPD_FLAG = 'wr_upd_done';
  function updateApp() {
    if (navigator.onLine === false) { toast('Brak internetu – połącz się i spróbuj ponownie.'); return; }
    var btns = document.querySelectorAll('[data-update]');
    btns.forEach(function (b) { b.disabled = true; b.dataset.label = b.textContent; b.textContent = '⏳ Aktualizuję…'; });
    var restore = function () { btns.forEach(function (b) { b.disabled = false; b.textContent = b.dataset.label; }); };
    // najpierw sprawdzamy, czy serwer odpowiada (żeby nie skasować pamięci bez internetu)
    fetch('events.json?u=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function () {
        var jobs = [];
        if ('serviceWorker' in navigator) jobs.push(navigator.serviceWorker.getRegistration().then(function (reg) { return reg && reg.update(); }).catch(function () {}));
        if (window.caches) jobs.push(caches.keys().then(function (k) { return Promise.all(k.map(function (n) { return caches.delete(n); })); }).catch(function () {}));
        return Promise.all(jobs);
      })
      .then(function () {
        try { sessionStorage.setItem(UPD_FLAG, '1'); } catch (e) {}
        location.reload();
      })
      .catch(function () { restore(); toast('Nie udało się połączyć. Spróbuj za chwilę.'); });
  }
  document.addEventListener('click', function (ev) { if (ev.target.closest('[data-update]')) { ev.preventDefault(); updateApp(); } });

  function renderAll() { renderCats(); renderList(); renderSaved(); renderStart(); }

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
      '<li><span class="ii">📍</span><div><b>' + esc(e.place) + '</b><small>' + esc(e.address || CITIES[cityOf(e)].n) + (distLabel(e) ? ' · ' + distLabel(e) + (distLabel(e) === 'na miejscu' ? '' : ' od ' + esc(originLabel()) + ' (w linii prostej)') : '') + '</small></div></li>' +
      (e.organizer ? '<li><span class="ii">🏛️</span><div><small>Organizator</small>' + esc(e.organizer) + '</div></li>' : '') +
      '<li><span class="ii">🎟️</span><div><small>Wstęp</small>' + esc(e.price || 'sprawdź u organizatora') + '</div></li></ul>' +
      (e.description ? '<p class="desc">' + esc(e.description) + '</p>' : '') +
      '<div class="acts"><button type="button" class="btn' + (on ? '' : ' ghost') + '" data-star="' + esc(e.id) + '">' + (on ? '★ Zapisane' : '☆ Zapisz') + '</button>' +
      '<button type="button" class="btn ghost" data-share="' + esc(e.id) + '">📤 Udostępnij</button>' +
      '<a class="btn ghost" target="_blank" rel="noopener" href="' + esc(mapsUrl(e)) + '">🧭 Dojazd</a>' +
      '<a class="btn ghost" target="_blank" rel="noopener" href="' + esc(waUrl(eventText(e) + '\n' + SITE + '#e=' + encodeURIComponent(e.id))) + '">💬 WhatsApp</a></div>' +
      (originPoint() ? '' : '<button type="button" class="linkBtn" data-origin-open>📍 Pokaż, jak daleko to jest</button>') +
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
  var APP_TEXT = 'Co się dzieje w Radomsku, Bełchatowie, Piotrkowie i Częstochowie? Koncerty, teatr, kino, sport – dziś, jutro i w weekend. Darmowa aplikacja, bez logowania 👉';
  function waUrl(t) { return 'https://wa.me/?text=' + encodeURIComponent(t); }
  function eventText(e) { return '🎟️ ' + e.title + '\n📅 ' + whenText(e) + '\n📍 ' + e.place + ', ' + CITIES[cityOf(e)].n; }
  function shareApp() {
    if (navigator.share) { navigator.share({ title: 'Wydarzenia – Radomsko i okolice', text: APP_TEXT, url: SITE }).catch(function () {}); return; }
    copy(APP_TEXT + ' ' + SITE, 'Skopiowano – wklej znajomym');
  }
  function shareImage(src) {
    fetch(src).then(function (r) { return r.blob(); }).then(function (b) {
      var f = new File([b], src, { type: b.type || 'image/jpeg' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        return navigator.share({ files: [f], text: 'Wydarzenia w Radomsku i okolicy 👉 ' + SITE }).catch(function () {});
      }
      var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = src; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast('Pobrano grafikę – dodaj ją do statusu z galerii');
    }).catch(function () { toast('Nie udało się pobrać grafiki'); });
  }
  function weekendText() {
    var r = rangeFor('weekend');
    var list = state.events.filter(function (e) { return cityOk(e) && inRange(e, r); }).sort(sortEvents);
    var where = state.city === 'all' ? 'w Radomsku i okolicy' : '– ' + CITIES[state.city].n;
    var lines = ['🎉 Weekend ' + shortDate(r[0]) + (r[0] !== r[1] ? '–' + shortDate(r[1]) : '') + ' ' + where + ':'];
    list.slice(0, 12).forEach(function (e) {
      lines.push('• ' + (isOngoing(e) ? 'do ' + shortDate(span(e).end) : DAYS_SHORT[dow(e.date)] + (e.time ? ' ' + e.time : '')) + ' – ' + e.title + ' (' + CITIES[cityOf(e)].s + ')');
    });
    if (list.length > 12) lines.push('…i jeszcze ' + (list.length - 12));
    if (!list.length) lines.push('Na razie nic nie ma – zajrzyj w tygodniu.');
    lines.push('', 'Wszystkie wydarzenia 👉 ' + SITE);
    return lines.join('\n');
  }
  function shareWeekend() {
    var t = weekendText();
    if (navigator.share) { navigator.share({ text: t }).catch(function () {}); return; }
    window.open(waUrl(t), '_blank', 'noopener');
  }
  function share(e) {
    var url = SITE + '#e=' + encodeURIComponent(e.id);
    var text = eventText(e);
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
  var VIEWS = { start: 'vStart', odkrywaj: 'vOdkrywaj', zapisane: 'vZapisane', polec: 'vPolec', dodaj: 'vDodaj' };
  function showTab(name, keepScroll) {
    if (!VIEWS[name]) name = 'start';
    if (!/^#e=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + (name === 'start' ? '' : '#' + name));
    Object.keys(VIEWS).forEach(function (t) {
      $('#' + VIEWS[t]).hidden = t !== name;
      var b = document.querySelector('.tabbar [data-tab="' + t + '"]');
      b.classList.toggle('on', t === name);
      if (t === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (!keepScroll) window.scrollTo(0, 0);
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
    if (ev.target === $('#originDlg')) { closeOrigin(); return; }
    var x = ev.target.closest('[data-origin-open],[data-origin-close],[data-origin],[data-sort],[data-quick],[data-share-app],[data-share-img],[data-share-weekend],[data-copy-link]');
    if (x) {
      ev.preventDefault();
      if (x.hasAttribute('data-origin-open')) { if ($('#detail').open) closeDetail(); openOrigin(); }
      else if (x.hasAttribute('data-origin-close')) closeOrigin();
      else if (x.dataset.origin) pickOrigin(x.dataset.origin);
      else if (x.dataset.sort) { state.sort = x.dataset.sort; renderList(); }
      else if (x.dataset.quick) { state.when = x.dataset.quick; state.cat = x.dataset.qcat || 'all'; document.querySelectorAll('.seg button').forEach(function (p) { p.classList.toggle('on', p.dataset.when === state.when); }); renderCats(); renderList(); showTab('odkrywaj'); }
      else if (x.hasAttribute('data-share-app')) shareApp();
      else if (x.dataset.shareImg) shareImage(x.dataset.shareImg);
      else if (x.hasAttribute('data-share-weekend')) shareWeekend();
      else if (x.hasAttribute('data-copy-link')) copy(APP_TEXT + ' ' + SITE, 'Skopiowano link – wklej znajomym');
      return;
    }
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

  /* ---------- skąd liczyć odległość ---------- */
  $('#originCities').innerHTML = Object.keys(CITIES).map(function (k) { return '<li><button type="button" data-origin="city:' + k + '">' + CITIES[k].s + '</button></li>'; }).join('');
  function openOrigin() { var d = $('#originDlg'); if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); } }
  function closeOrigin() { var d = $('#originDlg'); if (d.open) d.close ? d.close() : d.removeAttribute('open'); }
  function afterOrigin(msg) { closeOrigin(); if (originPoint()) state.sort = 'blisko'; renderAll(); if (msg) toast(msg); }
  function askGps(silent) {
    if (!navigator.geolocation) { if (!silent) toast('Ten telefon nie udostępnia lokalizacji – wybierz miasto'); return; }
    navigator.geolocation.getCurrentPosition(function (p) {
      setOrigin({ m: 'gps', lat: Math.round(p.coords.latitude * 1000) / 1000, lng: Math.round(p.coords.longitude * 1000) / 1000 });
      if (silent) renderAll(); else afterOrigin('📍 Pokazuję odległości od Twojej lokalizacji');
    }, function () { if (!silent) toast('Nie udało się pobrać lokalizacji – wybierz miasto'); }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 900000 });
  }
  function pickOrigin(v) {
    if (v === 'gps') { toast('Pobieram lokalizację…'); askGps(false); return; }
    if (v === 'off') { setOrigin({ m: 'off' }); state.sort = 'czas'; afterOrigin('Odległości wyłączone'); return; }
    var c = v.split(':')[1]; if (CITIES[c]) { setOrigin({ m: 'city', c: c }); afterOrigin('📍 Odległości od ' + CITIES[c].g); }
  }
  (function refreshGps() {
    var o = getOrigin();
    if (o && o.m === 'gps' && navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' }).then(function (s) { if (s.state === 'granted') askGps(true); }).catch(function () {});
    }
  })();

  /* ---------- instalacja na telefonie ---------- */
  var ua = navigator.userAgent;
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (isIOS) $('#instAndroid').hidden = true;
  if (isAndroid) $('#instIos').hidden = true;
  var deferred;
  function hideInstall() { $('#instCard').hidden = true; $('#instBar').hidden = true; }
  if (standalone) hideInstall();
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; $('#installBtn').hidden = false; });
  window.addEventListener('appinstalled', function () { hideInstall(); toast('Gotowe! Aplikacja jest na ekranie głównym 🎉'); });
  function doInstall() {
    if (deferred) { deferred.prompt(); deferred.userChoice.then(function () { deferred = null; $('#installBtn').hidden = true; }); return true; }
    return false;
  }
  $('#installBtn').addEventListener('click', doInstall);
  var INST_X = 'wr_inst_x', VISITS = 'wr_visits';
  (function instBar() {
    if (standalone) return;
    var visits = 0, hidUntil = 0;
    try { visits = +(localStorage.getItem(VISITS) || 0) + 1; localStorage.setItem(VISITS, visits); hidUntil = +(localStorage.getItem(INST_X) || 0); } catch (e) {}
    if (Date.now() < hidUntil) return;
    setTimeout(function () { if (!standalone) $('#instBar').hidden = false; }, visits >= 2 ? 2500 : 20000);
  })();
  $('#instBarX').addEventListener('click', function () {
    $('#instBar').hidden = true;
    try { localStorage.setItem(INST_X, Date.now() + 14 * 864e5); } catch (e) {}
  });
  $('#instBarGo').addEventListener('click', function () {
    if (doInstall()) { $('#instBar').hidden = true; return; }
    $('#instBar').hidden = true; showTab('start');
    setTimeout(function () { $('#instCard').scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
  });

  /* ---------- poleć ---------- */
  $('#shWa').href = waUrl(APP_TEXT + ' ' + SITE);
  $('#shFb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(SITE);
  $('#shSms').href = 'sms:?&body=' + encodeURIComponent(APP_TEXT + ' ' + SITE);

  /* ---------- start ---------- */
  function load() {
    fetch('events.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        state.events = (data.events || []).filter(function (e) { return e && e.id && e.title && (e.date || e.endDate); });
        state.updated = data.updated || null;
        renderAll(); renderMeta();
        try { if (sessionStorage.getItem(UPD_FLAG)) { sessionStorage.removeItem(UPD_FLAG); toast('✅ Zaktualizowano. Lista wydarzeń z dnia ' + (state.updated ? fullDate(state.updated) : '–') + '.'); } } catch (e) {}
        var m = location.hash.match(/^#e=(.+)$/);
        if (m) { showTab('odkrywaj'); openDetail(decodeURIComponent(m[1])); }
      })
      .catch(function () {
        $('#list').innerHTML = '<div class="empty">Nie udało się wczytać wydarzeń. Sprawdź internet i odśwież stronę.</div>';
        renderSaved();
      });
  }
  var h0 = location.hash.replace('#', '');
  if (VIEWS[h0]) showTab(h0, true);
  load();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
