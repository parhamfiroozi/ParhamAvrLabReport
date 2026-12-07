import { useEffect, useRef, useState } from 'react';
import { LcdDisplay } from './CharacterLcd';
import source from './timer1-lcd.bas?raw';
import download from './timer1-lcd.bas?url';
import './timer-lcd.css';

const cpu = Number(source.match(/^\$crystal = (\d+)/m)[1]);
const divider = Number(source.match(/Prescale = (\d+)/)[1]);
const compare = Number(source.match(/^Compare1a = (\d+)/im)[1]);
const ticksPerSecond = cpu / divider;
const total = 6000;
const secondsMarks = Array.from({length:total/1000},(_,i)=>i+1);
const format = value => value.toLocaleString('en-US');

function Dial({ counter }) {
  const turn = 360 * counter / (compare + 1);
  return <svg className="timer-dial" viewBox="0 0 260 260" aria-hidden="true">
    <circle cx="130" cy="130" r="117" fill="#233247" stroke="#b99e74" strokeWidth="3"/>
    {Array.from({length:60},(_,i)=><path key={i} d={i%5===0?'M130 24v15':'M130 25v7'} transform={'rotate('+(6*i)+' 130 130)'} stroke={i===0?'#f6ac70':'#b6bea5'} strokeWidth={i%5===0?3:1}/>)}
    <circle cx="130" cy="130" r="83" fill="#223329" stroke="#667c6b"/>
    <text x="130" y="185" textAnchor="middle" fill="#cdd2a6" fontFamily="monospace" fontSize="14">TCNT1</text>
    <path d="M130 148V47" stroke="#ffbb79" strokeWidth="5" transform={'rotate('+turn+' 130 130)'}/>
    <circle cx="130" cy="130" r="10" fill="#ffbb79"/><circle cx="130" cy="130" r="4" fill="#2b3736"/>
  </svg>;
}

function TimerTrace() {
  return <svg className="timer-trace" viewBox="0 0 420 190" role="img" aria-label="با هر تطبیق Timer1، شمارنده به صفر بازمی‌گردد. این اتفاق هر ثانیه رخ می‌دهد.">
    <rect width="420" height="190" fill="#26394b"/>
    <path d="M35 40h350M35 142h350M151 30v122M268 30v122" stroke="#b5bea1" opacity=".45" strokeDasharray="4 5"/>
    <path d="M35 142L151 40v102L268 40v102L385 40v102" pathLength="1" className="timer-ramp" fill="none" stroke="#ffbc79" strokeWidth="4"/>
    <g fill="#edf1c9" fontFamily="monospace" fontSize="12"><text x="38" y="28">OCR1A</text><text x="36" y="169">0 s</text><text x="149" y="169">1 s</text><text x="265" y="169">2 s</text><text x="362" y="169">3 s</text></g>
  </svg>;
}

function TimingRelay({ seconds, fraction }) {
  const comparePulse = seconds > 0 && fraction < .13;
  return <div className="timer-relay" dir="ltr" aria-hidden="true" data-match={comparePulse}>
    <div className="timer-relay-track"><span>COUNT</span><span>COMPARE</span><span>ISR</span><i/></div>
    <div className="timer-tape">
      {secondsMarks.map(second=><span key={second} data-printed={seconds>=second}>{second}s</span>)}
    </div>
  </div>;
}

function TickRoute() {
  return <svg className="timer-mechanism" viewBox="0 0 420 142" aria-hidden="true">
    <rect width="420" height="142" fill="#27394b"/>
    <path d="M46 69H373" stroke="#718778" strokeWidth="4"/>
    <path className="timer-signal-trace" pathLength="1" d="M46 69H373" stroke="#f0b87b" strokeWidth="5"/>
    <g fill="#ebcd94" stroke="#203442" strokeWidth="3"><rect x="27" y="46" width="68" height="46"/><rect x="167" y="46" width="84" height="46"/><rect x="328" y="46" width="66" height="46"/></g>
    <g fill="#233247" textAnchor="middle"><text x="61" y="74">CTC</text><text x="209" y="74">ISR</text><text x="361" y="74">LCD</text></g>
    <g className="timer-packet"><rect x="95" y="100" width="40" height="20" rx="2" fill="#f09a65"/><text x="115" y="114" textAnchor="middle" fill="#1e2b43">+1</text></g>
  </svg>;
}

