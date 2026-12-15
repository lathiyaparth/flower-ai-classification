export default function FlowerArtwork() {
  return (
    <div className="artwork-wrap" aria-label="Illustration of a blooming flower" role="img">
      <div className="artwork-orbit orbit-one" />
      <div className="artwork-orbit orbit-two" />
      <div className="artwork-note note-top"><span className="note-dot" /> A little wonder, identified</div>
      <svg className="flower-art" viewBox="0 0 480 530" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="petal" x1="140" y1="126" x2="351" y2="363" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F9DDE0" /><stop offset="1" stopColor="#E99DA8" />
          </linearGradient>
          <linearGradient id="leaf" x1="140" y1="365" x2="345" y2="504" gradientUnits="userSpaceOnUse">
            <stop stopColor="#91AE79" /><stop offset="1" stopColor="#456C4C" />
          </linearGradient>
          <radialGradient id="center" cx="0" cy="0" r="1" gradientTransform="translate(241 252) rotate(90) scale(54)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F9D986" /><stop offset="1" stopColor="#D99D47" />
          </radialGradient>
          <filter id="softShadow" x="30" y="52" width="420" height="454" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>
        <ellipse cx="243" cy="433" rx="129" ry="25" fill="#344C35" fillOpacity=".15" filter="url(#softShadow)" />
        <path d="M239 257C234 335 248 398 237 475" stroke="#54754D" strokeWidth="9" strokeLinecap="round" />
        <path d="M239 364C191 312 149 324 128 350C164 387 208 390 239 364Z" fill="url(#leaf)" />
        <path d="M239 413C281 356 324 355 350 378C323 418 282 438 239 413Z" fill="url(#leaf)" />
        <path d="M229 359C198 350 166 351 141 357M248 405C280 391 311 384 338 381" stroke="#D8E0C5" strokeOpacity=".7" strokeWidth="2" />
        <g className="petals">
          <ellipse cx="241" cy="165" rx="45" ry="86" fill="url(#petal)" />
          <ellipse cx="241" cy="165" rx="45" ry="86" fill="url(#petal)" transform="rotate(45 241 250)" />
          <ellipse cx="241" cy="165" rx="45" ry="86" fill="url(#petal)" transform="rotate(90 241 250)" />
          <ellipse cx="241" cy="165" rx="45" ry="86" fill="url(#petal)" transform="rotate(135 241 250)" />
          <ellipse cx="241" cy="165" rx="45" ry="86" fill="url(#petal)" transform="rotate(180 241 250)" />
          <ellipse cx="241" cy="165" rx="45" ry="86" fill="url(#petal)" transform="rotate(225 241 250)" />
          <ellipse cx="241" cy="165" rx="45" ry="86" fill="url(#petal)" transform="rotate(270 241 250)" />
          <ellipse cx="241" cy="165" rx="45" ry="86" fill="url(#petal)" transform="rotate(315 241 250)" />
        </g>
        <circle cx="241" cy="250" r="53" fill="url(#center)" />
        <circle cx="224" cy="235" r="4" fill="#FFF2C9" fillOpacity=".9" />
        <circle cx="251" cy="222" r="3" fill="#FFF2C9" fillOpacity=".8" />
        <circle cx="265" cy="245" r="4" fill="#FFF2C9" fillOpacity=".75" />
        <circle cx="230" cy="264" r="3" fill="#FFF2C9" fillOpacity=".8" />
        <path d="M105 168C86 143 93 118 118 105C138 128 134 153 105 168Z" fill="#91AE79" />
        <path d="M105 164L116 119" stroke="#E4EAD6" strokeWidth="2" />
        <path d="M357 151C384 140 404 154 404 180C375 188 357 177 357 151Z" fill="#AFC093" />
        <path d="M363 158L394 174" stroke="#F0F1E5" strokeWidth="2" />
        <circle cx="112" cy="270" r="5" fill="#D4939D" /><circle cx="369" cy="270" r="4" fill="#D4939D" />
        <path d="M334 95L339 108L352 113L339 118L334 131L329 118L316 113L329 108L334 95Z" fill="#D7AA61" />
        <path d="M139 245L142 253L150 256L142 259L139 267L136 259L128 256L136 253L139 245Z" fill="#D7AA61" />
      </svg>
      <figure className="hero-photo-card">
        <img src="/sunflower-hero.jpg" alt="Sunflowers blooming in a garden" />
        <figcaption><span>FIELD NOTE 05</span><strong>Sunflower</strong></figcaption>
      </figure>
      <div className="artwork-note note-bottom"><span className="note-flower">✿</span><span><strong>5 blooms</strong><small>in our little field guide</small></span></div>
    </div>
  );
}
