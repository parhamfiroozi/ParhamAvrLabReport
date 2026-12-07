const art = {
  theory: <><path d="M121 120H24m335 0h96" className="art-line"/><rect x="121" y="38" width="238" height="165" rx="8" fill="#171713"/><circle cx="240" cy="120" r="61" fill="#ef4d31" className="art-lamp"/><g className="art-shutter"><path d="M124 61h232v118H124z" fill="#d4ad6a"/><path d="M127 72h226m-226 96h226" className="art-line"/></g></>,
  parts: <><rect x="25" y="35" width="430" height="170" rx="15" fill="#ddae69"/><path d="M46 55h388v150H46z" fill="#e9c58a"/>{['#ed482e','#f9c936','#16804b','#ed482e','#f9c936','#16804b'].map((c,i)=><g key={i} transform={'translate('+(78+i*65)+' 0)'}><rect x="-23" y="71" width="46" height="100" rx="23" fill="#56351b" opacity=".26"/><g className="art-part" style={{'--part':i}}><path d="M-6 118v33m12-33v25" stroke="#40372d" strokeWidth="3"/><path d="M-14 119V95a14 14 0 0 1 28 0v24Z" fill={c}/><path d="M-8 96v13" stroke="#fff7d7" opacity=".7" strokeWidth="3"/></g></g>)}</>,
  circuit: <><rect x="22" y="31" width="436" height="178" fill="#f3eadb"/><path d="M44 59h392m-392 28h392m-392 28h392m-392 28h392m-392 28h392" stroke="#bcb29e"/><rect x="44" y="50" width="390" height="140" fill="#1b3d8e" className="art-ink"/><g className="art-squeegee"><rect x="30" y="38" width="18" height="164" rx="3" fill="#171713"/><rect x="21" y="47" width="15" height="146" rx="5" fill="#594630"/></g></>,
  procedure: <>{[0,1,2].map(i=><g key={i} transform={'translate('+(29+i*147)+' 0)'}><rect x="5" y="70" width="128" height="126" fill="#b3a58c"/><g className="art-card" style={{'--part':i}}><rect y="54" width="128" height="132" fill={['#f9c936','#2852a8','#ed482e'][i]}/><path d="M30 123l21 20 46-51" fill="none" stroke={i===0?'#191915':'#fff0d4'} strokeWidth="8"/></g><path d="M30 46v21m68-21v21" stroke="#191915" strokeWidth="6"/></g>)}</>,
  code: <><g className="art-tape"><path d="M-200 76h896v91h-896z" fill="#ead3a1"/>{Array.from({length:28},(_,i)=><g key={i} transform={'translate('+(-185+i*31)+' 0)'}><circle cy="89" r="3"/><circle cy="154" r="3"/><circle cy={106+i%3*12} r="3"/></g>)}</g><path d="M174 37h132v39H174zm0 130h132v36H174z" fill="#ed482e"/><rect x="170" y="74" width="140" height="95" fill="none" stroke="#ed482e" strokeWidth="7"/><path d="M240 79v83" stroke="#b34229" opacity=".65"/></>,
  results: <><rect x="22" y="46" width="436" height="150" fill="#fff5dc"/><path d="M43 91h392m-392 23h392m-392 23h392m-392 23h392m-392 23h392" stroke="#cbbda0"/><path d="M28 68h424" stroke="#292721" strokeWidth="10"/><g className="art-plotter"><rect x="36" y="52" width="40" height="40" rx="5" fill="#ed482e"/><path d="M51 91h10v39l-5 9-5-9Z" fill="#191915"/></g></>,
  conclusion: <><g className="art-paper"><path d="M40 60h356v120H40z" fill="#fff1cd"/><path d="M52 85h304m-304 34h304m-304 34h304" stroke="#c1ad82"/></g><path d="M390 57h24v128h-24z" fill="#284fa6"/><ellipse cx="402" cy="60" rx="12" ry="6" fill="#5475bc"/><ellipse cx="402" cy="183" rx="12" ry="6" fill="#1c397c"/></>,
};

export default function SceneArt({ scene }) {
  return <svg className="scene-art workshop-art" viewBox="0 0 480 240" aria-hidden="true">
    <rect width="480" height="240" fill="#191915" opacity=".09"/>
    {art[scene]}
  </svg>;
}
