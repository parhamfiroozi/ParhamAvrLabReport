import { useState } from 'react';
import { SegmentFace } from './SevenSegment';
import source from './interrupt.bas?raw';
import download from './interrupt.bas?url';
import './interrupt.css';

const columnPins = [4,5,6,7];
const slotMs = Number(source.match(/^waitms (\d+)/im)[1]);
const keys = [...source.matchAll(/^if portd\.(\d)=0 then portc=&b([01]{8})/gim)].map(([,pin,bits], index) => ({
  index, pin: Number(pin), bits, mask: parseInt(bits,2), irq: index < 4 ? 'INT1' : 'INT0',
}));

function RelayArt({ type }) {
  return <svg className="irq-art" viewBox="0 0 420 200" aria-hidden="true">
    <rect x="18" y="20" width="384" height="160" rx="5" fill="#183979"/>
    {type === 'interrupt' && <>
      <path d="M55 100h105m100 0h105" stroke="#ffd081" strokeWidth="8"/>
      <path d="M158 100h104" className="irq-arm" stroke="#f78752" strokeWidth="11"/>
      <circle cx="158" cy="100" r="10" fill="#f0d59e"/><circle cx="262" cy="100" r="10" fill="#f0d59e"/>
      <rect x="205" y="135" width="53" height="18" rx="3" fill="#d5bb92"/>
    </>}
    {type === 'wiring' && <>
      {[0,1,2,3].map((i)=><g key={i}><circle cx="59" cy={54+i*30} r="6" fill="#ffe0a7"/><circle cx="366" cy={54+i*30} r="6" fill="#ffe0a7"/>
        <path pathLength="1" style={{'--order':i}} className="irq-route" d={'M60 '+(54+i*30)+'H'+(114+i*17)+'l40 '+(i<2?18:-18)+'H'+(265-i*14)+'l40 '+(i<2?-18:18)+'H365'} stroke={i%2?'#f88251':'#ffe0a7'} strokeWidth="5" fill="none"/>
      </g>)}
    </>}
    {type === 'procedure' && <>
      <path d="M51 139h320" stroke="#d6b58c" strokeWidth="5"/>
      <circle cx="327" cy="139" r="8" fill="#ffdb88"/>
      <g className="irq-probe"><path d="M78 55h167l35 17-35 17H78z" fill="#ed6d44"/><path d="M279 72h48" stroke="#fff1db" strokeWidth="4"/></g>
    </>}
    {type === 'code' && <>
      <path d="M52 141h317" stroke="#ddba83" strokeWidth="7"/>
      {[0,1,2].map(i=><g className="irq-card" key={i} style={{'--order':i}}><rect x={59+i*110} y="78" width="85" height="58" fill={i===1?'#eb8655':'#f6dca4'}/><text x={101+i*110} y="113" fill="#183979" textAnchor="middle">{['SCAN','ISR','RETURN'][i]}</text></g>)}
    </>}
    {type === 'result' && <>
      <path d="M56 93h301M56 142h301" stroke="#d0be99" opacity=".6" strokeDasharray="6 6"/>
      <path d="M56 63h104v67h76V63h121" stroke="#ffd689" strokeWidth="6" className="irq-edge" pathLength="1" fill="none"/>
      <path className="irq-marker" d="M160 28v128" stroke="#fb7953" strokeWidth="3"/>
    </>}
  </svg>;
}

function Panel({ type, tag, title, children, id }) {
  return <section className="editorial scene" data-scene={'irq-' + type} id={id}>
    <div className="section-head"><span className="mono" dir="ltr">{tag}</span><h2>{title}</h2><RelayArt type={type}/></div>
    {children}
  </section>;
}

