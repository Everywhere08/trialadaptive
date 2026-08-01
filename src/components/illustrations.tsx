"use client";

// ── Shared helpers ────────────────────────────────────────────────────────────

function Col({ x, y, h = 160, w = 16 }: { x: number; y: number; h?: number; w?: number }) {
  return (
    <g>
      <rect x={x - 3} y={y} width={w + 6} height={7} rx="2" fill="#E8CC88" />
      <rect x={x} y={y + 7} width={w} height={h} rx="3" fill="#D4B870" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={x + 3 + (i * (w - 6)) / 3} y1={y + 7} x2={x + 3 + (i * (w - 6)) / 3} y2={y + 7 + h} stroke="#C4A850" strokeWidth="0.8" opacity="0.35" />
      ))}
      <rect x={x - 3} y={y + 7 + h} width={w + 6} height={7} rx="2" fill="#E8CC88" />
    </g>
  );
}

function Person({ x, y, h = 50, color = "#C47530", skin = "#D4956A" }: { x: number; y: number; h?: number; color?: string; skin?: string }) {
  return (
    <g>
      <ellipse cx={x} cy={y + h * 0.55} rx={h * 0.26} ry={h * 0.5} fill={color} />
      <circle cx={x} cy={y} r={h * 0.22} fill={skin} />
    </g>
  );
}

function Jug({ x, y, h = 55, color = "#A06820" }: { x: number; y: number; h?: number; color?: string }) {
  const w = h * 0.45;
  return (
    <g>
      <rect x={x - w * 0.28} y={y} width={w * 0.56} height={h * 0.22} rx="2" fill={color} />
      <path d={`M${x - w * 0.5} ${y + h * 0.22} Q${x - w * 0.72} ${y + h * 0.55} ${x} ${y + h * 0.9} Q${x + w * 0.72} ${y + h * 0.55} ${x + w * 0.5} ${y + h * 0.22} Z`} fill={color} />
      <line x1={x} y1={y + h * 0.9} x2={x} y2={y + h} stroke={color} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

// ── Hero: Roman Marketplace ───────────────────────────────────────────────────

export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <defs>
        <linearGradient id="hi-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A5F8A" />
          <stop offset="55%" stopColor="#7A9EC8" />
          <stop offset="100%" stopColor="#C4A040" />
        </linearGradient>
        <linearGradient id="hi-gnd" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C4A060" />
          <stop offset="100%" stopColor="#8B6014" />
        </linearGradient>
        <linearGradient id="hi-col" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8D898" />
          <stop offset="100%" stopColor="#C4A850" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="600" height="400" fill="url(#hi-sky)" />
      <circle cx="510" cy="52" r="30" fill="#F0C840" opacity="0.88" />
      <circle cx="510" cy="52" r="48" fill="#F0C840" opacity="0.14" />

      {/* Distant hills */}
      <path d="M0 215 Q90 188 200 205 Q320 178 420 198 Q510 175 600 192 L600 270 L0 270 Z" fill="#6B8040" />

      {/* Ground */}
      <rect y="258" width="600" height="142" fill="url(#hi-gnd)" />

      {/* Stone tiles */}
      {[0,1,2,3,4].map(row => [0,1,2,3,4,5,6,7,8].map(col => (
        <rect key={`${row}-${col}`} x={col*68+(row%2)*34} y={260+row*22} width="65" height="19" rx="1" fill="none" stroke="#8B6014" strokeWidth="0.55" opacity="0.22" />
      )))}

      {/* Temple pediment */}
      <polygon points="165,78 360,40 555,78" fill="#E8CC88" />
      <polygon points="175,78 360,44 545,78" fill="#DCC070" />
      <rect x="163" y="78" width="376" height="20" fill="#C4A347" />
      <rect x="163" y="94" width="376" height="7" fill="#A88030" />

      {/* Temple columns */}
      {[182,222,262,302,342,382,422,462,502,542].map((cx, i) => (
        <g key={i}>
          <rect x={cx-2} y={99} width={22} height={7} rx="2" fill="#E8CC88" />
          <rect x={cx} y={106} width={18} height={152} rx="3" fill="url(#hi-col)" />
          {[0,1,2,3].map(j => <line key={j} x1={cx+4+j*4} y1={106} x2={cx+4+j*4} y2={258} stroke="#C4A850" strokeWidth="0.8" opacity="0.3" />)}
          <rect x={cx-2} y={256} width={22} height={7} rx="2" fill="#E8CC88" />
        </g>
      ))}
      <rect x="183" y="99" width="375" height="157" fill="#D4B870" opacity="0.3" />

      {/* Left building */}
      <rect x="0" y="132" width="163" height="130" fill="#C4A855" />
      <rect x="0" y="122" width="167" height="14" fill="#A88C3A" />
      {[10,48,86,122].map(wx => (
        <rect key={wx} x={wx} y={142} width="28" height="40" rx="1" fill="#5A4010" opacity="0.6" />
      ))}
      {/* Left awning */}
      <path d="M0 182 L152 170 L152 184 L0 198 Z" fill="#922820" />

      {/* Right building */}
      <rect x="555" y="135" width="45" height="127" fill="#C4A050" />
      {/* Right awning */}
      <path d="M448 172 L600 162 L600 176 L448 186 Z" fill="#1A4870" />

      {/* Crowd */}
      <Person x={52}  y={226} h={44} color="#C47530" skin="#D49060" />
      <Person x={98}  y={222} h={40} color="#4A3080" skin="#C49050" />
      <Person x={150} y={224} h={45} color="#8B3070" skin="#D4905A" />
      <Person x={205} y={221} h={43} color="#8B3520" skin="#C47830" />
      <Person x={262} y={226} h={47} color="#5A4010" skin="#C48040" />
      <Person x={320} y={223} h={43} color="#C42020" skin="#D4906A" />
      <Person x={378} y={221} h={41} color="#2A6A8A" skin="#C48540" />
      <Person x={432} y={225} h={45} color="#6A3070" skin="#C47A40" />
      <Person x={490} y={222} h={42} color="#3A6A20" skin="#C48A40" />
      <Person x={548} y={226} h={43} color="#8B3020" skin="#D48050" />

      {/* Market jugs */}
      <Jug x={138} y={272} h={48} color="#9C6018" />
      <Jug x={174} y={276} h={42} color="#8B5014" />
      <Jug x={398} y={272} h={48} color="#9C6018" />
      <Jug x={434} y={276} h={42} color="#A06820" />

      {/* Baskets */}
      <ellipse cx="340" cy="292" rx="20" ry="12" fill="#8B6014" />
      <ellipse cx="340" cy="280" rx="18" ry="10" fill="#A07824" />
      <ellipse cx="260" cy="295" rx="16" ry="9" fill="#9C7020" />
    </svg>
  );
}

