// Progresso e respostas ficam salvos no próprio celular (localStorage).
(function () {
  const P = 'coach:';
  document.querySelectorAll('.done input[data-k]').forEach(cb => {
    const k = P + cb.dataset.k, card = cb.closest('.card');
    cb.checked = localStorage.getItem(k) === '1';
    if (card) card.classList.toggle('ok', cb.checked);
    cb.addEventListener('change', () => {
      localStorage.setItem(k, cb.checked ? '1' : '0');
      if (card) card.classList.toggle('ok', cb.checked);
      bar();
    });
  });
  document.querySelectorAll('[data-a]').forEach(el => {
    const k = P + 'a:' + el.dataset.a;
    el.value = localStorage.getItem(k) || '';
    el.addEventListener('input', () => localStorage.setItem(k, el.value));
  });
  function bar() {
    document.querySelectorAll('[data-bar]').forEach(b => {
      const keys = b.dataset.bar.split(',');
      const n = keys.filter(k => localStorage.getItem(P + k) === '1').length;
      b.querySelector('i').style.width = (100 * n / keys.length) + '%';
      const t = document.getElementById(b.dataset.bar.split(',')[0] + '-t') || b.nextElementSibling;
      if (t && t.classList.contains('cnt')) t.textContent = n + ' de ' + keys.length + ' feitos';
    });
  }
  bar();
  const copy = document.getElementById('copiar');
  if (copy) copy.addEventListener('click', async () => {
    const out = [];
    document.querySelectorAll('[data-a]').forEach(el => {
      if (el.value.trim()) out.push((el.dataset.label || el.dataset.a) + ': ' + el.value.trim());
    });
    const txt = (copy.dataset.title || 'Respostas') + '\n\n' + out.join('\n');
    try { await navigator.clipboard.writeText(txt); copy.textContent = 'Copiado! Cole no chat do Coach'; }
    catch (e) { prompt('Copie o texto:', txt); }
  });
})();
