/* ==========================================================================
   BornPaper — The Day You Were Born
   Pure client-side keepsake newspaper generator.
   No frameworks, no network requests, no uploads: everything stays on-device.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Verified fact packs — 6 milestone birth years.
     Sources (checked Dec 2026):
       • Gasoline: U.S. Energy Information Administration, Annual Energy Review
         Table 5.24 — retail motor gasoline, regular, nominal $/gallon.
       • Stamp: USPS Historian, "Rates for Domestic Letters Since 1863".
       • Minimum wage: U.S. Department of Labor, FLSA minimum wage history.
       • Movies: Academy Award Best Picture winners (AMPAS).
       • Songs: Billboard Year-End Hot 100 No. 1 singles.
       • Events: NASA, HISTORY, Wikipedia year pages (dates in January–December).
     Every card can be edited on the page; other years start blank and editable.
     ------------------------------------------------------------------------ */
  const FACT_PACKS = {
    1966: {
      'h1-date': 'Jul 1',
      'h1-text': 'Medicare begins in the United States as the new health program takes effect.',
      'h2-date': 'Sep 8',
      'h2-text': 'Star Trek premieres on NBC with its first episode, “The Man Trap.”',
      'movie-title': 'A Man for All Seasons',
      'movie-note': 'Best Picture of 1966 — directed by Fred Zinnemann',
      'song-title': 'California Dreamin’',
      'song-note': 'The Mamas & the Papas · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '32¢',
      'num-stamp': '5¢',
      'num-wage': '$1.25'
    },
    1976: {
      'h1-date': 'Jul 4',
      'h1-text': 'The United States celebrates its Bicentennial — 200 years since the Declaration of Independence.',
      'h2-date': 'Jul 20',
      'h2-text': 'NASA’s Viking 1 lander touches down on Mars and sends back the first close-up photos from the surface.',
      'movie-title': 'Rocky',
      'movie-note': 'Best Picture of 1976 — directed by John G. Avildsen',
      'song-title': 'Silly Love Songs',
      'song-note': 'Wings · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '59¢',
      'num-stamp': '13¢',
      'num-wage': '$2.30'
    },
    1986: {
      'h1-date': 'Jan 28',
      'h1-text': 'The Space Shuttle Challenger breaks apart 73 seconds after liftoff, claiming all seven crew members.',
      'h2-date': 'Apr 26',
      'h2-text': 'A reactor explodes at the Chernobyl nuclear plant in the Soviet Union — the worst nuclear disaster in history.',
      'movie-title': 'Platoon',
      'movie-note': 'Best Picture of 1986 — directed by Oliver Stone',
      'song-title': 'That’s What Friends Are For',
      'song-note': 'Dionne & Friends · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '86¢',
      'num-stamp': '22¢',
      'num-wage': '$3.35'
    },
    1990: {
      'h1-date': 'Apr 24',
      'h1-text': 'The Hubble Space Telescope launches aboard Space Shuttle Discovery, opening a new window on the universe.',
      'h2-date': 'Oct 3',
      'h2-text': 'East and West Germany reunify into a single nation after decades of division.',
      'movie-title': 'Dances With Wolves',
      'movie-note': 'Best Picture of 1990 — directed by Kevin Costner',
      'song-title': 'Hold On',
      'song-note': 'Wilson Phillips · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.16',
      'num-stamp': '25¢',
      'num-wage': '$3.80'
    },
    1996: {
      'h1-date': 'Jul 5',
      'h1-text': 'Dolly the sheep is born at Scotland’s Roslin Institute — the first mammal cloned from an adult cell.',
      'h2-date': 'Jul 19',
      'h2-text': 'The Summer Olympics open in Atlanta, Georgia; 197 nations compete through August 4.',
      'movie-title': 'The English Patient',
      'movie-note': 'Best Picture of 1996 — directed by Anthony Minghella',
      'song-title': 'Macarena (Bayside Boys Mix)',
      'song-note': 'Los del Río · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.23',
      'num-stamp': '32¢',
      'num-wage': '$4.75'
    },
    2000: {
      'h1-date': 'Sep 15',
      'h1-text': 'The Summer Olympics open in Sydney, Australia, with athletes from 199 nations competing.',
      'h2-date': 'Oct 26',
      'h2-text': 'The PlayStation 2 goes on sale in North America after its March launch in Japan.',
      'movie-title': 'Gladiator',
      'movie-note': 'Best Picture of 2000 — directed by Ridley Scott',
      'song-title': 'Breathe',
      'song-note': 'Faith Hill · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.51',
      'num-stamp': '33¢',
      'num-wage': '$5.15'
    }
  };

  const FACT_FIELDS = [
    'h1-date', 'h1-text', 'h2-date', 'h2-text',
    'movie-title', 'movie-note', 'song-title', 'song-note',
    'num-gas', 'num-stamp', 'num-wage'
  ];

  const COPY_FIELDS = ['subtitle', 'message', 'caption'];

  /* ------------------------------------------------------------------------
     Front-page headline templates
     ------------------------------------------------------------------------ */
  const TEMPLATES = {
    day: {
      label: 'The Day You Were Born',
      kicker: 'A Keepsake Birthday Edition',
      headline: function () { return 'The Day You Were Born'; },
      subtitle: function (c) { return 'A commemorative issue celebrating the life and times of ' + c.name + '.'; },
      message: function (c) {
        if (c.valid) {
          return 'On ' + c.weekday + ', ' + c.monthName + ' ' + c.day + ', ' + c.year +
            ', the world got a little brighter. Here’s to ' + c.name +
            ' — to the memories already made and all the chapters still to come.';
        }
        return 'Here’s to ' + c.name + ' — to the memories already made and all the chapters still to come.';
      }
    },
    birthday: {
      label: 'Birthday Edition',
      kicker: 'Special Birthday Edition',
      headline: function (c) {
        return (c.age !== null && c.age > 0 ? 'Happy ' + ordinal(c.age) + ' Birthday, ' : 'Happy Birthday, ') + c.name + '!';
      },
      subtitle: function (c) {
        return c.age ? 'A keepsake front page honoring ' + c.name + ' on their ' + ordinal(c.age) + ' birthday.' : 'A keepsake front page honoring ' + c.name + '.';
      },
      message: function (c) {
        var lead = (c.age !== null && c.age > 0 ? 'Happy ' + ordinal(c.age) + ' Birthday, ' : 'Happy Birthday, ') + c.name + '!';
        return lead + ' Here’s to a year full of good health, good company, and moments worth keeping.';
      }
    },
    retirement: {
      label: 'Retirement Chronicle',
      kicker: 'Retirement Edition',
      headline: function (c) { return 'A Life Well Lived: ' + c.name; },
      subtitle: function (c) {
        return 'Honoring ' + c.name + (c.age ? ' on ' + c.age + ' years' : ' on a lifetime') + ' of work, wisdom, and well-earned rest.';
      },
      message: function (c) {
        return 'After years of early mornings and hard-won victories, ' + c.name +
          ' has earned every slow sunrise ahead. Here’s to the next adventure.';
      }
    },
    anniversary: {
      label: 'Anniversary Post',
      kicker: 'Anniversary Edition',
      headline: function (c) {
        return c.age ? 'Celebrating ' + c.name + ': ' + c.age + ' Years of Joy' : 'Celebrating ' + c.name;
      },
      subtitle: function (c) {
        return c.age ? 'A tribute to ' + c.name + ' — ' + c.age + ' years of life, laughter, and light.' : 'A tribute to ' + c.name + ' — a life of laughter and light.';
      },
      message: function (c) {
        if (c.valid) {
          return c.age + ' years ago, on ' + c.weekday + ', ' + c.monthName + ' ' + c.day +
            ', a remarkable story began. Here’s to ' + c.name + ' and every chapter still to come.';
        }
        return 'Here’s to ' + c.name + ' and every chapter still to come.';
      }
    }
  };

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function ordinal(n) {
    var s = ['th', 'st', 'nd', 'rd'];
    var v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function parseISODate(str) {
    if (typeof str !== 'string') return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
    if (!m) return null;
    var y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    var dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return { y: y, m: mo, d: d, dt: dt };
  }

  function todayDate() {
    var n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }

  function getContext() {
    var rawName = (state.name || '').trim();
    var name = rawName || 'Someone Special';
    var parsed = parseISODate(state.birthDate);
    var today = todayDate();
    var tY = today.getFullYear(), tM = today.getMonth() + 1, tD = today.getDate();
    var ctx = {
      name: name,
      first: name.split(/\s+/)[0] || name,
      valid: false,
      age: null,
      ageText: 'Birthday',
      weekday: '',
      monthName: '',
      day: 0,
      year: null,
      days: null
    };
    if (parsed && parsed.dt <= today) {
      ctx.valid = true;
      ctx.year = parsed.y;
      ctx.day = parsed.d;
      ctx.monthName = MONTHS[parsed.m - 1];
      ctx.weekday = WEEKDAYS[parsed.dt.getDay()];
      var age = tY - parsed.y;
      if (tM < parsed.m || (tM === parsed.m && tD < parsed.d)) age--;
      ctx.age = age;
      ctx.ageText = age <= 0 ? 'Birthday' : ordinal(age) + ' Birthday';
      ctx.days = Math.round((Date.UTC(tY, tM - 1, tD) - Date.UTC(parsed.y, parsed.m - 1, parsed.d)) / 86400000);
    }
    return ctx;
  }

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  var state = {
    name: '',
    birthDate: '',
    template: 'day',
    pageSize: 'letter',
    filter: 'original',
    photoDataUrl: null,
    photoName: '',
    subtitle: '',
    message: '',
    signature: '',
    caption: '',
    unlocked: false,
    factYear: null,
    pack: null,
    overrides: {}
  };

  var collapsed = false;
  var lastFocusedTrigger = null;
  var toastTimer = null;
  var sampleDefaults = null;

  /* ------------------------------------------------------------------------
     Local text draft (localStorage) — never sent anywhere.
     Text and edit state are saved automatically; a large photo is skipped
     silently so a quota error never interrupts editing.
     ------------------------------------------------------------------------ */
  var DRAFT_KEY = 'bornpaper.draft.v1';
  var DRAFT_PHOTO_LIMIT = 320000;
  var draftTimer = null;
  var draftDirty = false;

  /* ------------------------------------------------------------------------
     Lightweight referral param (?ref=) — letters/digits/_/-, max 32 chars.
     Kept in sessionStorage for this tab only; no network request, no popup.
     ------------------------------------------------------------------------ */
  var REF_KEY = 'bornpaper.ref';
  var REF_PATTERN = /^[A-Za-z0-9_-]{1,32}$/;
  var activeRef = null;

  /* ------------------------------------------------------------------------
     Text helpers
     ------------------------------------------------------------------------ */
  function setText(el, text) {
    if (!el) return;
    if (document.activeElement === el) return;
    var clean = text == null ? '' : String(text);
    if (el.textContent !== clean) el.textContent = clean;
  }

  function showToast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ------------------------------------------------------------------------
     Coalesce preview re-renders into one animation frame per burst of input.
     Keeps fast typing (and fitHeadline's layout measurements) off the
     synchronous input path, so the preview stays smooth.
     ------------------------------------------------------------------------ */
  var rafId = 0;
  var rafNeedsAll = false;

  function scheduleRender(all) {
    if (all) rafNeedsAll = true;
    if (rafId) return;
    rafId = requestAnimationFrame(function () {
      rafId = 0;
      var runAll = rafNeedsAll;
      rafNeedsAll = false;
      if (runAll) renderAll(); else renderCopy();
    });
  }

  /* ------------------------------------------------------------------------
     Draft persistence helpers
     ------------------------------------------------------------------------ */
  function serializeDraft(includePhoto) {
    var draft = {
      v: 1,
      savedAt: Date.now(),
      name: state.name,
      birthDate: state.birthDate,
      template: state.template,
      pageSize: state.pageSize,
      filter: state.filter,
      subtitle: state.subtitle,
      message: state.message,
      signature: state.signature,
      caption: state.caption,
      overrides: state.overrides
    };
    if (includePhoto && state.photoDataUrl) {
      draft.photoDataUrl = state.photoDataUrl;
      draft.photoName = state.photoName;
    }
    return draft;
  }

  function saveDraftNow() {
    draftDirty = false;
    try {
      var json = JSON.stringify(serializeDraft(true));
      if (json.length > DRAFT_PHOTO_LIMIT) {
        json = JSON.stringify(serializeDraft(false));
      }
      localStorage.setItem(DRAFT_KEY, json);
    } catch (err) {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(serializeDraft(false)));
      } catch (err2) { /* storage unavailable — editing keeps working in memory */ }
    }
  }

  function scheduleSaveDraft(delay) {
    draftDirty = true;
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraftNow, delay == null ? 220 : delay);
  }

  function readDraft() {
    try {
      var raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (!d || d.v !== 1) return null;
      return d;
    } catch (err) {
      return null;
    }
  }

  function applyDraft(d) {
    if (!d) return null;
    if (typeof d.name === 'string') state.name = d.name.slice(0, 36);
    if (typeof d.birthDate === 'string' && parseISODate(d.birthDate)) state.birthDate = d.birthDate;
    if (typeof d.template === 'string' && TEMPLATES[d.template]) state.template = d.template;
    if (d.pageSize === 'a4' || d.pageSize === 'letter') state.pageSize = d.pageSize;
    if (d.filter === 'original' || d.filter === 'sepia' || d.filter === 'bw') state.filter = d.filter;
    ['subtitle', 'message', 'signature', 'caption'].forEach(function (k) {
      if (typeof d[k] === 'string') state[k] = d[k];
    });
    var overrides = {};
    if (d.overrides && typeof d.overrides === 'object') {
      FACT_FIELDS.forEach(function (f) {
        if (typeof d.overrides[f] === 'string') overrides[f] = d.overrides[f];
      });
    }
    // Photos are optional in a draft: only small data URLs are restored.
    if (typeof d.photoDataUrl === 'string' && d.photoDataUrl.indexOf('data:image/') === 0 &&
        d.photoDataUrl.length <= DRAFT_PHOTO_LIMIT) {
      state.photoDataUrl = d.photoDataUrl;
      state.photoName = typeof d.photoName === 'string' ? d.photoName.slice(0, 120) : 'photo.jpg';
    }
    $('#name').value = state.name;
    $('#birthdate').value = state.birthDate;
    $('#subtitle').value = state.subtitle;
    $('#message').value = state.message;
    $('#signature').value = state.signature;
    $('#template').value = state.template;
    $$('input[name="filter"]').forEach(function (r) { r.checked = r.value === state.filter; });
    $$('input[name="pagesize"]').forEach(function (r) { r.checked = r.value === state.pageSize; });
    return overrides;
  }

  function readSampleDefaults() {
    var filterChecked = $('input[name="filter"]:checked');
    var sizeChecked = $('input[name="pagesize"]:checked');
    return {
      name: $('#name').value,
      birthDate: $('#birthdate').value,
      template: $('#template').value,
      filter: filterChecked ? filterChecked.value : 'original',
      pageSize: sizeChecked ? sizeChecked.value : 'letter'
    };
  }

  function resetSample() {
    clearTimeout(draftTimer);
    draftDirty = false;
    try { localStorage.removeItem(DRAFT_KEY); } catch (err) { /* ignore */ }
    var d = sampleDefaults || { name: 'Sarah Mitchell', birthDate: '1976-06-14', template: 'day', filter: 'original', pageSize: 'letter' };
    state.name = d.name;
    state.birthDate = d.birthDate;
    state.template = d.template;
    state.filter = d.filter;
    state.pageSize = d.pageSize;
    state.subtitle = '';
    state.message = '';
    state.signature = '';
    state.caption = '';
    state.overrides = {};
    state.photoDataUrl = null;
    state.photoName = '';
    $('#name').value = state.name;
    $('#birthdate').value = state.birthDate;
    $('#subtitle').value = '';
    $('#message').value = '';
    $('#signature').value = '';
    $('#template').value = state.template;
    $$('input[name="filter"]').forEach(function (r) { r.checked = r.value === state.filter; });
    $$('input[name="pagesize"]').forEach(function (r) { r.checked = r.value === state.pageSize; });
    var photoInput = $('#photo-input');
    if (photoInput) photoInput.value = '';
    syncFactYear(true);
    renderCopy();
    updateMessageCount();
    setPageSize(state.pageSize);
    applyPhoto();
    photoStatus('');
    showToast('Sample restored — local draft cleared.');
  }

  /* ------------------------------------------------------------------------
     Referral ?ref= capture + modal checkout note
     ------------------------------------------------------------------------ */
  function selectedPlan() {
    var checked = $('input[name="plan"]:checked');
    return checked && checked.value === 'bundle' ? 'bundle' : 'single';
  }

  function updateCheckoutUI() {
    var plan = selectedPlan();
    var price = plan === 'bundle' ? '$14.99' : '$9.99';
    var priceEl = $('#checkout-price');
    if (priceEl) priceEl.textContent = price;
    var valEl = $('#modal-ref-value');
    if (valEl) valEl.textContent = activeRef ? 'ref=' + activeRef : 'ref';
    var note = $('#modal-ref-note');
    if (note) note.dataset.ref = activeRef || '';
    var btn = $('#modal-checkout');
    if (btn) {
      btn.dataset.plan = plan;
      btn.dataset.checkoutRef = activeRef || '';
      btn.dataset.reservedField = 'ref';
      btn.dataset.checkoutTarget = '/checkout?plan=' + plan + (activeRef ? '&ref=' + activeRef : '');
    }
    ['#unlock-top', '#unlock-side'].forEach(function (sel) {
      var el = $(sel);
      if (el) el.dataset.checkoutRef = activeRef || '';
    });
  }

  function captureRef() {
    var raw = null;
    try {
      raw = new URLSearchParams(window.location.search).get('ref');
    } catch (err) { raw = null; }
    if (raw && REF_PATTERN.test(raw)) {
      activeRef = raw;
      try { sessionStorage.setItem(REF_KEY, raw); } catch (err) { /* ignore */ }
    } else {
      try {
        var stored = sessionStorage.getItem(REF_KEY);
        if (stored && REF_PATTERN.test(stored)) activeRef = stored;
      } catch (err) { /* ignore */ }
    }
    updateCheckoutUI();
  }

  function placeholderFor(field, year) {
    var y = year || 'your birth year';
    switch (field) {
      case 'h1-date':
      case 'h2-date':
        return 'Month DD';
      case 'h1-text':
        return 'Add a headline from ' + y + '…';
      case 'h2-text':
        return 'Add another moment from ' + y + '…';
      case 'movie-title':
        return 'Top film of ' + y + '…';
      case 'movie-note':
        return 'Director, award or memory…';
      case 'song-title':
        return 'Top song of ' + y + '…';
      case 'song-note':
        return 'Artist or chart note…';
      case 'num-gas':
      case 'num-stamp':
      case 'num-wage':
        return '—';
      default:
        return '';
    }
  }

  /* ------------------------------------------------------------------------
     Fact packs
     ------------------------------------------------------------------------ */
  function syncFactYear(force) {
    var parsed = parseISODate(state.birthDate);
    var year = parsed ? parsed.y : null;
    if (!force && state.factYear === year) return;
    state.factYear = year;
    state.pack = year && FACT_PACKS[year] ? FACT_PACKS[year] : null;
    state.overrides = {};
    renderFacts();
  }

  function factFieldValue(field) {
    if (Object.prototype.hasOwnProperty.call(state.overrides, field)) return state.overrides[field];
    if (state.pack) return state.pack[field];
    return '';
  }

  function renderFacts() {
    var year = state.factYear;
    FACT_FIELDS.forEach(function (field) {
      var el = $('[data-field="' + field + '"]');
      if (!el) return;
      el.dataset.placeholder = placeholderFor(field, year);
      if (document.activeElement === el) return;
      el.textContent = factFieldValue(field);
    });

    var bornYear = $('#born-year');
    if (bornYear) bornYear.textContent = year ? String(year) : '—';

    var numbersSub = $('#numbers-sub');
    if (numbersSub) {
      numbersSub.textContent = year
        ? (state.pack ? 'What things cost in ' + year : 'What things cost in ' + year + ' — add your own')
        : 'Add your own facts';
    }

    var yearValue = $('#year-value');
    if (yearValue) yearValue.textContent = year ? String(year) : '—';

    var note = $('#year-note');
    if (note) {
      if (state.pack) {
        note.textContent = 'Verified fact pack loaded — real headlines, films, songs and prices from ' + year + '.';
        note.classList.remove('is-custom');
      } else if (year) {
        note.textContent = 'No verified fact pack for ' + year + ' yet — the fact cards are blank and ready for your own memories.';
        note.classList.add('is-custom');
      } else {
        note.textContent = 'Pick a birth date to load matching fact cards.';
        note.classList.add('is-custom');
      }
    }
    updateResetButton();
  }

  function updateResetButton() {
    var btn = $('#reset-facts');
    if (!btn) return;
    var changed = false;
    if (state.pack) {
      changed = FACT_FIELDS.some(function (f) {
        if (!Object.prototype.hasOwnProperty.call(state.overrides, f)) return false;
        return String(state.overrides[f]).trim() !== String(state.pack[f]).trim();
      });
    }
    btn.hidden = !changed;
    if (state.factYear) btn.textContent = 'Restore verified ' + state.factYear + ' facts';
  }

  /* ------------------------------------------------------------------------
     Rendering the front page copy
     ------------------------------------------------------------------------ */
  function renderCopy() {
    var ctx = getContext();
    var tpl = TEMPLATES[state.template] || TEMPLATES.day;

    setText($('#dateline-born'), ctx.valid ? 'BORN: ' + ctx.weekday + ', ' + ctx.monthName + ' ' + ctx.day + ', ' + ctx.year : 'BORN: —');
    setText($('#dateline-occasion'), ctx.valid ? 'CELEBRATING: ' + ctx.ageText : 'CELEBRATING: A LIFE');
    setText($('#kicker-text'), tpl.kicker);
    setText($('#headline'), tpl.headline(ctx));
    setText($('#byline-name'), ctx.valid ? ctx.name + ' · ' + ctx.ageText : ctx.name);

    setText($('#subhead'), state.subtitle.trim() ? state.subtitle : tpl.subtitle(ctx));
    setText($('#editorial-body'), state.message.trim() ? state.message : tpl.message(ctx));
    setText($('#editorial-sign'), state.signature.trim() || 'With love, your family');
    setText($('#caption-lead'), state.caption.trim() ? state.caption : 'A cherished memory of ' + ctx.name + '.');

    var photoImg = $('#photo-img');
    if (photoImg) photoImg.alt = 'Photo of ' + ctx.name;

    var chipWeekday = $('#chip-weekday');
    var chipAge = $('#chip-age');
    if (chipWeekday) chipWeekday.textContent = ctx.valid ? 'Born on a ' + ctx.weekday : 'Choose a birth date';
    if (chipAge) chipAge.textContent = ctx.valid ? ctx.ageText : '—';

    setText($('#life-age'), ctx.age !== null ? String(ctx.age) : '—');
    setText($('#life-weekday'), ctx.weekday || '—');
    setText($('#life-days'), ctx.days !== null ? ctx.days.toLocaleString('en-US') : '—');
    setText($('#life-edition'), ctx.year ? '00' + ctx.year : '————');

    var summary = $('#editor-summary');
    if (summary) summary.textContent = ctx.name + ' · ' + (ctx.valid ? ctx.ageText : 'Birthday') + ' · ' + (ctx.year || '—');

    fitHeadline();
  }

  function fitHeadline() {
    var el = $('#headline');
    if (!el) return;
    el.style.fontSize = '';
    var size = 46;
    var min = 24;
    var guard = 0;
    el.style.fontSize = size + 'px';
    // Shrink until the headline fits two lines and never widens the page.
    while (guard < 30) {
      guard++;
      var lh = size * 1.03;
      var tooTall = el.scrollHeight > lh * 2 + 4;
      var tooWide = el.scrollWidth > el.clientWidth + 1;
      if ((!tooTall && !tooWide) || size <= min) break;
      size -= 2;
      el.style.fontSize = size + 'px';
    }
  }

  function renderAll() {
    syncFactYear(false);
    renderCopy();
    updateMessageCount();
  }

  function updateMessageCount() {
    var counter = $('#message-count');
    if (counter) counter.textContent = state.message.length + ' / 480';
  }

  /* ------------------------------------------------------------------------
     Photo (FileReader only — never leaves this device)
     ------------------------------------------------------------------------ */
  function applyFilter() {
    var img = $('#photo-img');
    if (!img) return;
    img.classList.remove('filter-original', 'filter-sepia', 'filter-bw');
    img.classList.add('filter-' + state.filter);
  }

  function applyPhoto() {
    var img = $('#photo-img');
    var placeholder = $('#photo-placeholder');
    var loaded = $('#photo-loaded');
    var thumb = $('#photo-thumb');
    if (!img || !placeholder || !loaded) return;

    if (state.photoDataUrl) {
      img.src = state.photoDataUrl;
      img.hidden = false;
      placeholder.hidden = true;
      loaded.hidden = false;
      if (thumb) thumb.src = state.photoDataUrl;
      setText($('#photo-name'), state.photoName || 'photo.jpg');
      img.alt = 'Photo of ' + getContext().name;
    } else {
      img.hidden = true;
      img.removeAttribute('src');
      placeholder.hidden = false;
      loaded.hidden = true;
      if (thumb) thumb.removeAttribute('src');
    }
    applyFilter();
  }

  function photoStatus(message, isError) {
    var el = $('#photo-status');
    if (!el) return;
    el.textContent = message || '';
    el.classList.toggle('is-error', !!isError);
  }

  function readPhotoFile(file) {
    if (!file) return;
    photoStatus('');
    if (!file.type || file.type.indexOf('image/') !== 0) {
      photoStatus('That file is not an image — choose a JPG, PNG or WebP.', true);
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      photoStatus('That image is over 20 MB. Please choose a smaller photo.', true);
      return;
    }
    photoStatus('Reading photo locally…');
    var reader = new FileReader();
    reader.onerror = function () {
      photoStatus('We couldn’t read that file. Please try another image.', true);
    };
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        try {
          var maxEdge = 1600;
          var longest = Math.max(img.naturalWidth || 1, img.naturalHeight || 1);
          var scale = Math.min(1, maxEdge / longest);
          var w = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
          var h = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var cx = canvas.getContext('2d');
          cx.fillStyle = '#efe5d1';
          cx.fillRect(0, 0, w, h);
          cx.drawImage(img, 0, 0, w, h);
          state.photoDataUrl = canvas.toDataURL('image/jpeg', 0.9);
          state.photoName = file.name || 'photo.jpg';
          applyPhoto();
          photoStatus('Photo loaded locally — nothing was uploaded.');
          scheduleSaveDraft(0);
        } catch (err) {
          photoStatus('We couldn’t process that image. Please try another one.', true);
        }
      };
      img.onerror = function () {
        photoStatus('We couldn’t open that image. Please try another file.', true);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function removePhoto() {
    state.photoDataUrl = null;
    state.photoName = '';
    var input = $('#photo-input');
    if (input) input.value = '';
    applyPhoto();
    photoStatus('Photo removed — the vintage illustration placeholder is back.');
    scheduleSaveDraft(0);
  }

  /* ------------------------------------------------------------------------
     Contenteditable fields on the page
     ------------------------------------------------------------------------ */
  function enforceMaxLength(el) {
    var max = parseInt(el.dataset.max || '0', 10);
    if (!max) return;
    var text = el.textContent;
    if (text.length > max) {
      el.textContent = text.slice(0, max);
      placeCaretAtEnd(el);
    }
  }

  function placeCaretAtEnd(el) {
    try {
      var range = document.createRange();
      range.selectNodeContents(el);
      range.collapse(false);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (err) { /* no-op */ }
  }

  function insertPlainText(el, text) {
    var sel = window.getSelection();
    if (!sel || !sel.rangeCount || !el.contains(sel.anchorNode)) {
      el.textContent = el.textContent + text;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
    var range = sel.getRangeAt(0);
    range.deleteContents();
    var node = document.createTextNode(text);
    range.insertNode(node);
    range.setStartAfter(node);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function handlePaperInput(field, el) {
    var text = el.textContent.replace(/\u00a0/g, ' ');
    if (FACT_FIELDS.indexOf(field) !== -1) {
      state.overrides[field] = text;
      updateResetButton();
    } else if (field === 'subtitle') {
      state.subtitle = text;
      var sub = $('#subtitle');
      if (sub && sub.value !== text) sub.value = text;
    } else if (field === 'message') {
      state.message = text;
      var msg = $('#message');
      if (msg && msg.value !== text) msg.value = text;
      updateMessageCount();
    } else if (field === 'caption') {
      state.caption = text;
    }
    scheduleSaveDraft();
  }

  function handlePaperBlur(field, el) {
    var text = el.textContent.replace(/\u00a0/g, ' ');
    if (FACT_FIELDS.indexOf(field) !== -1) {
      var trimmed = text.trim();
      state.overrides[field] = trimmed;
      el.textContent = trimmed;
      updateResetButton();
    } else if (COPY_FIELDS.indexOf(field) !== -1) {
      var value = field === 'message' ? text.replace(/[ \t]+\n/g, '\n').trim() : text.trim();
      if (field === 'subtitle') state.subtitle = value;
      if (field === 'message') state.message = value;
      if (field === 'caption') state.caption = value;
      // Empty fields restore their suggested copy; non-empty fields get trimmed.
      renderCopy();
      if (field === 'subtitle') { var sub = $('#subtitle'); if (sub) sub.value = value; }
      if (field === 'message') { var msg = $('#message'); if (msg) msg.value = value; updateMessageCount(); }
    }
    scheduleSaveDraft();
  }

  function bindPaperEditables() {
    $$('.paper [contenteditable="true"]').forEach(function (el) {
      var field = el.dataset.field;
      if (!field) return;
      el.addEventListener('input', function () {
        enforceMaxLength(el);
        handlePaperInput(field, el);
      });
      el.addEventListener('blur', function () {
        handlePaperBlur(field, el);
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          el.blur();
        }
      });
      el.addEventListener('paste', function (e) {
        e.preventDefault();
        var clip = e.clipboardData || window.clipboardData;
        var text = clip ? clip.getData('text/plain') : '';
        text = text.replace(/\s+/g, ' ');
        insertPlainText(el, text);
      });
      el.addEventListener('drop', function (e) {
        e.preventDefault();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Page size + scaling
     ------------------------------------------------------------------------ */
  function setPageSize(size) {
    state.pageSize = size === 'a4' ? 'a4' : 'letter';
    document.documentElement.dataset.page = state.pageSize;
    var rule = $('#print-page-rule');
    if (rule) {
      rule.textContent = state.pageSize === 'a4'
        ? '@page { size: 210mm 297mm; margin: 0; }'
        : '@page { size: 8.5in 11in; margin: 0; }';
    }
    fitHeadline();
    computeScale();
  }

  var lastScale = -1;

  function computeScale() {
    var stage = $('#preview');
    if (!stage) return;
    var cs = getComputedStyle(stage);
    var padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    var padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    var isA4 = document.documentElement.dataset.page === 'a4';
    var pageW = isA4 ? 793.7 : 816;
    var pageH = isA4 ? 1122.52 : 1056;
    var stageW = stage.clientWidth;
    if (!stageW) return;
    var scale = Math.min(1, (stageW - padX) / pageW);
    if (window.innerWidth > 980) {
      var head = $('.stage-head');
      var headH = head ? head.getBoundingClientRect().height : 0;
      var availH = stage.clientHeight - padY - headH;
      if (availH > 100) scale = Math.min(scale, availH / pageH);
    }
    scale = Math.max(0.1, Math.min(1, scale));
    var rounded = Math.round(scale * 10000) / 10000;
    if (rounded === lastScale) return;
    lastScale = rounded;
    document.documentElement.style.setProperty('--scale', String(rounded));
  }

  function updateTopbarVar() {
    var topbar = $('#topbar');
    if (!topbar) return;
    var h = topbar.offsetHeight;
    if (h) document.documentElement.style.setProperty('--topbar-h', h + 'px');
  }

  /* ------------------------------------------------------------------------
     Watermark demo / unlock modal
     ------------------------------------------------------------------------ */
  function setUnlocked(value) {
    state.unlocked = !!value;
    document.documentElement.dataset.watermark = state.unlocked ? 'off' : 'on';

    var toggle = $('#watermark-toggle');
    if (toggle && toggle.checked !== state.unlocked) toggle.checked = state.unlocked;

    var st = $('#stage-state');
    if (st) {
      st.textContent = state.unlocked ? 'CLEAN COPY · DEMO UNLOCKED' : 'PREVIEW · WATERMARK ON';
      st.classList.toggle('is-clean', state.unlocked);
    }

    var status = $('#modal-status');
    if (status) {
      status.innerHTML = 'Current state: <b>' + (state.unlocked ? 'Watermark off' : 'Watermark on') +
        '</b> (' + (state.unlocked ? 'demo clean copy' : 'free preview') + ')';
    }
    var demoBtn = $('#modal-demo-toggle');
    if (demoBtn) demoBtn.textContent = state.unlocked ? 'Demo: Restore Watermark' : 'Demo: Toggle Watermark';

    var sideLink = $('#unlock-side');
    if (sideLink) sideLink.textContent = state.unlocked ? 'Watermark removed (demo) — manage' : 'Unlock clean PDF — $9.99';
  }

  function openModal(trigger) {
    var modal = $('#unlock-modal');
    if (!modal) return;
    lastFocusedTrigger = trigger || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = $('#modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var modal = $('#unlock-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function trapModalFocus(e) {
    var modal = $('#unlock-modal');
    if (!modal || modal.hidden) return;
    var focusable = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal).filter(function (el) {
      return !el.disabled && !el.hidden && el.offsetParent !== null;
    });
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Editor panel collapse (mobile)
     ------------------------------------------------------------------------ */
  function applyViewport() {
    var body = $('#editor-body');
    var toggle = $('#editor-toggle');
    if (!body || !toggle) return;
    var desktop = window.innerWidth > 980;
    var isCollapsed = desktop ? false : collapsed;
    body.dataset.collapsed = isCollapsed ? 'true' : 'false';
    toggle.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
    var title = toggle.querySelector('.editor-toggle-title');
    if (title) title.textContent = isCollapsed ? 'Customize your front page' : 'Hide customization panel';
  }

  /* ------------------------------------------------------------------------
     Print
     ------------------------------------------------------------------------ */
  function printPage() {
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    window.print();
  }

  /* ------------------------------------------------------------------------
     Wiring
     ------------------------------------------------------------------------ */
  function bindForm() {
    var nameInput = $('#name');
    var dateInput = $('#birthdate');
    var templateSelect = $('#template');
    var subtitleInput = $('#subtitle');
    var messageInput = $('#message');
    var signatureInput = $('#signature');

    nameInput.addEventListener('input', function () {
      state.name = nameInput.value;
      scheduleRender(true);
      scheduleSaveDraft();
    });
    dateInput.addEventListener('input', function () {
      state.birthDate = dateInput.value;
      scheduleRender(true);
      scheduleSaveDraft();
    });
    dateInput.addEventListener('change', function () {
      state.birthDate = dateInput.value;
      scheduleRender(true);
      scheduleSaveDraft();
    });
    templateSelect.addEventListener('change', function () {
      state.template = templateSelect.value;
      scheduleRender(false);
      scheduleSaveDraft();
    });

    subtitleInput.addEventListener('input', function () {
      state.subtitle = subtitleInput.value;
      scheduleRender(false);
      scheduleSaveDraft();
    });
    messageInput.addEventListener('input', function () {
      state.message = messageInput.value;
      updateMessageCount();
      scheduleRender(false);
      scheduleSaveDraft();
    });
    signatureInput.addEventListener('input', function () {
      state.signature = signatureInput.value;
      scheduleRender(false);
      scheduleSaveDraft();
    });

    $$('input[name="filter"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        state.filter = radio.value;
        applyFilter();
        scheduleSaveDraft();
      });
    });

    $$('input[name="pagesize"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        setPageSize(radio.value);
        scheduleSaveDraft();
        showToast(radio.value === 'a4' ? 'Page size: A4 (210 × 297 mm)' : 'Page size: US Letter (8.5 × 11 in)');
      });
    });

    // Reset to the prefilled sample and clear the local draft
    var resetBtn = $('#reset-sample');
    if (resetBtn) resetBtn.addEventListener('click', resetSample);

    // Photo upload
    var photoInput = $('#photo-input');
    photoInput.addEventListener('change', function () {
      var file = photoInput.files && photoInput.files[0];
      readPhotoFile(file);
      photoInput.value = '';
    });    var zone = $('#upload-zone');
    ['dragenter', 'dragover'].forEach(function (ev) {
      zone.addEventListener(ev, function (e) {
        e.preventDefault();
        zone.classList.add('is-drag');
      });
    });
    ['dragleave', 'dragend', 'drop'].forEach(function (ev) {
      zone.addEventListener(ev, function (e) {
        e.preventDefault();
        zone.classList.remove('is-drag');
      });
    });
    zone.addEventListener('drop', function (e) {
      var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) readPhotoFile(file);
    });
    $('#remove-photo').addEventListener('click', removePhoto);

    // History reset
    $('#reset-facts').addEventListener('click', function () {
      state.overrides = {};
      renderFacts();
      scheduleSaveDraft();
      showToast('Restored the verified ' + state.factYear + ' facts.');
    });

    // Print
    $('#print-top').addEventListener('click', printPage);
    $('#print-side').addEventListener('click', printPage);
  }

  function bindUnlock() {
    $('#watermark-toggle').addEventListener('change', function (e) {
      setUnlocked(e.target.checked);
      showToast(state.unlocked ? 'Demo: watermark removed — print a clean copy.' : 'Demo: watermark restored.');
    });
    $('#unlock-top').addEventListener('click', function () { openModal(this); });
    $('#unlock-side').addEventListener('click', function () { openModal(this); });
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal-close-2').addEventListener('click', closeModal);
    $('#modal-demo-toggle').addEventListener('click', function () {
      setUnlocked(!state.unlocked);
    });
    $$('input[name="plan"]').forEach(function (radio) {
      radio.addEventListener('change', updateCheckoutUI);
    });
    var checkoutBtn = $('#modal-checkout');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', function () {
        var plan = selectedPlan();
        var price = plan === 'bundle' ? '$14.99 Gift Bundle' : '$9.99 Single Edition';
        showToast('MVP demo — ' + price + ' checkout is not connected yet. Use Demo: Toggle Watermark to preview the clean print.');
      });
    }
    $('#unlock-modal').addEventListener('click', function (e) {
      if (e.target === this) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      var modal = $('#unlock-modal');
      if (!modal || modal.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      } else if (e.key === 'Tab') {
        trapModalFocus(e);
      }
    });
  }

  function bindEditorToggle() {
    var toggle = $('#editor-toggle');
    toggle.addEventListener('click', function () {
      collapsed = !collapsed;
      applyViewport();
      computeScale();
    });
  }

  function bindViewport() {
    window.addEventListener('resize', function () {
      applyViewport();
      updateTopbarVar();
      lastScale = -1;
      computeScale();
    });
    window.addEventListener('pagehide', function () {
      if (!draftDirty) return;
      clearTimeout(draftTimer);
      saveDraftNow();
    });
    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(function () {
        updateTopbarVar();
        computeScale();
      });
      ro.observe($('#preview'));
      ro.observe($('#topbar'));
    }
  }

  function init() {
    // Sensible upper bound on the date picker: today.
    var today = todayDate();
    var todayIso = today.getFullYear() + '-' + pad2(today.getMonth() + 1) + '-' + pad2(today.getDate());
    var dateInput = $('#birthdate');
    dateInput.setAttribute('max', todayIso);

    // Print page-size rule (swapped between US Letter and A4).
    var printRule = document.createElement('style');
    printRule.id = 'print-page-rule';
    document.head.appendChild(printRule);

    // Seed state from the prefilled form, then restore any local text draft.
    sampleDefaults = readSampleDefaults();
    state.name = sampleDefaults.name;
    state.birthDate = sampleDefaults.birthDate;
    state.template = sampleDefaults.template;
    state.filter = sampleDefaults.filter;
    state.pageSize = sampleDefaults.pageSize;
    var draft = readDraft();
    var restoredOverrides = draft ? applyDraft(draft) : null;

    collapsed = window.innerWidth <= 980;

    captureRef();
    bindForm();
    bindUnlock();
    bindEditorToggle();
    bindPaperEditables();
    bindViewport();

    syncFactYear(true);
    if (restoredOverrides) {
      state.overrides = restoredOverrides;
      renderFacts();
    }
    renderCopy();
    updateMessageCount();
    setUnlocked(false);
    setPageSize(state.pageSize);
    applyPhoto();
    updateCheckoutUI();
    applyViewport();
    updateTopbarVar();
    lastScale = -1;
    computeScale();
    requestAnimationFrame(function () {
      lastScale = -1;
      computeScale();
    });

    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(function () {
        fitHeadline();
        lastScale = -1;
        computeScale();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
