import { useState } from 'react';
import { SegmentFace } from './SevenSegment';
import source from './rotary-switch.bas?raw';
import download from './rotary-switch.bas?url';
import './rotary-switch.css';

const masks = [...source.matchAll(/&B([01]{8})/gi)].slice(-16).map(([,bits]) => parseInt(bits,2));
const digits = '0123456789AbCdEF';
const binary = (value, length = 8) => value.toString(2).padStart(length,'0');
const slots = [
  { port: 'PB4', label: 'رقم پایین', value: 'low' },
  { port: 'PB5', label: 'رقم بالا', value: 'high' },
];

function Mechanism({ scene }) {
  return <svg className="rotary-art" viewBox="0 0 420 200" aria-hidden="true">
    <rect x="16" y="18" width="388" height="164" rx="3" fill="#f3e6c9"/>
    {scene === 'split' && <>
      <rect x="74" y="42" width="272" height="116" rx="9" fill="#302b27"/>
      {Array.from({length:8}, (_,i) => <g key={i} className={i<4 ? 'rotary-byte-upper' : 'rotary-byte-lower'}>
        <rect x={89+i*31} y="78" width="25" height="45" fill={i<4 ? '#c8593c' : '#3a666a'}/>
        <text x={101+i*31} y="106" fill="#fff1d7" textAnchor="middle">PA{7-i}</text>
      </g>)}
    </>}
    {scene === 'circuit' && <>
      <path d="M52 59h109l21 22h75l24-22h86M52 139h109l21-22h75l24 22h86" fill="none" stroke="#8b7757" strokeWidth="10"/>
      <path pathLength="1" className="rotary-bridge" d="M52 59h109l21 22h75l24-22h86M52 139h109l21-22h75l24 22h86" fill="none" stroke="#bb5336" strokeWidth="6"/>
      <rect x="176" y="64" width="86" height="72" rx="8" fill="#302b27"/><text x="219" y="105" fill="#fff1d7" textAnchor="middle">AVR</text>
    </>}
    {scene === 'procedure' && <>
      <rect x="85" y="44" width="250" height="110" rx="8" fill="#346569"/>
      <circle cx="210" cy="99" r="41" fill="#d9b778"/><circle cx="210" cy="99" r="31" fill="#302b27"/>
      <path className="rotary-detent" d="M210 99V68" stroke="#f9d290" strokeWidth="6"/>
      <path d="M150 98h14m92 0h14" stroke="#efddae" strokeWidth="4"/>
    </>}
    {scene === 'code' && <>
      <rect x="72" y="48" width="277" height="107" fill="#332a29"/>
      <g className="rotary-rom">{Array.from({length:8},(_,i)=><g key={i}><rect x={96+i*28} y="74" width="21" height="58" fill={i%2 ? '#c58c52' : '#f7d390'}/><text x={106+i*28} y="108" textAnchor="middle">{digits[i]}</text></g>)}</g>
      <path d="M205 61h15v83h-15z" fill="none" stroke="#a9472e" strokeWidth="4"/>
    </>}
    {scene === 'results' && <>
      <path d="M61 55h300v92H61z" fill="#332a29"/>
      <g className="rotary-tick"><path d="M89 68v66" stroke="#ffc378" strokeWidth="5"/><circle cx="89" cy="100" r="9" fill="#ed7449"/></g>
      <path d="M210 64v74" stroke="#f3e6c9" strokeDasharray="5 5"/>
      <text x="147" y="109" textAnchor="middle" fill="#f3e6c9">PB4 / 2 ms</text><text x="274" y="109" textAnchor="middle" fill="#f3e6c9">PB5 / 2 ms</text>
    </>}
  </svg>;
}

function Panel({ name, tag, title, children, id }) {
  return <section className="editorial scene" data-scene={'rotary-' + name} id={id}>
    <div className="section-head"><span className="mono" dir="ltr">{tag}</span><h2>{title}</h2><Mechanism scene={name}/></div>
    {children}
  </section>;
}

function Selector({ value, onChange, label, name }) {
  return <div className="rotary-control">
    <label htmlFor={'rotary-' + name}>{label}</label>
    <svg viewBox="0 0 140 140" aria-hidden="true">
      {Array.from({length:16},(_,i)=><line key={i} x1="70" y1="5" x2="70" y2="15" transform={'rotate('+ (i*22.5) +' 70 70)'} stroke={i===value?'#ffcf90':'#927a64'} strokeWidth={i===value?4:2}/>)}
      <circle cx="70" cy="70" r="49" fill="#201d1b" stroke="#bc9170" strokeWidth="3"/>
      <line x1="70" y1="27" x2="70" y2="51" transform={'rotate('+ (value*22.5) +' 70 70)'} stroke="#f7be83" strokeWidth="7"/>
      <text x="70" y="80" textAnchor="middle" fill="#ffdcad">{digits[value]}</text>
    </svg>
    <input id={'rotary-' + name} type="range" dir="ltr" min="0" max="15" step="1" value={value}
      aria-valuetext={digits[value]} onChange={event=>onChange(Number(event.target.value))}/>
  </div>;
}

