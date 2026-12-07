import { useEffect, useRef, useState } from 'react';
import template from './lcd-16x2.bas?raw';
import './character-lcd.css';

const width = 16;
const profileEnd = 2000;
const blankEnd = 2050;
const demoEnd = 2500;
const defaultName = 'Student Name';
const defaultId = '00000000';
const connections = [['PC0','RS'],['PC1','E'],['PC2','D4'],['PC3','D5'],['PC4','D6'],['PC5','D7']];
const clamp = value => Math.max(0, Math.min(1, value));

function timeAt(progress) {
  if (progress < .58) return Math.round(progress / .58 * profileEnd);
  if (progress < .76) return profileEnd + Math.floor((progress - .58) / .18 * (blankEnd - profileEnd));
  return blankEnd + Math.round((progress - .76) / .24 * (demoEnd - blankEnd));
}

export function LcdDisplay({ rows, blank }) {
  return <div className="lcd-module" data-blank={blank} dir="ltr" role="img" aria-label={blank ? 'نمایشگر خاموش' : rows.filter(Boolean).join(' / ') || 'نمایشگر روشن و خالی'}>
    <div className="lcd-glass" aria-hidden="true">{rows.map((row,i)=><div className="lcd-row" key={i}>{[...row.padEnd(width,' ')].map((char,j)=><span key={j}>{char}</span>)}</div>)}</div>
  </div>;
}

function Panel({ scene, tag, title, children, id }) {
  return <section className="editorial scene" data-scene={'lcd-' + scene} id={id}>
    <div className="section-head"><span dir="ltr" className="mono">{tag}</span><h2>{title}</h2>
      {scene==='profile' && <div className="lcd-address-card" dir="ltr" aria-hidden="true"><b>01</b><div>STUDENT NAME</div><b>02</b><div>STUDENT ID</div></div>}
      {scene==='address' && <div className="lcd-address-card lcd-locate" dir="ltr" aria-hidden="true"><b>1,1</b><div>LOCATE</div><b>2,1</b><div>LCD</div><i/></div>}
      {scene==='timeline' && <div className="lcd-phase-strip mono" dir="ltr" aria-hidden="true"><span>PROFILE</span><span>OFF</span><span>GOOD BYE</span><i/></div>}
    </div>
    {children}
  </section>;
}

function PinRibbon() {
  return <figure className="lcd-ribbon" dir="ltr"><svg viewBox="0 0 500 227" role="img" aria-label="شش اتصال سیگنال بین پورت C و LCD در حالت چهار بیتی">
    <rect x="12" y="16" width="112" height="193" fill="#182b45"/><rect x="374" y="16" width="111" height="193" fill="#28453c"/>
    {connections.map(([from,to],i)=><g key={to} transform={'translate(0 '+(38+30*i)+')'}>
      <text x="43" y="5" fill="#f4edbd">{from}</text><text x="413" y="5" fill="#f4edbd">{to}</text>
      <path d="M124 0h250" stroke="#9c9b82" strokeWidth="4"/>
      <path d="M124 0h250" pathLength="1" className="lcd-signal" style={{'--order':i}} stroke={i<2?'#df865a':'#327452'} strokeWidth="5"/>
    </g>)}
  </svg></figure>;
}

