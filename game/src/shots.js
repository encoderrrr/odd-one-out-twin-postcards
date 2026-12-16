// Frozen screenshot scenes: ?shot=alpine|garden|reef|rooftop sets up a
// mid-hunt board — several differences ringed, several still unfound,
// the remaining counter up — and freezes the clock for the camera.
const SHOTS = {
  alpine: { scene: 0, found: [0, 1, 3], score: 650, streak: 3, seconds: 128, hints: 3,
    toast: 'Found: a second cable car appeared  (+250)' },
  garden: { scene: 1, found: [0, 3], score: 1250, streak: 2, seconds: 104, hints: 2, hint: 5,
    toast: 'Hint: watch the gold ring  (−75 points)' },
  reef: { scene: 2, found: [0, 1, 3, 4], score: 2100, streak: 4, seconds: 86, hints: 2,
    toast: 'Found: one fish in the shoal turned round  (+300)' },
  rooftop: { scene: 3, found: [1, 4], score: 2900, streak: 2, seconds: 117, hints: 2, hint: 0,
    toast: 'Hint: watch the gold ring  (−75 points)' },
};

export function applyShot(state, startScene) {
  const name = new URLSearchParams(window.location.search).get('shot');
  const shot = SHOTS[name];
  if (!shot) return false;
  startScene(shot.scene, false);
  state.unlocked = 3;
  state.found = new Set(shot.found);
  const now = performance.now();
  for (const i of shot.found) state.foundAt[i] = now - 1000;
  state.score = shot.score;
  state.streak = shot.streak;
  state.secondsLeft = shot.seconds;
  state.hintsLeft = shot.hints;
  state.hintIndex = shot.hint ?? null;
  state.toast = shot.toast;
  state.toastUntil = now + 60000;
  state.pointer = null;
  state.frozen = true;
  return true;
}