// ── Character: Marcus (Visual) ────────────────────────────────────────────────

export function MarcusIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 190" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <defs>
        <radialGradient id="mc-bg" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#7A5010" />
          <stop offset="100%" stopColor="#3A2508" />
        </radialGradient>
        <linearGradient id="mc-scroll" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0DC98" />
          <stop offset="100%" stopColor="#C8A840" />
        </linearGradient>
      </defs>

      <rect width="300" height="190" fill="url(#mc-bg)" />

      {/* Mosaic border */}
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => (
        <rect key={i} x={i*25} y="0" width="22" height="10" fill={i%2===0?"#C4A030":"#A08020"} opacity="0.7" />
      ))}
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => (
        <rect key={i} x={i*25} y="180" width="22" height="10" fill={i%2===0?"#C4A030":"#A08020"} opacity="0.7" />
      ))}

      {/* Desk */}
      <rect x="38" y="122" width="224" height="17" rx="3" fill="#6B4010" />
      <rect x="38" y="136" width="224" height="5" fill="#4A2A08" />
      <rect x="52" y="140" width="12" height="42" rx="2" fill="#5A3510" />
      <rect x="236" y="140" width="12" height="42" rx="2" fill="#5A3510" />

      {/* Scroll on desk */}
      <rect x="68" y="107" width="164" height="18" rx="3" fill="url(#mc-scroll)" />
      {[0,1,2,3].map(i => <line key={i} x1="82" y1={111+i*4} x2="228" y2={111+i*4} stroke="#8B6014" strokeWidth="1" opacity="0.4" />)}
      <rect x="62" y="104" width="12" height="24" rx="3" fill="#8B6014" />
      <rect x="226" y="104" width="12" height="24" rx="3" fill="#8B6014" />

      {/* Scholar figure */}
      <ellipse cx="148" cy="86" rx="38" ry="40" fill="#C8A050" />
      <path d="M116 76 Q128 112 116 126" stroke="#A08030" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M158 71 Q173 102 168 126" stroke="#A08030" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="148" cy="43" r="22" fill="#C49040" />
      <path d="M126 36 Q148 23 170 36" fill="#5A3A14" />
      <path d="M128 31 Q148 21 168 31" stroke="#6A8020" strokeWidth="3" fill="none" opacity="0.8" />
      <circle cx="141" cy="41" r="3" fill="#3A2010" />
      <circle cx="157" cy="41" r="3" fill="#3A2010" />
      <path d="M166 82 L193 107" stroke="#C49040" strokeWidth="10" strokeLinecap="round" />
      <circle cx="196" cy="109" r="4" fill="#8B6014" />

      {/* Candle */}
      <rect x="238" y="76" width="8" height="36" rx="2" fill="#F0DC88" />
      <ellipse cx="242" cy="74" rx="5" ry="8" fill="#F0A020" opacity="0.9" />
      <ellipse cx="242" cy="69" rx="3" ry="5" fill="#F4C040" />
      <circle cx="242" cy="71" r="15" fill="#F0C040" opacity="0.1" />

      {/* Background columns */}
      <Col x={20} y={10} h={95} w={12} />
      <Col x={260} y={10} h={95} w={12} />
    </svg>
  );
}

