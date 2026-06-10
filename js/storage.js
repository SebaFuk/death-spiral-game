/* === STORAGE === */

const STORAGE_KEY = 'death_spiral_scores_v1';

function getHighscores() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveHighscore(entry) {
  const all = getHighscores();
  all.push(entry);
  all.sort((a, b) => b.daysAlive - a.daysAlive);
  const top = all.slice(0, 10);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(top));
  } catch (e) {}
  return top;
}

function getBestRecord() {
  const scores = getHighscores();
  return scores.length > 0 ? scores[0].daysAlive : null;
}

function renderHighscores() {
  const scores = getHighscores();
  const ul = document.getElementById('highscores-list');
  ul.innerHTML = '';

  if (scores.length === 0) {
    const li = document.createElement('li');
    li.innerHTML = '<span>—</span><span><i>Vacío. Sos el primer fracasado.</i></span><span>—</span>';
    ul.appendChild(li);
    return;
  }

  scores.forEach((s, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${i + 1}.</span>
      <span><b>${escapeHtml(s.name)}</b> — ${escapeHtml(s.deathCause)}</span>
      <span class="hs-days">${s.daysAlive}d</span>
    `;
    ul.appendChild(li);
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}
