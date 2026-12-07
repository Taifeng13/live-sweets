// Scroll reveal (spec: docs/DESIGN.md, "Motion").
// Content blocks: blur+fade in. h1/h2: per-character rise inside word masks.
// Runs only with JS and prefers-reduced-motion: no-preference; in every other
// case nothing is hidden or split, so the content is simply visible.

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduced) {
  splitHeadings();
  markContent();
  // Measure and start only after the fonts settle; the timeout is a safety net
  // so the content can never stay hidden if fonts.ready hangs.
  let started = false;
  const start = () => {
    if (!started) {
      started = true;
      observe();
    }
  };
  document.fonts.ready.then(start);
  setTimeout(start, 2500);
}

/** h1/h2: wrap every word in an overflow mask, every character in a span. */
function splitHeadings() {
  for (const h of document.querySelectorAll<HTMLElement>('main h1, main h2')) {
    const label = (h.textContent ?? '').replace(/\s+/g, ' ').trim();
    if (!label) continue;
    // The accessible name stays whole; the decorative characters are hidden.
    h.setAttribute('aria-label', label);
    splitNode(h);
    h.classList.add('split-heading');
  }
}

function splitNode(node: Node) {
  for (const child of [...node.childNodes]) {
    if (child.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      // Split on whitespace but keep no-break spaces inside words.
      const parts = (child.textContent ?? '').replace(/[^\S\u00A0]+/g, ' ').split(' ');
      parts.forEach((part, i) => {
        if (i > 0) frag.append(' ');
        if (!part) return;
        const word = document.createElement('span');
        word.className = 'word';
        word.setAttribute('aria-hidden', 'true');
        [...part].forEach((ch, ci) => {
          const c = document.createElement('span');
          c.className = 'char';
          c.style.setProperty('--d', `${ci * 50}ms`);
          c.textContent = ch;
          word.append(c);
        });
        frag.append(word);
      });
      child.replaceWith(frag);
    } else if (
      child instanceof HTMLElement &&
      !(child instanceof SVGElement) &&
      !child.hasAttribute('data-no-split')
    ) {
      splitNode(child); // keep styling wrappers like <em>
    }
  }
}

/** Mark content blocks for the blur-in; never a parent of an animated heading. */
function markContent() {
  for (const section of document.querySelectorAll('main section')) {
    markReveal(section);
  }
}

function markReveal(el: Element) {
  for (const child of el.children) {
    if (child.matches('h1, h2')) continue; // headings animate on their own
    if (child.querySelector('h1, h2'))
      markReveal(child); // do not blur their parent
    else child.setAttribute('data-reveal', '');
  }
}

/** One-time trigger: 25% visible, or the top reaching 80% of the viewport for tall blocks. */
function observe() {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], .split-heading');
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        const tall = entry.boundingClientRect.height > innerHeight * 0.75;
        const reached =
          entry.intersectionRatio >= 0.25 ||
          (tall && entry.boundingClientRect.top <= innerHeight * 0.8);
        if (reached) {
          el.classList.add('is-revealed');
          io.unobserve(el);
        }
      }
    },
    { threshold: [0, 0.25] },
  );
  targets.forEach((t) => io.observe(t));
}