// ── Character: Livia (Marketplace) ───────────────────────────────────────────

export function LiviaIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 190" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <defs>
        <linearGradient id="li-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A6A90" />
          <stop offset="100%" stopColor="#2A4060" />
        </linearGradient>
        <linearGradient id="li-gnd" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B89840" />
          <stop offset="100%" stopColor="#7A6010" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="300" height="190" fill="url(#li-sky)" />
      {/* Ground */}
      <rect y="148" width="300" height="42" fill="url(#li-gnd)" />

      {/* Background columns */}
      <Col x={18} y={18} h={130} w={14} />
      <Col x={72} y={18} h={130} w={14} />
      <Col x={208} y={18} h={130} w={14} />
      <Col x={262} y={18} h={130} w={14} />
      <rect x="15" y="18" width="265" height="13" fill="#C4A840" opacity="0.75" />

      {/* Awning */}
      <path d="M88 40 L212 36 L212 54 L88 58 Z" fill="#8B2020" />

      {/* Market stall */}
      <rect x="88" y="110" width="124" height="40" fill="#6B4010" opacity="0.9" />
      <rect x="82" y="107" width="136" height="8" fill="#8B5014" />

      {/* Stall goods */}
      <Jug x={118} y={82} h={30} color="#9C6018" />
      <Jug x={150} y={84} h={28} color="#8B5014" />
      <Jug x={182} y={82} h={30} color="#A06820" />
      <rect x="93" y="96" width="18" height="13" rx="2" fill="#C43020" opacity="0.9" />
      <rect x="189" y="96" width="18" height="13" rx="2" fill="#2050A0" opacity="0.9" />

      {/* Livia figure */}
      <path d="M143 142 Q124 132 117 103 Q130 93 143 102 Q154 93 164 97 Q163 132 148 142 Z" fill="#8B3065" />
      <path d="M130 107 Q143 117 153 107" stroke="#C050A0" strokeWidth="3" fill="none" opacity="0.5" />
      <circle cx="143" cy="80" r="17" fill="#C49040" />
      <ellipse cx="143" cy="69" rx="14" ry="7" fill="#4A2A10" />
      <ellipse cx="143" cy="67" rx="10" ry="5" fill="#5A3A18" />
      <circle cx="151" cy="65" r="3" fill="#C4A030" />
      <circle cx="137" cy="79" r="2.5" fill="#3A2010" />
      <circle cx="150" cy="79" r="2.5" fill="#3A2010" />
      <path d="M141 84 Q143 87 145 84" stroke="#9A6A30" strokeWidth="1.2" fill="none" />
      <path d="M128 97 L107 110" stroke="#C49040" strokeWidth="8" strokeLinecap="round" />
      <path d="M160 94 L179 102" stroke="#C49040" strokeWidth="8" strokeLinecap="round" />
      {/* Scroll in hands */}
      <rect x="94" y="106" width="30" height="10" rx="3" fill="#E8DC90" />
      <rect x="90" y="104" width="8" height="14" rx="2" fill="#8B6014" />
      <rect x="119" y="104" width="8" height="14" rx="2" fill="#8B6014" />

      {/* Background figure */}
      <Person x={248} y={100} h={48} color="#C47020" skin="#D4904A" />

      {/* Mosaic bottom border */}
      {[0,1,2,3,4,5,6,7,8,9].map(i => (
        <rect key={i} x={i*30} y="180" width="28" height="10" fill={i%2===0?"#C4A030":"#A08020"} opacity="0.6" />
      ))}
    </svg>
  );
}

