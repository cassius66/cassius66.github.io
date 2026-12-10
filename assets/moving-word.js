/* cassius66.com's moving word, on Home only. After a random wait, one letter
   of the drawn word, never the one that moved last, shows another of its
   drawn faces, in ink or, three times in ten, in red; without end. A press of
   the word, or Enter or Space on it, stops it and starts it again. With
   reduced motion it rests in its first face, in ink. */
(() => {
  const button = document.querySelector('h1 button');
  const word = button && button.querySelector('svg');
  if (!word) return;
  const INK = '#16181e', RED = '#b53434', RED_SHARE = 0.3;
  const letters = [...word.querySelectorAll(':scope > g')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let last = -1, timer = 0;
  const other = (count, not) => {
    let pick;
    do pick = Math.floor(Math.random() * count); while (count > 1 && pick === not);
    return pick;
  };
  const show = (letter, face, colour) => {
    [...letter.children].forEach((path, i) => path.setAttribute('display', i === face ? 'inline' : 'none'));
    letter.setAttribute('fill', colour);
    letter.dataset.face = String(face);
  };
  const wait = () => 180 + Math.random() * 520;
  const step = () => {
    last = other(letters.length, last);
    const letter = letters[last];
    show(letter, other(letter.children.length, Number(letter.dataset.face)), Math.random() < RED_SHARE ? RED : INK);
    timer = setTimeout(step, wait());
  };
  const start = () => {
    clearTimeout(timer);
    if (!still.matches && button.getAttribute('aria-pressed') === 'false') timer = setTimeout(step, wait());
  };
  button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') === 'false'));
    start();
  });
  still.addEventListener('change', () => {
    if (still.matches) letters.forEach((letter) => show(letter, 0, INK));
    start();
  });
  start();
})();
