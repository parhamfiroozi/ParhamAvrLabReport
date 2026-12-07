import { useEffect, useRef, useState } from 'react';
import { channels, duration, labels, phases, signalAt } from './model';
import { Circuit, Lamp, Poster, Timing } from './Visuals';
import SceneArt from './SceneArt';
import PosterFold from './PosterFold';
import source from './traffic-light.bas?raw';
import sourceUrl from './traffic-light.bas?url';

const clamp = n => Math.min(1, Math.max(0, n));
const display = n => n.toFixed(1).padStart(4, '0');
const phaseLabel = value => value === 'blink' ? 'سبز چشمک‌زن' : labels[value];
const components = [
  ['میکروکنترلر', 'ATmega8535', '۱'],
  ['چراغ قرمز، زرد و سبز', 'LED', '۲ عدد از هر رنگ'],
  ['مقاومت سری چراغ‌ها', '330 Ω', '۶'],
  ['منبع تغذیه مستقیم', '5 V DC', '۱'],
  ['کریستال خارجی', '3.6865 MHz (nominal)', '۱'],
  ['خازن بار کریستال (نمونه)', '22 pF', '۲'],
  ['مقاومت بالاکش ریست (نمونه)', '4.7 kΩ', '۱'],
  ['کلید فشاری ریست (اختیاری)', 'RESET', '۱'],
  ['خازن بای‌پس تغذیه (نمونه)', '100 nF', '۲'],
];

function SectionHead({ en, scene, children }) {
  return <div className="section-head">
    <span className="mono" dir="ltr">{en}</span>
    <h2>{children}</h2>
    <SceneArt scene={scene}/>
  </div>;
}

