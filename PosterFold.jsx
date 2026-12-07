import { useEffect, useRef } from 'react';
import opening from './poster-fold.png';

const clamp = n => Math.max(0, Math.min(1, n));
const part = (p, start, end) => {
  const t = clamp((p - start) / (end - start));
  return t * t * (3 - 2 * t);
};

export default function PosterFold() {
  const section = useRef(null);
  const stage = useRef(null);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    function paint() {
      frame = 0;
      const bounds = section.current.getBoundingClientRect();
      const inset = parseFloat(getComputedStyle(stage.current).top) || 0;
      const p = motion.matches ? 0 : clamp((inset - bounds.top) / Math.max(1, bounds.height - stage.current.offsetHeight));
      const values = {
        '--paper-out': part(p, .03, .28),
        '--fold': part(p, .20, .68),
        '--roads': part(p, .35, .79),
        '--lights': part(p, .62, .88),
        '--night': part(p, .86, 1),
      };
      for (const [key, value] of Object.entries(values)) stage.current.style.setProperty(key, value);
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    addEventListener('scroll', queue, {passive:true});
    addEventListener('resize', queue);
    motion.addEventListener('change', queue);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      motion.removeEventListener('change', queue);
    };
  }, []);

  return <section ref={section} id="poster-fold" className="fold-reel" aria-labelledby="fold-title">
    <div ref={stage} className="fold-stage">
      <div className="fold-caption wrap"><h2 id="fold-title">از کاغذ تا تقاطع</h2><a href="#sequence">مشاهدهٔ چرخه</a></div>
      <div className="fold-viewport" aria-hidden="true">
        <div className="fold-model">
          <div className="fold-board">
            <i className="fold-road road-across"/><i className="fold-road road-down"/>
            <svg className="fold-light" viewBox="0 0 120 250">
              <path d="M50 180h20v70H50z" fill="#191915"/>
              <path d="M15 0h90v13h15v18L105 48v16h15v18l-15 17v16h15v18l-15 17v35H15v-35L0 133v-18h15V99L0 82V64h15V48L0 31V13h15z" fill="#191915"/>
              <circle cx="60" cy="45" r="19" fill="#ed482e"/>
              <circle cx="60" cy="97" r="19" fill="#f9c936"/>
              <circle cx="60" cy="149" r="19" fill="#16804b"/>
            </svg>
          </div>
        </div>
        <img className="fold-opening" src={opening} alt="" width="1672" height="941"/>
      </div>
    </div>
  </section>;
}
