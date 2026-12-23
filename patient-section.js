// This section uses a fixed coronal-up reference direction to compare upper and lower sites.
// PD is measured from the gingival margin and AL from the CEJ.
export function levels(pd, al) {
  const scale = Math.min(19, 210 / Math.max(1, al), 93 / Math.max(1, pd - al));
  const cej = 142;
  return {
    scale,
    cej,
    base: cej + al * scale,
    margin: cej + (al - pd) * scale,
  };
}
export function section(a) {
  const { pd, al, bop } = a;
  const measured = pd != null && al != null;
  const { scale, cej, base: b, margin: m } = levels(pd ?? 0, al ?? 0);
  const lip = m + 7;
  const pocket = b - m;
  const rule = (x, y1, y2, color) =>
    `<path d="M${x} ${y1}V${y2} M${x - 5} ${y1}h10 M${x - 5} ${y2}h10" stroke="${color}" stroke-width="2" fill="none"/>`;
  const sulcus = `M210 ${m} Q216 ${m + pocket * 0.3} 209 ${b} C220 ${b} 237 ${m + pocket * 0.6} 241 ${m}Z`;
  const gum = `M209 388 L209 ${b} C229 ${b} 232 ${lip + Math.max(0, pocket * 0.5)} 238 ${lip} Q241 ${m - 6} 257 ${m + 2} C278 ${m + 12} 284 ${m + 53} 331 ${m + 63} Q364 ${m + 69} 430 ${m + 68} L430 388Z`;
  const ruler = Array.from(
    { length: Math.ceil(b / scale) },
    (_, k) =>
      `<rect x="216" y="${b - (k + 1) * scale}" width="8" height="${(k + 1) % 5 === 0 ? 5 : 1.8}" fill="#233a48"/>`,
  ).join("");
  return `<svg class="sectionView" viewBox="0 0 424 380" role="img" aria-label="${measured ? "PD " + pd + "，AL " + al + " 毫米" : "未測量"}，局部牙周剖面示意">
 <defs>
 <linearGradient id="bg" x2=".6" y2="1"><stop stop-color="#0c2534"/><stop offset="1" stop-color="#345464"/></linearGradient>
 <linearGradient id="dentine"><stop stop-color="#c18855"/><stop offset=".46" stop-color="#ffe6ac"/><stop offset=".82" stop-color="#f6d593"/><stop offset=".98" stop-color="#cca466"/><stop offset="1" stop-color="#ffe9bd"/></linearGradient>
 <linearGradient id="ivory" x1="0" y1="0" x2=".8" y2=".9"><stop stop-color="#fff9e6"/><stop offset=".32" stop-color="#e3dfca"/><stop offset=".59" stop-color="#fffef8"/><stop offset=".94" stop-color="#e7d5ac"/><stop offset="1" stop-color="#b49365"/></linearGradient>
 <linearGradient id="pulp"><stop stop-color="#7a342b"/><stop offset=".31" stop-color="#dd6961"/><stop offset=".63" stop-color="#f39b83"/><stop offset="1" stop-color="#98483a"/></linearGradient>
 <linearGradient id="gingiva" x1="0" y1="0" x2="0.6" y2="1"><stop stop-color="#ffb7b2"/><stop offset=".16" stop-color="#e88489"/><stop offset=".56" stop-color="#c25e6a"/><stop offset="1" stop-color="#933d51"/></linearGradient>
 <linearGradient id="deep"><stop stop-color="#5c1624"/><stop offset=".53" stop-color="#b62f44"/><stop offset="1" stop-color="#ef7772"/></linearGradient>
 <linearGradient id="steel"><stop stop-color="#667a86"/><stop offset=".32" stop-color="white"/><stop offset=".57" stop-color="#aebec5"/><stop offset="1" stop-color="#3c515e"/></linearGradient>
 <radialGradient id="blood" cx=".33" cy=".24" r=".79"><stop stop-color="#ff8984"/><stop offset=".32" stop-color="#eb192f"/><stop offset="1" stop-color="#810e22"/></radialGradient>
 <filter id="pore"><feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
 <clipPath id="gumCut"><path d="${gum}"/></clipPath>
 </defs>
 <path fill="url(#bg)" d="M0 0H424V380H0Z"/>
 <path fill="url(#dentine)" d="M0 54Q40 64 98 38C175 -3 204 52 210 142 L210 384H0Z"/>
 <path fill="#b8814e" opacity=".23" d="M0 51C105 36 163 -5 190 151 Q151 121 150 384H0Z"/>
 <path fill="url(#pulp)" stroke="#d49963" stroke-width="5" d="M-4 147 Q63 139 110 87 C127 74 93 181 91 218 Q90 328 63 384H4 Q36 297 31 235Q35 206 -4 206Z"/>
 <path fill="none" stroke="#942732" stroke-width="4" opacity=".6" d="M26 390Q64 286 48 226T96 128M52 284Q65 264 71 206"/>
 <path fill="url(#ivory)" stroke="#fff2cf" stroke-width="1.2" d="M-5 46C65 75 102 3 161 22C204 36 212 99 210 142Q182 122 166 75C130 39 76 99 -5 86Z"/>
 <path d="M8 53C70 71 119 2 168 31 Q199 46 201 89" stroke="white" stroke-opacity=".56" stroke-width="4" fill="none"/>
 <path d="M207 142V380" stroke="#fff2ca" stroke-width="6" opacity=".66"/>
 <path d="${gum}" fill="url(#gingiva)"/>
 <g clip-path="url(#gumCut)">
 <path d="M207 391 L207 ${b} Q240 ${b} 247 ${m + 10} C260 ${m + 50} 282 ${m + 74} 320 ${m + 81} Q284 ${m + 88} 266 ${m + 127} L236 398" fill="#ffb8a9" opacity=".37"/>
 ${Array.from({ length: 24 }, (_, i) => `<path d="M215 ${b + 6 + i * 8} Q${252 + (i % 4) * 8} ${b + 28 + i * 8} 345 ${b - 35 + i * 12}" stroke="#ffd9c3" stroke-width="1.3" opacity=".19" fill="none"/>`).join("")}
 <path d="${gum}" stroke="#ffcdc2" stroke-width="12" opacity=".5" fill="none"/>
 <path d="${gum}" stroke="#ffe7d4" stroke-width="3" opacity=".65" fill="none"/>
 </g>
 <rect width="424" height="380" filter="url(#pore)" opacity=".11"/>
 ${
   measured
     ? `<path d="${sulcus}" fill="url(#deep)"/>
 <g id="probeMove" data-distance="${pocket + 27}"><rect x="216" y="-5" width="8" height="${b + 5}" rx="4" fill="url(#steel)"/>${ruler}</g>
 <path d="M117 142H210" stroke="#6c4c2b" stroke-dasharray="4 3" stroke-width="1.5"/>
 <rect x="20" y="128" width="98" height="27" rx="6" fill="#493824" opacity=".88"/><text x="69" y="146" text-anchor="middle" fill="white" font-size="13">CEJ 釉牙骨質界</text>
 <path d="M187 142V${b} M182 ${b}H219" stroke="#7a4b19" stroke-width="1.5" fill="none"/>
 <path d="M242 ${m}H398M212 ${b}H398" stroke="white" opacity=".73" stroke-dasharray="4 3"/>
 ${rule(187, 142, b, "#805725")}${rule(383, m, b, "#fffaf6")}
 <g font-size="15" font-weight="600" text-anchor="middle">
 <rect x="112" y="${Math.max(164, (b + cej) / 2 - 14)}" width="69" height="28" rx="7" fill="#644321"/><text x="146" y="${Math.max(183, (b + cej) / 2 + 5)}" fill="#fff2d8">AL ${al}</text>
 <rect x="303" y="${Math.min(336, (b + m) / 2 - 14)}" width="69" height="28" rx="7" fill="#092e3b"/><text x="337" y="${Math.min(355, (b + m) / 2 + 5)}" fill="#89ffec">PD ${pd}</text></g>
 <text x="303" y="${m - 9}" font-size="13" fill="white">牙齦緣</text>
 ${bop ? `<g transform="translate(239 ${m - 5})"><path d="M-6 4Q-12 -2 -5 -12L1 -21Q3 -15 9 -8C16 6 0 11 -6 4" fill="url(#blood)"/><ellipse cx="-3" cy="-6" rx="2" ry="4" fill="white" opacity=".71"/></g>` : ""}`
     : '<rect width="424" height="380" fill="#081b29" opacity=".57"/><text x="212" y="190" fill="white" text-anchor="middle" font-size="18">此位點尚未量測</text>'
 }
 </svg>`;
}
