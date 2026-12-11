import Figure from './Figure';

/** Where to put the phone: hip height, 3 to 5 metres away, light behind it, the whole batter in the picture. */
export default function FilmingDiagram() {
  const G = 262, HIP = 180;
  return (
    <svg className="fdiagram" viewBox="0 0 660 320" role="img" aria-label="Diagram: the phone on a stand at hip height, 3 to 5 metres from the batter, with the light behind the phone and the whole batter in the picture">
      <defs>
        <linearGradient id="fov" x1="0" x2="1">
          <stop offset="0" stopColor="#0E7A4F" stopOpacity=".22" />
          <stop offset="1" stopColor="#0E7A4F" stopOpacity=".04" />
        </linearGradient>
        <marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L9 5L0 9z" fill="#5D635F" /></marker>
      </defs>
      {/* light behind the phone */}
      <g className="sun" transform="translate(46 64)">
        <circle r="13" fill="#E8922A" />
        {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={Math.cos(a) * 19} y1={Math.sin(a) * 19} x2={Math.cos(a) * 26} y2={Math.sin(a) * 26} stroke="#E8922A" strokeWidth="3" strokeLinecap="round" />; })}
      </g>
      <text x="46" y="112" textAnchor="middle" className="dl">Light behind</text>
      <text x="46" y="128" textAnchor="middle" className="dl">the phone</text>
      {/* field of view: head to toe with room above for the backlift */}
      <path d={`M132 ${HIP} L560 34 L560 ${G} Z`} fill="url(#fov)" />
      <line x1="132" y1={HIP} x2="560" y2="34" stroke="#0E7A4F" strokeOpacity=".5" strokeDasharray="5 5" />
      <line x1="132" y1={HIP} x2="560" y2={G} stroke="#0E7A4F" strokeOpacity=".5" strokeDasharray="5 5" />
      {/* hip height */}
      <line x1="132" y1={HIP} x2="500" y2={HIP} stroke="#E2552B" strokeWidth="1.5" strokeDasharray="2 5" />
      <text x="300" y={HIP - 10} textAnchor="middle" className="dl accent">Hip height</text>
      {/* the batter */}
      <svg x="424" y="70" width="172" height="200"><Figure pose="stance" lines={false} ground={false} /></svg>
      {/* frame bracket */}
      <path d={`M584 34 H594 V${G} H584`} fill="none" stroke="#0E7A4F" strokeWidth="2" />
      <text x="604" y="140" className="dl" transform="rotate(90 604 140)" textAnchor="middle">Head to toe, room above</text>
      {/* the phone on a stand, held sideways */}
      <g>
        <line x1="116" y1={HIP + 10} x2="96" y2={G} stroke="#3C423E" strokeWidth="3" strokeLinecap="round" />
        <line x1="116" y1={HIP + 10} x2="136" y2={G} stroke="#3C423E" strokeWidth="3" strokeLinecap="round" />
        <line x1="116" y1={HIP + 10} x2="116" y2={G} stroke="#3C423E" strokeWidth="3" strokeLinecap="round" />
        <rect x="100" y={HIP - 9} width="34" height="18" rx="4" fill="#121513" />
        <circle cx="129" cy={HIP} r="2.6" fill="#6EE7A8" />
      </g>
      <text x="116" y={HIP - 22} textAnchor="middle" className="dl">Sideways, still</text>
      {/* ground and distance */}
      <line x1="20" y1={G} x2="640" y2={G} stroke="#D5D9D6" strokeWidth="2" />
      <line x1="122" y1="292" x2="502" y2="292" stroke="#5D635F" strokeWidth="1.5" markerStart="url(#ar)" markerEnd="url(#ar)" />
      <rect x="252" y="280" width="120" height="24" rx="12" fill="#fff" />
      <text x="312" y="297" textAnchor="middle" className="dl strong">3 to 5 metres</text>
    </svg>
  );
}
