import { useEffect, useRef, useState } from 'react';
import { LedBar } from './LedSteps';
import source from './flashing-led.bas?raw';
import download from './flashing-led.bas?url';
import './flashing-led.css';

const phases = Array.from(source.matchAll(/Portb = &B([01]{8})\s*\n\s*Wait (\d+)/g), ([, bits, seconds]) => ({
  bits, ms: Number(seconds) * 1000, byte: parseInt(bits, 2),
}));
const cycle = phases.reduce((sum, phase) => sum + phase.ms, 0);
const phaseAt = time => time < phases[0].ms ? phases[0] : phases[1];

function Wiring() {
  return <svg className="technical flash-circuit" viewBox="0 0 550 240" role="img" aria-label="هشت شاخه از مثبت پنج ولت، هر شاخه شامل یک مقاومت سری و یک LED با کاتد متصل به یکی از پایه‌های PB0 تا PB7">
    <path d="M38 38h477" stroke="#30312e" strokeWidth="3"/>
    <text x="38" y="25">+5 V</text>
    <rect x="20" y="175" width="510" height="60" fill="#232928"/>
    {Array.from({length:8}, (_, i)=><g key={i} transform={'translate('+(44+i*66)+' 0)'}>
      <circle cy="38" r="3" fill="#30312e"/>
      <path d="M0 38v22l-6 4 12 6-12 6 12 6-12 6 6 4v24 M0 136v39" className="flash-branch" pathLength="1" style={{'--order':i}} fill="none" stroke="#30312e" strokeWidth="2"/>
      <path d="M-9 116h18l-9 17Z M-9 135h18 M11 118l8-8m-4 0h4v4 M13 124l8-8m-4 0h4v4" fill="none" stroke="#bc553b" strokeWidth="2"/>
      <text x="8" y="78" fontSize="9">330Ω</text>
      <text y="198" textAnchor="middle" fill="#f1ead3" fontSize="13">PB{i}</text>
    </g>)}
    <text x="275" y="223" textAnchor="middle" fill="#f1ead3">ATmega8535 / PORTB</text>
  </svg>;
}

function Heading({ title, tag, children }) {
  return <div className="section-head"><span className="mono" dir="ltr">{tag}</span><h2>{title}</h2>{children}</div>;
}

function TimingStrip() {
  return <svg className="flash-art" viewBox="0 0 400 160" role="img" aria-label="صفر از آغاز تا یک ثانیه، سپس یک از یک تا دو ثانیه">
    <rect width="400" height="160" fill="#f6e9cc"/>
    <path d="M32 42H368M32 108H368M200 22v108" stroke="#c9b08d" strokeDasharray="4 5"/>
    <path d="M32 108H200V42H368" className="flash-ink-trace" pathLength="1" stroke="#9f4129" strokeWidth="6" fill="none"/>
    <path d="M32 22v110" className="flash-chart-marker" stroke="#415b50" strokeWidth="2"/>
    <g fill="#233530" fontFamily="monospace" fontSize="13"><text x="32" y="149">0 s</text><text x="189" y="149">1 s</text><text x="339" y="149">2 s</text></g>
  </svg>;
}