export default function Interrupt() {
  const [column, setColumn] = useState(4);
  const [display, setDisplay] = useState(null);
  const [event, setEvent] = useState(null);

  function press(key) {
    setColumn(key.pin);
    setDisplay(key);
    setEvent(key);
  }

  return <div className="interrupt">
    <section className="irq-intro" data-scene="irq-cover" data-pinned="">
      <div className="irq-cover wrap">
        <div><span className="mono" dir="ltr">AVR LAB / EXPERIMENT 07</span><h1>وقفهٔ خارجی</h1>
          <p>هنگام اسکن صفحه‌کلید، یک لبهٔ نزولی روال وقفه را فعال می‌کند. روال وقفه رقم مربوط به کلید را روی نمایشگر می‌نویسد.</p>
          <div className="irq-links"><a href="#irq-bench">آزمایش وقفه</a><a href="#irq-code">مشاهدهٔ کد BASCOM</a></div></div>
        <div className="irq-cover-signal" aria-hidden="true" dir="ltr"><span>SCAN</span><span>INT</span><span>RETURN</span><i/></div>
      </div>
    </section>
    <section id="irq-bench" className="irq-bench">
      <div className="wrap">
        <div className="section-head"><span className="mono" dir="ltr">PD4–PD7 / INT1 &amp; INT0 / PORTC</span><h2>میز آزمایش وقفه</h2></div>
        <p>یکی از کلیدها را فشار دهید تا شبیه‌ساز به خط مربوط برسد و روال وقفه را اجرا کند. «گام بعدی اسکن» فقط خط فعال را تغییر می‌دهد و رقم قبلی روی نمایشگر باقی می‌ماند.</p>
        <div className="irq-track" dir="ltr" aria-label="خط فعال اسکن">{columnPins.map(pin=><div key={pin} data-active={column===pin}><b>PD{pin}</b><span>{column===pin?'0':'1'}</span></div>)}</div>
        <div className="irq-rig" dir="ltr">
          <div className="irq-keypad" aria-label="هشت کلید استفاده‌شده">
            {keys.map(key=><button type="button" key={key.index} onClick={()=>press(key)} aria-pressed={event?.index===key.index}>
              <b>{key.index}</b><small>{key.irq} / PD{key.pin}</small>
            </button>)}
          </div>
          <div className="irq-monitor">
            <div className="digit-module" role="img" aria-label={display ? 'رقم ' + display.index : 'نمایشگر خاموش'}><SegmentFace mask={display?.mask ?? 255} enabled={Boolean(display)}/></div>
            <dl className="mono" aria-live="polite"><div><dt>ISR</dt><dd>{event ? event.irq + ' → ' + (event.irq==='INT1'?'A1':'A0') : '—'}</dd></div><div><dt>PORTC</dt><dd>{display?.bits ?? '--------'}</dd></div><div><dt>PB4</dt><dd>{display ? '0' : '1'}</dd></div></dl>
          </div>
        </div>
        <div className="irq-actions"><button type="button" onClick={()=>{setColumn(p=>p===7?4:p+1);setEvent(null);}}>گام بعدی اسکن</button>
          <button type="button" onClick={()=>{setColumn(4);setDisplay(null);setEvent(null);}}>بازنشانی</button></div>
      </div>
    </section>
    <div className="report irq-report">
      <Panel type="interrupt" tag="FALLING EDGE / THEORY" title="توقف کوتاه، ادامهٔ اسکن">
        <div><p>هدف، خواندن کلیدهای ۰ تا ۷ یک صفحه‌کلید ماتریسی و نمایش رقم آن‌ها با وقفهٔ خارجی است. حلقهٔ اصلی خطوط <bdi>PD4…PD7</bdi> را یکی‌یکی پایین می‌کشد و هر خط را به مدت اسمی <bdi>{slotMs} ms</bdi> پایین نگه می‌دارد.</p>
        <p>وقتی کلید بین خط فعال و ورودی وقفه مسیر ایجاد کند، لبهٔ نزولی روال مربوط را اجرا می‌کند. <bdi>INT1</bdi> به <bdi>A1</bdi> و <bdi>INT0</bdi> به <bdi>A0</bdi> می‌رود. هر روال با توجه به خط پایین، الگوی رقم را در <bdi>PORTC</bdi> می‌نویسد و <bdi>PB4</bdi> را برای فعال‌کردن رقم پایین می‌کشد.</p></div>
      </Panel>
      <Panel type="wiring" tag="PD2 / PD3 / PD4…PD7" title="قطعات و سیم‌بندی" id="irq-wiring">
        <div><p>قطعات پیشنهادی شامل <bdi>ATmega8535</bdi>، صفحه‌کلید ۴×۴، یک رقم آند مشترک، راه‌انداز فعال‌پایین، مقاومت‌های سری سگمنت و تغذیهٔ ۵ ولت با زمین مشترک است.</p>
        <ul><li>چهار خط اسکن را به <bdi>PD4…PD7</bdi> متصل کنید. دو خط دریافت استفاده‌شده به <bdi>PD3 / INT1</bdi> برای کلیدهای ۰ تا ۳ و <bdi>PD2 / INT0</bdi> برای ۴ تا ۷ وصل می‌شوند.</li><li>با فرض <bdi>PC0…PC6 → a…g</bdi> و <bdi>PC7 → DP</bdi>، خطوط داده از مقاومت سری عبور می‌کنند. <bdi>PB4</bdi> ورودی فعال‌پایین راه‌انداز رقم است.</li></ul>
        <p className="caption">ترتیب فیزیکی خانه‌ها به سیم‌بندی صفحه‌کلید بستگی دارد. این فصل نگاشت مورد انتظار کد را نشان می‌دهد.</p></div>
      </Panel>
      <Panel type="procedure" tag="BENCH PROCEDURE" title="مراحل اجرا">
        <ol className="steps"><li>اتصال خطوط اسکن، وقفه و راه‌انداز رقم را بررسی کنید. وقتی هیچ کلیدی فشرده نیست، ورودی‌های وقفه باید در سطح منطقی بالا بمانند.</li><li>کد ارسالی را در <bdi>BASCOM-AVR</bdi> کامپایل کنید و کلاک را روی <bdi>3,686,400 Hz</bdi> تنظیم کنید.</li><li>کلیدها را یکی‌یکی امتحان کنید و خط فعال، ورودی وقفه و رقم را ثبت کنید. برای بررسی زمان‌بندی، سیگنال‌های اسکن و وقفه را با تحلیلگر منطقی ثبت و مقایسه کنید.</li></ol>
      </Panel>
      <Panel type="code" tag="BASCOM-AVR / ISR" title="کد برنامه" id="irq-code">
        <div className="code-panel irq-code" dir="ltr"><div><span>interrupt.bas</span><a href={download} download="interrupt.bas">دریافت کد</a></div>
          <pre aria-label="کد BASCOM آزمایش هفت"><code>{source.trimEnd()}</code></pre></div>
      </Panel>
      <Panel type="result" tag="EXPECTED RESULTS" title="نگاشت کلیدها و نتیجه" id="irq-results">
        <div><p>یک دور اسکن، بدون در نظر گرفتن سربار دستورها و وقفه‌ها، <bdi>{slotMs * columnPins.length} ms</bdi> طول می‌کشد. پس از رها کردن کلید، حلقه مقدار <bdi>PORTC</bdi> را بازنویسی نمی‌کند و رقم قبلی می‌ماند. شبیه‌ساز، خط اسکن مربوط به هر کلید و نتیجهٔ اجرای روال وقفه را نشان می‌دهد.</p>
        <table><thead><tr><th scope="col">کلید</th><th scope="col">اسکن</th><th scope="col">وقفه</th><th scope="col">PORTC</th></tr></thead><tbody>
          {keys.map(key=><tr key={key.index} data-current={display?.index===key.index}><td>{key.index}</td><td>PD{key.pin}</td><td>{key.irq}</td><td><bdi>{key.bits}</bdi></td></tr>)}</tbody></table>
        <p className="caption">نتایج از کد استخراج شده‌اند. منابع: دستورکار ریزپردازنده، صفحهٔ ۱۷ و فایل <bdi>az7 (1).pdf</bdi>.</p></div>
      </Panel>
    </div>
    <div className="handoff wrap"><bdi>07 / RETURN FROM ISR</bdi><a href="#experiment-8">آزمایش ۸ · نمایشگر LCD</a></div>
  </div>;
}