export default function CharacterLcd() {
  const reel = useRef(null);
  const stage = useRef(null);
  const [mode, setMode] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'manual' : 'scroll');
  const [time, setTime] = useState(0);
  const [name, setName] = useState(defaultName);
  const [studentId, setStudentId] = useState(defaultId);
  const blank = time >= profileEnd && time < blankEnd;
  const farewell = time >= blankEnd;
  const rows = farewell ? ['GOOD BYE',''] : blank ? ['',''] : [name,studentId];
  const listing = template.replace('Lcd "'+defaultName+'"', () => 'Lcd "'+name+'"')
    .replace('Lcd "'+defaultId+'"', () => 'Lcd "'+studentId+'"');

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const change = ({matches}) => {if(matches)setMode('manual');};
    let frame = 0;
    function draw() {
      frame = 0;
      const inset = parseFloat(getComputedStyle(stage.current).top) || 0;
      const travel = reel.current.offsetHeight - stage.current.offsetHeight;
      if (travel>0) setTime(timeAt(clamp((inset-reel.current.getBoundingClientRect().top)/travel)));
    }
    function queue(){if(!frame)frame=requestAnimationFrame(draw);}
    if(mode==='scroll'){
      addEventListener('scroll',queue,{passive:true});
      addEventListener('resize',queue);
      queue();
    }
    preference.addEventListener('change',change);
    return ()=>{cancelAnimationFrame(frame);removeEventListener('scroll',queue);removeEventListener('resize',queue);preference.removeEventListener('change',change);};
  },[mode]);

  function saveCode() {
    const url = URL.createObjectURL(new Blob([listing],{type:'text/plain'}));
    const link = document.createElement('a');
    link.href=url;
    link.download='lcd-16x2.bas';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  return <div className="lcd-chapter">
    <section ref={reel} id="lcd-cycle" className={'lcd-reel '+(mode==='scroll'?'is-scrubbing':'')}>
      <div ref={stage} className="lcd-stage">
        <div className="wrap lcd-opening">
          <div className="lcd-copy"><span className="mono" dir="ltr">AVR LAB / EXPERIMENT 08</span><h1>نمایشگر LCD ۱۶×۲</h1>
            <p>در صفحه پایین بروید تا پس از نمایش نام و شمارهٔ دانشجویی، پیام <bdi>GOOD BYE</bdi> را ببینید.</p>
            <a href="#lcd-code">مشاهدهٔ کد BASCOM</a>
          </div>
          <div className="lcd-console">
            <div className="lcd-readout mono" dir="ltr"><span>{farewell?'MESSAGE':blank?'DISPLAY OFF':'PROFILE'}</span><strong>{(time/1000).toFixed(2)} s</strong></div>
            <LcdDisplay rows={rows} blank={blank}/>
            <div className="lcd-controls"><button type="button" onClick={()=>{reel.current.scrollIntoView({block:'start'});setMode(mode==='scroll'?'manual':'scroll');}}>{mode==='scroll'?'تنظیم دستی زمان':'کنترل با اسکرول'}</button>
              <input type="range" min="0" max={demoEnd} step="1" value={time} dir="ltr" aria-label="زمان نمایش بر حسب میلی‌ثانیه" onChange={e=>{if(mode==='scroll')reel.current.scrollIntoView({block:'start'});setMode('manual');setTime(Number(e.target.value));}}/>
            </div>
          </div>
        </div>
      </div>
    </section>
    <div className="report lcd-report">
      <Panel scene="profile" tag="32 CHARACTER CELLS" title="دو سطر، هر کدام ۱۶ خانه">
        <div><p>هدف آزمایش، نوشتن متن روی نمایشگر کاراکتری، انتخاب سطر، پاک‌کردن صفحه و تغییر پیام است. هر سطر ۱۶ خانه دارد. نام و شمارهٔ دانشجویی را در کادرهای زیر وارد کنید. همین مقادیر در شبیه‌ساز و فایل BASCOM قرار می‌گیرند.</p>
        <div className="lcd-fields">
          <label>نام و نام خانوادگی به لاتین<input dir="ltr" maxLength={width} value={name} onChange={e=>setName(e.target.value.replace(/[^a-z '.-]/gi,''))}/><small>{name.length} / 16</small></label>
          <label>شمارهٔ دانشجویی<input dir="ltr" inputMode="numeric" maxLength={width} value={studentId} onChange={e=>setStudentId(e.target.value.replace(/\D/g,''))}/><small>{studentId.length} / 16</small></label>
        </div><a href="#lcd-cycle">بازگشت به نمایشگر</a></div>
      </Panel>
      <Panel scene="ribbon" tag="4-BIT BUS / PORTC" title="اتصال نواری" id="lcd-wiring">
        <div><PinRibbon/><p>نمایشگر سازگار با <bdi>HD44780</bdi> در حالت ۴ بیتی با چهار خط داده و دو خط کنترل کار می‌کند. <bdi>R/W</bdi> را به زمین، <bdi>VSS</bdi> را به زمین و <bdi>VDD</bdi> را به ۵ ولت وصل کنید. پایهٔ <bdi>VO</bdi> برای تنظیم کنتراست است. زمین LCD و میکروکنترلر مشترک است.</p></div>
      </Panel>
      <Panel scene="address" tag="LOCATE / LCD / CLS" title="از آدرس تا پیام">
        <ol className="steps"><li>نمایشگر را مطابق نقشه وصل کنید و ابعاد آن را با دستور <code>Config Lcd = 16 * 2</code> مشخص کنید.</li>
          <li>با <code>Locate 1 , 1</code> و <code>Locate 2 , 1</code> ابتدای دو سطر را انتخاب کنید و متن را با <code>Lcd</code> بنویسید.</li>
          <li>پس از دو ثانیه نمایش را ۵۰ میلی‌ثانیه خاموش کنید، محتوای قبلی را پاک کنید و <bdi>GOOD BYE</bdi> را روی سطر اول نشان دهید. کلاک در این نمونه <bdi>3,686,500 Hz</bdi> است.</li></ol>
      </Panel>
      <Panel scene="code" tag="ORIGINAL BASCOM-AVR" title="کد برنامه" id="lcd-code">
        <div className="code-panel lcd-code" dir="ltr"><div><span>lcd-16x2.bas</span><button type="button" onClick={saveCode}>دریافت کد</button></div>
          <pre aria-label="کد BASCOM آزمایش هشت"><code>{listing.trimEnd()}</code></pre></div>
      </Panel>
      <Panel scene="timeline" tag="EXPECTED RESULTS" title="نتیجهٔ مورد انتظار" id="lcd-results">
        <div><table><thead><tr><th scope="col">بازهٔ اسمی</th><th scope="col">سطر ۱</th><th scope="col">سطر ۲</th></tr></thead><tbody>
          <tr><td><bdi>0–2.00 s</bdi></td><td><bdi>{name}</bdi></td><td><bdi>{studentId}</bdi></td></tr><tr><td><bdi>2.00–2.05 s</bdi></td><td colSpan="2">نمایش خاموش</td></tr><tr><td>پس از <bdi>2.05 s</bdi></td><td>GOOD BYE</td><td>خالی</td></tr>
        </tbody></table><p>زمان خاموشی کوتاه انتخاب طراحی این نمونه است. پیام پایانی تا بازنشانی باقی می‌ماند. در شبیه‌ساز، هنگام پایین رفتن در صفحه، مرحلهٔ خاموشی طولانی‌تر نمایش داده می‌شود تا به‌راحتی دیده شود. منبع: دستورکار ریزپردازنده، صفحهٔ ۱۸.</p></div>
      </Panel>
    </div>
    <div className="handoff wrap"><bdi>08 / GOOD BYE</bdi><a href="#experiment-9">آزمایش ۹ · تایمر ۱</a></div>
  </div>;
}