// ── Character: Remus (Chariot) ────────────────────────────────────────────────

export function RemusIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 190" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <defs>
        <linearGradient id="re-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A4A70" />
          <stop offset="100%" stopColor="#6A3010" />
        </linearGradient>
        <radialGradient id="re-dust" cx="45%" cy="85%">
          <stop offset="0%" stopColor="#C49040" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#C49040" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="300" height="190" fill="url(#re-sky)" />

      {/* Sun */}
      <circle cx="245" cy="72" r="26" fill="#F0A020" opacity="0.72" />
      <circle cx="245" cy="72" r="42" fill="#F0A020" opacity="0.12" />

      {/* Colosseum silhouette */}
      {[-3,-2,-1,0,1,2,3].map((i, idx) => (
        <path key={idx} d={`M${150+i*16-7} 110 L${150+i*16-7} 75 Q${150+i*16} 64 ${150+i*16+7} 75 L${150+i*16+7} 110 Z`} fill="#6B3A08" opacity="0.55" />
      ))}
      <path d="M37 108 Q150 52 263 108" fill="#5A3008" opacity="0.5" />
      <ellipse cx="150" cy="80" rx="113" ry="60" fill="none" stroke="#8B5010" strokeWidth="2.5" opacity="0.4" />

      {/* Ground */}
      <rect y="148" width="300" height="42" fill="#8B6020" />
      <ellipse cx="140" cy="148" rx="140" ry="14" fill="#6B4A10" opacity="0.55" />
      <ellipse cx="125" cy="150" rx="82" ry="11" fill="url(#re-dust)" />

      {/* Chariot wheel */}
      <circle cx="88" cy="150" r="22" fill="none" stroke="#6B4010" strokeWidth="5" />
      <circle cx="88" cy="150" r="8" fill="#8B5514" />
      {[0,45,90,135].map((a) => {
        const rad = (a * Math.PI) / 180;
        return <line key={a} x1={88+8*Math.cos(rad)} y1={150+8*Math.sin(rad)} x2={88+22*Math.cos(rad)} y2={150+22*Math.sin(rad)} stroke="#6B4010" strokeWidth="4" />;
      })}
      <circle cx="174" cy="154" r="18" fill="none" stroke="#6B4010" strokeWidth="5" />
      <circle cx="174" cy="154" r="7" fill="#8B5514" />
      {[0,45,90,135].map((a) => {
        const rad = (a * Math.PI) / 180;
        return <line key={a} x1={174+7*Math.cos(rad)} y1={154+7*Math.sin(rad)} x2={174+18*Math.cos(rad)} y2={154+18*Math.sin(rad)} stroke="#6B4010" strokeWidth="3.5" />;
      })}

      {/* Chariot body */}
      <path d="M90 150 L90 117 Q107 110 130 114 L130 150 Z" fill="#8B3510" />
      <path d="M130 114 L174 128 L174 154 L130 150 Z" fill="#6B2808" opacity="0.7" />
      <path d="M92 133 Q110 128 128 133" stroke="#C4A020" strokeWidth="2" fill="none" />

      {/* Horse */}
      <ellipse cx="54" cy="137" rx="34" ry="17" fill="#5A3808" />
      <path d="M32 120 Q37 130 52 132" stroke="#5A3808" strokeWidth="12" strokeLinecap="round" fill="none" />
      <ellipse cx="24" cy="116" rx="13" ry="9" fill="#6B4510" transform="rotate(-18 24 116)" />
      {[44,57,69,81].map((lx,i) => (
        <line key={i} x1={lx} y1="152" x2={lx+(i<2?-6:4)} y2="172" stroke="#4A2A08" strokeWidth="6" strokeLinecap="round" />
      ))}
      <path d="M26 109 Q30 116 37 120" stroke="#3A2008" strokeWidth="5" fill="none" strokeLinecap="round" />

      {/* Remus charioteer */}
      <path d="M104 112 Q114 117 109 136 Q117 140 129 139 L127 113 Z" fill="#C43020" />
      <circle cx="115" cy="100" r="14" fill="#C49040" />
      <path d="M100 97 Q115 84 130 97 L127 107 Q115 112 103 107 Z" fill="#C4A020" />
      <path d="M115 84 Q117 73 115 66 Q113 73 115 84" fill="#C43020" />
      <circle cx="110" cy="99" r="2" fill="#3A2010" />
      <circle cx="120" cy="99" r="2" fill="#3A2010" />
      <path d="M104 110 Q80 120 55 130" stroke="#8B6014" strokeWidth="2.5" fill="none" />
      <path d="M107 112 Q82 124 55 138" stroke="#8B6014" strokeWidth="2.5" fill="none" />
    </svg>
  );
}

