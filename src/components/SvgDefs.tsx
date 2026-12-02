/**
 * Shared SVG symbols (petal, star, heart) referenced with <use href="#…" />.
 * Kept in the DOM (not display:none) so gradients resolve in every browser.
 */
export default function SvgDefs() {
  return (
    <svg className="svg-defs" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-petal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#E9DCC4" />
          <stop offset="0.35" stopColor="#FBF7EE" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="g-petal-blush" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#EBC9C3" />
          <stop offset="0.4" stopColor="#FCF3EF" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="g-petal-sage" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#D5DEC0" />
          <stop offset="0.4" stopColor="#F9F9F0" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <radialGradient id="g-heart" cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#F2CFCB" />
          <stop offset="1" stopColor="#CF9492" />
        </radialGradient>

        <symbol id="s-petal" viewBox="0 0 20 30">
          <path
            d="M10 0.6C16.8 6 19.2 15.6 14.6 24.6C12.6 28.6 7.4 28.6 5.4 24.6C0.8 15.6 3.2 6 10 0.6Z"
            fill="url(#g-petal)"
            stroke="#DCD0BB"
            strokeWidth="0.6"
          />
          <path d="M10 4C10.6 11 10.4 18 9.6 25" stroke="#D8CDB6" strokeWidth="0.5" fill="none" opacity="0.7" />
        </symbol>
        <symbol id="s-petal-blush" viewBox="0 0 20 30">
          <path
            d="M10 0.6C16.8 6 19.2 15.6 14.6 24.6C12.6 28.6 7.4 28.6 5.4 24.6C0.8 15.6 3.2 6 10 0.6Z"
            fill="url(#g-petal-blush)"
            stroke="#E2CCC4"
            strokeWidth="0.6"
          />
        </symbol>
        <symbol id="s-petal-sage" viewBox="0 0 20 30">
          <path
            d="M10 0.6C16.8 6 19.2 15.6 14.6 24.6C12.6 28.6 7.4 28.6 5.4 24.6C0.8 15.6 3.2 6 10 0.6Z"
            fill="url(#g-petal-sage)"
            stroke="#D5D8C2"
            strokeWidth="0.6"
          />
        </symbol>
        <symbol id="s-star" viewBox="0 0 20 20">
          <path d="M10 0C10.9 6.3 13.7 9.1 20 10C13.7 10.9 10.9 13.7 10 20C9.1 13.7 6.3 10.9 0 10C6.3 9.1 9.1 6.3 10 0Z" fill="#C6A769" />
        </symbol>
        <symbol id="s-heart" viewBox="0 0 24 22">
          <path
            d="M12 21C12 21 1.5 14.4 1.5 7.4C1.5 3.9 4.2 1.5 7.2 1.5C9.3 1.5 11 2.7 12 4.4C13 2.7 14.7 1.5 16.8 1.5C19.8 1.5 22.5 3.9 22.5 7.4C22.5 14.4 12 21 12 21Z"
            fill="url(#g-heart)"
            stroke="#B97E7D"
            strokeWidth="0.8"
          />
          <path d="M6.4 5.2C5.2 5.6 4.4 6.6 4.3 7.9" stroke="#FFF6F2" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.8" />
        </symbol>
      </defs>
    </svg>
  );
}