export default function RotarySwitch() {
  const [high, setHigh] = useState(10);
  const [low, setLow] = useState(5);
  const [phase, setPhase] = useState('composite');
  const byte = high * 16 + low;
  const active = slots.find(slot => slot.value === phase);
  const bus = phase === 'low' ? masks[low] : masks[high];
  return <div className="rotary">
    <section className="rotary-intro" data-scene="rotary-cover" data-pinned="">
      <div className="rotary-cover wrap">
        <div><span className="mono" dir="ltr">AVR LAB / EXPERIMENT 05</span><h1>کلید چرخشی</h1>
          <p>دو انتخاب‌گر ۴ بیتی، یک بایت ورودی و دو رقم هگزادسیمال.</p><a href="#rotary-bench">آزمایش کلیدهای چرخشی</a></div>
        <div className="rotary-cover-art" aria-hidden="true"><div className="rotary-ring"/><span>HEX<br/>00–FF</span><i/><b>05</b></div>
      </div>
    </section>
    <section className="rotary-bench" id="rotary-bench">
      <div className="wrap">
        <div className="section-head"><span className="mono" dir="ltr">PINA → LOOKUP → PORTC</span><h2>میز کلیدهای چرخشی</h2></div>
        <p>مقدار هر کلید چرخشی را بین صفر و <bdi>F</bdi> تنظیم کنید. سپس یکی از دو مرحلهٔ نمایش را انتخاب کنید تا رقم فعال و مقدار <bdi>PORTC</bdi> را ببینید.</p>
        <div className="rotary-rig" dir="ltr">
          <Selector value={high} onChange={setHigh} label="نیم‌بایت بالا" name="high"/>
          <div className="rotary-screen" role="img" aria-label={phase === 'composite' ? 'خروجی ' + digits[high] + digits[low] : active.label + ' ' + digits[phase === 'low' ? low : high]}>
            <div className="digit-module"><SegmentFace mask={masks[high]} enabled={phase !== 'low'}/><span>PB5</span></div>
            <div className="digit-module"><SegmentFace mask={masks[low]} enabled={phase !== 'high'}/><span>PB4</span></div>
          </div>
          <Selector value={low} onChange={setLow} label="نیم‌بایت پایین" name="low"/>
        </div>
        <fieldset className="rotary-modes"><legend>نمایش رقم‌ها</legend>
          {[['composite','نمای ترکیبی'],['low','۰ تا ۲ ms / PB4'],['high','۲ تا ۴ ms / PB5']].map(([value,label])=><label key={value}>
            <input type="radio" name="rotary-phase" value={value} checked={phase===value} onChange={()=>setPhase(value)}/>{label}
          </label>)}
        </fieldset>
        <dl className="rotary-registers mono" dir="ltr" aria-live="polite">
          <div><dt>PINA</dt><dd>{binary(byte)}</dd></div><div><dt>A / HIGH</dt><dd>{binary(high,4)}</dd></div><div><dt>B / LOW</dt><dd>{binary(low,4)}</dd></div>
          <div><dt>PORTC</dt><dd>{active ? binary(bus) : '—'}</dd></div><div><dt>ENABLE</dt><dd>{active ? active.port + ' = 0' : 'PB4 / PB5'}</dd></div>
        </dl>
      </div>
    </section>
    <div className="report rotary-report">
      <Panel name="split" tag="BIT MASK / THEORY" title="دو نیم‌بایت از یک ورودی">
        <div><p>هدف، خواندن دو کلید چرخشی ۱۶ حالته و نمایش مقدار آن‌ها به صورت هگزادسیمال است. برنامه یک بایت از <bdi>PINA</bdi> می‌خواند. ماسک <code>00001111</code> نیم‌بایت پایین را در <bdi>B</bdi> نگه می‌دارد. ماسک <code>11110000</code> و شیفت چهار بیتی، نیم‌بایت بالا را در <bdi>A</bdi> قرار می‌دهند.</p>
        <p><code>LOOKUP</code> هر مقدار از ۰ تا ۱۵ را به الگوی فعال‌پایین سگمنت‌ها تبدیل می‌کند. در نمایش نمونه، رقم بالا سمت چپ و رقم پایین سمت راست است.</p></div>
      </Panel>
      <Panel name="circuit" tag="PORTA / PORTC / ENABLE" title="قطعات و سیم‌بندی" id="rotary-circuit">
        <div><p>قطعات پیشنهادی شامل <bdi>ATmega8535</bdi>، دو کلید چرخشی با خروجی چهار بیتی، دو رقم آند مشترک، دو راه‌انداز سمت مثبت با ورودی فعال‌پایین، مقاومت‌های سری و تغذیهٔ ۵ ولت با زمین مشترک است.</p>
          <ul><li>کلید پایین به <bdi>PA0…PA3</bdi> و کلید بالا به <bdi>PA4…PA7</bdi> وصل می‌شود. مطمئن شوید سطح منطقی هیچ‌یک از ورودی‌ها نامعین نمی‌ماند.</li>
          <li><bdi>PC0…PC6 → a…g</bdi> و <bdi>PC7 → DP</bdi>، هر کدام از طریق مقاومت سری، بین دو رقم مشترک‌اند.</li>
          <li><bdi>PB4</bdi> راه‌انداز رقم پایین و <bdi>PB5</bdi> راه‌انداز رقم بالا را انتخاب می‌کند.</li></ul></div>
      </Panel>
      <Panel name="procedure" tag="BENCH PROCEDURE" title="مراحل اجرا">
        <ol className="steps"><li>پس از سیم‌بندی مدار، هر کلید را در چند وضعیت قرار دهید و سطح منطقی چهار خروجی آن را بررسی کنید.</li><li>کد را در <bdi>BASCOM-AVR</bdi> کامپایل کنید. کلاک را مطابق فایل ارسالی روی <bdi>3,685,400 Hz</bdi> تنظیم کنید.</li><li>کمترین و بیشترین مقدار، یعنی <bdi>00</bdi> و <bdi>FF</bdi>، و یک مقدار میانی مانند <bdi>A5</bdi> را امتحان کنید. برای مشاهدهٔ ترتیب انتخاب رقم‌ها، <bdi>PB4</bdi> و <bdi>PB5</bdi> را با تحلیلگر منطقی بررسی کنید.</li></ol>
      </Panel>
      <Panel name="code" tag="DATA1 / BASCOM-AVR" title="کد و جدول رمز" id="rotary-code">
        <div className="code-panel" dir="ltr"><div><span>rotary-switch.bas</span><a href={download} download="rotary-switch.bas">دریافت کد</a></div>
          <pre tabIndex="0" aria-label="کد BASCOM آزمایش پنج"><code>{source.trimEnd().split(/\r?\n/).map((line,i)=><span className="code-line" key={i}><span aria-hidden="true">{i+1}</span>{line}{'\n'}</span>)}</code></pre></div>
      </Panel>
      <Panel name="results" tag="EXPECTED RESULTS / SCAN" title="نتایج مورد انتظار" id="rotary-results">
        <div><p>برنامه ابتدا <bdi>PB4</bdi> را پایین می‌کشد و دادهٔ رقم پایین را روی <bdi>PORTC</bdi> می‌نویسد. سپس <bdi>PB5</bdi> را برای رقم بالا فعال می‌کند. مجموع دو تأخیر، ۴ میلی‌ثانیه است. در شروع دور بعدی، <code>Portb = 255</code> رقم بالا را هم غیرفعال می‌کند.</p>
          <table><thead><tr><th scope="col">مرحله</th><th scope="col">انتخاب</th><th scope="col">بازهٔ اسمی</th><th scope="col">الگوی فعلی</th></tr></thead><tbody>
            {slots.map((slot,i)=><tr key={slot.port}><td>{slot.label}</td><td><bdi>{slot.port}</bdi></td><td><bdi>{i*2}–{i*2+2} ms</bdi></td><td><bdi>{binary(masks[slot.value==='low'?low:high])}</bdi></td></tr>)}
          </tbody></table>
          <p className="caption">زمان‌ها از روی تأخیرهای برنامه محاسبه شده‌اند. در سخت‌افزار، انتخاب رقم کمی پیش از نوشتن الگوی آن انجام می‌شود. منابع: دستورکار ریزپردازنده، صفحهٔ ۱۵، و فایل <bdi>rotary swith.pdf</bdi>.</p></div>
      </Panel>
    </div>
    <div className="handoff wrap"><bdi>05 / END OF ENCODING</bdi><a href="#experiment-6">آزمایش ۶ · صفحه‌کلید ماتریسی</a></div>
  </div>;
}
