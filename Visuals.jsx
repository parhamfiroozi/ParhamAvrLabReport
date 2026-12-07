import { useId } from 'react';
import { channels, colors, duration, signalAt } from './model';

export function Poster() {
  const id = useId();
  return <svg className="poster" viewBox="0 0 600 600" aria-hidden="true">
    <defs>
      <pattern id={id} width="13" height="13" patternUnits="userSpaceOnUse"><path d="M13 0H0V13" fill="none" stroke="#261f18" strokeOpacity=".16"/></pattern>
    </defs>
    <rect width="600" height="600" fill="#e9ded0"/>
    <rect width="600" height="600" fill={'url(#'+id+')'}/>
    <path d="M0 420H600V600H0Z" fill="#f8c735"/>
    <path d="M0 600L600 0V112L112 600Z" fill="#2852a8"/>
    <circle cx="493" cy="139" r="89" fill="#ee492c" className="poster-disc"/>
    <path d="M0 420h166v180H0Z" fill="#191915"/>
    <path d="M0 420h166L0 586Z" fill="#ee492c"/>
    <g fill="none" stroke="#211e19" opacity=".65"><circle cx="406" cy="432" r="124"/><circle cx="406" cy="432" r="106"/><path d="M406 295v274m-137-137h274"/></g>
    <g className="poster-signal">
      <path d="M291 441h36v93h-36z" fill="#191915"/>
      <rect x="211" y="83" width="195" height="376" rx="96" fill="#191915"/>
      <circle cx="308.5" cy="170" r="53" fill="#ee492c"/>
      <circle cx="308.5" cy="271" r="43" fill="#f8c735"/>
      <circle cx="308.5" cy="368" r="39" fill="#199256"/>
    </g>
    <path d="M449 515h111m-111 13h111m-111 13h111" stroke="#191915" strokeWidth="2"/>
    <text x="31" y="53" fill="#191915" fontFamily="monospace" fontSize="15">PORT B / 06 OUTPUTS</text>
    <text x="546" y="574" textAnchor="end" fill="#191915" fontFamily="monospace" fontSize="15">30 s / LOOP</text>
  </svg>;
}

export function Lamp({ direction, state }) {
  return <div className="lamp">
    <span className="mono">ROUTE {direction}</span>
    <svg viewBox="0 0 110 232" aria-hidden="true">
      <rect x="9" y="4" width="92" height="205" rx="45" fill="#151511" stroke="#81796c"/>
      {['red','yellow','green'].map((color, i) =>
        <circle key={color} cx="55" cy={45 + 61*i} r="24" fill={color === state ? colors[color] : colors.off}/>)}
      <path d="M48 209h14v23H48z" fill="#81796c"/>
    </svg>
  </div>;
}

export function Circuit({ states }) {
  return <svg className="technical" viewBox="0 0 620 400" role="img" aria-label="شش شاخه موازی از مثبت پنج ولت، هر کدام از مقاومت ۳۳۰ اهم به آند LED و از کاتد به پایهٔ PORT B. زمین و تغذیه روی نت‌های جداگانه‌اند.">
    <g fill="none" stroke="#191915" strokeWidth="2">
      <path d="M34 49H458M458 49H565V274M565 49H596V274M565 353V366m-11 0h22m-18 5h14m-10 5h6"/>
      <rect x="28" y="274" width="582" height="79" fill="#191915"/>
    </g>
    <g fill="#191915" fontSize="16" fontWeight="bold"><text x="28" y="35">+5 V</text><text x="493" y="35">SUPPLY</text></g>
    {channels.map(([pin, route, color], i) => {
      const x = 54 + i * 87;
      const on = states[route === 'A' ? 0 : 1] === color;
      return <g key={pin} transform={'translate('+x+' 0)'} color={on ? colors[color] : '#191915'}>
        <circle cy="49" r="4" fill="#191915"/>
        <path d="M0 49V92m0 39v38m0 27v78" stroke="currentColor" strokeWidth={on ? 3 : 2} fill="none"/>
        <rect x="-6" y="92" width="12" height="39" fill="none" stroke="currentColor" strokeWidth="2"/>
        <path d="M-12 169H12L0 192Z M-12 194H12 M14 172l13-11m-5 0h5v5 M17 181l13-11m-5 0h5v5" stroke="currentColor" strokeWidth="2" fill={on ? 'currentColor' : 'none'}/>
        <text x="10" y="116" fontSize="12">330Ω</text>
        <text y="233" textAnchor="middle" fontSize="11">{route} / {color.toUpperCase()}</text>
        <text y="297" fill="#fff2df" textAnchor="middle" fontSize="16">{pin}</text>
        <text y="319" fill="#f8c735" textAnchor="middle" fontSize="13">{on ? '0' : '1'}</text>
      </g>;
    })}
    <g fill="#fff2df" textAnchor="middle" fontSize="10"><text x="565" y="294">VCC</text><text x="596" y="294">AVCC</text><text x="565" y="344">GND</text></g>
    <text x="320" y="344" fill="#fff2df" textAnchor="middle" fontSize="14">ATmega8535</text>
  </svg>;
}

export function Timing({ time }) {
  const x = seconds => 78 + seconds * 16.6;
  return <svg className="technical timing" viewBox="0 0 620 224" role="img" aria-label="نمودار زمان‌بندی مورد انتظار شش خروجی، صفر به معنی LED روشن است">
    {[0, 10, 12, 15, 25, 27, 30].map(s => <g key={s}><path d={'M'+x(s)+' 22V202'} stroke="#8e8273" strokeDasharray="2 4"/><text x={x(s)} y="217" textAnchor="middle" fontSize="12">{s}</text></g>)}
    {channels.map(([pin,route,color], i) => {
      const y = 28 + i * 30;
      let d = '';
      for (let step = 0; step < duration * 2; step++) {
        const low = signalAt(step / 2)[route === 'A' ? 0 : 1] === color;
        d += (step ? 'V' : 'M'+x(0)+' ') + (y + (low ? 14 : 0)) + 'H' + x((step + 1)/2);
      }
      return <g key={pin}><text x="15" y={y+11} fontSize="14">{pin}</text><path d={d} fill="none" stroke={color === 'yellow' ? '#926000' : colors[color]} strokeWidth="2.5"/></g>;
    })}
    <path d={'M'+x(time)+' 13V202'} stroke="#191915" strokeWidth="2"/>
    <circle cx={x(time)} cy="12" r="4" fill="#191915"/>
    <text x="601" y="217" fontSize="12">s</text>
  </svg>;
}
