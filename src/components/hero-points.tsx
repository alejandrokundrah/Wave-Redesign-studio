// The three hero selling points, each with its own small illustration.
function WalletArt() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="7" y="17" width="34" height="23" rx="6" fill="#0f6b4f" />
      <path d="M7 23c0-4 2-7 7-7h22v7z" fill="#17936c" />
      <rect x="29" y="25" width="14" height="10" rx="5" fill="#9be3c4" />
      <circle cx="34" cy="30" r="2" fill="#0f6b4f" />
      <circle
        className="art-coin"
        cx="21"
        cy="12"
        r="8"
        fill="#ffc933"
        stroke="#e59b00"
        strokeWidth="2"
      />
      <path
        className="art-coin"
        d="M21 8v8m-3-3 3 3 3-3"
        fill="none"
        stroke="#7a5200"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlaneArt() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M5 31h9M8 37h11M4 25h6" stroke="#1ec4ff" strokeWidth="2.5" strokeLinecap="round" />
      <g className="art-plane">
        <path d="M11 21 43 7 31 39l-8-11z" fill="#1ec4ff" />
        <path d="M23 28 43 7 18 24z" fill="#0b8fd1" />
        <path d="M23 28v10l5-6z" fill="#066a9e" />
      </g>
    </svg>
  );
}

export function HeroPoints() {
  return (
    <ul className="hero-points">
      <li>
        <span className="point-art art-wave">
          <img src="/favicon.png" alt="" />
        </span>
        <span>
          Wave, votre allié <strong>mobile money</strong>
        </span>
      </li>
      <li>
        <span className="point-art art-wallet">
          <WalletArt />
        </span>
        <span>
          Dépôts et retraits <mark>gratuits</mark>
        </span>
      </li>
      <li>
        <span className="point-art art-send">
          <PlaneArt />
        </span>
        <span>
          Transferts à <mark className="blue">1 %</mark>
        </span>
      </li>
    </ul>
  );
}