export default function TrafficLight() {
  const [time, setTime] = useState(0);
  const [scrollMode, setScrollMode] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const runway = useRef(null);
  const stage = useRef(null);
  const hero = useRef(null);

  useEffect(() => {
    let frame = 0;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const change = ({ matches }) => setScrollMode(!matches);
    const paint = () => {
      frame = 0;
      const bounds = runway.current.getBoundingClientRect();
      const travel = runway.current.offsetHeight - stage.current.offsetHeight;
      const inset = parseFloat(getComputedStyle(stage.current).top) || 0;
      if (scrollMode && travel > 0) {
        const progress = clamp((inset - bounds.top) / travel);
        setTime(Math.round(progress * duration * 20) / 20);
      }
      const heroBounds = hero.current.getBoundingClientRect();
      const heroProgress = preference.matches ? 0 : clamp(-heroBounds.top / heroBounds.height);
      hero.current.style.setProperty('--shift', (heroProgress * 75) + 'px');
      hero.current.style.setProperty('--hero-progress', heroProgress);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    preference.addEventListener('change', change);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      preference.removeEventListener('change', change);
    };
  }, [scrollMode]);

  const states = signalAt(time);
  return <>
    <section className="hero wrap" ref={hero}>
      <div className="hero-copy">
        <div className="hero-kicker mono" dir="ltr"><span>EXPERIMENT 03</span><span>AVR LAB SERIES</span></div>
        <div className="hero-title"><div className="en-title" lang="en" dir="ltr">TRAFFIC<br/><em>LIGHT</em></div>
          <h1>چراغ راهنمایی</h1>
          <p>کنترل دو مسیر متقاطع با میکروکنترلر <bdi>ATmega8535</bdi>، از نخستین پالس تا پایان چرخهٔ ۳۰ ثانیه‌ای.</p>
        </div>
        <a className="hero-cta" href="#poster-fold"><span>مشاهدهٔ چرخهٔ چراغ‌ها</span><span aria-hidden="true">↓</span></a>
      </div>
      <div className="poster-frame"><Poster/></div>
    </section>
    <div className="specs wrap" dir="ltr"><span>ATmega8535</span><span>BASCOM-AVR</span><span>ACTIVE LOW</span><span>30 SECOND CYCLE</span></div>
    <PosterFold/>

    <section id="sequence" ref={runway} className={'runway ' + (scrollMode ? 'scrub' : '')} aria-labelledby="sequence-title">
      <div ref={stage} className="stage" style={{'--cycle-progress': time / duration}}>
        <div className="stage-inner wrap">
          <div className="stage-heading">
            <div><div className="mono" dir="ltr">PORT B / SIGNAL SEQUENCE</div><h2 id="sequence-title">یک چرخه، دو مسیر</h2></div>
            <div className="clock" dir="ltr" data-time={time}>{display(time)}<small> / 30 s</small></div>
          </div>
          <div className="signals" dir="ltr">
            <Lamp direction="A" state={states[0]}/>
            <div className="road" aria-hidden="true"><span/><span/><span/></div>
            <Lamp direction="B" state={states[1]}/>
          </div>
          <div className="signal-readout" dir="ltr">
            <span>A · {labels[states[0]]}</span><span>B · {labels[states[1]]}</span>
          </div>
          <div className="timeline" dir="ltr" aria-hidden="true">
            {phases.map(({start,end,a,b}) => <div key={start} className={(a === 'red' ? b : a)} style={{flex: end-start}}/>)}
            <i style={{left: (time / duration) * 100 + '%'}}/>
          </div>
          <div className="controls">
            <button type="button" onClick={() => {
              if (!scrollMode) runway.current.scrollIntoView({ block: 'start', behavior: 'instant' });
              setScrollMode(!scrollMode);
            }}>{scrollMode ? 'تنظیم دستی زمان' : 'کنترل با اسکرول'}</button>
            <label className="time-control" dir="ltr"><span>0 s</span>
              <input aria-label="زمان چرخه بر حسب ثانیه" type="range" min="0" max={duration} step=".5" value={Math.round(time * 2) / 2}
                onChange={e => { const value = Number(e.target.value); if (scrollMode) runway.current.scrollIntoView({ block: 'start', behavior: 'instant' }); setScrollMode(false); setTime(value); }}/>
              <span>30 s</span>
            </label>
          </div>
        </div>
      </div>
    </section>

    <div className="report" id="report">
      <section className="editorial scene" data-scene="theory">
        <SectionHead en="OBJECTIVE / THEORY" scene="theory">منطق کنترل</SectionHead>
        <div>
          <h3>هدف آزمایش</h3>
          <p>در این آزمایش، خروجی‌های دیجیتال و تأخیرهای برنامه، نوبت عبور دو مسیر متقاطع را تعیین می‌کنند. چراغ هر مسیر در نوبت خود ۱۰ ثانیه سبز ثابت، ۲ ثانیه سبز چشمک‌زن و ۳ ثانیه زرد است. طی این مدت چراغ قرمز مسیر مقابل روشن می‌ماند.</p>
          <h3>منطق <bdi>Active Low</bdi></h3>
          <p>میکروکنترلر روی <bdi>PORT B</bdi> جریان چراغ را به زمین می‌کشد. آند هر چراغ از راه مقاومت سری به مثبت ۵ ولت و کاتد به پایهٔ خروجی وصل است. دستور <code>Reset</code> پایه را صفر و چراغ را روشن می‌کند. دستور <code>Set</code> پایه را یک و چراغ را خاموش می‌کند.</p>
          <div className="logic" dir="ltr"><span><b>0</b> RESET / ON</span><span><b>1</b> SET / OFF</span></div>
        </div>
      </section>
      <section className="editorial scene" data-scene="parts">
        <SectionHead en="COMPONENTS" scene="parts">قطعات و تجهیزات</SectionHead>
        <div><table><thead><tr><th scope="col">قطعه</th><th scope="col">مشخصات</th><th scope="col">تعداد</th></tr></thead>
          <tbody>{components.map(([name, spec, qty]) => <tr key={name}><td>{name}</td><td><bdi>{spec}</bdi></td><td>{qty}</td></tr>)}</tbody>
        </table><p className="caption">مقادیر مدار کلاک و ریست برای همین نمونه پیشنهاد شده‌اند. فرکانس کلاک شبیه‌ساز را مطابق <code>$crystal</code> تنظیم کنید.</p></div>
      </section>
      <section id="circuit" className="editorial scene" data-scene="circuit">
        <SectionHead en="CIRCUIT / ACTIVE LOW" scene="circuit">شماتیک خروجی‌ها</SectionHead>
        <div>
        <figure className="scheme" dir="ltr"><Circuit states={states}/><figcaption dir="rtl">شماتیک عملکردی خروجی و تغذیه. شاخه‌های پررنگ چراغ‌های روشن در زمان انتخاب‌شده را نشان می‌دهند. مدار کلاک، ریست و خازن‌های بای‌پس در این شکل ساده‌شده نمایش داده نشده‌اند.</figcaption></figure>
        <div className="pin-strip" dir="ltr">{channels.map(([pin,route,color]) => <div key={pin}><b>{pin}</b><span>{route} / {color}</span></div>)}</div>
        </div>
      </section>
      <section className="editorial scene" data-scene="procedure">
        <SectionHead en="PROCEDURE" scene="procedure">مراحل اجرا</SectionHead>
        <ol className="steps">
          <li>میکروکنترلر را در محیط <bdi>Proteus</bdi> قرار دهید. پایه‌های تغذیهٔ <bdi>VCC</bdi> و <bdi>AVCC</bdi> را به ۵ ولت و پایه‌های <bdi>GND</bdi> را به زمین مشترک وصل کنید. پایهٔ <bdi>RESET</bdi> را با مقاومت بالاکش در سطح بالا نگه دارید.</li>
          <li>شش شاخهٔ LED را مطابق نقشه وصل کنید. پیش از اجرای مدار، جهت آند و کاتد هر چراغ را بررسی کنید.</li>
          <li>برنامه را در <bdi>BASCOM-AVR</bdi> کامپایل کنید و فایل <bdi>HEX</bdi> را در تنظیمات میکروکنترلر بارگذاری کنید. کلاک را روی <bdi>3,686,500 Hz</bdi> تنظیم کنید.</li>
          <li>خروجی‌های <bdi>PORT B</bdi> را در دو چرخهٔ کامل با تحلیلگر منطقی ثبت کنید. مدت هر مرحله و چهار بازهٔ نیم‌ثانیه‌ایِ مرحلهٔ چشمک‌زن را با جدول مقایسه کنید.</li>
        </ol>
      </section>
      <section id="code" className="editorial scene" data-scene="code">
        <SectionHead en="PROGRAM / BASCOM-AVR" scene="code">کد برنامه</SectionHead>
        <div className="code-panel" dir="ltr"><div><span>traffic-light.bas</span><a href={sourceUrl} download="traffic-light.bas" lang="fa">دریافت کد</a></div>
          <pre tabIndex="0" aria-label="کد BASCOM"><code>{source.trimEnd().split(/\r?\n/).map((line,i) =>
            <span className={'code-line ' + (/^(wait|waitms)\b/i.test(line) ? 'wait' : /^(set|reset)\b/i.test(line) ? 'command' : '')} key={i}><span aria-hidden="true">{i+1}</span>{line}{'\n'}</span>)}</code></pre>
        </div>
      </section>
      <section id="results" className="editorial scene" data-scene="results">
        <SectionHead en="RESULTS / EXPECTED" scene="results">نتایج مورد انتظار</SectionHead>
        <div>
        <p>جدول و نمودار از روی دستورات برنامه به‌دست آمده‌اند. زمان‌ها اسمی‌اند. دادهٔ اندازه‌گیری‌شده از مدار یا شبیه‌ساز در این گزارش ثبت نشده است.</p>
        <figure className="scheme" dir="ltr"><Timing time={time}/><figcaption dir="rtl">سطح پایین هر سیگنال یعنی LED روشن است. خط عمودی زمان انتخاب‌شده در نمایش چرخه را مشخص می‌کند.</figcaption></figure>
        <table><thead><tr><th scope="col">بازه (ثانیه)</th><th scope="col">مسیر A</th><th scope="col">مسیر B</th><th scope="col">مدت (ثانیه)</th></tr></thead>
          <tbody>{phases.map(({start,end,a,b}) => <tr key={start}><td><bdi>{start}–{end}</bdi></td><td>{phaseLabel(a)}</td><td>{phaseLabel(b)}</td><td>{end-start}</td></tr>)}</tbody>
        </table>
        <p className="caption">هر فاز چشمک شامل دو بار خاموش و روشن شدن است. ترتیب هر بار ۰٫۵ ثانیه خاموش و ۰٫۵ ثانیه روشن است. در زمان ۳۰ ثانیه، نمایش آخرین وضعیت پیش از شروع چرخهٔ بعدی را نشان می‌دهد.</p>
        </div>
      </section>
      <section className="editorial conclusion scene" data-scene="conclusion">
        <SectionHead en="CONCLUSION" scene="conclusion">جمع‌بندی</SectionHead>
        <div><p>با شش خروجی فعال‌پایین و دو نیم‌چرخهٔ ۱۵ ثانیه‌ای، برنامه به هر مسیر به‌نوبت اجازهٔ عبور می‌دهد. در بازه‌های اسمی، چراغ سبز دو مسیر هم‌زمان روشن نمی‌شود. برای سنجش اختلاف زمان واقعی با تأخیرهای برنامه می‌توان خروجی‌ها را با تحلیلگر منطقی اندازه گرفت.</p>
        <p className="caption">منابع آزمایش: دستورکار ریزپردازنده، صفحهٔ ۱۳، و فایل ارسالی برنامهٔ <bdi>traffic light (1).pdf</bdi>.</p></div>
      </section>
    </div>
    <div className="handoff wrap"><bdi>03 / END OF CYCLE</bdi><a href="#experiment-4">آزمایش بعدی · نمایش HELP</a></div>
  </>;
}
