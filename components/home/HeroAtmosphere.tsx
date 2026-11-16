export function HeroAtmosphere() {
  return (
    <svg
      className="hero-atmosphere pointer-events-none absolute inset-0 z-[2] hidden size-full lg:block"
      viewBox="0 0 1600 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-star-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <g className="hero-theme-light">
        <g className="hero-cloud-track hero-cloud-track--slow">
          <path
            d="M4 58c-25 0-29-35 1-40 12-34 62-36 78-4 33-18 69 1 70 29 28 0 32 26 9 31H8c-3 0-4-8-4-16Z"
            transform="translate(120 125)"
          />
          <path
            d="M4 58c-25 0-29-35 1-40 12-34 62-36 78-4 33-18 69 1 70 29 28 0 32 26 9 31H8c-3 0-4-8-4-16Z"
            transform="translate(1720 125)"
          />
          <path
            d="M4 58c-25 0-29-35 1-40 12-34 62-36 78-4 33-18 69 1 70 29 28 0 32 26 9 31H8c-3 0-4-8-4-16Z"
            transform="translate(720 200) scale(.72)"
          />
          <path
            d="M4 58c-25 0-29-35 1-40 12-34 62-36 78-4 33-18 69 1 70 29 28 0 32 26 9 31H8c-3 0-4-8-4-16Z"
            transform="translate(2320 200) scale(.72)"
          />
        </g>
        <g className="hero-cloud-track hero-cloud-track--fast">
          <path
            d="M2 42c-21 0-24-27 1-31 10-25 48-27 61-3 24-14 53 1 54 23 22 0 25 20 7 24H5c-2 0-3-6-3-13Z"
            transform="translate(430 285)"
          />
          <path
            d="M2 42c-21 0-24-27 1-31 10-25 48-27 61-3 24-14 53 1 54 23 22 0 25 20 7 24H5c-2 0-3-6-3-13Z"
            transform="translate(2030 285)"
          />
          <path
            d="M2 42c-21 0-24-27 1-31 10-25 48-27 61-3 24-14 53 1 54 23 22 0 25 20 7 24H5c-2 0-3-6-3-13Z"
            transform="translate(1190 340) scale(.8)"
          />
          <path
            d="M2 42c-21 0-24-27 1-31 10-25 48-27 61-3 24-14 53 1 54 23 22 0 25 20 7 24H5c-2 0-3-6-3-13Z"
            transform="translate(2790 340) scale(.8)"
          />
        </g>

        <g className="hero-bird-lane hero-bird-lane--one" transform="translate(0 178)">
          <g className="hero-bird">
            <path d="M0 12q9-10 18 0 9-10 18 0" />
          </g>
        </g>
        <g className="hero-bird-lane hero-bird-lane--two" transform="translate(0 224)">
          <g className="hero-bird">
            <path d="M0 12q8-8 16 0 8-8 16 0" />
          </g>
        </g>
        <g className="hero-bird-lane hero-bird-lane--three" transform="translate(0 148)">
          <g className="hero-bird">
            <path d="M0 12q7-7 14 0 7-7 14 0" />
          </g>
        </g>
        <g className="hero-bird-lane hero-bird-lane--four" transform="translate(0 258)">
          <g className="hero-bird">
            <path d="M0 12q6-6 12 0 6-6 12 0" />
          </g>
        </g>
      </g>

      <g className="hero-theme-dark">
        <circle className="hero-star hero-star--one" cx="168" cy="142" r="2.1" />
        <circle className="hero-star hero-star--two" cx="292" cy="226" r="1.6" />
        <circle className="hero-star hero-star--three" cx="418" cy="116" r="2.4" />
        <circle className="hero-star hero-star--four" cx="526" cy="266" r="1.7" />
        <circle className="hero-star hero-star--five" cx="112" cy="315" r="1.8" />
        <circle className="hero-star hero-star--six" cx="365" cy="348" r="2.2" />
        <circle className="hero-star hero-star--seven" cx="592" cy="168" r="1.7" />
        <circle className="hero-star hero-star--eight" cx="688" cy="306" r="1.5" />
        <circle className="hero-star hero-star--nine" cx="228" cy="392" r="1.9" />
        <circle className="hero-star hero-star--ten" cx="494" cy="421" r="1.5" />
        <circle className="hero-star hero-star--eleven" cx="748" cy="204" r="2" />

        <g transform="translate(520 132)">
          <g className="hero-shooting-star">
            <path d="M0 0 108 32" fill="none" stroke="url(#hero-star-trail)" strokeWidth="2.5" />
          </g>
        </g>
      </g>
    </svg>
  );
}