// ── Colosseum Panorama ────────────────────────────────────────────────────────

export function ColosseumPanorama({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <defs>
        <linearGradient id="pan-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A5A80" />
          <stop offset="65%" stopColor="#7A9EC0" />
          <stop offset="100%" stopColor="#C4A040" />
        </linearGradient>
      </defs>

      <rect width="1200" height="220" fill="url(#pan-sky)" />
      <rect y="168" width="1200" height="52" fill="#6B5010" />
      <path d="M0 168 Q240 152 480 164 Q720 152 960 164 Q1080 156 1200 161 L1200 175 L0 175 Z" fill="#4A6020" />

      {/* Left building */}
      <rect x="50" y="108" width="135" height="60" fill="#B89850" opacity="0.8" />
      <polygon points="38,108 118,86 205,108" fill="#C4A860" opacity="0.7" />

      {/* Colosseum */}
      <path d="M195 168 Q192 62 400 44 Q608 62 605 168 Z" fill="none" stroke="#A08040" strokeWidth="2.5" opacity="0.4" />
      <path d="M206 168 L260 72 L540 72 L594 168 Z" fill="#C4A060" opacity="0.85" />
      <path d="M260 72 Q400 44 540 72" fill="#D4B070" />

      {/* Colosseum arches tier 1 */}
      {[270,308,346,384,422,460,498,536].map((x, i) => (
        <g key={i}>
          <rect x={x} y={126} width={30} height={42} fill="none" stroke="#8B6820" strokeWidth="1.5" />
          <path d={`M${x} 126 Q${x+15} 110 ${x+30} 126`} fill="none" stroke="#8B6820" strokeWidth="1.5" />
          <path d={`M${x+2} 168 L${x+2} 127 Q${x+15} 113 ${x+28} 127 L${x+28} 168 Z`} fill="#4A3008" opacity="0.48" />
        </g>
      ))}

      {/* Tier 2 */}
      {[280,315,350,385,420,455,490,525].map((x, i) => (
        <g key={i}>
          <rect x={x} y={90} width={24} height={33} fill="none" stroke="#8B6820" strokeWidth="1" />
          <path d={`M${x} 90 Q${x+12} 78 ${x+24} 90`} fill="none" stroke="#8B6820" strokeWidth="1" />
          <path d={`M${x+2} 123 L${x+2} 91 Q${x+12} 80 ${x+22} 91 L${x+22} 123 Z`} fill="#4A3008" opacity="0.38" />
        </g>
      ))}

      {/* Tier 3 */}
      {[292,322,352,382,412,442,472,502,532].map((x, i) => (
        <g key={i}>
          <rect x={x} y={64} width={20} height={23} fill="none" stroke="#8B6820" strokeWidth="0.8" />
          <path d={`M${x} 64 Q${x+10} 55 ${x+20} 64`} fill="none" stroke="#8B6820" strokeWidth="0.8" />
        </g>
      ))}

      {/* Forum columns right */}
      {[730,778,826,874,922].map((x, i) => (
        <Col key={i} x={x} y={58} h={110} w={18} />
      ))}
      <rect x="726" y="58" width="225" height="14" fill="#C4A030" opacity="0.8" />

      {/* Right building */}
      <rect x="962" y="98" width="200" height="70" fill="#B89850" opacity="0.7" />
      <rect x="1055" y="78" width="82" height="90" fill="#C4A855" opacity="0.6" />

      {/* Trees */}
      {[138,184,648,692,1010,1065,1115].map((x, i) => (
        <g key={i}>
          <rect x={x-4} y={132} width="8" height="36" fill="#4A3010" />
          <ellipse cx={x} cy={128} rx="17" ry="21" fill="#2A6010" />
          <ellipse cx={x} cy={122} rx="12" ry="17" fill="#3A7020" />
        </g>
      ))}

      {/* Small figures */}
      {[155,228,632,690,1082,1135].map((x, i) => (
        <Person key={i} x={x} y={154} h={28} color={["#C47020","#3A5A8A","#8B3020","#C47020","#2A5A3A","#8B3560"][i]} />
      ))}
    </svg>
  );
}

