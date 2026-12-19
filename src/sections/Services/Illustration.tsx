import styles from "./illustration.module.css";

function Layout() {
  return (
    <>
      <g className={styles.guides} strokeDasharray="3 4">
        <path d="M-145 -55H145M-145 55H145M-93 -85V85M93 -85V85" />
      </g>
      <g className={styles.layout}>
        <rect x="-93" y="-55" width="186" height="110" rx="4" fill="#17112d" />
        <path d="M-93 -34H93 M-79 -44h6m4 0h6m4 0h6" />
        <path
          className={styles.draw}
          d="M-76 -12h60M-76 0h48M-76 12h54M-76 32h23"
          strokeWidth="4"
        />
        <path d="M0 -20H78V40H0ZM0 -20L78 40M0 40L78 -20" fill="#6824e5" />
      </g>
      <path
        className={styles.cursor}
        d="M82 34l9 32 7-11 13-3z"
        fill="#eee7ff"
        stroke="#151123"
        strokeWidth="2"
      />
    </>
  );
}

function Code() {
  return (
    <>
      <g className={styles.brackets} strokeWidth="4">
        <path d="M-94 -24L-121 0l27 24M94 -24l27 24-27 24" />
      </g>
      <g className={styles.compile}>
        <rect x="-73" y="-54" width="146" height="108" rx="7" fill="#190c32" />
        <path d="M-73 -32H73 M-58 -43h5m5 0h5m5 0h5" />
        <g strokeWidth="5">
          <path
            className={styles.draw}
            d="M-49 -14h25 M-14 -14h34M-32 2h30M8 2h32M-32 18H4M-49 34h17"
          />
          <path className={styles.draw} stroke="#9752ff" d="M30 -14h20M14 18H32M-22 34h12" />
        </g>
      </g>
      <g className={styles.check}>
        <circle cx="66" cy="43" r="20" fill="#7923ff" />
        <path d="M57 43l6 6 12-13" strokeWidth="3" />
      </g>
    </>
  );
}

function Orbit() {
  return (
    <>
      <circle r="38" fill="url(#core)" stroke="none" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 15})`}>
          <ellipse rx="87" ry="28" className={styles.ring} stroke={i % 3 ? "#9355ff" : "#ece1ff"} />
        </g>
      ))}
      <path
        className={styles.star}
        d="M85 -67Q85 -50 102 -50Q85 -50 85 -33Q85 -50 68 -50Q85 -50 85 -67Z"
        fill="white"
      />
    </>
  );
}

function Posters() {
  return (
    <>
      {[-1, 1, 0].map((side) => (
        <g key={side} transform={`translate(${side * 67} ${side ? 9 : 0}) rotate(${side * 15})`}>
          <g className={styles.poster}>
            <rect
              x="-42"
              y="-59"
              width="84"
              height="118"
              rx="4"
              fill={side ? "#2a174e" : "#7923ff"}
            />
            <path d="M-32 -45h44m-44 8h27" strokeWidth="3" />
            <circle className={styles.sun} cy="-5" cx="12" r="15" fill="#f3eaff" />
            <path
              className={styles.land}
              d="M-42 30L-14 -9 7 22 22 5 42 30V49H-42Z"
              fill="#170836"
            />
          </g>
        </g>
      ))}
    </>
  );
}

const stories = [Layout, Code, Orbit, Posters];
const icons = ["wireframe-icon", "code-icon", "shine", "megaphone-icon"];

export function ServiceIcon({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 24 24" className={`${styles.icon} size-6 shrink-0`} aria-hidden="true">
      <image href={`/images/${icons[index]}.svg`} width="24" height="24" />
    </svg>
  );
}

export default function Illustration({ index }: { index: number }) {
  const Story = stories[index];
  return (
    <svg
      viewBox="-180 -85 360 170"
      fill="none"
      stroke="#d7bbff"
      strokeWidth="1.2"
      className={`${styles.scene} w-full rounded-md`}
      aria-hidden="true"
    >
      {index === 2 && (
        <defs>
          <radialGradient id="core" cx=".35" cy=".2" r=".8">
            <stop stopColor="#f3d9ff" />
            <stop offset=".45" stopColor="#944bff" />
            <stop offset="1" stopColor="#200653" />
          </radialGradient>
        </defs>
      )}
      <path
        d="M-164 -70h8m-4 -4v8M156 -70h8m-4 -4v8M-164 70h8m-4 -4v8M156 70h8m-4 -4v8"
        opacity=".6"
        strokeWidth=".6"
      />
      <Story />
    </svg>
  );
}