function BenchProbe(){
  return <svg className="timer-mechanism" viewBox="0 0 420 142" aria-hidden="true">
    <rect width="420" height="142" fill="#27394b"/><path d="M38 121H379" stroke="#b39970" strokeWidth="4"/>
    <circle cx="330" cy="121" r="8" fill="#ffce87"/>
    <g className="timer-probe"><path d="M55 46h174l39 18-39 18H55z" fill="#e48a59"/><path d="M267 64h63" stroke="#f8dab1" strokeWidth="5"/></g>
  </svg>;
}

function Panel({ scene, tag, title, children, id, art }) {
  return <section className="editorial scene" data-scene={'timer-'+scene} id={id}>
    <div className="section-head"><span className="mono" dir="ltr">{tag}</span><h2>{title}</h2>{art}</div>{children}
  </section>;
}

export default function TimerLcd() {
  const reel = useRef(null);
  const stage = useRef(null);
  const [scrollMode, setScrollMode] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ms, setMs] = useState(0);
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const onPreference = ({matches}) => {if(matches)setScrollMode(false);};
    let frame = 0;
    function draw() {
      frame = 0;
      const inset = parseFloat(getComputedStyle(stage.current).top) || 0;
      const travel = reel.current.offsetHeight - stage.current.offsetHeight;
      if (travel > 0) {
        const progress = (inset - reel.current.getBoundingClientRect().top) / travel;
        setMs(Math.round(total * Math.min(1, Math.max(0, progress))));
      }
    }
    function queue(){if(!frame)frame=requestAnimationFrame(draw);}
    if(scrollMode){addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);queue();}
    reduced.addEventListener('change',onPreference);
    return ()=>{cancelAnimationFrame(frame);removeEventListener('scroll',queue);removeEventListener('resize',queue);reduced.removeEventListener('change',onPreference);};
  },[scrollMode]);
  const seconds = Math.floor(ms/1000);
  const counter = Math.floor((ms%1000)*ticksPerSecond/1000);
  const fraction = (ms%1000)/1000;

  return <div className="timer-chapter">
    <section ref={reel} id="timer-cycle" className={'timer-reel '+(scrollMode?'is-scrubbing':'')}>
      <div ref={stage} className="timer-stage" style={{'--timer-fraction':fraction,'--timer-progress':ms/total}}>
        <div className="wrap timer-opening">
          <div className="timer-copy"><span className="mono" dir="ltr">AVR LAB / EXPERIMENT 09</span><h1>ثانیه‌شمار تایمر ۱</h1>
            <p>{scrollMode ? 'با پایین رفتن در صفحه، عقربه می‌چرخد و با هر دور کامل، یک ثانیه روی نوار ثبت می‌شود. برای مرور لحظه‌های قبل، به بالا برگردید.' : 'با نوار زمان، لحظهٔ دلخواه را انتخاب کنید تا مقدار شمارنده و تعداد ثانیه‌های ثبت‌شده را ببینید.'}</p><a href="#timer-code">مشاهدهٔ کد BASCOM</a>
            <div className="timer-scroll-meter" dir="ltr" aria-hidden="true"><span>0 s</span><i/><span>6 s</span></div>
          </div>
          <div className="timer-instrument">
            <Dial counter={counter}/>
            <LcdDisplay rows={['Seconds='+seconds,'']} blank={false}/>
            <div className="timer-registers mono" dir="ltr"><span>TCNT1 <b>{format(counter)}</b></span><span>OCR1A <b>{format(compare)}</b></span></div>
            <TimingRelay seconds={seconds} fraction={fraction}/>
            <div className="timer-controls"><button type="button" onClick={()=>{reel.current.scrollIntoView({block:'start'});setScrollMode(!scrollMode);}}>{scrollMode?'تنظیم دستی زمان':'کنترل با اسکرول'}</button>
              {!scrollMode && <input type="range" min="0" max={total} step="1" value={ms} dir="ltr" aria-label="زمان تایمر بر حسب میلی‌ثانیه" aria-valuetext={(ms/1000).toFixed(3)+' s'} onChange={e=>setMs(Number(e.target.value))}/>}</div>
          </div>
        </div>
      </div>
    </section>
    <div className="report timer-report">
      <Panel scene="clock" tag="CLOCK / PRESCALER / COMPARE" title="یک ثانیه از کجا می‌آید؟" art={<div className="timer-divider mono" dir="ltr" aria-hidden="true"><b>3,686,400 Hz</b><span>÷ 64</span><b>57,600 Hz</b></div>}>
        <div><p>هدف، شمردن زمان با <bdi>Timer1</bdi> و نمایش آن روی LCD است. تقسیم‌کنندهٔ ۶۴، کلاک <bdi>{format(cpu)} Hz</bdi> را به <bdi>{format(ticksPerSecond)} Hz</bdi> تبدیل می‌کند.</p><p>در حالت <bdi>CTC</bdi> شمارنده از ۰ تا <bdi>{format(compare)}</bdi> می‌شمارد. این بازه <bdi>{format(compare+1)}</bdi> تیک دارد، بنابراین فاصلهٔ اسمی دو تطبیق یک ثانیه است. مقدار نمایش‌داده‌شده وابسته به دقت منبع کلاک است.</p></div>
      </Panel>
      <Panel scene="signal" tag="TIMER1 → ISR → LCD" title="مسیر یک تیک" id="timer-wiring" art={<TickRoute/>}>
        <div><p>مدار LCD همان رابط ۴ بیتی آزمایش ۸ را دارد. <bdi>PC0 → RS</bdi>، <bdi>PC1 → E</bdi> و <bdi>PC2…PC5 → D4…D7</bdi>. پایهٔ <bdi>R/W</bdi> به زمین متصل می‌شود. <a href="#lcd-wiring">نقشهٔ اتصال LCD</a>.</p>
        <p>تایمر از کلاک داخلی سامانه استفاده می‌کند و برای این برنامه به ورودی خارجی <bdi>T1</bdi> نیاز ندارد. وقفه مقدار ثانیه را افزایش می‌دهد. حلقهٔ اصلی نسخه‌ای از آن را هنگام توقف موقت وقفه‌ها کپی می‌کند و LCD را فقط در صورت تغییر مقدار به‌روز می‌کند.</p></div>
      </Panel>
      <Panel scene="bench" tag="BENCH PROCEDURE" title="مراحل اجرا" art={<BenchProbe/>}>
        <ol className="steps"><li>نمایشگر و تغذیه را مطابق نقشهٔ آزمایش ۸ وصل کنید و کنتراست را تنظیم کنید.</li><li>برنامه را برای <bdi>ATmega8535</bdi> در <bdi>BASCOM-AVR</bdi> کامپایل کنید و فرکانس کلاک را روی <bdi>3,686,400 Hz</bdi> تنظیم کنید.</li><li>نمایش را با زمان مرجع مقایسه و تغییر <bdi>Seconds=0</bdi> به <bdi>Seconds=1</bdi> را بررسی کنید.</li></ol>
      </Panel>
      <Panel scene="code" tag="ORIGINAL BASCOM-AVR" title="کد تایمر" id="timer-code">
        <div className="code-panel timer-code" dir="ltr"><div><span>timer1-lcd.bas</span><a href={download} download="timer1-lcd.bas">دریافت کد</a></div><pre aria-label="کد BASCOM آزمایش نه"><code>{source.trimEnd().split(/\r?\n/).map((line,i)=><span key={i} className={line.startsWith('Compare1a =')?'timer-code-compare':line.startsWith('Incr Elapsed_seconds')?'timer-code-increment':undefined}>{line}{'\n'}</span>)}</code></pre></div>
      </Panel>
      <Panel scene="results" tag="EXPECTED RESULTS" title="نتیجهٔ مورد انتظار" id="timer-results" art={<TimerTrace/>}>
        <div><p>با هر تطبیق، شمارنده به ابتدای دور بعدی می‌رود و یک ثانیه به نمایش اضافه می‌شود. با پایین رفتن در صفحه می‌توانید شش ثانیهٔ نخست را در شبیه‌ساز مرور کنید. برنامهٔ سخت‌افزار پس از نمایش <bdi>99,999,999</bdi> ثانیه به صفر برمی‌گردد تا مقدار در ۱۶ خانهٔ LCD جا شود.</p>
        <table><thead><tr><th scope="col">زمان اسمی</th><th scope="col">LCD</th><th scope="col">TCNT1</th></tr></thead><tbody>{[0,1,2,3].map(value=><tr key={value}><td><bdi>{value} s</bdi></td><td><bdi>Seconds={value}</bdi></td><td>0</td></tr>)}</tbody></table>
        <p className="caption">مقادیر جدول از طراحی و محاسبه به‌دست آمده‌اند. منبع هدف آزمایش: دستورکار ریزپردازنده، صفحهٔ ۱۹.</p></div>
      </Panel>
    </div>
    <div className="handoff wrap"><bdi>09 / END OF TIMER</bdi><a href="#series">فهرست گزارش‌های آزمایشگاه</a></div>
  </div>;
}
