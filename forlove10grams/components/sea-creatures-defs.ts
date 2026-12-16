// SVG symbols for the background sea creatures (c-<key>), drawn facing right.
// Source of truth for the artwork: docs/samples/diving-creatures-v4.html. Static, trusted markup.
export const SEA_DEFS_HTML = `<defs>
    <linearGradient id="o-shell" x2="0" y2="1"><stop stop-color="#77bf84"/><stop offset="1" stop-color="#40966d"/></linearGradient>
    <linearGradient id="o-skin" x2="0" y2="1"><stop stop-color="#93deb1"/><stop offset="1" stop-color="#6ac39b"/></linearGradient>
    <linearGradient id="o-cream" x2="0" y2="1"><stop stop-color="#fff8cf"/><stop offset="1" stop-color="#efbf75"/></linearGradient>
    <linearGradient id="o-ice" x2="0" y2="1"><stop stop-color="#fffff6"/><stop offset="1" stop-color="#b9e3e9"/></linearGradient>
    <linearGradient id="o-orange" x2="0" y2="1"><stop stop-color="#ffc13a"/><stop offset="1" stop-color="#ff7715"/></linearGradient>
    <linearGradient id="o-fin" x2="0" y2="1"><stop stop-color="#ffad23"/><stop offset="1" stop-color="#ff5915"/></linearGradient>
    <linearGradient id="o-steel" x2="0" y2="1"><stop stop-color="#b2dbe3"/><stop offset="1" stop-color="#679cba"/></linearGradient>
    <linearGradient id="o-deep" x2="0" y2="1"><stop stop-color="#5487aa"/><stop offset="1" stop-color="#24456a"/></linearGradient>
    <linearGradient id="o-whale" x2="0" y2="1"><stop stop-color="#739db1"/><stop offset="1" stop-color="#496881"/></linearGradient>
    <linearGradient id="o-blue" x2="0" y2="1"><stop stop-color="#83e3ee"/><stop offset="1" stop-color="#389cc9"/></linearGradient>
    <linearGradient id="o-denim" x2="0" y2="1"><stop stop-color="#71c0c9"/><stop offset="1" stop-color="#347b94"/></linearGradient>
    <linearGradient id="o-royal" x2="0" y2="1"><stop stop-color="#42caff"/><stop offset="1" stop-color="#1278ff"/></linearGradient>
    <linearGradient id="o-gold" x2="0" y2="1"><stop stop-color="#fff788"/><stop offset="1" stop-color="#ffd82e"/></linearGradient>
    <linearGradient id="o-bell" x2="0" y2="1"><stop stop-color="#ffdefe"/><stop offset="1" stop-color="#d29bfa"/></linearGradient>
    <linearGradient id="o-silk" x2="0" y2="1"><stop stop-color="#fff7fd"/><stop offset="1" stop-color="#f498e1"/></linearGradient>
    <g id="c-turtle" stroke-linecap="round" stroke-linejoin="round">
      <path fill="#64bb94" d="M38 47Q24 52 15 55Q24 58 38 63Z"/>
      <path fill="url(#o-skin)" d="M108 45L126 45C142 30 159 41 159 55S142 80 126 65H108Z"/>
      <circle cx="145" cy="44.8" r="2.45"/><circle cx="145" cy="65.2" r="2.45"/>
      <path fill="url(#o-skin)" d="M97 36C107 12 90 8 76 3C99 0 126 11 122 31Q121 40 110 46Z
      M97 74C107 98 90 102 76 107C99 110 126 99 122 79Q121 70 110 64Z
      M47 34Q29 18 7 21Q8 35 34 46ZM47 76Q29 92 7 89Q8 75 34 64Z"/>
      <path fill="url(#o-shell)" stroke="#d2e8a4" stroke-width="3" d="M23 55C24 39 53 17 81 17C105 17 119 33 119 55S105 93 81 93C53 93 24 71 23 55Z"/>
      <path fill="none" stroke="#bfe19b" stroke-width="2" d="M57 55L68 40H88L99 55L88 70H68ZM57 55H24M99 55H118M68 40L60 21M88 40L99 21M68 70L60 89M88 70L99 89"/>
    </g>
    <g id="c-clown" stroke-linecap="round" stroke-linejoin="round">
    <path d="M27 32C15 26 8 13 4 23Q0 35 5 48C9 56 16 44 27 40Z" fill="url(#o-fin)" stroke="#172438" stroke-width="2"/>
    <path d="M25 27Q22 8 39 9Q50 -3 65 8L77 21ZM29 44Q28 61 45 59Q58 67 60 49Z" fill="url(#o-fin)" stroke="#172438" stroke-width="2"/>
    <path fill="url(#o-orange)" d="M16 31C35 30 38 8 64 11Q84 12 94 32Q96 35 92 37C85 53 70 59 55 56C36 53 34 41 16 41Z" opacity="1"/>
    <clipPath id="oc-cl"><path d="M16 31C35 30 38 8 64 11Q84 12 94 32Q96 35 92 37C85 53 70 59 55 56C36 53 34 41 16 41Z"/></clipPath><g clip-path="url(#oc-cl)">
    <path fill="none" stroke="#172438" stroke-width="7" d="M26 21Q23 36 26 50" opacity="1"/>
    <path fill="none" stroke="#fff9ec" stroke-width="4" d="M26 21Q23 36 26 50" opacity="1"/>
    <path fill="none" stroke="#172438" stroke-width="12" d="M48 7Q52 22 42 30Q39 33 44 36Q50 41 46 61" opacity="1"/>
    <path fill="none" stroke="#fff9ec" stroke-width="9" d="M48 7Q52 22 42 30Q39 33 44 36Q50 41 46 61" opacity="1"/>
    <path fill="none" stroke="#172438" stroke-width="12" d="M71 6Q57 30 72 60" opacity="1"/>
    <path fill="none" stroke="#fff9ec" stroke-width="9" d="M71 6Q57 30 72 60" opacity="1"/>
    </g>
    <path d="M62 35Q52 32 47 39Q45 47 53 48Q59 47 62 40" fill="url(#o-fin)" stroke="#172438" stroke-width="1.6"/>
    <g fill="#000000" opacity="1"><circle cx="80" cy="28" r="3.2"/></g>
    <path fill="none" stroke="#a83321" stroke-width="1.1" d="M93 36Q89 38 86 35" opacity="1"/>
    </g>
    <g id="c-shark" stroke-linecap="round" stroke-linejoin="round">
    <path fill="url(#o-deep)" d="M133 61L162 85Q173 88 165 79L158 63ZM81 60L65 74L99 66ZM59 49L46 34Q57 34 68 46Z" opacity="1"/>
    <path fill="url(#o-steel)" d="M40 48C27 44 18 15 3 4Q13 29 16 51L9 81Q16 80 32 59C70 60 129 87 196 67Q216 62 221 56Q244 52 229 45Q204 33 153 29C138 27 134 1 112 -1Q118 19 109 31Q77 35 40 48Z" opacity="1"/>
    <path fill="url(#o-ice)" d="M32 56Q80 55 119 58Q152 62 182 57L198 59Q207 55 221 56Q216 62 196 67C129 87 70 60 32 59" opacity="1"/>
    <path fill="url(#o-deep)" d="M157 57Q149 72 101 91Q120 70 126 57Z" opacity="1"/>
    <path fill="none" stroke="#294a67" stroke-width="1.45" d="M160 45q-3 6 0 10" opacity="1"/>
    <path fill="none" stroke="#294a67" stroke-width="1.45" d="M168 44q-3 6 0 12" opacity="1"/>
    <path fill="none" stroke="#294a67" stroke-width="1.45" d="M176 43q-3 6 0 14" opacity="1"/>
    <path fill="none" stroke="#25435b" stroke-width="1.5" d="M219 56Q211 61 200 58" opacity="1"/>
    <g fill="#000000" opacity="1"><circle cx="207" cy="46" r="2.45"/></g>
    </g>
    <g id="c-manta" stroke-linecap="round" stroke-linejoin="round">
      <g transform="translate(115 75) rotate(104) scale(1.1) translate(-96 -56)">
      <path fill="#85a7b5" d="M105 96Q110 127 123 159Q109 138 101 101Z" opacity="1"/>
          <path fill="#a6bfca" d="M94 103C78 88 47 85 37 69C32 61 52 43 72 17C81 5 86 1 98 5C113 10 135 8 145 18C156 29 150 75 139 87Q132 94 118 99Q119 110 110 108L105 110Q100 111 94 103Z" opacity="1"/>
          <path fill="#fffaf0" d="M95 103C79 87 52 84 40 69C36 61 56 44 75 19Q85 6 97 9C116 14 136 11 143 22C152 37 146 73 137 85Q128 94 116 97Q118 108 110 106L105 108Q100 109 95 103Z" opacity="1"/>
          <path fill="none" stroke="#a6bfca" stroke-width="1.2" d="M100 98L101 107M108 93Q108 101 110 106" opacity="1"/>
          <g transform="rotate(-14 89 26)">
          <g fill="#000000" opacity="1"><circle cx="81" cy="24" r="1.9"/></g>
          <g fill="#000000" opacity="1"><circle cx="97" cy="24" r="1.9"/></g>
          <path fill="none" stroke="#354d59" stroke-width="1.6" d="M83 28Q89 34 95 28" opacity="1"/>
          <path fill="none" stroke="#89a2ad" stroke-width="1.35" d="M74.0 39.0q1 -1 2 -1M104.0 39.0q-1 -1 -2 -1" opacity="1"/>
          <path fill="none" stroke="#89a2ad" stroke-width="1.35" d="M75.35 42.8q1 -1 2 -1M102.65 42.8q-1 -1 -2 -1" opacity="1"/>
          <path fill="none" stroke="#89a2ad" stroke-width="1.35" d="M76.7 46.6q1 -1 2 -1M101.3 46.6q-1 -1 -2 -1" opacity="1"/>
          <path fill="none" stroke="#89a2ad" stroke-width="1.35" d="M78.05 50.4q1 -1 2 -1M99.95 50.4q-1 -1 -2 -1" opacity="1"/>
          <path fill="none" stroke="#89a2ad" stroke-width="1.35" d="M79.4 54.2q1 -1 2 -1M98.6 54.2q-1 -1 -2 -1" opacity="1"/>
          </g>
      </g>
    </g>
    <g id="c-whale" stroke-linecap="round" stroke-linejoin="round">
    <path fill="url(#o-deep)" d="M250 98Q278 145 346 151Q360 150 344 142L295 102Z" opacity="1"/>
    <path fill="url(#o-whale)" d="M57 66C38 59 23 26 4 29Q7 56 30 72Q14 79 4 102Q29 101 55 83C112 89 139 134 258 134Q370 137 395 90Q400 84 385 77C347 50 317 48 280 40Q267 34 253 40C193 42 184 64 157 55Q142 49 131 53Q140 61 118 65Q78 72 57 66" opacity="1"/>
    <path fill="url(#o-ice)" d="M66 83C141 94 157 117 248 106Q304 100 337 91Q374 89 395 84Q395 112 345 125Q245 155 145 108Q107 91 66 83" opacity="1"/>
    <path fill="none" stroke="#6794aa" stroke-width="1.6" d="M229 110Q320 109 391 89" opacity="0.83"/>
    <path fill="none" stroke="#6794aa" stroke-width="1.6" d="M243 118Q328 123 379 99" opacity="0.83"/>
    <path fill="none" stroke="#6794aa" stroke-width="1.6" d="M257 126Q336 137 367 109" opacity="0.83"/>
    <path fill="none" stroke="#132e43" stroke-width="2.6" d="M322 95Q333 89 346 91T394 85" opacity="1"/>
    <path fill="url(#o-steel)" d="M262 97C252 127 229 151 203 164Q199 171 191 170Q184 178 176 177Q165 186 157 184Q131 193 128 187Q175 161 205 114Q218 96 234 96Z" opacity="1"/>
    <path fill="url(#o-ice)" d="M254 110Q228 134 211 143L205 142L201 149L194 148Q167 171 128 187Q131 193 157 184Q165 186 176 177Q184 178 191 170Q199 171 203 164Q229 151 254 110" opacity="1"/>
    <g fill="#97bcc6" opacity="1"><circle cx="337" cy="59" r="3"/><circle cx="349" cy="63" r="3.4"/><circle cx="360" cy="68" r="2.4"/><circle cx="370" cy="73" r="3"/><circle cx="382" cy="78" r="2.6"/></g>
    <g fill="#000000" opacity="1"><circle cx="310" cy="89" r="3.4"/></g>
    </g>
    <g id="c-dolphin" stroke-linecap="round" stroke-linejoin="round">
    <path fill="url(#o-deep)" d="M107 52Q122 75 145 77Q133 67 129 52Z" opacity="1"/>
    <path fill="url(#o-blue)" d="M32 65Q13 57 2 63L19 71Q10 76 6 86Q25 84 37 73C78 42 124 77 158 48Q182 45 187 38Q189 34 180 35L160 36Q155 17 114 18C104 18 99 1 74 1Q86 11 83 21C61 27 40 49 32 65" opacity="1"/>
    <path fill="#8dd9eb" d="M30 70Q78 21 136 31C75 37 135 45 158 40L186 38Q154 52 124 54Q80 45 30 70" opacity="1"/>
    <path fill="url(#o-ice)" d="M37 73C78 42 124 77 158 48Q182 45 187 38Q170 43 154 42C125 57 83 36 37 73" opacity="1"/>
    <path fill="none" stroke="#24516f" stroke-width="1.2" d="M186 38Q170 43 156 42Q150 42 148 39" opacity="1"/>
    <path fill="url(#o-deep)" d="M119 49Q110 73 80 80Q94 68 96 55Q101 47 119 49" opacity="1"/>
    <g fill="#000000" opacity="1"><circle cx="139" cy="36" r="2.65"/></g>
    </g>
    <g id="c-whaleshark" stroke-linecap="round" stroke-linejoin="round">
      <path fill="#398099" d="M217 35Q198 8 151 2Q165 13 175 39ZM217 81Q198 108 151 114Q165 103 175 77ZM123 44L87 29Q92 44 102 51ZM123 72L87 87Q92 72 102 65Z"/>
      <path fill="url(#o-denim)" d="M5 24Q22 49 47 56C108 56 151 16 247 21C286 22 296 29 296 58S286 94 247 95C153 100 102 64 47 66Q22 72 10 92Q14 68 27 61Q12 52 5 24Z"/>
      <g fill="#dcf7eb"><circle cx="53" cy="61" r="1.8"/><circle cx="70" cy="61" r="1.8"/><circle cx="87" cy="58" r="1.8"/><circle cx="104" cy="58" r="1.8"/><circle cx="121" cy="58" r="1.8"/><circle cx="138" cy="58" r="2.15"/><circle cx="155" cy="58" r="2.15"/><circle cx="172" cy="58" r="2.15"/><circle cx="189" cy="58" r="2.15"/><circle cx="206" cy="58" r="2.15"/><circle cx="223" cy="58" r="2.15"/><circle cx="240" cy="58" r="2.15"/><circle cx="257" cy="58" r="2.15"/><circle cx="274" cy="58" r="2.15"/><circle cx="102" cy="68" r="1.8"/><circle cx="102" cy="48" r="1.8"/><circle cx="119" cy="68" r="1.8"/><circle cx="119" cy="48" r="1.8"/><circle cx="136" cy="68" r="2.15"/><circle cx="136" cy="48" r="2.15"/><circle cx="153" cy="68" r="2.15"/><circle cx="153" cy="48" r="2.15"/><circle cx="170" cy="68" r="2.15"/><circle cx="170" cy="48" r="2.15"/><circle cx="187" cy="68" r="2.15"/><circle cx="187" cy="48" r="2.15"/><circle cx="204" cy="68" r="2.15"/><circle cx="204" cy="48" r="2.15"/><circle cx="221" cy="68" r="2.15"/><circle cx="221" cy="48" r="2.15"/><circle cx="238" cy="68" r="2.15"/><circle cx="238" cy="48" r="2.15"/><circle cx="255" cy="68" r="2.15"/><circle cx="255" cy="48" r="2.15"/><circle cx="272" cy="68" r="2.15"/><circle cx="272" cy="48" r="2.15"/><circle cx="149" cy="78" r="2.15"/><circle cx="149" cy="38" r="2.15"/><circle cx="165" cy="78" r="2.15"/><circle cx="165" cy="38" r="2.15"/><circle cx="181" cy="78" r="2.15"/><circle cx="181" cy="38" r="2.15"/><circle cx="197" cy="78" r="2.15"/><circle cx="197" cy="38" r="2.15"/><circle cx="213" cy="78" r="2.15"/><circle cx="213" cy="38" r="2.15"/><circle cx="229" cy="78" r="2.15"/><circle cx="229" cy="38" r="2.15"/><circle cx="245" cy="78" r="2.15"/><circle cx="245" cy="38" r="2.15"/><circle cx="261" cy="78" r="2.15"/><circle cx="261" cy="38" r="2.15"/><circle cx="277" cy="78" r="2.15"/><circle cx="277" cy="38" r="2.15"/><circle cx="191" cy="87" r="2.15"/><circle cx="191" cy="29" r="2.15"/><circle cx="207" cy="87" r="2.15"/><circle cx="207" cy="29" r="2.15"/><circle cx="223" cy="87" r="2.15"/><circle cx="223" cy="29" r="2.15"/><circle cx="239" cy="87" r="2.15"/><circle cx="239" cy="29" r="2.15"/><circle cx="255" cy="87" r="2.15"/><circle cx="255" cy="29" r="2.15"/></g>
      <path fill="#286783" d="M100 58Q119 52 157 58Q119 64 100 58"/>
      <circle cx="280" cy="29" r="2.6"/><circle cx="280" cy="87" r="2.6"/>
    </g>
    <g id="c-tropical" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 39C13 35 6 24 2 21Q8 40 2 59Q9 53 22 43Z" fill="url(#o-gold)" stroke="#101b55" stroke-width="1.5"/>
    <path d="M16 35C22 14 33 6 55 10L68 21L70 54C57 72 39 76 26 61L16 46Z" fill="url(#o-royal)" stroke="#101b55" stroke-width="2"/>
    <path fill="url(#o-royal)" d="M14 37C26 35 28 15 51 15Q68 15 81 39L79 42Q80 46 75 47C61 67 39 70 24 52Q19 45 14 45Z" opacity="1"/>
    <path fill="#101b55" d="M14 37C24 36 29 16 51 15Q68 15 78 34C65 22 54 27 54 34C54 42 41 51 29 46L15 45Z" opacity="1"/>
    <path fill="url(#o-royal)" d="M28 37C30 32 42 25 47 29C51 35 40 43 28 37" opacity="1"/>
    <path fill="url(#o-gold)" d="M14 37L28 41L14 45Z" opacity="1"/>
    <path fill="#101b55" d="M56 39Q47 37 37 56Q53 56 56 39" opacity="1"/>
    <path fill="url(#o-gold)" d="M46 44L39 54L50 49Z" opacity="1"/>
    <g fill="#000000" opacity="1"><circle cx="67" cy="33" r="2.9"/></g>
    <path fill="none" stroke="#101b55" stroke-width="1" d="M79 42Q76 43 74 41" opacity="1"/>
    </g>
    <g id="c-jelly" stroke-linecap="round" stroke-linejoin="round">
    <path fill="none" stroke="#ecb1ff" stroke-width="0.75" d="M12.0 49c-17 28 19 28 -2 52" opacity="0.78"/>
    <path fill="none" stroke="#ffdbfc" stroke-width="1.31" d="M27.2 49c-17 28 19 28 -2 86" opacity="0.78"/>
    <path fill="none" stroke="#a899ff" stroke-width="1.03" d="M42.4 49c-17 28 19 28 -2 83" opacity="0.78"/>
    <path fill="none" stroke="#ecb1ff" stroke-width="0.75" d="M57.6 49c-17 28 19 28 -2 80" opacity="0.78"/>
    <path fill="none" stroke="#ffdbfc" stroke-width="1.31" d="M72.8 49c-17 28 19 28 -2 77" opacity="0.78"/>
    <path fill="none" stroke="#a899ff" stroke-width="1.03" d="M88.0 49c-17 28 19 28 -2 74" opacity="0.78"/>
    <path fill="url(#o-silk)" d="M25 51C9 78 47 75 29 94Q15 107 32 114Q27 110 37 99C61 74 23 79 39 51Z" opacity="0.82"/>
    <path fill="url(#o-silk)" d="M54 51C40 78 78 75 60 94Q46 107 63 121Q58 110 68 99C92 74 54 79 72 51Z" opacity="0.82"/>
    <path fill="url(#o-silk)" d="M39 51C26 78 64 75 46 94Q32 107 49 136Q44 110 54 99C78 74 40 79 59 51Z" opacity="0.82"/>
    <path fill="none" stroke="#d9a5fb" stroke-width="5" d="M13 51Q49 71 87 51" opacity="0.52"/>
    <path fill="url(#o-bell)" d="M5 53C4 -10 96 -10 95 53Q89 62 79 55Q72 64 62 56Q50 67 38 56Q28 64 21 55Q11 62 5 53" opacity="0.88"/>
    <path fill="none" stroke="#ffe1fe" stroke-width="1.5" d="M5 53Q11 62 21 55Q28 64 38 56Q50 67 62 56Q72 64 79 55Q89 62 95 53" opacity="1"/>
    <path fill="none" stroke="#fffaff" stroke-width="3" d="M17 30Q23 16 40 13" opacity="0.83"/>
    <g fill="#000000" opacity="1"><circle cx="38" cy="42" r="2.5"/></g>
    <g fill="#000000" opacity="1"><circle cx="62" cy="42" r="2.5"/></g>
    </g>
  </defs>`