export default function FlashingLed() {
  const runway = useRef(null);
  const stage = useRef(null);
  const [mode, setMode] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'manual' : 'scroll');
  const [time, setTime] = useState(0);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const onPreference = ({matches}) => { if (matches) setMode('manual'); };
    let frame = 0;
    function scrub() {
      frame = 0;
      const inset = parseFloat(getComputedStyle(stage.current).top) || 0;
      const travel = runway.current.offsetHeight - stage.current.offsetHeight;
      const progress = travel > 0 ? (inset - runway.current.getBoundingClientRect().top) / travel : 0;
      setTime(Math.round(cycle * Math.max(0, Math.min(1, progress))));
    }
    function queue() { if (!frame) frame = requestAnimationFrame(scrub); }
    if (mode === 'scroll') {
      addEventListener('scroll', queue, {passive:true});
      addEventListener('resize', queue);
      queue();
    }
    preference.addEventListener('change', onPreference);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      preference.removeEventListener('change', onPreference);
    };
  }, [mode]);

  const phase = phaseAt(time);
  const lit = phase.byte === 0;
  return <div className="flash">
    <section ref={runway} id="flash-cycle" className={'flash-cycle ' + (mode==='scroll' ? 'is-scrubbing' : '')}>
      <div ref={stage} className="flash-stage" data-phase={lit ? 'on' : 'off'} style={{'--flash-progress':time/cycle}}>
        <div className="wrap flash-opening">
          <div className="flash-opening-copy">
            <span className="mono" dir="ltr">AVR LAB / EXPERIMENT 01</span><h1>هشت چراغ چشمک‌زن</h1>
            <p>{mode==='scroll' ? 'در صفحه پایین بروید تا هر هشت چراغ هم‌زمان خاموش شوند. با برگشت به بالا، چراغ‌ها دوباره روشن می‌شوند.' : 'با نوار زمان، لحظهٔ دلخواه را انتخاب کنید تا وضعیت هر هشت چراغ را در آن لحظه ببینید.'}</p>
            <div className="flash-links"><a href="#flash-code">مشاهدهٔ کد BASCOM</a></div>
          </div>
          <div className="flash-instrument">
          <div className="flash-state mono" dir="ltr"><span>PORTB</span><strong>{lit ? 'ALL ON' : 'ALL OFF'}</strong></div>
          <div className="flash-readout mono" dir="ltr"><strong>{(time/1000).toFixed(2)} s</strong><span>{phase.bits}</span></div>
          <LedBar byte={phase.byte}/>
          <div className="flash-timeline" dir="ltr" aria-hidden="true"><span>ON</span><span>OFF</span><i style={{left:100*time/cycle+'%'}}/></div>
          <div className="flash-controls">
            <button type="button" onClick={()=>{runway.current.scrollIntoView({block:'start'});setMode(mode==='scroll'?'manual':'scroll');}}>{mode==='scroll'?'تنظیم دستی زمان':'کنترل با اسکرول'}</button>
            <input type="range" dir="ltr" aria-label="زمان چرخهٔ LED بر حسب میلی‌ثانیه" aria-valuetext={(time/1000).toFixed(2)+' s، '+(lit?'روشن':'خاموش')}
              min="0" max={cycle} step="1" value={time} onChange={e=>{if(mode==='scroll')runway.current.scrollIntoView({block:'start'});setMode('manual');setTime(Number(e.target.value));}}/>
          </div>
          </div>
        </div>
      </div>
    </section>
    <div className="report flash-report">
      <section className="editorial scene" data-scene="flash-theory">
        <Heading tag="OBJECTIVE / ACTIVE LOW" title="یک بایت برای هشت چراغ">
          <div className="flash-flaps" dir="ltr" aria-hidden="true">{Array.from({length:8},(_,i)=><div key={i}><div><b>1</b><b>0</b></div></div>)}</div>
        </Heading>
        <div><p>هدف آزمایش، آشنایی با خروجی دیجیتال، تأخیر و حلقهٔ تکرار است. هر بیت <bdi>PORTB</bdi> یک LED از <bdi>Y0</bdi> تا <bdi>Y7</bdi> را کنترل می‌کند. در سیم‌بندی فعال‌پایین، صفر یعنی روشن و یک یعنی خاموش.</p>
        <div className="logic" dir="ltr"><span><b>00</b> HEX / ALL ON</span><span><b>FF</b> HEX / ALL OFF</span></div></div>
      </section>
      <section className="editorial scene" data-scene="flash-circuit" id="flash-circuit">
        <Heading tag="COMPONENTS / WIRING" title="هشت شاخهٔ موازی"/>
        <div><figure className="scheme" dir="ltr"><Wiring/><figcaption dir="rtl">مسیرهای خروجی. هر شاخه مقاومت جداگانه دارد و کاتد LED به پایهٔ خروجی وصل است.</figcaption></figure>
        <p>قطعات پیشنهادی شامل <bdi>ATmega8535</bdi>، هشت LED، هشت مقاومت سری <bdi>330 Ω</bdi> و منبع ۵ ولت با زمین مشترک است. شکل، بخش خروجی مدار را نشان می‌دهد.</p></div>
      </section>
      <section className="editorial scene" data-scene="flash-procedure">
        <Heading tag="BENCH PROCEDURE" title="مراحل اجرا">
          <svg className="flash-art" viewBox="0 0 400 160" aria-hidden="true"><rect width="400" height="160" fill="#293c35"/><path d="M38 130h325" stroke="#b7986d" strokeWidth="4"/><circle cx="304" cy="130" r="7" fill="#ffca77"/><g className="flash-probe"><path d="M61 49h163l38 16-38 16H61z" fill="#ce6846"/><path d="M260 65h44" stroke="#ffe3aa" strokeWidth="4"/></g></svg>
        </Heading>
        <ol className="steps"><li>هشت شاخه را مطابق شکل وصل کنید و جهت آند و کاتد هر LED را بررسی کنید.</li><li>کد را در <bdi>BASCOM-AVR</bdi> کامپایل کنید. فرکانس کلاک را روی <bdi>3,686,500 Hz</bdi> تنظیم کنید و برنامه را در <bdi>Proteus</bdi> یا روی سخت‌افزار اجرا کنید.</li><li>با تحلیلگر منطقی بررسی کنید که خروجی‌ها هم‌زمان تغییر می‌کنند. مدت روشن و خاموش ماندن چراغ‌ها را اندازه بگیرید.</li></ol>
      </section>
      <section className="editorial scene" data-scene="flash-code" id="flash-code">
        <Heading tag="ORIGINAL BASCOM-AVR" title="کد برنامه"/>
        <div className="code-panel flash-code" dir="ltr"><div><span>flashing-led.bas</span><a href={download} download="flashing-led.bas">دریافت کد</a></div>
          <pre aria-label="کد BASCOM آزمایش یک"><code>{source.trimEnd().split(/\r?\n/).map((line,i)=><span key={i} className={line.includes('00000000') ? 'flash-write flash-write-on' : line.startsWith('   Portb') ? 'flash-write flash-write-off' : undefined}>{line}{'\n'}</span>)}</code></pre>
        </div>
      </section>
      <section className="editorial scene" data-scene="flash-results" id="flash-results">
        <Heading tag="EXPECTED RESULTS" title="نتایج و جمع‌بندی"><TimingStrip/></Heading>
        <div><table><thead><tr><th scope="col">بازهٔ اسمی</th><th scope="col">PORTB</th><th scope="col">چراغ‌ها</th></tr></thead><tbody>
          <tr><td><bdi>0–1 s</bdi></td><td>00000000</td><td>هر هشت روشن</td></tr><tr><td><bdi>1–2 s</bdi></td><td>11111111</td><td>هر هشت خاموش</td></tr></tbody></table>
          <p>دستورکار صفحهٔ ۱۱ زمان روشن را یک ثانیه مشخص کرده است. برای تکرار چشمک، مدت خاموشی نیز یک ثانیه در نظر گرفته شده است. دورهٔ اسمی دو ثانیه و چرخهٔ کاری ۵۰٪ است. این مقادیر از کد به‌دست آمده‌اند.</p></div>
      </section>
    </div>
    <div className="handoff wrap"><bdi>01 / END OF CYCLE</bdi><a href="#experiment-2">آزمایش ۲ · هشت چراغ، دو کلید</a></div>
  </div>;
}
