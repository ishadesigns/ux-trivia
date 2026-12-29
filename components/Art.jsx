const shapes = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  up: 'M5 19 19 5M6 5h13v13',
  close: 'M5 5l14 14M19 5 5 19',
  book: 'M5.5 3h13v18L12 16.5 5.5 21Z',
  help: 'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .3-1 2M12 17v.1',
  spark: 'M10 4q.5 8 8 9-7.5 1-8 9-.8-8-8-9 7.2-1 8-9ZM19 1v6m-3-3h6M4 3v3M2.5 4.5h3',
  chat: 'M20 16q2-2 2-5a10 9 0 1 0-17 6l-1 5 6-2q5 1 10-4ZM7 10h.1m4.9 0h.1m4.9 0h.1',
  checklist: 'M9 4H5v17h14V4h-4M9 2h6v4H9ZM8 13l3 3 5-6',
  mic: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-4 0h8',
  grid: 'M3 3h7v7H3ZM14 14h7v7h-7ZM3 14h7v7H3Zm18-7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
  compass: 'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM17 7l-3 7-7 3 3-7Z',
  mix: 'M3 6h2q3 0 7 6t7 6h2M18 15l3 3-3 3M3 18h2q2 0 4-2.5M15 8q2-2 4-2h2m-3-3 3 3-3 3',
  down: 'm6 9 6 6 6-6',
  check: 'm4 12 5 5L20 6',
  stack: 'm2 8 10-5 10 5-10 5Zm0 4 10 5 10-5M2 16l10 5 10-5',
  heart: 'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z',
  fire: 'M10 2q1 5-4 9-5 8 5 11-4-4 2-9 4 5 1 9 11-3 4-15l-2 4Q16 5 10 2Z',
  pen: 'M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-6 2Zm10-10 4 4M4 16l4 4',
  back: 'M20 12H4m7-7-7 7 7 7'
};

export function Icon({ name, size = 20, filled = false }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={shapes[name]} /></svg>;
}

export function Brand() {
  return <span className="brand"><svg width="38" height="38" viewBox="0 0 48 48" aria-hidden="true">
    <g transform="rotate(-8 24 24)" stroke="currentColor" strokeLinejoin="round" strokeWidth="2.3">
      <path fill="#ffda55" d="M5 5h38v27L32 43H5Z" />
      <path fill="#fff4ac" d="M32 43V32h11" />
      <path d="M17 17v4m12-4v4m-14 5q8 10 16 0" strokeLinecap="round" fill="none" />
    </g></svg>Sticky Patterns</span>;
}

// A desk scattered with paper scraps, built from scalable paths and live type.
export function Desk() {
  return <svg className="desk" aria-hidden="true" viewBox="0 0 490 390">
    <defs>
      <pattern id="checks" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M0 18V0h18" stroke="#569c92" strokeOpacity=".45" fill="none"/>
      </pattern>
      <pattern id="tape" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <path stroke="white" strokeWidth="4" strokeOpacity=".5" d="M0 0v10"/>
      </pattern>
      <linearGradient id="yellow" x2=".2" y2="1">
        <stop stopColor="#ffe479"/><stop offset=".2" stopColor="#ffea88"/><stop offset="1" stopColor="#ffdf59"/>
      </linearGradient>
      <filter id="shadow" x="-40%" y="-40%" width="180%" height="185%">
        <feDropShadow dy="9" dx="3" stdDeviation="7" floodColor="#49362b" floodOpacity=".16"/>
        <feDropShadow dy="2" dx="1" stdDeviation="1.7" floodColor="#49362b" floodOpacity=".1"/>
      </filter>
    </defs>
    <g transform="translate(49 117) rotate(-16 95 98)" filter="url(#shadow)">
      <path fill="#d2bef9" d="M0 0h193v201H0z"/>
      <path fill="#bca4e9" opacity=".55" d="M0 0h193v31H0z"/>
      <path fill="none" stroke="#67558d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M19 59h17v17H19zM23 65l6 6 13-19m8 16h70M19 99h17v17H19zM23 106l6 6 11-16m10 13h72M19 141h17v17H19zM50 149h89"/>
    </g>
    <g transform="translate(232 56) rotate(15 95 105)" filter="url(#shadow)">
      <path fill="#a7e4d1" d="M0 0h194v217H0z"/><path fill="url(#checks)" d="M0 0h194v217H0z"/>
      <path d="M107 111l25-32 13 12 31-42m-15 6 15-6-1 17" fill="none" stroke="#256a5b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <g transform="translate(124 73) rotate(-5 120 120)">
      <g filter="url(#shadow)">
        <path d="M0 0h240v210q-9 21-37 31H0Z" fill="url(#yellow)"/>
        <path d="M203 241q13-12 9-34 17 4 28 3-14 21-37 31" fill="#f4bd3f"/>
        <path d="M203 241q10-10 6-32l28 5" fill="#ffce4b" opacity=".7"/>
      </g>
      <g transform="rotate(12 120 0)" opacity=".9">
        <path id="strip" fill="#ffa994" d="M57-17H180l-3 6 4 5-3 6 2 7-4 7H56l3-5-4-5 4-7-3-6 4-4Z"/>
        <path fill="url(#tape)" d="M58-17H178V14H58z"/>
      </g>
      <g fill="#302439" textAnchor="middle" className="hand">
        <text x="120" y="74" fontSize="36">What would</text>
        <text x="120" y="116" fontSize="36">you ask next?</text>
      </g>
      <path d="M99 125q42-5 94 0" stroke="#ed875c" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <g stroke="#36283c" strokeWidth="5.5" strokeLinecap="round" fill="none">
        <path d="M102 157v11m34-11v11M89 180c8 28 51 29 61-1"/>
      </g>
      <g fill="#ffab72"><ellipse cx="82" cy="172" rx="9" ry="5"/><ellipse cx="156" cy="172" rx="9" ry="5"/></g>
    </g>
    <g transform="translate(331 331) rotate(-55)" filter="url(#shadow)">
      <path fill="#ecc096" d="M-21 0 13-12v24Z"/><path fill="#32283d" d="M-21 0-9-4v8Z"/>
      <path fill="#6f4cce" d="M13-12h138v24H13Q6 5 13 0 6-5 13-12Z"/>
      <path fill="#9974f3" d="M13-12h135v8H10Q10-10 13-12Z"/>
      <path fill="#5133a6" d="M12 5h137v7H13q-3-4-1-7"/>
      <path fill="#ff9b9b" d="M151-12h15q9 0 9 9v6q0 9-9 9h-15Z"/>
      <path fill="#d6cfcb" d="M141-12h15v24h-15Z"/><path stroke="#827881" d="M144-12v24m9-24v24"/>
    </g>
    <g fill="none" stroke="#392d46" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5">
      <path d="M47 97 29 89m37-9L55 57m33 13-2-20M447 133l17-5m-17 22 13 5"/>
      <path d="M249 341c-22 22-82 13-58-8s28 55-66 23l17-4m-17 4 10 13"/>
      <path fill="#ffda57" d="M407 17q0 23 20 24-20 3-20 24-4-21-21-24 18-2 21-24Z"/>
      <path fill="#b9a1f1" d="M36 280q1 15 16 18-15 3-16 19-4-16-17-19 13-2 17-18Z"/>
    </g>
  </svg>;
}
