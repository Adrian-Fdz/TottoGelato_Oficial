import styles from "./Welcome.module.css";

// Run as the initial HTML is parsed so a returning visitor never sees a flash.
const firstVisit = `
(() => {
  const stage = document.getElementById("totto-welcome");
  if (!stage || document.hidden) return;
  try {
    const key = "totto:welcomed";
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, "1");
  } catch { return; }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  stage.hidden = false;
  const events = new AbortController();
  const dismiss = () => {
    stage.hidden = true;
    clearTimeout(timeout);
    events.abort();
  };
  const timeout = setTimeout(dismiss, 1550);
  for (const event of ["pointerdown", "keydown", "wheel", "pagehide"]) {
    window.addEventListener(event, dismiss, { passive: true, signal: events.signal });
  }
})();
`;

export default function Welcome() {
  return (
    <>
      <div id="totto-welcome" className={styles.stage} hidden suppressHydrationWarning aria-hidden="true">
        <div className={styles.emblem}>
          <svg viewBox="0 0 320 230" fill="none" focusable="false">
            <defs>
              <clipPath id="totto-portrait"><ellipse cx="160" cy="115" rx="136" ry="96" /></clipPath>
            </defs>
            <ellipse cx="160" cy="115" rx="143" ry="103" stroke="#edd7a3" strokeWidth="1.3" />
            <g clipPath="url(#totto-portrait)">
              <ellipse cx="160" cy="115" rx="136" ry="96" fill="#fff3d7" />
              <g stroke="#392526" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                {/* White ruff, chestnut ear and freckled muzzle from Totto's portrait. */}
                <g className={styles.pup}>
                  <path fill="#fff9ea" d="M50 224q5-43 27-73-7 0-12 4 10-25 19-38l63-14 20 49q-3 14-11 27l9-4q-2 20 12 50z" />
                  <path fill="#b52e35" d="M72 161q38 18 91-1l-10 15-33 27-5-23q-26-4-46-13z" />
                  <path stroke="#f3c899" strokeWidth="1.4" d="m123 190 24-19m-26 12 11-8" />
                  <path fill="#b7784e" d="M80 121q-4-34 22-53 21-16 48-6 19 6 31 33l23 8q15 4 14 18-1 15-17 22-12 18-37 19-28 7-49-1-25-8-35-40z" />
                  <path fill="#493733" d="M106 82q-21-9-32 9-9 17-7 39 0 12 8 15 11 5 23-18l14-27q5-12-6-18z" />
                  <path stroke="#876754" d="M79 102q-5 15-4 28" />
                  <path fill="#302829" d="M125 79q17-12 32 2 15 15 12 33-2 17-18 22-17 3-27-12-16-24 1-45z" />
                  <path fill="#fff8e8" d="M146 67q11 7 16 23 8 21 1 32-7 11-17 15 7 23 26 23 17 1 28-14 13-1 20-15 6-15-6-25l-28-10q-11-25-25-31z" />
                  <path fill="#302529" d="M201 106q7-5 16-1 7 3 4 10l-7 7q-7-1-12-9z" />
                  <path stroke="#fff4de" strokeWidth="2" d="m209 108 5 1" />
                  <path fill="#d8ac78" d="M140 99q6-9 16-3-4 10-13 8z" />
                  <circle cx="149" cy="99" r="3.8" fill="#2e2223" stroke="none" />
                  <circle cx="150" cy="97.5" r="1.3" fill="white" stroke="none" />
                  <path className={styles.tongue} fill="#e9858c" d="M190 137q11 1 22-6l12-7q6-3 8 2 2 9-14 16-17 7-28-1z" />
                  <path d="M212 122q0 11-13 14-8 3-16-2" />
                  <g fill="#765f53" stroke="none">
                    <circle cx="184" cy="116" r="1.8" /><circle cx="192" cy="120" r="2" />
                    <circle cx="182" cy="125" r="1.5" /><circle cx="198" cy="128" r="1.4" />
                  </g>
                  {/* His navy baseball cap with a stitched T. */}
                  <path fill="#25303a" d="M86 84q0-27 15-39 13-10 30-6 21 4 29 28-37-1-62 20z" />
                  <path stroke="#65707a" strokeWidth="1.4" d="M111 41q-12 10-13 31" />
                  <path fill="#35424b" d="M98 85q29-23 64-26 15-1 19 3 3 3-8 6-31 5-60 20-9 4-15-3z" />
                  <path stroke="#fff2da" strokeWidth="3" d="m117 53 13-4m-7 3 4 11" />
                </g>
                <g className={styles.cone}>
                  <path fill="#db9a51" d="m225 129 37-5-13 59z" />
                  <path stroke="#9d6035" strokeWidth="1.6" d="m230 137 22 19m-16-5 13 12m8-31-20 20m21-7-16 16" />
                  <path fill="#a3bd82" d="M219 125q-1-10 7-15-1-12 11-17 13-6 23 4 12 1 13 15 8 9 1 16-5 5-12 2-6 6-13 2-6 5-12 1-10 4-14-2-5-1-4-6z" />
                  <path stroke="#708654" strokeWidth="2" d="M231 109q3-8 11-9m15 15 3-2m-17 10 4-2" />
                </g>
              </g>
              <g className={styles.spark} fill="#ab3335">
                <path d="m239 62 2.5 8 7.5 3-7.5 2.5-2.5 8-2.5-8-7.5-2.5 7.5-3z" />
                <path d="m259 77 1.4 4.5L265 83l-4.6 1.5L259 89l-1.4-4.5L253 83l4.6-1.5z" />
              </g>
            </g>
          </svg>
          <div className={styles.logo} />
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: firstVisit }} />
    </>
  );
}
