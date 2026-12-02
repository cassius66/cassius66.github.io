/* The look 4.1.1. Generated; do not edit. */

/* The animation of the brand of 2026-10-28: fonts plus colours plus
   randomness. After a wait between --mark-wait-min and --mark-wait-max, one
   letter of each .mark word, never the one that moved last, takes another
   face of the set's animation (data-face, 0 to --mark-faces less one) and a
   tone (data-tone), ink by the share --mark-ink, else red. mark.css draws
   both from the stylesheet's colors and faces, so a change of either there
   changes the animation. Every step reads the page again, so a word a page swaps in
   moves too. The words move without end, and nothing moves while the
   reader asks for less motion.

   A drawn word, svg.moving-word, moves the same way: its letters are its
   <g> children, each letter's faces are the paths it holds, and red is
   among its tones only when its data-tones names the mark's red. */
(() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const last = new WeakMap();
  const property = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  const ms = (value, fallback) => {
    const n = parseFloat(value);
    if (!Number.isFinite(n)) return fallback;
    return value.endsWith('ms') ? n : n * 1000;
  };
  const other = (count, not) => {
    let pick;
    do pick = Math.floor(Math.random() * count);
    while (count > 1 && pick === not);
    return pick;
  };
  const wait = () => {
    const low = ms(property('--mark-wait-min'), 180);
    const high = ms(property('--mark-wait-max'), 700);
    return low + Math.random() * (high - low);
  };
  function step() {
    if (!still.matches) {
      const faces = parseInt(property('--mark-faces'), 10) || 1;
      const share = parseFloat(property('--mark-ink'));
      const ink = Number.isFinite(share) ? share : 1;
      for (const word of document.querySelectorAll('.mark, svg.moving-word')) {
        const drawn = word.matches('svg');
        const letters = drawn ? [...word.querySelectorAll(':scope > g')] : [...word.children];
        if (!letters.length) continue;
        const at = other(letters.length, last.get(word));
        last.set(word, at);
        const letter = letters[at];
        const count = drawn ? letter.querySelectorAll(':scope > path').length : faces;
        const red = !drawn || (word.dataset.tones || '').split(' ').includes('mark');
        letter.dataset.face = String(other(count, Number(letter.dataset.face || 0)));
        letter.dataset.tone = red && Math.random() >= ink ? 'red' : 'ink';
      }
    }
    setTimeout(step, wait());
  }
  setTimeout(step, Math.random() * wait());
})();
