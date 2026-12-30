(function () {
  'use strict';

  // 달력
  var cal = document.querySelector('.calendar');
  if (cal) {
    var y = +cal.dataset.year, m = +cal.dataset.month, d = +cal.dataset.day;
    var html = '';
    ['일', '월', '화', '수', '목', '금', '토'].forEach(function (w, i) {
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
  var dday = document.querySelector('.dday');
  if (dday) {
    var p = dday.dataset.date.split('-');
    var target = new Date(+p[0], +p[1] - 1, +p[2]);
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var diff = Math.round((target - today) / 86400000);
    var out = dday.querySelector('.dday-n');
    if (diff > 0) out.textContent = diff + '일 남았습니다';
    else if (diff === 0) out.textContent = '오늘입니다';
    else { dday.textContent = '함께해 주셔서 감사합니다'; }
  }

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
  document.querySelectorAll('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      copyText(btn.dataset.copy).then(
        function () { say('복사했습니다'); },
        function () { say('복사하지 못했습니다'); }
      );
    });
  });

  // 공유
  var share = document.getElementById('share');
  if (share) {
    share.addEventListener('click', function () {
      var data = { title: document.title, text: '2027년 4월 10일 토요일, 유성컨벤션웨딩홀 그랜드홀', url: 'https://s2h22.github.io/Wedding/' };
      if (navigator.share) navigator.share(data).catch(function () {});
      else copyText(data.url).then(function () { say('링크를 복사했습니다'); });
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
