import { useEffect, useRef, useState } from 'react';
import source from './seven-segment.bas?raw';
import sourceUrl from './seven-segment.bas?url';
import SevenArt from './SevenArt';
import { activeDigit, cycleMs, displayMs, enables, letters, scanMs, scans, slotMs } from './sevenSegmentModel';
import './seven-segment.css';

const segments = [
  '18 9 66 9 73 15 65 22 20 22 12 15',
  '69 25 77 17 77 59 70 67 64 60 64 32',
  '70 73 77 80 77 122 69 129 64 122 64 81',
  '19 126 65 126 73 133 66 140 18 140 12 133',
  '12 74 19 81 19 122 12 129 6 122 6 81',
  '12 17 19 25 19 60 12 67 6 60 6 25',
  '19 67 65 67 72 74 65 81 19 81 12 74',
];

export function SegmentFace({ mask, enabled }) {
  return <svg viewBox="0 0 84 151" aria-hidden="true">
    {segments.map((points, bit) => <polygon key={bit} points={points}
      className={enabled && (mask & (1 << bit)) === 0 ? 'lit' : ''}/>)}
  </svg>;
}

function Digits({ active, title }) {
  return <div className="digit-bank" role="img" aria-label={title} dir="ltr">
    {letters.map(({label, mask}, index) => <div className="digit-module" style={{'--order':index}} data-enabled={active === index} key={label}>
      <SegmentFace mask={mask} enabled={active === undefined || active === index}/>
      <span className="mono" aria-hidden="true">{enables[index]}</span>
    </div>)}
  </div>;
}

function Heading({ tag, art, children }) {
  return <div className="section-head"><span className="mono" dir="ltr">{tag}</span><h2>{children}</h2>{art && <SevenArt scene={art}/>}</div>;
}

function CircuitMap() {
  return <svg className="technical seven-map" viewBox="0 0 520 270" role="img" aria-label="PORTC از طریق مقاومت‌های سری به ورودی مشترک سگمنت‌ها وصل است. چهار خط PB7 تا PB4 چهار راه‌انداز سمت مثبت را کنترل می‌کنند.">
    <rect x="12" y="68" width="132" height="142" fill="#24362e"/>
    <text x="78" y="103" textAnchor="middle" fill="#eee7cf">ATmega8535</text>
    <text x="78" y="153" textAnchor="middle" fill="#eee7cf">PORTC</text>
    <text x="78" y="192" textAnchor="middle" fill="#eee7cf">PB7…PB4</text>
    <path d="M144 146h182m-54 0v-63h196m-174 0v28m58-28v28m58-28v28m58-28v28" fill="none" stroke="#2d6850" strokeWidth="4"/>
    <rect x="165" y="129" width="82" height="34" fill="#eee7cf" stroke="#24362e"/>
    <text x="206" y="152" textAnchor="middle" fontSize="13">8 × R</text>
    <path d="M144 185h64v55h260m-174 0v-58m58 58v-58m58 58v-58m58 58v-58" fill="none" stroke="#b34a27" strokeWidth="2" strokeDasharray="4 3"/>
    <text x="252" y="24" fill="#24362e" fontSize="14">SHARED SEGMENT BUS</text>
    {letters.map(({label}, index) => <g key={label} transform={'translate(' + (272 + 58 * index) + ' 0)'}>
      <rect y="112" width="44" height="40" fill="#24362e"/>
      <text x="22" y="140" fill="#ffc768" textAnchor="middle">{label}</text>
      <rect x="4" y="161" width="36" height="21" fill="#eee7cf" stroke="#24362e"/>
      <text x="22" y="176" textAnchor="middle" fontSize="12">HS</text>
      <text x="22" y="260" textAnchor="middle" fontSize="12">{enables[index]}</text>
    </g>)}
    <path d="M290 66V54h178v12" fill="none" stroke="#2d6850" strokeWidth="2"/>
    <text x="379" y="47" textAnchor="middle" fill="#24362e" fontSize="12">a…g + DP</text>
  </svg>;
}

