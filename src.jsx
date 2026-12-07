import { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/vazirmatn';
import '@fontsource-variable/space-grotesk';
import { chapters, chapterId, serial } from './chapters';
import { useReportMotion } from './useReportMotion';
import LabCover from './LabCover';
import LabMasthead from './LabMasthead';
import './style.css';

function App() {
  const page = useRef(null);
  const firstChapter = '#' + chapterId(chapters.find(chapter => chapter.Component).number);
  useReportMotion(page);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return <div ref={page}>
    <a className="skip" href={firstChapter}>رفتن به نخستین آزمایش</a>
    <LabMasthead lastChapter={serial(chapters.length)}/>
    <main>
      <LabCover firstChapter={firstChapter}/>
      <section className="series wrap lab-cover-index" id="series" data-scene="lab-index" aria-labelledby="series-title">
        <div className="section-head"><span className="mono" dir="ltr">AVR LAB INDEX / 01–13</span><h2 id="series-title">فهرست آزمایش‌ها</h2></div>
        <ol className="chapter-grid" dir="ltr">
          {chapters.map(({number, title, Component}) => <li key={number} className={Component ? 'available' : ''} style={{'--index-order':(number - 1) % 5}}>
            {Component ? <a href={'#' + chapterId(number)}><b>{serial(number)}</b><span dir="rtl">{title}</span></a>
              : <div><b>{serial(number)}</b><span dir="rtl">هنوز در دسترس نیست</span></div>}
          </li>)}
        </ol>
      </section>
      {chapters.filter(chapter => chapter.Component).map(({ number, Component }) =>
        <article key={number} id={chapterId(number)}>
          <Component number={number}/>
        </article>
      )}
    </main>
    <footer dir="ltr"><span>ParhamAvrLabReport</span><span>ATmega8535 · BASCOM-AVR</span></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
