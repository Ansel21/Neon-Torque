const ui = {
  overlay:    document.getElementById('overlay'),
  startBtn:   document.getElementById('start-btn'),
  scoreVal:   document.getElementById('score-val'),
  bestVal:    document.getElementById('best-val'),
  speedBar:   document.getElementById('speed-bar'),
  finalScore: document.getElementById('final-score'),
  finalLabel: document.getElementById('final-label'),
};

function updateHUD(score, curSpeed, maxSpeed) {
  ui.scoreVal.textContent = score;
  ui.speedBar.style.width = (curSpeed / maxSpeed * 100) + '%';
}

function showStartScreen() {
  ui.finalScore.style.display = 'none';
  ui.finalLabel.style.display = 'none';
  ui.startBtn.textContent    = 'PRESS START';
  ui.overlay.style.display   = 'flex';
}

function showGameOver(score, bestScore) {
  ui.finalScore.textContent  = score;
  ui.finalScore.style.display = 'block';
  ui.finalLabel.style.display = 'block';
  ui.bestVal.textContent     = bestScore;
  ui.startBtn.textContent    = 'TRY AGAIN';
  ui.overlay.style.display   = 'flex';
}

function hideOverlay() {
  ui.overlay.style.display = 'none';
}