export default function SevenSegment() {
  const probe = useRef(null);
  const stage = useRef(null);
  const [scroll, setScroll] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ms, setMs] = useState(0);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const preference = ({matches}) => setScroll(!matches);
    function update() {
      frame = 0;
      const travel = probe.current.offsetHeight - stage.current.offsetHeight;
      const top = parseFloat(getComputedStyle(stage.current).top) || 0;
      if (scroll && travel > 0) {
        setMs(Math.round(Math.max(0, Math.min(1, (top - probe.current.getBoundingClientRect().top) / travel)) * cycleMs));
      }
    }
    function queue() { if (!frame) frame = requestAnimationFrame(update); }
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    media.addEventListener('change', preference);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      media.removeEventListener('change', preference);
    };
  }, [scroll]);

  const digit = activeDigit(ms);
  const status = digit < 0 ? 'بازهٔ خاموشی' : 'رقم فعال ' + letters[digit].label;
  return <div className="seven">
    <section className="seven-assembly" data-scene="seven-assembly" data-pinned="">
    <div className="seven-cover wrap">
      <div className="mono" dir="ltr">AVR LAB / EXPERIMENT 04</div>
      <h1>نمایش HELP روی سون‌سگمنت</h1>
      <p>میکروکنترلر چهار رقم را به‌ترتیب فعال می‌کند تا کلمهٔ <bdi>HELP</bdi> دیده شود.</p>
      <div className="seven-console"><Digits title="نمایش کامل کلمهٔ HELP"/></div>
      <a href="#seven-scan">مشاهدهٔ ترتیب فعال‌شدن رقم‌ها</a>
    </div>
    </section>
    <section className={'seven-probe ' + (scroll ? 'is-scrubbing' : '')} ref={probe} id="seven-scan">
      <div className="seven-probe-stage" ref={stage}>
        <div className="wrap seven-instrument">
          <Heading tag="MULTIPLEX / 1.8 s">مراحل یک چرخهٔ نمایش</Heading>
          <div className="seven-readout" dir="ltr"><strong>{String(ms).padStart(4,'0')} ms</strong><bdi>{status}</bdi></div>
          <Digits active={digit} title={status}/>
          <div className="seven-bus mono" dir="ltr" aria-hidden="true">{Array.from({length:8},(_, bit) =>
            <span key={bit} className={digit >= 0 && (letters[digit].mask & (1 << bit)) === 0 ? 'bus-low' : ''}>PC{bit}</span>)}</div>
          <div className="seven-trace" dir="ltr" aria-hidden="true"><span style={{width: 100 * displayMs / cycleMs + '%'}}/><i style={{left: 100 * ms / cycleMs + '%'}}/></div>
          <div className="controls">
            <button type="button" onClick={() => {
              if (!scroll) probe.current.scrollIntoView({block:'start'});
              setScroll(!scroll);
            }}>{scroll ? 'تنظیم دستی زمان' : 'کنترل با اسکرول'}</button>
            <input dir="ltr" aria-label="زمان چرخهٔ نمایش بر حسب میلی‌ثانیه" aria-valuetext={ms + ' ms، ' + status}
              type="range" min="0" max={cycleMs} step={slotMs} value={Math.floor(ms / slotMs) * slotMs}
              onChange={event => {
                if (scroll) probe.current.scrollIntoView({block:'start'});
                setScroll(false);
                setMs(Number(event.target.value));
              }}/>
          </div>
        </div>
      </div>
    </section>
    <div className="report seven-report">
      <section className="editorial scene" data-scene="seven-selector">
        <Heading tag="OBJECTIVE / THEORY" art="selector">هدف و مبانی</Heading>
        <div><p>هدف، نمایش چهار حرف با یک گذرگاه داده و چهار خط انتخاب رقم است. از روش <bdi>Multiplexing</bdi> استفاده می‌کنیم. <bdi>PORTC</bdi> الگوی سگمنت‌ها را می‌فرستد و <bdi>PORTB</bdi> رقم فعال را انتخاب می‌کند.</p>
        <p>با فرض سیم‌بندی <bdi>PC0…PC6 → a…g</bdi> و <bdi>PC7 → DP</bdi>، بیت صفر سگمنت را روشن می‌کند. فرمان <code>Reset</code> خط انتخاب رقم را فعال و <code>Set</code> آن را غیرفعال می‌کند. نمایش ترکیبی بالای فصل حاصل اسکن را نشان می‌دهد. ابزار اسکن فقط رقم فعال همان لحظه را روشن می‌کند.</p></div>
      </section>
      <section className="editorial scene" id="seven-circuit" data-scene="seven-patch">
        <Heading tag="SHARED BUS / DIGIT ENABLE" art="patch">قطعات و مدار</Heading>
        <div><figure><CircuitMap/><figcaption>نقشهٔ عملکردی. <bdi>HS</bdi> راه‌انداز سمت مثبت هر رقم با ورودی فعال‌پایین است. انشعاب‌های نارنجی چهار خط انتخاب مستقل را نشان می‌دهند.</figcaption></figure>
        <p>قطعات اجرای پیشنهادی شامل یک <bdi>ATmega8535</bdi>، چهار رقم آند مشترک، چهار راه‌انداز آند فعال‌پایین، هشت مقاومت سری برای خطوط سگمنت و نقطه، و تغذیهٔ ۵ ولت با زمین مشترک است. مقدار مقاومت سری را متناسب با نمایشگر و جریان مجاز انتخاب کنید. شکل فقط مسیرهای داده و انتخاب را نشان می‌دهد.</p></div>
      </section>
      <section className="editorial scene" data-scene="seven-bench">
        <Heading tag="PROCEDURE" art="bench">مراحل اجرا</Heading>
        <ol className="steps">
          <li>ورودی سگمنت‌های هم‌نام چهار رقم را مشترک کنید و از طریق مقاومت‌ها به <bdi>PORTC</bdi> متصل کنید. <bdi>PB7</bdi> تا <bdi>PB4</bdi> را به ترتیب به راه‌انداز رقم‌های <bdi>H</bdi> تا <bdi>P</bdi> وصل کنید.</li>
          <li>کد را در <bdi>BASCOM-AVR</bdi> کامپایل کنید و فایل <bdi>HEX</bdi> را با کلاک <bdi>3,686,500 Hz</bdi> روی میکروکنترلر یا در <bdi>Proteus</bdi> اجرا کنید.</li>
          <li>سیگنال خطوط انتخاب را با تحلیلگر منطقی ثبت کنید. پهنای پالس هر رقم، فاصلهٔ بین اسکن‌ها و مدت خاموشی را اندازه بگیرید.</li>
        </ol>
      </section>
      <section className="editorial scene" id="seven-code" data-scene="seven-register">
        <Heading tag="SOURCE / BASCOM-AVR" art="register">کد برنامه</Heading>
        <div className="code-panel" dir="ltr"><div><span>seven-segment.bas</span><a href={sourceUrl} download="seven-segment.bas">دریافت کد</a></div>
          <pre tabIndex="0" aria-label="کد BASCOM آزمایش چهار"><code>{source.trimEnd().split(/\r?\n/).map((line,i) =>
            <span className={'code-line ' + (/^wait/i.test(line) ? 'wait' : /^(set|reset)/i.test(line) ? 'command' : '')} key={i}><span aria-hidden="true">{i + 1}</span>{line}{'\n'}</span>)}</code></pre>
        </div>
      </section>
      <section className="editorial scene" id="seven-results" data-scene="seven-meter">
        <Heading tag="EXPECTED RESULTS" art="meter">نتایج و جمع‌بندی</Heading>
        <div><table><thead><tr><th scope="col">حرف</th><th scope="col">خط انتخاب</th><th scope="col">PORTC</th><th scope="col">بازه در یک اسکن</th></tr></thead>
          <tbody>{letters.map(({label,bits}, i) => <tr key={label}><td>{label}</td><td>{enables[i]}</td><td><bdi>{bits}</bdi></td><td><bdi>{slotMs*i}–{slotMs*(i+1)} ms</bdi></td></tr>)}</tbody></table>
          <p>در حالت نمایش، هر اسکن <bdi>{scanMs} ms</bdi> طول می‌کشد و هر رقم با نرخ اسمی <bdi>{1000 / scanMs} Hz</bdi> به‌روز می‌شود. برنامه پس از {scans} اسکن، یعنی <bdi>{displayMs} ms</bdi> نمایش، به مدت یک ثانیه همهٔ رقم‌ها را خاموش می‌کند. دورهٔ اسمی کامل <bdi>{cycleMs} ms</bdi> است و در نرخ ۲۵ هرتز ممکن است سوسو زدن دیده شود.</p>
          <p>این زمان‌ها از روی کد محاسبه شده‌اند. در کد ارسالی، رقم کمی پیش از نوشتن الگوی جدید فعال می‌شود و ممکن است لحظه‌ای الگوی قبلی را نشان دهد. زمان اجرای دستورها در مدل اسمی لحاظ نشده است.</p>
          <p className="caption">منابع: دستورکار ریزپردازنده، صفحهٔ ۱۴، و فایل <bdi>regfile.pdf</bdi>.</p>
        </div>
      </section>
    </div>
    <div className="handoff wrap"><bdi>04 / END OF SCAN</bdi><a href="#experiment-5">آزمایش ۵ · کلید چرخشی</a></div>
  </div>;
}
