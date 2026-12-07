import { useState } from 'react';
import counterSource from './led-counter.bas?raw';
import counterDownload from './led-counter.bas?url';
import shiftSource from './led-shift.bas?raw';
import shiftDownload from './led-shift.bas?url';
import './led-steps.css';

const pins = Array.from({length:8}, (_, i) => i);
const bits = byte => byte.toString(2).padStart(8, '0');
const counterByte = count => 255 - (2 ** count - 1);
const shiftByte = count => 255 >> count;
const versions = [
  { label:'شمارنده', filename:'led-counter.bas', source:counterSource, download:counterDownload, toByte:counterByte },
  { label:'شیفت بیتی', filename:'led-shift.bas', source:shiftSource, download:shiftDownload, toByte:shiftByte },
];

export function LedBar({ byte, labeled = true }) {
  return <div className="step-lamps" dir="ltr">
    {pins.map(pin => {
      const on = (byte & (1 << pin)) === 0;
      return <div className="step-lamp" key={pin} style={{'--order':pin}} data-lit={on}
        role={labeled ? 'img' : undefined} aria-label={labeled ? 'PB' + pin + (on ? ' روشن' : ' خاموش') : undefined}>
        <i/><span>PB{pin}</span>
      </div>;
    })}
  </div>;
}

function WorkshopArt({ kind }) {
  return <svg className="step-art" viewBox="0 0 420 196" aria-hidden="true">
    <rect x="15" y="19" width="390" height="158" fill="#252624"/>
    {kind === 'contacts' && <>
      <path d="M48 128h86m152 0h86" stroke="#e4ad62" strokeWidth="10"/>
      <circle cx="135" cy="128" r="9" fill="#fad28f"/><circle cx="285" cy="128" r="9" fill="#fad28f"/>
      <g className="step-contact"><path d="M135 128h150" stroke="#db593b" strokeWidth="13"/><circle cx="135" cy="128" r="8" fill="#bca17e"/></g>
      <path d="M271 54h29v33h-29z" fill="#ecd6ad"/><path d="M285 87v24" stroke="#ecd6ad" strokeWidth="5"/>
    </>}
    {kind === 'wire' && <>
      <path d="M63 57h294M63 140h294" stroke="#9a8067" strokeWidth="3"/>
      {pins.map(i=><g key={i}><path d={'M'+(72+39*i)+' 57v83'} className="step-wire" pathLength="1" style={{'--order':i}} stroke="#edba72" strokeWidth="3"/><circle cx={72+39*i} cy="96" r="10" fill="#d85738"/></g>)}
    </>}
    {kind === 'probe' && <>
      <path d="M69 143h282" stroke="#9d8c5f" strokeWidth="5"/><circle cx="305" cy="143" r="9" fill="#ffc085"/>
      <g className="step-probe"><path d="M88 56h145l40 18-40 18H88z" fill="#ce593d"/><path d="M273 74h36" stroke="#e4c296" strokeWidth="5"/></g>
    </>}
    {kind === 'code' && <>
      <path d="M42 59h336v79H42z" fill="#a24b3a"/>
      <g className="step-card">{pins.map(i=><g key={i}><rect x={48+i*41} y="70" width="32" height="56" fill="#e4bc7e"/><text x={64+i*41} y="105" textAnchor="middle">{i%2}</text></g>)}</g>
      <path d="M183 49h54v99h-54z" stroke="#f5dfb7" strokeWidth="3" fill="none"/>
    </>}
    {kind === 'result' && <>
      <path d="M59 144h300V49H59z" fill="#d5b98e"/>
      <path d="M59 126h300M59 107h300M59 88h300M59 69h300" stroke="#ac8c66"/>
      <path d="M68 130h42v-17h42V96h42V79h42V63h113" fill="none" stroke="#9e422d" strokeWidth="5" pathLength="1" className="step-trace"/>
    </>}
  </svg>;
}

