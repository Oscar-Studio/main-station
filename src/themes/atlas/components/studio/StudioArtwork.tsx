import { useState } from 'react';

export function StudioArtwork() {
  const [hidden, setHidden] = useState(false);
  return (
    <button type="button" className="st-hero-art" aria-label="小壳回家" aria-pressed={hidden} onClick={() => setHidden(!hidden)}>
      <svg className="st-workbench" viewBox="0 0 600 500" fill="none" aria-hidden="true">
        <defs>
          <pattern id="st-dot-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="currentColor" opacity=".18" />
          </pattern>
        </defs>
        <rect x="25" y="20" width="550" height="450" fill="url(#st-dot-grid)" />
        <ellipse cx="310" cy="424" rx="235" ry="24" fill="currentColor" opacity=".045" />
        <g className="st-art-sheet" transform="rotate(-10 225 240)">
          <rect x="70" y="75" width="300" height="318" rx="3" fill="var(--st-art-blue)" stroke="var(--st-ink)" strokeWidth="1.5" />
          <path d="M94 104h28m-28 8h50M94 362h50m165 0h34" stroke="var(--st-ink)" strokeWidth="1.5" />
          <circle cx="220" cy="218" r="83" stroke="var(--st-ink)" strokeWidth="1.5" />
          <path d="m137 218 166 0m-83-83v166m-58-142 116 116m-116 0 116-116" stroke="var(--st-ink)" strokeWidth="1.5" />
          <text x="93" y="337" fill="var(--st-ink)" fontSize="12" fontFamily="monospace" letterSpacing="2">A LITTLE CURIOSITY.</text>
        </g>
        <g className="st-art-window" transform="rotate(5 350 240)">
          <rect x="154" y="72" width="375" height="327" rx="9" fill="var(--st-art-paper)" stroke="var(--st-ink)" strokeWidth="2"/>
          <path d="M154 110H529" stroke="var(--st-ink)" strokeWidth="1.6"/>
          <circle cx="175" cy="91" r="4" fill="var(--st-orange)"/>
          <circle cx="189" cy="91" r="4" fill="var(--st-ink)" opacity=".4"/>
          <circle cx="203" cy="91" r="4" fill="var(--st-ink)" opacity=".4"/>
          <text x="438" y="95" fill="var(--st-ink)" fontFamily="monospace" fontSize="12" letterSpacing="2">OS / 01</text>
        </g>
        <g transform="translate(190 130) scale(1.1)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 228" width="300" height="228" fill="var(--st-ink)">
            <g className="st-koko-shell">
              <g transform="translate(4 7) scale(1.96)">
                <g fill="var(--st-orange)" transform="rotate(5 50 50)">
                  <circle cx="50" cy="50" r="22.5" fill="none" stroke="var(--st-orange)" strokeWidth="10"/>
                  <path d="M42 3h16v23H42z" transform="rotate(0 50 50)"/>
                  <path d="M42 3h16v23H42z" transform="rotate(80 50 50)"/>
                  <path d="M42 3h16v23H42z" transform="rotate(120 50 50)"/>
                  <path d="M42 3h16v23H42z" transform="rotate(160 50 50)"/>
                  <path d="M42 3h16v23H42z" transform="rotate(200 50 50)"/>
                  <path d="M42 3h16v23H42z" transform="rotate(240 50 50)"/>
                  <path d="M42 3h16v23H42z" transform="rotate(280 50 50)"/>
                  <path d="M42 3h16v23H42z" transform="rotate(320 50 50)"/>
                </g>
              </g>
            </g>
            <g className="st-koko-friend">
              <path d="M99 184Q86 211 72 215C58 218 58 199 82 180M124 182Q117 217 103 217Q89 217 104 181M152 180Q150 218 135 215Q123 213 131 180M191 174C225 201 219 228 195 213Q186 204 176 182"/>
              <path d="M115 179Q129 130 184 113C220 101 247 125 234 153C218 186 157 198 115 179Z"/>
              <path d="M176 130L166 97M211 123L204 84M224 143Q251 138 259 103" stroke="var(--st-ink)" strokeWidth="10" strokeLinecap="round" fill="none"/>
              <g>
                <g fill="#fdfbf2" stroke="var(--st-ink)" strokeWidth="5">
                  <circle cx="165" cy="94" r="16.5"/>
                  <circle cx="204" cy="80" r="16.5"/>
                </g>
                <g fill="#242620">
                  <circle cx="172" cy="89" r="8.5"/>
                  <circle cx="211" cy="75" r="8.5"/>
                </g>
              </g>
              <path d="M196 132q9 10 17 -4" stroke="var(--st-art-paper)" strokeWidth="4" strokeLinecap="round" fill="none"/>
              <g fill="var(--st-orange)">
                <path d="M180 173L151 159L170 187A34 33 0 1 1 180 173Z" stroke="var(--st-art-paper)" strokeWidth="3" strokeLinejoin="round"/>
                <path d="M250 55L261 85L280 56C305 98 264 125 242 103C225 86 234 63 250 55Z"/>
              </g>
              <path d="M205 29l-10 -10m23 2 -2 -13m15 13 6 -11" stroke="var(--st-ink)" strokeWidth="5" strokeLinecap="round"/>
            </g>
            <circle className="st-koko-idea" fill="var(--st-orange)" cx="266" cy="42" r="16.66"/>
          </svg>
        </g>
        <g transform="rotate(12 150 390)">
          <rect x="99" y="346" width="114" height="88" rx="1" fill="var(--st-art-yellow)" stroke="var(--st-ink)" strokeWidth="1.5" />
          <path d="m124 392 16 16 42-40" stroke="var(--st-ink)" strokeWidth="3" />
          <path d="M143 347v-8a8 8 0 0 1 16 0v20a5 5 0 0 1-10 0v-16" stroke="var(--st-ink)" strokeWidth="2" />
        </g>
        <circle cx="526" cy="399" r="29" fill="var(--st-orange)" />
        <path d="M511 399h30m-13-12 13 12-13 12" stroke="var(--st-art-paper)" strokeWidth="2" />
        <path d="M49 244h20m-10-10v20M533 229h16m-8-8v16M323 48v13m-6-6h12" stroke="var(--st-ink)" strokeWidth="1.5" />
        <path d="M54 302c-25 4-24 28 2 30" stroke="var(--st-ink)" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
      <span className="st-art-caption">
        <span>THE WORKBENCH</span>
        <span>{hidden ? '叫小壳出来 ↗' : '让小壳回家 ↘'}</span>
      </span>
    </button>
  );
}
