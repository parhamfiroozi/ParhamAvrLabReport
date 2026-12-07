import { useEffect } from 'react';

const groups = [
  ['heading', '.section-head h2, .editorial h3, .seven-cover h1, .rotary-cover h1'],
  ['text', '.section-head .mono, .report p, .steps li, .scheme figcaption, .seven-cover > p, .seven-cover > .mono, .seven-cover > a, .seven-report figcaption, .rotary-cover p, .rotary-cover a'],
  ['row', '.report tr, .pin-strip > div, .logic > span, .chapter-grid li, .specs > span'],
  ['diagram', '.scheme svg'],
  ['line', '.code-line'],
  ['edge', '.code-panel > div, .handoff > *, footer > *'],
];

const clamp = value => Math.max(0, Math.min(1, value));

export function useReportMotion(root) {
  useEffect(() => {
    const page = root.current;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const scenes = Array.from(page.querySelectorAll('[data-scene]'));
    const items = groups.flatMap(([kind, selector]) => Array.from(
      page.querySelectorAll(selector),
      node => ({
        kind, node, y: 0,
        scroller: kind === 'line' ? node.closest('pre') : null,
      }),
    ));
    let frame = 0;

    function paint() {
      frame = 0;
      const { clientHeight, scrollHeight } = document.documentElement;
      const sceneProgress = scenes.map(scene => {
        const { top, height } = scene.getBoundingClientRect();
        if (scene.hasAttribute('data-pinned')) {
          const inset = parseFloat(getComputedStyle(scene.firstElementChild).top) || 0;
          return [scene, clamp((inset - top) / Math.max(1, height - scene.firstElementChild.offsetHeight))];
        }
        return [scene, clamp((clientHeight * .82 - top) / (clientHeight * 1.04))];
      });
      const progress = new Map();
      const measurements = items.map(item => {
        const { node, scroller, y } = item;
        const box = node.getBoundingClientRect();
        const top = box.top - y;
        // Code lines cross the visible edge of the code pane as it scrolls.
        const clip = scroller?.getBoundingClientRect();
        const bottom = clip ? Math.min(clip.bottom, clientHeight) : clientHeight;
        const distance = clip ? Math.min(96, clip.height * .35) : Math.min(190, clientHeight * .32);
        const entry = clamp((bottom - top) / distance);
        return [item, item.node.closest('.scene') ? entry * entry * (3 - 2 * entry) : 1 - (1 - entry) ** 3];
      });
      for (const [item, value] of measurements) {
        const { node, kind } = item;
        const travel = kind === 'heading' || kind === 'diagram' ? 25 : kind === 'line' ? 5 : 14;
        const y = Math.round((1 - value) * travel * 100) / 100;
        if (item.value !== value) {
          node.style.setProperty('--reveal', value.toFixed(4));
          node.style.setProperty('--reveal-y', y + 'px');
          item.value = value;
          item.y = y;
        }
        if (kind === 'diagram') progress.set(node.parentElement, value);
      }
      for (const [figure, value] of progress) figure.style.setProperty('--diagram-reveal', value);
      for (const [scene, value] of sceneProgress) scene.style.setProperty('--scene-progress', value.toFixed(4));
      page.style.setProperty('--page-progress', clamp(scrollY / Math.max(1, scrollHeight - clientHeight)));
    }

    function queue() {
      if (!frame && !preference.matches) frame = requestAnimationFrame(paint);
    }

    function updatePreference() {
      if (preference.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        page.removeAttribute('data-motion');
        for (const item of items) {
          item.y = 0;
          item.value = undefined;
        }
      } else {
        paint();
        page.dataset.motion = 'on';
      }
    }

    for (const item of items) item.node.dataset.reveal = item.kind;
    // Capture includes the scrollable BASCOM pane and the window.
    window.addEventListener('scroll', queue, { capture: true, passive: true });
    window.addEventListener('resize', queue);
    const resize = new ResizeObserver(queue);
    resize.observe(page);
    preference.addEventListener('change', updatePreference);
    updatePreference();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', queue, true);
      window.removeEventListener('resize', queue);
      preference.removeEventListener('change', updatePreference);
    };
  }, [root]);
}
