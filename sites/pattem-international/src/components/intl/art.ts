// Illustrations from the approved design. Static markup, rendered with dangerouslySetInnerHTML.
// Do not put CMS content in here.

export const art: Record<string, string> = {
  map: `<svg viewBox="-10 0 410 250" role="img" aria-label="Map of India with four sourcing regions marked: Punjab, Guntur, Lakadong and Idukki">
<g transform="translate(30 4) scale(1.12)">
<path d="M92 4l16 4 8 12-4 10 8 6 14-2 8 10 14 2 10 10 10 4 10 6-6 6-12 0-8 8-10-4-8 6-10 2 2 10 6 6-6 12-8 8-4 14-6 18-8 18-8 18-6 10-6-14-6-16-8-20-6-18-10-10-10-2-8-10-10-10-6-10 8-8 14-4 4-10-6-10 8-10 12-6 8-12 8-14 8-12z" fill="#DDE3F0" stroke="#B9C2D8" stroke-width="2" stroke-linejoin="round"/>
</g>
<g class="pins">
<g transform="translate(108 58)"><circle class="ring" r="9"/><circle r="5.5" class="dot"/><text x="14" y="-10">Basmati · Punjab</text></g>
<g transform="translate(160 160)"><circle class="ring" r="9"/><circle r="5.5" class="dot"/><text x="14" y="4">Chillies · Guntur</text></g>
<g transform="translate(224 84)"><circle class="ring" r="9"/><circle r="5.5" class="dot"/><text x="14" y="4">Turmeric · Lakadong</text></g>
<g transform="translate(135 224)"><circle class="ring" r="9"/><circle r="5.5" class="dot"/><text x="14" y="4">Cardamom · Idukki</text></g>
</g></svg>`,
  lab: `<svg viewBox="0 0 260 190" role="img" aria-label="A test tube beside a lab report with a tick">
<rect x="96" y="14" width="140" height="176" rx="12" fill="#fff" stroke="#C9D0E0" stroke-width="2"/>
<rect x="114" y="36" width="64" height="8" rx="4" fill="#C9D0E0"/><rect x="114" y="56" width="104" height="6" rx="3" fill="#E1E6F1"/><rect x="114" y="72" width="88" height="6" rx="3" fill="#E1E6F1"/><rect x="114" y="88" width="98" height="6" rx="3" fill="#E1E6F1"/>
<circle cx="190" cy="142" r="26" class="fillA"/><path d="M178 142l9 9 17-19" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="rotate(-14 50 110)"><rect x="30" y="20" width="40" height="170" rx="20" fill="#F4F6FB" stroke="#0B1733" stroke-width="3"/><path d="M33 120h34v50a17 17 0 0 1-34 0z" class="fillA soft"/><rect x="26" y="16" width="48" height="10" rx="5" fill="#0B1733"/></g>
</svg>`,
  compliance: `<svg viewBox="0 0 260 190" role="img" aria-label="A stack of certificates with a stamp">
<g stroke="#C9D0E0" stroke-width="2"><rect x="40" y="52" width="130" height="150" rx="10" fill="#EAEEF7" transform="rotate(-8 105 127)"/><rect x="58" y="34" width="130" height="150" rx="10" fill="#F5F7FC" transform="rotate(-2 123 109)"/><rect x="80" y="18" width="130" height="150" rx="10" fill="#fff"/></g>
<rect x="100" y="40" width="70" height="8" rx="4" fill="#0B1733"/><rect x="100" y="62" width="92" height="6" rx="3" fill="#E1E6F1"/><rect x="100" y="78" width="80" height="6" rx="3" fill="#E1E6F1"/><rect x="100" y="94" width="88" height="6" rx="3" fill="#E1E6F1"/>
<g transform="rotate(-12 178 134)"><circle cx="178" cy="134" r="36" fill="none" class="strokeA" stroke-width="4"/><circle cx="178" cy="134" r="28" fill="none" class="strokeA" stroke-width="1.5" stroke-dasharray="3 4"/><path d="M164 134l10 10 18-21" fill="none" class="strokeA" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`,
  packs: `<svg viewBox="0 0 470 220" role="img" aria-label="Three branded retail packs, rice, atta and a spice tin, beside a plain bulk sack">
<ellipse cx="235" cy="210" rx="228" ry="8" fill="#0B1733" opacity=".06"/>
<g transform="translate(10 70)"><path d="M6 0h68l4 8v118a8 8 0 0 1-8 8H10a8 8 0 0 1-8-8V8z" fill="#F4F6FB" stroke="#0B1733" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 0h68l4 8H2z" fill="#0B1733" opacity=".14"/><rect x="12" y="38" width="56" height="52" rx="6" fill="#fff"/><text x="40" y="69" text-anchor="middle" class="pk">RICE</text><rect x="22" y="76" width="36" height="4" rx="2" class="fillA"/></g><g transform="translate(104 70)"><path d="M6 0h68l4 8v118a8 8 0 0 1-8 8H10a8 8 0 0 1-8-8V8z" fill="#E4E9F5" stroke="#0B1733" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 0h68l4 8H2z" fill="#0B1733" opacity=".14"/><rect x="12" y="38" width="56" height="52" rx="6" fill="#fff"/><text x="40" y="69" text-anchor="middle" class="pk">ATTA</text><rect x="22" y="76" width="36" height="4" rx="2" class="fillA"/></g>
<g transform="translate(198 90)"><rect x="2" y="12" width="80" height="104" rx="8" fill="#F4F6FB" stroke="#0B1733" stroke-width="2.5"/><rect x="0" y="0" width="84" height="18" rx="6" fill="#0B1733"/><rect x="10" y="40" width="64" height="48" rx="6" fill="#fff"/><text x="42" y="69" text-anchor="middle" class="pk">SPICE</text><rect x="20" y="76" width="44" height="4" rx="2" class="fillA"/></g>
<g transform="translate(332 40)"><path d="M18 14h92l12 22 4 120a10 10 0 0 1-10 10H12a10 10 0 0 1-10-10L6 36z" fill="#DCCFB8" stroke="#0B1733" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 14h92l12 22H6z" fill="#0B1733" opacity=".14"/><path d="M26 36c0 10 76 10 76 0" fill="none" stroke="#0B1733" stroke-width="2.5" stroke-dasharray="5 5"/><text x="64" y="100" text-anchor="middle" class="pk" style="font-size:12px">BULK</text><text x="64" y="118" text-anchor="middle" class="pk" style="font-size:12px">50 KG</text></g>
</svg>`,
  docs: `<svg viewBox="0 0 400 190" role="img" aria-label="A dark laptop screen listing export documents">
<rect x="0" y="0" width="400" height="190" rx="16" fill="#0E1426" stroke="#1B2440" stroke-width="3"/><rect x="150" y="0" width="100" height="8" rx="4" fill="#1B2440"/>
<g fill="#7C86A2" font-size="8" font-family="IBM Plex Sans,sans-serif"><text x="22" y="40">Document</text><text x="130" y="40">Type</text><text x="230" y="40">Shared by</text><text x="320" y="40">Status</text></g>
<g font-size="9" font-family="IBM Plex Sans,sans-serif" fill="#D6DCEC">
<g transform="translate(0 56)"><text x="22" y="0">Commercial invoice</text><text x="130" y="0" fill="#7C86A2">PDF</text><text x="230" y="0" fill="#7C86A2">Export desk</text><circle cx="326" cy="-3" r="4" class="fillA"/></g>
<g transform="translate(0 84)"><text x="22" y="0">Packing list</text><text x="130" y="0" fill="#7C86A2">PDF</text><text x="230" y="0" fill="#7C86A2">Export desk</text><circle cx="326" cy="-3" r="4" class="fillA"/></g>
<g transform="translate(0 112)"><text x="22" y="0">Phytosanitary certificate</text><text x="130" y="0" fill="#7C86A2">Scan</text><text x="230" y="0" fill="#7C86A2">Lab team</text><circle cx="326" cy="-3" r="4" class="fillA"/></g>
<g transform="translate(0 140)"><text x="22" y="0">Certificate of origin</text><text x="130" y="0" fill="#7C86A2">PDF</text><text x="230" y="0" fill="#7C86A2">Export desk</text><circle cx="326" cy="-3" r="4" fill="#4B5675"/></g>
<g transform="translate(0 168)"><text x="22" y="0">Bill of lading</text><text x="130" y="0" fill="#7C86A2">PDF</text><text x="230" y="0" fill="#7C86A2">Freight team</text><circle cx="326" cy="-3" r="4" fill="#4B5675"/></g></g>
<g stroke="#1B2440"><path d="M12 47h376M12 75h376M12 103h376M12 131h376M12 159h376"/></g>
</svg>`,
  ship: `<svg viewBox="0 0 480 240" role="img" aria-label="A container ship carrying grey containers and one highlighted container">
<g stroke="#C9D0E0" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M30 214h120M180 226h150M350 212h110M60 232h70"/></g>
<path d="M18 150h430l-36 58H68z" fill="#0B1733"/><path d="M18 150h430l-6 10H24z" fill="#2A3350"/>
<g stroke="#0B1733" stroke-width="2" stroke-linejoin="round">
<rect x="46" y="112" width="52" height="38" fill="#B9C0D0"/><rect x="98" y="112" width="52" height="38" fill="#8E97AD"/><rect x="150" y="112" width="52" height="38" class="fillA"/><rect x="202" y="112" width="52" height="38" fill="#D5DAE5"/>
<rect x="72" y="74" width="52" height="38" fill="#D5DAE5"/><rect x="124" y="74" width="52" height="38" fill="#B9C0D0"/><rect x="176" y="74" width="52" height="38" fill="#8E97AD"/>
<rect x="98" y="36" width="52" height="38" fill="#8E97AD"/><rect x="150" y="36" width="52" height="38" fill="#D5DAE5"/>
</g>
<g stroke="#0B1733" stroke-width="1.2" opacity=".35"><path d="M60 112v38M74 112v38M112 112v38M126 112v38M216 112v38M230 112v38M86 74v38M100 74v38M138 74v38M152 74v38M190 74v38M204 74v38M112 36v38M126 36v38M164 36v38M178 36v38"/></g>
<g stroke="#0B1733" stroke-width="2" stroke-linejoin="round"><rect x="318" y="92" width="86" height="58" fill="#F4F6FB"/><rect x="332" y="56" width="58" height="36" fill="#fff"/><rect x="326" y="44" width="70" height="12" fill="#0B1733"/></g>
<g fill="#0B1733" opacity=".5"><rect x="330" y="104" width="12" height="10"/><rect x="350" y="104" width="12" height="10"/><rect x="370" y="104" width="12" height="10"/><rect x="342" y="66" width="12" height="10"/><rect x="364" y="66" width="12" height="10"/></g>
<path d="M432 150v-34M432 116h18" stroke="#0B1733" stroke-width="3" fill="none"/>
</svg>`,
}

