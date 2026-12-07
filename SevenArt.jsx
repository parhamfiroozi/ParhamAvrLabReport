const sockets = [95, 190, 286, 381];
const wires = [
  'M42 164C130 164 68 90 95 90',
  'M42 181C155 181 123 70 190 90',
  'M42 198C220 198 226 98 286 90',
  'M42 215C224 215 310 131 381 90',
];

export default function SevenArt({ scene }) {
  return <svg className="seven-art" viewBox="0 0 480 260" aria-hidden="true">
    {scene === 'selector' && <>
      <rect x="22" y="22" width="436" height="216" fill="#e1cfa3"/>
      <circle cx="240" cy="130" r="87" fill="#203b30" stroke="#788b69" strokeWidth="8"/>
      {[[240,61],[309,130],[240,199],[171,130]].map(([x,y],i)=><g key={x+','+y}><circle cx={x} cy={y} r="11" fill="#ffcb78"/><text x={x} y={y+4} fill="#1c2c24" textAnchor="middle">{'HELP'[i]}</text></g>)}
      <g className="seven-rotor"><path d="M232 130V70h16v60" fill="#ea572e"/><circle cx="240" cy="130" r="23" fill="#ed7d48"/><circle cx="240" cy="130" r="8" fill="#2d3c2e"/></g>
    </>}
    {scene === 'patch' && <>
      <defs><pattern id="seven-card-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#26382e" strokeOpacity=".2"/></pattern></defs>
      <rect x="22" y="23" width="436" height="214" fill="url(#seven-card-grid)" stroke="#26382e"/>
      {sockets.map((x,i)=><g key={x}><circle cx={x} cy="90" r="16" fill="#26382e"/><text x={x} y="60" fill="#26382e" textAnchor="middle">PB{7-i}</text></g>)}
      {wires.map((d,i)=><path key={d} d={d} pathLength="1" className="seven-wire" style={{'--order':i}} stroke={['#8d3a22','#375245','#a66529','#2f5682'][i]} />)}
    </>}
    {scene === 'bench' && <>
      <path d="M24 225h432V84H24z" fill="#a96b3f"/>
      {sockets.map((x,i)=><g key={x} transform={'translate('+x+' 0)'}><rect x="-31" y="123" width="62" height="87" rx="4" fill="#241d19"/><path d="M-13 204h26" stroke="#bc996e" strokeWidth="5"/><g className="seven-cartridge" style={{'--order':i}}><rect x="-28" y="104" width="56" height="81" rx="4" fill={i%2?'#efd3a2':'#e9ae63'}/><text x="0" y="154" textAnchor="middle" fill="#352920" fontSize="25">{'HELP'[i]}</text></g></g>)}
    </>}
    {scene === 'register' && <>
      <rect x="23" y="38" width="434" height="183" rx="5" fill="#15271d" stroke="#a3b48b"/>
      {Array.from({length:8},(_,i)=><g key={i} transform={'translate('+(53+i*53)+' 0)'}><rect x="-9" y="74" width="18" height="101" rx="8" fill="#647d63"/><rect x="-16" y="136" width="32" height="24" rx="4" className="seven-switch" style={{'--order':i}} fill={i%2?'#d99a52':'#ffd594'}/><text x="0" y="196" textAnchor="middle" fill="#fff0ce">PC{i}</text></g>)}
    </>}
    {scene === 'meter' && <>
      <rect x="24" y="24" width="432" height="212" rx="12" fill="#e5cca0" stroke="#374b3d"/>
      <path d="M94 172a146 146 0 0 1 292 0" fill="none" stroke="#26382e" strokeWidth="11"/>
      <path d="M94 172a146 146 0 0 1 120.6-143.8" fill="none" stroke="#b94827" strokeWidth="11"/>
      <g className="seven-needle"><path d="M240 172H104" stroke="#b54729" strokeWidth="6"/><circle cx="240" cy="172" r="11" fill="#26382e"/></g>
      <text x="116" y="207" textAnchor="middle" fill="#26382e">0</text><text x="351" y="207" textAnchor="middle" fill="#26382e">1.8 s</text>
    </>}
  </svg>;
}
