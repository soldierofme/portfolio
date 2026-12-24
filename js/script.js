// script.js — Yoko Kaneko Portfolio
(function () {
  // JSが動くときだけフェードインを有効にする（JSが動かなくても内容は表示される）
  document.documentElement.classList.add('js');

  // ===== スマホのメニュー開閉 =====
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('main-nav');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setMenu(false);
    });
  }

  // ===== スクロールでフェードイン =====
  var targets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ===== 作品の詳細モーダル =====
  document.querySelectorAll('[data-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dialog = document.getElementById(btn.getAttribute('data-modal'));
      if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
    });
  });

  // ===== 画像の拡大表示 =====
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbCap = document.getElementById('lightbox-caption');
  document.querySelectorAll('[data-full]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!lb || typeof lb.showModal !== 'function') return;
      lbImg.src = btn.getAttribute('data-full');
      lbImg.alt = btn.getAttribute('data-caption') || '';
      lbImg.hidden = false;
      if (lbVideo) { lbVideo.hidden = true; lbVideo.innerHTML = ''; }
      lb.classList.remove('is-video');
      lbCap.textContent = btn.getAttribute('data-caption') || '';
      lb.showModal();
    });
  });

  // ===== 動画のサムネイルを押したら、その場で動画を再生 =====
  var lbVideo = document.getElementById('lightbox-video');
  document.querySelectorAll('[data-video]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-video');
      // ポップアップが使えないブラウザではYouTubeを別タブで開く
      if (!lb || !lbVideo || typeof lb.showModal !== 'function') {
        window.open('https://youtu.be/' + id, '_blank', 'noopener');
        return;
      }
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      iframe.title = btn.getAttribute('data-caption') || '動画';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      lbVideo.innerHTML = '';
      lbVideo.appendChild(iframe);
      lbVideo.hidden = false;
      lbImg.hidden = true;
      lbImg.removeAttribute('src');
      lb.classList.add('is-video');
      lbCap.textContent = btn.getAttribute('data-caption') || '';
      lb.showModal();
    });
  });
  // 閉じたら動画を止める
  if (lb) lb.addEventListener('close', function () {
    if (lbVideo) { lbVideo.innerHTML = ''; lbVideo.hidden = true; }
  });

  document.querySelectorAll('dialog.modal').forEach(function (dialog) {
    // ×ボタンで閉じる
    var close = dialog.querySelector('.modal-close');
    if (close) close.addEventListener('click', function () { dialog.close(); });
    // 外側（背景）をクリックして閉じる
    dialog.addEventListener('click', function (e) {
      var r = dialog.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right &&
                   e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dialog.close();
    });
  });
})();
