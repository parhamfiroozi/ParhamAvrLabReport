import { useState } from 'react';
import listing from './key-matrix.bas?raw';
import download from './key-matrix.bas?url';
import './key-matrix.css';

const entries = Array.from(listing.matchAll(/&b([01]{8})/gi), ([, bits], index) => ({
  index, bits, value: parseInt(bits, 2), glyph: 'CdEF89Ab45670123'[index],
}));
const sticks = ['27,10 75,10 66,19 36,19','68,22 77,13 77,57 68,66','68,74 77,65 77,109 68,118','36,121 66,121 75,130 27,130','25,74 34,83 34,112 25,121','25,22 34,31 34,60 25,69','27,70 36,66 66,66 75,70 66,75 36,75'];

function Digit({ entry }) {
  return <svg className="matrix-digit" viewBox="0 0 100 140" role="img" aria-label={entry ? 'نمایش ' + entry.glyph : 'نمایشگر خاموش'}>
    {sticks.map((points, bit) => <polygon points={points} key={bit} className={entry && !(entry.value & (1 << bit)) ? 'matrix-lit' : ''}/>)}
  </svg>;
}

function Art({ type }) {
  return <svg className="matrix-art" viewBox="0 0 420 210" aria-hidden="true">
    {type === 'theory' && <>
      <rect x="26" y="28" width="368" height="154" fill="#263b33"/>
      {[0,1,2,3].map(i => <path key={i} d={'M58 '+(62+28*i)+'H359 M'+(119+63*i)+' 49V163'} stroke="#8ca787" strokeWidth="2"/>)}
      <rect className="matrix-scanbar" x="52" y="55" width="314" height="15" fill="#ffc678" opacity=".82"/>
      <circle cx="245" cy="118" r="10" fill="#e37850"/>
    </>}
    {type === 'wiring' && <>
      <rect x="26" y="32" width="368" height="146" rx="5" fill="#34352a"/>
      {[0,1,2,3].map(i => <g key={i}><path className="matrix-route" pathLength="1" style={{'--item':i}} d={'M64 '+(59+30*i)+'H'+(123+i*18)+'V'+(151-27*i)+'H358'} fill="none" stroke={['#ffc96e','#e57c55','#a7c0a1','#e8dbc0'][i]} strokeWidth="5"/><circle cx="64" cy={59+30*i} r="6" fill="#e8dbc0"/><circle cx="358" cy={151-27*i} r="6" fill="#e8dbc0"/></g>)}
    </>}
    {type === 'procedure' && <>
      <rect x="31" y="126" width="358" height="53" rx="6" fill="#34352a"/>
      <path d="M58 152H363" stroke="#ffc678" strokeDasharray="10 7" strokeWidth="2"/>
      <g className="matrix-probe-tip"><path d="M96 31H260l54 19-54 19H96Z" fill="#ad462c"/><path d="M311 50H367" stroke="#34352a" strokeWidth="5"/></g>
      <circle cx="366" cy="151" r="8" fill="#e9aa65"/>
    </>}
    {type === 'code' && <>
      <rect x="33" y="30" width="354" height="149" fill="#192b23"/>
      {[0,1,2,3,4].map(i => <g key={i}><path d={'M62 '+(58+25*i)+'H'+(259+i%3*37)} stroke="#b7c6a2" strokeWidth="4"/><rect x="316" y={51+25*i} width="38" height="14" fill="#c98148"/></g>)}
      <rect className="matrix-rom-cursor" x="51" y="47" width="316" height="21" fill="#f6bf75" opacity=".35"/>
    </>}
    {type === 'results' && <>
      <g className="matrix-receipt"><path d="M100 53H320V192l-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-18 8Z" fill="#ffedca"/><path d="M122 88h151m-151 25h177m-177 25h135m-135 25h168" stroke="#b57851" strokeWidth="4" strokeDasharray="12 6"/></g>
      <rect x="66" y="21" width="288" height="43" rx="5" fill="#253a30"/><path d="M102 56H319" stroke="#151b16" strokeWidth="7"/>
    </>}
  </svg>;
}