export const tradeDiagram = `<svg class="sup-diagram" viewBox="0 0 1200 250">
        <text class="lab" x="0" y="22">GOODS</text>
        <text class="lab" x="0" y="232">INFORMATION</text>
        <path class="track" d="M140 92 H420 C480 92 490 40 550 40 H760 C820 40 830 92 890 92 H1060"/>
        <path class="track" d="M140 92 H420 C480 92 490 144 550 144 H760 C820 144 830 92 890 92 H1060"/>
        <path class="flow" id="f-sea" d="M140 92 H420 C480 92 490 40 550 40 H760 C820 40 830 92 890 92 H1060"/>
        <path class="flow" id="f-air" d="M140 92 H420 C480 92 490 144 550 144 H760 C820 144 830 92 890 92 H1060"/>
        <g class="pills">
          <rect class="pill" x="220" y="74" width="120" height="36" rx="18"/><text class="pt" x="280" y="98" text-anchor="middle">Land</text>
          <rect class="pill" x="595" y="22" width="120" height="36" rx="18"/><text class="pt" x="655" y="46" text-anchor="middle">Sea</text>
          <rect class="pill" x="595" y="126" width="120" height="36" rx="18"/><text class="pt" x="655" y="150" text-anchor="middle">Air</text>
          <text class="lab" x="655" y="97" text-anchor="middle">OR</text>
        </g>
        <g class="gnodes"><circle class="node" cx="140" cy="92" r="12"/><circle class="core" cx="140" cy="92" r="4.5"/><circle class="node" cx="1060" cy="92" r="12"/><circle class="core" cx="1060" cy="92" r="4.5"/></g>
        <text class="lab" x="140" y="128" text-anchor="middle">ORIGIN</text>
        <text class="lab" x="1060" y="128" text-anchor="middle">DESTINATION</text>
        <path class="info" id="info-line" d="M150 226 H1200"/>
        <g class="ties">
          <line class="tie" x1="150" y1="216" x2="150" y2="170"/><line class="tie" x1="462" y1="216" x2="462" y2="170"/><line class="tie" x1="774" y1="216" x2="774" y2="170"/><line class="tie" x1="1086" y1="216" x2="1086" y2="170"/>
        </g>
        <g class="inodes"><circle class="inode" cx="150" cy="226" r="8"/><circle class="inode" cx="462" cy="226" r="8"/><circle class="inode" cx="774" cy="226" r="8"/><circle class="inode" cx="1086" cy="226" r="8"/></g>
        <circle class="pulse" id="pulse" cx="140" cy="92" r="5" opacity="0"/>
      </svg>`
