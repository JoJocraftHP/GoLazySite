/**
 * The top of every page but Home: the same night, the same water. The mark in the header holds the line, the float lies
 * on the water and the hook ends at the first card, or hangs free where the class of `cast` says so.
 */
export default function Shore({ cast }: { cast: "games" | "game" | "sponsors" | "free" }) {
  return (
    <>
      <div className="shore" aria-hidden="true" />
      <div className="cast" aria-hidden="true">
        <div className={`cast__line cast__line--${cast}`}>
          <svg className="cast__throw" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 0C6 62 52 104 100 90" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg className="cast__hook" viewBox="0 0 16 26">
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 12V17A5 5 0 0 1 2 17V12L6 16" stroke="#0b2a5c" strokeWidth="4" />
              <path d="M12 0V17A5 5 0 0 1 2 17V12L6 16" stroke="currentColor" strokeWidth="2" />
            </g>
          </svg>
          <svg className="cast__float" viewBox="0 0 24 30">
            <path d="M12 1V29" stroke="#c5cee6" strokeWidth="4" strokeLinecap="round" />
            <circle cx="12" cy="15" r="11" fill="#ee9ff0" />
            <path d="M1.2 13H22.8A11 11 0 0 1 22.4 18.5H1.6A11 11 0 0 1 1.2 13Z" fill="#e67aa5" />
          </svg>
        </div>
      </div>
    </>
  );
}