function Panel({ name, tag, title, children, id }) {
  return <section className="editorial scene" data-scene={'matrix-' + name} id={id}>
    <div className="section-head"><span dir="ltr" className="mono">{tag}</span><h2>{title}</h2><Art type={name}/></div>
    {children}
  </section>;
}

export default function KeyMatrix() {
  const [pressed, setPressed] = useState(null);
  const [latched, setLatched] = useState(null);
  const select = entry => { setPressed(entry); setLatched(entry); };
  return <div className="matrix">
    <section className="matrix-intro" data-scene="matrix-cover" data-pinned="">
      <div className="matrix-cover wrap">
        <div className="matrix-cover-copy"><span className="mono" dir="ltr">AVR LAB / EXPERIMENT 06</span>
          <h1>صفحه‌کلید ماتریسی</h1><p>با فشردن هر کلید، یک سطر به یک ستون متصل می‌شود و کاراکتر متناظر روی نمایشگر ظاهر می‌شود.</p><a href="#matrix-bench">آزمایش صفحه‌کلید</a>
        </div>
        <div className="matrix-cover-board" dir="ltr" aria-hidden="true">
          {[0,1,2,3].map(row => <div key={row} className="matrix-cover-row" style={{'--item':row}}>
            {entries.slice(row * 4, row * 4 + 4).map(entry => <b key={entry.index}>{entry.glyph}</b>)}
          </div>)}
        </div>
      </div>
    </section>
    <section id="matrix-bench" className="matrix-bench" data-scene="matrix-bench">
      <div className="wrap">
        <div className="section-head"><span className="mono" dir="ltr">PORTD → LOOKUP → PORTC</span><h2>میز آزمایش</h2></div>
        <p>یکی از کلیدها را فشار دهید. عدد کوچک روی آن، اندیس ورودی در جدول است. با انتخاب «رها کردن کلید»، آخرین کاراکتر روی نمایشگر باقی می‌ماند.</p>
        <div className="matrix-rig" dir="ltr">
          <div className="matrix-keypad" aria-label="صفحه‌کلید نمایشی ۴ در ۴">
            {entries.map(entry => <button key={entry.index} type="button" onClick={() => select(entry)}
              aria-label={'اندیس ' + entry.index + '، خروجی ' + entry.glyph} aria-pressed={pressed?.index === entry.index}
              data-track={pressed && (pressed.index % 4 === entry.index % 4 || Math.floor(pressed.index / 4) === Math.floor(entry.index / 4)) ? 'on' : 'off'}>
              <b aria-hidden="true">{entry.glyph}</b><small aria-hidden="true">{String(entry.index).padStart(2,'0')}</small>
            </button>)}
          </div>
          <div className="matrix-monitor">
            <Digit entry={latched}/>
            <dl className="mono" aria-live="polite"><div><dt>GETKBD()</dt><dd>{pressed?.index ?? 16}</dd></div>
              <div><dt>PORTC</dt><dd>{latched?.bits ?? '--------'}</dd></div><div><dt>PB4</dt><dd>{latched ? '0' : '1'}</dd></div></dl>
          </div>
        </div>
        <button className="matrix-release" type="button" onClick={() => setPressed(null)}>رها کردن کلید</button>
      </div>
    </section>
    <div className="report matrix-report">
      <Panel name="theory" tag="SCAN / THEORY" title="از تماس تا اندیس">
        <div><p>۱۶ کلید در یک شبکهٔ ۴×۴ قرار دارند. هر کلید یک مسیر سطر و ستون را به هم وصل می‌کند. تابع <code>GETKBD()</code> از طریق <bdi>PORTD</bdi> اندیس کلید را می‌خواند. مقدار ۱۶ یعنی کلیدی فشرده نشده است.</p>
        <p>برنامهٔ ارسالی برای اندیس‌های ۰ تا ۱۵ الگوی <bdi>7seg</bdi> را با <code>LOOKUP</code> می‌خواند. <bdi>DEBOUNCE=30</bdi> و <bdi>DELAY=100</bdi> بخشی از تنظیمات روال خواندن‌اند. این شبیه‌ساز رفتار منطقی ورودی و خروجی را نشان می‌دهد. زمان‌بندی واقعی اسکن در آن مدل نشده است.</p></div>
      </Panel>
      <Panel name="wiring" tag="PORTD / PORTC / PB4" title="مسیر سیم‌ها" id="matrix-wiring">
        <div><p>قطعات پیشنهادی شامل <bdi>ATmega8535</bdi>، صفحه‌کلید ۴×۴، یک رقم سون‌سگمنت آند مشترک، راه‌انداز سمت مثبت با ورودی فعال‌پایین، مقاومت‌های سری سگمنت و منبع ۵ ولت با زمین مشترک است.</p>
        <ul className="matrix-wiring-list"><li><bdi>PORTD</bdi> برای هشت خط ماتریس، مطابق ترتیب اسکن کتابخانه</li><li><bdi>PC0…PC6 → a…g</bdi> و <bdi>PC7 → DP</bdi> با مقاومت سری</li><li><bdi>PB4 →</bdi> ورودی انتخاب رقم، فعال با سطح صفر</li></ul>
        <p className="caption">چیدمان کلیدها در شبیه‌ساز بر اساس اندیس‌های جدول است. جای کلید چاپ‌شده روی سخت‌افزار به ترتیب خطوط صفحه‌کلید بستگی دارد.</p></div>
      </Panel>
      <Panel name="procedure" tag="BENCH PROCEDURE" title="مراحل اجرا">
        <ol className="steps"><li>خطوط سطر و ستون را به <bdi>PORTD</bdi> و خطوط داده و انتخاب را مطابق نقشهٔ سیم‌بندی متصل کنید.</li>
          <li>برنامه را در <bdi>BASCOM-AVR</bdi> کامپایل کنید و در <bdi>Proteus</bdi> با کلاک <bdi>3,686,500 Hz</bdi> یا روی سخت‌افزار سازگار اجرا کنید.</li>
          <li>هر ۱۶ ورودی را جداگانه آزمایش کنید. کاراکتر نمایش‌داده‌شده و مقدار <bdi>PORTC</bdi> را هنگام فشردن و پس از رها کردن کلید ثبت کنید.</li></ol>
      </Panel>
      <Panel name="code" tag="LOOKUP TABLE / BASCOM-AVR" title="از اندیس تا بیت" id="matrix-code">
        <div className="code-panel" dir="ltr"><div><span>key-matrix.bas</span><a href={download} download="key-matrix.bas">دریافت کد</a></div>
          <pre tabIndex="0" aria-label="کد BASCOM آزمایش شش"><code>{listing.trimEnd().split(/\r?\n/).map((line,i) =>
            <span className="code-line" key={i}><span aria-hidden="true">{i+1}</span>{line}{'\n'}</span>)}</code></pre>
        </div>
      </Panel>
      <Panel name="results" tag="EXPECTED RESULTS" title="خوانش مورد انتظار" id="matrix-results">
        <div><p>رها کردن کلید باعث نوشتن مقدار تازه در <bdi>PORTC</bdi> یا غیرفعال‌کردن رقم نمی‌شود، پس آخرین خروجی باقی می‌ماند. با فرض سیم‌بندی بالا، اندیس‌های ۴، ۵ و ۶ به ترتیب <bdi>8</bdi>، <bdi>9</bdi> و <bdi>A</bdi> را نشان می‌دهند. این نگاشت از فایل ارسالی گرفته شده است.</p>
        <table><thead><tr><th scope="col">اندیس</th><th scope="col">PORTC</th><th scope="col">خوانش</th></tr></thead>
          <tbody>{entries.map(entry => <tr key={entry.index} data-current={latched?.index === entry.index}><td>{entry.index}</td><td><bdi>{entry.bits}</bdi></td><td>{entry.glyph}</td></tr>)}</tbody>
        </table><p className="caption">این نتایج از روی کد محاسبه شده‌اند. منابع: دستورکار ریزپردازنده، صفحهٔ ۱۶ و <bdi>az6.pdf</bdi>.</p></div>
      </Panel>
    </div>
    <div className="handoff wrap"><bdi>06 / END OF INPUT</bdi><a href="#experiment-7">آزمایش ۷ · وقفهٔ خارجی</a></div>
  </div>;
}