// ── Activity Tile Icons ────────────────────────────────────────────────────────

export function TempleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <polygon points="8,46 50,14 92,46" fill="#C4A030" />
      <rect x="8" y="46" width="84" height="9" fill="#A88020" />
      {[16,30,44,58,72,86].map((x,i) => (
        <rect key={i} x={x} y="55" width="10" height="38" rx="2" fill="#D4B870" />
      ))}
      <rect x="6" y="91" width="88" height="7" rx="2" fill="#A88020" />
    </svg>
  );
}

export function SwordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <line x1="50" y1="8" x2="50" y2="75" stroke="#C8C8D8" strokeWidth="7" strokeLinecap="round" />
      <path d="M50 8 L57 26 L43 26 Z" fill="#E8E8F0" />
      <rect x="25" y="68" width="50" height="9" rx="4" fill="#C4A020" />
      <rect x="46" y="74" width="8" height="22" rx="4" fill="#8B6014" />
    </svg>
  );
}

export function UrnIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <rect x="41" y="10" width="18" height="12" rx="4" fill="#8B5010" />
      <path d="M32 22 Q30 40 22 72 Q34 88 50 88 Q66 88 78 72 Q70 40 68 22 Z" fill="#C4781A" />
      <ellipse cx="50" cy="22" rx="18" ry="7" fill="#A06014" />
      <path d="M22 44 Q10 44 10 56 Q10 68 22 68" fill="none" stroke="#A06014" strokeWidth="6" strokeLinecap="round" />
      <path d="M78 44 Q90 44 90 56 Q90 68 78 68" fill="none" stroke="#A06014" strokeWidth="6" strokeLinecap="round" />
      <path d="M30 50 Q50 44 70 50" stroke="#F0A020" strokeWidth="2" fill="none" />
      <path d="M28 62 Q50 56 72 62" stroke="#F0A020" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function LaurelIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      {[0,1,2,3,4,5].map(i => (
        <ellipse key={i} cx={40-i*5.5} cy={52-i*7+(i%2)*3.5} rx="11" ry="6"
          transform={`rotate(${-28+i*5} ${40-i*5.5} ${52-i*7+(i%2)*3.5})`} fill="#4A7A20" />
      ))}
      {[0,1,2,3,4,5].map(i => (
        <ellipse key={i} cx={60+i*5.5} cy={52-i*7+(i%2)*3.5} rx="11" ry="6"
          transform={`rotate(${28-i*5} ${60+i*5.5} ${52-i*7+(i%2)*3.5})`} fill="#4A7A20" />
      ))}
      <path d="M50 92 Q38 78 18 38" stroke="#3A5A10" strokeWidth="3" fill="none" />
      <path d="M50 92 Q62 78 82 38" stroke="#3A5A10" strokeWidth="3" fill="none" />
      <path d="M36 86 Q50 96 64 86" stroke="#C4A020" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="54" r="8" fill="#C4A020" />
      <path d="M50 44 L52 51 L60 51 L54 56 L56 64 L50 59 L44 64 L46 56 L40 51 L48 51 Z" fill="#F0C020" />
    </svg>
  );
}
