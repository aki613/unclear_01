// =====================
// ハンバーガー → バツ アニメーション
// =====================
const hamburger   = document.getElementById('hamburger');
const menuOverlay = document.getElementById('menuOverlay');

hamburger.addEventListener('click', () => {
  const isOpen = menuOverlay.classList.toggle('open');
  hamburger.classList.toggle('is-open', isOpen);
});


// オーバーレイ背景クリックで閉じる
menuOverlay.addEventListener('click', function(e) {
  if (e.target === this) {
    menuOverlay.classList.remove('open');
    hamburger.classList.remove('is-open');
  }
});