function Panel({ kind, title, tag, children, id }) {
  return <section className="editorial scene" data-scene={'steps-' + kind} id={id}>
    <div className="section-head"><span className="mono" dir="ltr">{tag}</span><h2>{title}</h2><WorkshopArt kind={kind}/></div>
    {children}
  </section>;
}

export default function LedSteps() {
  const [count, setCount] = useState(0);
  const [version, setVersion] = useState(0);
  return <div className="led-steps">
    <section className="steps-cover-stage" data-scene="steps-cover" data-pinned="">
      <div className="steps-cover wrap">
        <div><span className="mono" dir="ltr">AVR LAB / EXPERIMENT 02</span><h1>هشت چراغ، دو کلید</h1>
          <p>با هر بار فشردن یک کلید، یک چراغ روشن می‌شود. کلید دیگر چراغ‌ها را به ترتیب معکوس خاموش می‌کند.</p>
          <div className="steps-cover-links"><a href="#steps-bench">آزمایش کلیدها</a><a href="#steps-code">مشاهدهٔ کد BASCOM</a></div></div>
        <div className="steps-marquee" aria-hidden="true"><LedBar byte={0} labeled={false}/></div>
      </div>
    </section>
    <section className="steps-bench" id="steps-bench">
      <div className="wrap">
        <div className="section-head"><span className="mono" dir="ltr">X4 / X5 → PORTB</span><h2>میز آزمایش LED</h2></div>
        <p>برای مقایسهٔ دو برنامه، کلیدهای <bdi>X4</bdi> و <bdi>X5</bdi> را فشار دهید. هر فشار معادل یک بار اجرای زیرروال است. چراغ‌ها از چپ به راست به ترتیب <bdi>PB0…PB7</bdi> چیده شده‌اند.</p>
        <div className="steps-controls">
          <button type="button" onClick={()=>setCount(n=>Math.min(8,n+1))}>X4 · روشن‌کردن</button>
          <button type="button" onClick={()=>setCount(n=>Math.max(0,n-1))}>X5 · خاموش‌کردن</button>
          <button type="button" onClick={()=>setCount(0)}>بازنشانی</button>
        </div>
        <div className="steps-panels">
          {versions.map(({label,toByte})=><div key={label} className="steps-instrument" data-register={bits(toByte(count))}>
            <h3>{label}</h3><LedBar byte={toByte(count)}/>
            <div className="mono steps-register" dir="ltr"><span>PORTB</span><b>{bits(toByte(count))}</b></div>
          </div>)}
        </div>
        <p className="steps-status" role="status">{count} از ۸ چراغ روشن</p>
        <a className="steps-code-jump" href="#steps-code">مشاهدهٔ هر دو نسخهٔ کد</a>
      </div>
    </section>
    <div className="report steps-report">
      <Panel kind="contacts" tag="SWITCH / ACTIVE LOW" title="با هر فشار، یک پله">
        <div><p>هدف آزمایش روشن‌کردن چراغ‌های <bdi>Y0…Y7</bdi> به ترتیب با <bdi>X4</bdi> و خاموش‌کردن آن‌ها به ترتیب معکوس با <bdi>X5</bdi> است. ورودی صفر روی <bdi>PA0</bdi> یا <bdi>PA1</bdi> فرمان مربوط را اجرا می‌کند. در خروجی فعال‌پایین، صفر یعنی چراغ روشن است.</p>
        <p>کد هر دو نسخه پس از اجرای زیرروال <bdi>135 ms</bdi> مکث دارد. چون برنامه سطح ورودی را در حلقه بررسی می‌کند، نگه‌داشتن کلید می‌تواند باعث تکرار شود. در شبیه‌ساز، هر بار فشار دادن دکمه فقط یک بار زیرروال را اجرا می‌کند.</p></div>
      </Panel>
      <Panel kind="wire" tag="PA0 / PA1 / PB0–PB7" title="قطعات و سیم‌بندی">
        <div><p>قطعات پیشنهادی شامل <bdi>ATmega8535</bdi>، دو کلید فشاری، دو مقاومت بالاکش، هشت چراغ LED، هشت مقاومت سری و منبع ۵ ولت با زمین مشترک است.</p>
        <ul><li><bdi>X4 → PA0</bdi> و <bdi>X5 → PA1</bdi>. هر ورودی را از طریق مقاومت بالاکش به ۵ ولت وصل کنید تا با فشردن کلید به زمین متصل شود.</li><li>آند هر LED از طریق مقاومت سری به ۵ ولت، و کاتد به یکی از پایه‌های <bdi>PB0…PB7</bdi> متصل شود.</li></ul></div>
      </Panel>
      <Panel kind="probe" tag="BENCH PROCEDURE" title="مراحل اجرا">
        <ol className="steps"><li>حالت اولیه را بررسی کنید. با خروجی <bdi>11111111</bdi> همهٔ چراغ‌ها خاموش‌اند.</li><li>یکی از دو فایل را با <bdi>BASCOM-AVR</bdi> برای کلاک <bdi>3,686,500 Hz</bdi> کامپایل و روی میکروکنترلر یا در <bdi>Proteus</bdi> اجرا کنید.</li><li>ابتدا <bdi>X4</bdi> را هشت بار و سپس <bdi>X5</bdi> را هشت بار فشار دهید. پس از هر فشار، مقدار ثبات و وضعیت چراغ‌ها را ثبت کنید.</li></ol>
      </Panel>
      <Panel kind="code" tag="TWO IMPLEMENTATIONS" title="دو کد برای یک آزمایش" id="steps-code">
        <div><fieldset className="steps-code-choice"><legend>نسخهٔ فایل</legend>{versions.map(({label},i)=><label key={label}><input type="radio" name="led-listing" checked={version===i} onChange={()=>setVersion(i)}/>{label}</label>)}</fieldset>
        <div className="code-panel steps-listing" dir="ltr">
          <div><span>{versions[version].filename}</span><a href={versions[version].download} download={versions[version].filename}>دریافت کد</a></div>
          <pre aria-label={'کد BASCOM · ' + versions[version].label}><code>{versions[version].source.trimEnd()}</code></pre>
        </div></div>
      </Panel>
      <Panel kind="result" tag="EXPECTED RESULTS / COMPARISON" title="ترتیب بیت‌ها" id="steps-results">
        <div><p>نسخهٔ شمارنده از <bdi>PB0</bdi> آغاز می‌کند. نسخهٔ شیفت راست، نخست <bdi>PB7</bdi> را صفر می‌کند. اگر <bdi>Y0</bdi> به <bdi>PB0</bdi> سیم‌بندی شده باشد، نسخهٔ شیفت چراغ‌ها را از سمت مقابل روشن می‌کند.</p>
          <table><thead><tr><th scope="col">روشن</th><th scope="col">شمارنده</th><th scope="col">شیفت بیتی</th></tr></thead><tbody>
            {Array.from({length:9},(_,i)=><tr key={i} data-current={count===i}><td>{i}</td><td><bdi>{bits(counterByte(i))}</bdi></td><td><bdi>{bits(shiftByte(i))}</bdi></td></tr>)}</tbody></table>
          <p className="caption">جدول، الگوی مورد انتظار بیت‌های خروجی را نشان می‌دهد. در نسخهٔ شمارنده، برای ۸ چراغ مقدار میانی <bdi>2^8</bdi> در متغیر بایتی جا نمی‌شود. رفتار کامپایلر در این حالت باید بررسی شود. منابع: دستورکار ریزپردازنده، صفحهٔ ۱۲ و دو فایل ارسالی آزمایش ۲.</p>
        </div>
      </Panel>
    </div>
    <div className="handoff wrap"><bdi>02 / END OF STEPS</bdi><a href="#experiment-3">آزمایش ۳ · چراغ راهنمایی</a></div>
  </div>;
}
