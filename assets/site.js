(function () {
  'use strict';

  var SITE = 'https://s2h22.github.io/Wedding/';

  // 영어 문구: [선택자, 영어 내용, (같은 선택자 중 몇 번째)]
  var EN = [
    ['.cover-when time', 'Saturday, April 10, 2027, 12:00 PM'],
    ['.couple .who:first-child', '<small>Groom</small>Sehee Jung'],
    ['.couple .who:last-child', '<small>Bride</small>Sheryl Lindsay Jones'],
    ['.cover-en', '정세희 · 셰릴 린지 존스'],
    ['.cover-where', 'Yuseong Convention Wedding Hall, Grand Hall (3F)'],
    ['.invite .ko-title', 'We are getting married'],
    ['.greeting', 'Raised an ocean apart<br>and speaking different languages,<br>we learned the same word: love.', 0],
    ['.greeting', 'Now we will walk the same road<br>as husband and wife.<br>We would be honored to have you with us<br>as we take our first step together.', 1],
    ['.greeting-en', ''],
    ['.verse p', 'We can make our plans,<br>but the Lord determines our steps.'],
    ['.verse cite', 'Proverbs 16:9'],
    ['.verse p', 'What therefore God has joined together,<br>let not man separate.', 1],
    ['.verse cite', 'Mark 10:9', 1],
    ['.hosts-label', 'Parents'],
    ['.hosts p', '<b>Sehee</b> <i>son of</i> <b>Sangkyu Jung · Boksoon Lee</b>', 0],
    ['.hosts p', '<b>Lindsay</b> <i>daughter of</i> <b>Jerry Franklin Jones Jr. · Connie Kay Jones</b>', 1],
    ['.date-sub', 'Saturday, April 10, 2027, 12:00 PM'],
    ['.map-open', '<b>N</b> Open in Naver Map <span aria-hidden="true">↗</span>'],
    ['.venue', 'Yuseong Convention Wedding Hall'],
    ['.hall', 'Grand Hall, 3rd floor'],
    ['.addr', '77 Oncheonbuk-ro, Yuseong-gu, Daejeon<span class="en">대전광역시 유성구 온천북로 77</span>'],
    ['.link-btn', 'Copy address'],
    ['.nav-row .btn', 'Naver Map', 0],
    ['.nav-row .btn', 'KakaoMap', 1],
    ['.nav-row .btn', 'TMAP', 2],
    ['.ways dt', 'By subway', 0],
    ['.ways dd', 'Daejeon Line 1, Gapcheon Station, Exit 3, about 480 m', 0],
    ['.ways dt', 'By bus', 1],
    ['.ways dd', 'Homeplus Yuseong stop, then 3 to 5 minutes on foot', 1],
    ['.ways dt', 'By car', 2],
    ['.ways dd', 'Search 「유성컨벤션웨딩홀」 or 「온천북로 77」 in your navigation app', 2],
    ['.ways dt', 'Parking', 3],
    ['.ways dd', 'Free parking at the venue', 3],
    ['.main-person', '<small>♥ Groom</small> Sehee Jung', 0],
    ['.main-person', '<small>♥ Bride</small> Sheryl Lindsay Jones', 1],
    ['.pill', 'Groom\u2019s parents', 0],
    ['.pill', 'Bride\u2019s parents', 1],
    ['.parent', 'Sangkyu Jung <small>Father</small>', 0],
    ['.parent', 'Boksoon Lee <small>Mother</small>', 1],
    ['.parent', 'Jerry Franklin Jones Jr. <small>Father</small>', 2],
    ['.parent', 'Connie Kay Jones <small>Mother</small>', 3],
    ['.account .ko-title', 'Gift accounts'],
    ['.account summary', 'Groom\u2019s side', 0],
    ['.account summary', 'Bride\u2019s side', 1],
    ['.account li > span', '<small>Sangkyu Jung (father)</small>NongHyup Bank 356-0441-8913-03', 0],
    ['.account li > span', '<small>Boksoon Lee (mother)</small>NongHyup Bank 352-6437-5813-53', 1],
    ['.account li > span', '<small>Sehee Jung (groom)</small>NongHyup Bank 352-2354-8447-83', 2],
    ['.account li .copy', 'Copy', 0],
    ['.account li .copy', 'Copy', 1],
    ['.account li > span', '<small>Sheryl Lindsay Jones (bride)</small>Hana Bank 654-910447-97207', 3],
    ['.account li .copy', 'Copy', 2],
    ['.account li .copy', 'Copy', 3],
    ['.thanks-text p:last-child', 'Thank you for celebrating with us.'],
    ['.foot-names', 'Sehee Jung <span class="heart">♥</span> Sheryl Lindsay Jones<span class="en">정세희 · 셰릴 린지 존스</span>'],
    ['#share', 'Share this invitation'],
    ['.share .copy', 'Copy link'],
    ['.made', 'Made by the groom, Sehee Jung, with AI.']
  ];
  var TEXT = {
    ko: {
      title: '정세희 ♥ 린지 결혼합니다',
      dow: ['일', '월', '화', '수', '목', '금', '토'],
      share: '2027년 4월 10일 토요일 낮 12시, 유성컨벤션웨딩홀 3층 그랜드홀',
      open: '청첩장 보기', copied: '복사했습니다', failed: '복사하지 못했습니다', link: '링크를 복사했습니다',
      button: 'English'
    },
    en: {
      title: 'Sehee ♥ Lindsay are getting married',
      dow: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
      share: 'Saturday, April 10, 2027, 12:00 PM. Yuseong Convention Wedding Hall (Grand Hall, 3F), Daejeon',
      open: 'View invitation', copied: 'Copied', failed: 'Could not copy', link: 'Link copied',
      button: '한국어'
    }
  };

  var lang = 'ko';
  var originals = [];

  function pick(sel, idx) {
    var all = document.querySelectorAll(sel);
    return all[idx || 0];
  }

  // 달력
  function drawCalendar() {
    var cal = document.querySelector('.calendar');
    if (!cal) return;
    var y = +cal.dataset.year, m = +cal.dataset.month, d = +cal.dataset.day;
    var html = '';
    TEXT[lang].dow.forEach(function (w, i) {
      html += '<span class="dow' + (i === 0 ? ' sun' : '') + '">' + w + '</span>';
    });
    var first = new Date(y, m - 1, 1).getDay();
    var days = new Date(y, m, 0).getDate();
    for (var i = 0; i < first; i++) html += '<span></span>';
    for (var n = 1; n <= days; n++) {
      var cls = [];
      if ((first + n - 1) % 7 === 0) cls.push('sun');
      if (n === d) cls.push('on');
      html += '<span' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + '>' + n + '</span>';
    }
    cal.innerHTML = html;
  }

  // 남은 날
  function drawDday() {
    var dday = document.querySelector('.dday');
    if (!dday) return;
    var p = dday.dataset.date.split('-');
    var target = new Date(+p[0], +p[1] - 1, +p[2]);
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var diff = Math.round((target - today) / 86400000);
    var heart = ' <span class="heart">♥</span> ';
    var html;
    if (lang === 'en') {
      if (diff > 1) html = '<b>' + diff + ' days</b> until Sehee' + heart + 'Lindsay\u2019s wedding';
      else if (diff === 1) html = '<b>1 day</b> until Sehee' + heart + 'Lindsay\u2019s wedding';
      else if (diff === 0) html = 'Sehee' + heart + 'Lindsay\u2019s wedding is <b>today</b>';
      else html = 'Thank you for being with us';
    } else {
      if (diff > 0) html = '세희' + heart + '린지의 결혼식이 <b>' + diff + '일 남았습니다</b>';
      else if (diff === 0) html = '세희' + heart + '린지의 결혼식이 <b>오늘입니다</b>';
      else html = '함께해 주셔서 감사합니다';
    }
    dday.innerHTML = html;
  }

  // 언어 바꾸기
  var langBtn = document.querySelector('.lang-btn');
  function setLang(next) {
    if (next !== 'en') next = 'ko';
    if (next === 'en' && !originals.length) {
      EN.forEach(function (row) {
        var el = pick(row[0], row[2]);
        originals.push(el ? el.innerHTML : null);
      });
    }
    if (next !== lang) {
      EN.forEach(function (row, i) {
        var el = pick(row[0], row[2]);
        if (el && originals[i] !== null) el.innerHTML = next === 'en' ? row[1] : originals[i];
      });
    }
    lang = next;
    document.documentElement.lang = lang;
    document.title = TEXT[lang].title;
    if (langBtn) langBtn.textContent = TEXT[lang].button;
    var linkCopy = document.querySelector('.share .copy');
    if (linkCopy) linkCopy.dataset.copy = SITE + (lang === 'en' ? 'en/' : '');
    drawCalendar();
    drawDday();
  }
  // 한국어 주소(/Wedding/)와 영어 주소(/Wedding/en/)는 따로 있고, 버튼은 서로를 오간다
  var enPage = document.documentElement.getAttribute('data-default-lang') === 'en';
  var wanted = (location.search.match(/[?&]lang=(en|ko)/) || [])[1] || (enPage ? 'en' : 'ko');
  setLang(wanted);
  document.documentElement.classList.add('ready');
  if (langBtn) {
    langBtn.hidden = false;
    langBtn.addEventListener('click', function () {
      if (lang === 'en') location.href = enPage ? '../' : location.pathname;
      else location.href = enPage ? location.pathname : 'en/';
    });
  }

  // 네이버 지도. 불러오지 못하거나 인증에 실패하면 원래 있던 OSM 지도가 그대로 보인다
  var frame = document.querySelector('.map-frame[data-naver-key]');
  if (frame) {
    var osm = frame.querySelector('iframe');
    var credit = document.querySelector('.map-credit');
    var holder = null;
    var useOsm = function () {
      if (holder) { holder.remove(); holder = null; }
      if (osm) osm.hidden = false;
      if (credit) credit.hidden = false;
    };
    window.navermap_authFailure = useOsm;
    var tag = document.createElement('script');
    tag.src = 'https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=' + frame.dataset.naverKey +
      (lang === 'en' ? '&language=en' : '');
    tag.async = true;
    tag.onload = function () {
      try {
        var spot = new naver.maps.LatLng(+frame.dataset.lat, +frame.dataset.lng);
        holder = document.createElement('div');
        holder.className = 'nmap';
        var inner = document.createElement('div');  // 네이버가 이 칸의 position을 바꾸므로 한 겹 더 둔다
        holder.appendChild(inner);
        frame.appendChild(holder);
        var map = new naver.maps.Map(inner, { center: spot, zoom: 16, zoomControl: true,
          zoomControlOptions: { position: naver.maps.Position.TOP_RIGHT, style: naver.maps.ZoomControlStyle.SMALL } });
        new naver.maps.Marker({ map: map, position: spot });
        if (osm) osm.hidden = true;
        if (credit) credit.hidden = true;
      } catch (e) { useOsm(); }
    };
    document.head.appendChild(tag);
  }

  // 배경 음악: 파일 자체를 작게 만들어 두었고(assets/bgm.mp3), 시작할 때 더 작은 소리에서 서서히 키운다.
  // 브라우저는 소리 나는 자동 재생을 막으므로 화면을 처음 건드릴 때 시작하고, 왼쪽 위 버튼으로 끄고 켠다
  var musicBtn = document.querySelector('.music-btn');
  if (musicBtn) {
    var VOLUME = 0.55;          // 0~1. 파일이 이미 작으므로 이 값이 실제 최대 음량
    var audio = new Audio();
    audio.preload = 'none';
    audio.loop = true;
    audio.src = musicBtn.dataset.src;   // 페이지 기준 주소 (영어 주소에서는 ../assets/...)
    var wantOn = true, started = false, fade = null;
    var mark = function () {
      var on = !audio.paused;
      musicBtn.classList.toggle('on', on);
      musicBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    };
    audio.addEventListener('play', mark);
    audio.addEventListener('pause', mark);
    var pending = false;
    var play = function () {
      if (pending) return;
      if (!started) {
        audio.volume = 0;
        var v = 0;
        clearInterval(fade);
        fade = setInterval(function () {
          v += VOLUME / 24;
          audio.volume = Math.min(v, VOLUME);
          if (v >= VOLUME) clearInterval(fade);
        }, 250);
      }
      var p = audio.play();
      if (p && p.then) {
        pending = true;
        p.then(function () { pending = false; started = true; }, function () { pending = false; clearInterval(fade); });
      } else started = true;
    };
    musicBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      wantOn = audio.paused;
      if (wantOn) play(); else audio.pause();
    });
    // 열자마자 재생을 시도한다. 브라우저가 막으면(대부분의 휴대폰) 화면을 처음 건드리는 순간 시작한다
    var EVENTS = ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'];
    var first = function (e) {
      if (e && e.target && e.target.closest && e.target.closest('.music-btn')) return;
      if (started || !wantOn) { EVENTS.forEach(function (n) { document.removeEventListener(n, first, true); }); return; }
      play();
    };
    EVENTS.forEach(function (n) { document.addEventListener(n, first, true); });
    play();
    document.addEventListener('visibilitychange', function () {
      if (!started) return;
      if (document.hidden) audio.pause(); else if (wantOn) audio.play();
    });
  }

  // 계좌 목록은 항상 펼쳐 둔다 (제목을 눌러도 접히지 않음)
  [].forEach.call(document.querySelectorAll('.account summary'), function (el) {
    el.tabIndex = -1;
    el.addEventListener('click', function (e) { e.preventDefault(); });
  });

  // 꽃잎
  var petals = document.querySelector('.petals');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (petals && !calm) {
    var count = window.innerWidth < 640 ? 10 : 18;
    for (var k = 0; k < count; k++) {
      var el = document.createElement('i');
      if (k % 3 === 2) el.className = 'leaf';
      var fall = 11 + Math.random() * 10;
      var sway = 2.5 + Math.random() * 3;
      el.style.left = (Math.random() * 100).toFixed(1) + '%';
      el.style.animationDuration = fall.toFixed(1) + 's, ' + sway.toFixed(1) + 's';
      el.style.animationDelay = (-Math.random() * fall).toFixed(1) + 's, ' + (-Math.random() * sway).toFixed(1) + 's';
      el.style.scale = (0.7 + Math.random() * 0.7).toFixed(2);
      petals.appendChild(el);
    }
  }

  // 스크롤하며 나타나기
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // 알림
  var toast = document.querySelector('.toast'), toastTimer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }

  // 복사
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.copy') : null;
    if (!btn) return;
    copyText(btn.dataset.copy).then(
      function () { say(TEXT[lang].copied); },
      function () { say(TEXT[lang].failed); }
    );
  });

  // 공유
  // 공유: 카카오톡 공유 창(친구 선택)을 띄운다. 카카오 SDK를 못 쓰면 휴대폰 공유 창, 그것도 없으면 링크 복사.
  // 영어 화면은 카카오톡이 없는 하객이 많으므로 휴대폰 공유 창을 먼저 쓴다
  var share = document.getElementById('share');
  if (share) {
    var kakaoReady = false;
    if (share.dataset.kakaoKey) {
      var sdk = document.createElement('script');
      sdk.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js';
      sdk.integrity = 'sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj';
      sdk.crossOrigin = 'anonymous';
      sdk.async = true;
      sdk.onload = function () {
        try {
          if (!Kakao.isInitialized()) Kakao.init(share.dataset.kakaoKey);
          kakaoReady = Kakao.isInitialized();
        } catch (e) {}
      };
      document.head.appendChild(sdk);
    }
    share.addEventListener('click', function () {
      var url = SITE + (lang === 'en' ? 'en/' : '');
      var data = { title: TEXT[lang].title, text: TEXT[lang].share, url: url };
      var byKakao = function () {
        if (!kakaoReady) return false;
        try {
          Kakao.Share.sendDefault({
            objectType: 'feed',
            content: {
              title: TEXT[lang].title,
              description: TEXT[lang].share,
              imageUrl: SITE + 'assets/og.jpg?v=8',
              imageWidth: 1200,
              imageHeight: 600,
              link: { mobileWebUrl: url, webUrl: url }
            },
            buttons: [{ title: TEXT[lang].open, link: { mobileWebUrl: url, webUrl: url } }]
          });
          return true;
        } catch (e) { return false; }
      };
      var bySheet = function () {
        if (!navigator.share) return false;
        navigator.share(data).catch(function () {});
        return true;
      };
      var done = lang === 'en' ? (bySheet() || byKakao()) : (byKakao() || bySheet());
      if (!done) copyText(url).then(function () { say(TEXT[lang].link); });
    });
  }

  // 사진 크게 보기
  var links = [].slice.call(document.querySelectorAll('.gallery a'));
  var box = document.querySelector('.lightbox');
  if (box && links.length) {
    var big = box.querySelector('img'), countEl = box.querySelector('.lb-count'), at = 0, startX = null;
    function show(i) {
      at = (i + links.length) % links.length;
      big.src = links[at].href;
      big.alt = links[at].querySelector('img').alt;
      countEl.textContent = (at + 1) + ' / ' + links.length;
    }
    function open(i) { show(i); box.hidden = false; document.body.style.overflow = 'hidden'; }
    function close() { box.hidden = true; document.body.style.overflow = ''; big.removeAttribute('src'); }
    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) { e.preventDefault(); open(i); });
    });
    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-prev').addEventListener('click', function () { show(at - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(at + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
    box.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) show(at + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });
  }
})();
