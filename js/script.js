'use strict';
document.querySelectorAll('button[aria-controls]').forEach(button => {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  if (!panel) return;
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    button.firstChild.textContent = open ? '상세 닫기 ' : '상세 보기 ';
    button.querySelector('span').textContent = open ? '−' : '＋';
  });
});
