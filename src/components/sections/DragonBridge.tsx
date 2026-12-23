export function DragonBridge() {
  return (
    <svg className="dragon-bridge" viewBox="0 0 600 416" role="img" aria-label="Da Nang’s golden Dragon Bridge over the Han River">
      <defs>
        <linearGradient id="han-sky" x2="0" y2="1">
          <stop stopColor="var(--sky)" />
          <stop offset="1" stopColor="var(--horizon)" />
        </linearGradient>
        <linearGradient id="han-water" x2="0" y2="1">
          <stop stopColor="var(--river)" />
          <stop offset="1" stopColor="var(--depth)" />
        </linearGradient>
        <linearGradient id="dragon-gold" x2=".2" y2="1">
          <stop stopColor="#fff378" />
          <stop offset=".52" stopColor="#ffcc32" />
          <stop offset="1" stopColor="#f39716" />
        </linearGradient>
        <path id="dragon-spine" d="M26 274Q72 160 112 256C136 313 148 307 180 238S284 118 358 239Q395 308 423 240Q441 195 487 171" />
        <path id="light-post" d="M0 0v-27q-1-9-9-9m9 12q0-8 7-8" fill="none" stroke="#12507b" strokeWidth="2.6" strokeLinecap="round" />
        <path id="spark" d="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10" />
      </defs>

      {/* The sky opens out past the circle at the riverbanks. */}
      <path fill="url(#han-sky)" d="M70 247a230 230 0 0 1 460 0Z" />
      <g className="dark:hidden">
        <circle cx="215" cy="119" r="61" fill="#fff7d1" opacity=".44" />
        <circle cx="215" cy="119" r="46" fill="#ffda74" />
        <path fill="#fff" d="M42 149q8-19 32-16 9-34 44-23 24-37 53 0 26-7 41 18h-65l-18 7h97l18 14ZM303 104q12-16 30-12 8-23 35-16 20-39 54-11 33-1 37 25 30-5 41 14Z" />
        <path fill="none" stroke="#005a9c" strokeWidth="4.5" strokeLinecap="round" d="M254 54q14-3 22 7 3-14 18-19m17-11q10-2 15 5 3-9 12-11m-41 56q7-3 13 2 1-8 10-11" />
      </g>
      <g className="hidden dark:block" fill="#fff0aa">
        <path d="M231 75a44 44 0 1 0 30 67 49 49 0 0 1-30-67" />
        <use href="#spark" x="143" y="108" />
        <use href="#spark" x="316" y="60" />
        <use href="#spark" x="393" y="100" />
        <path stroke="white" strokeWidth="4" strokeLinecap="round" d="M165 144h.1M340 122h.1M276 89h.1M380 63h.1M453 109h.1M245 48h.1M308 100h.1" />
      </g>
      <path className="fill-[#8ed2e3] dark:fill-[#2375ac]" d="m58 222 62-46 29 8 55-21 36 17 70-18 55-43 39 21 21-6 126 86v34H58Z" />
      <path className="fill-[#50acce] dark:fill-[#165493]" d="m37 239 52-28 40 2 63-22 50 12 63-23 20 6 62-34 51 25 43-5 82 53v41H37Z" />
      {/* Riverside towers and lit windows */}
      <path fill="#196d9b" d="M44 270v-39h16v-21h19v13h12v-45h25v42h32v-29h19v21h18v-11h34v35h66v-29h18v-18h30v37h16v-49h13v-14h19v51h43v-37h20v37h58v-9h29v19h24v46Z" />
      <path fill="#084673" d="M74 281v-41h39v-40h16v24h22v-12h18v31h40v-31h13v-20h23v38h19v-24h29v22h20v-25h27v-47l19-13v79h19v-26h17v38h92v-20h26v-11h14v39h34v39Z" />
      <path fill="#0a5484" d="M393 248c15-46-10-87 5-118l17 15c-8 30 14 61-3 103Z" />
      <path fill="none" stroke="#91dff2" strokeWidth="3" d="M399 144c-5 20 6 53 4 68m-52-55v38m-249-10v25" />
      <path stroke="#ffe89f" strokeWidth="5" strokeDasharray="4 7" d="M118 206v19m8-14v12m104-23v25m8-20v17m35-8v20m48-23v20m66-28v28m121-8v12m-75-49v19m-80-6v22m-218 8v10" />

      <path fill="url(#han-water)" d="M22 266H579Q535 286 589 292L497 307Q452 315 565 318L452 339 502 345 367 367 439 374 216 398 247 383 108 371 154 359 51 341 131 332 23 313 96 304 5 286 48 281Z" />
      <path fill="#b2edf7" opacity=".68" d="m10 300 142-7-56 6 76 3Zm291 12 147-8-33 6 40 3Zm190-8 106-9-68 10ZM59 340l157-4-66 8Zm183 27 129-10-25 7Zm50 23 148-8-104 11Z" />

      {/* Gold steel ribs, hangers and the dragon's crest */}
      <path stroke="#22648a" strokeWidth="2" opacity=".8" d="M56 231v36m18-57v53m18-40v39m114-64v54m20-70v68m20-78v78m20-80v80m20-77v77m20-66v66m20-51v51m121-50v47m17-62v61" />
      <g fill="none">
        <use href="#dragon-spine" stroke="#c97914" strokeWidth="19" y="5" />
        <use href="#dragon-spine" stroke="url(#dragon-gold)" strokeWidth="20" />
        <use href="#dragon-spine" stroke="#fff58c" strokeWidth="4" y="-6" />
        <use href="#dragon-spine" stroke="#e6891b" strokeWidth="3" y="4" />
      </g>
      <path fill="#ffcb29" d="m210 176-12-8 23 1-8-12 25 6-7-14 28 10-5-16 26 17-2-14 24 23 3-11 19 26Z" />
      <path fill="#e89415" d="M507 152q8 40-37 57l6-17-36 12 9-14-32 3 28-27Z" />
      <path fill="#994e13" d="m496 159 59-7-1 29-50 7Z" />
      <path fill="#ffbf23" d="M506 172q42 12 58-9 3 25-36 26l-10 12-1-11-28 3Z" />
      <path fill="url(#dragon-gold)" d="M558 163q-14-8-28-2l-9 14-5-12-12 3-20 29-1-17-38 14 14-17-44 6 20-16-31-6q21 0 41-13l-31-16 45 3-15-21q28 20 42 15 17-10 34 10l16 1q6-12 21-6 18 8 1 31Z" />
      <path fill="#fff38c" d="m441 137 40 1-17-23q21 14 49 13l12 10-35 1-17 12Z" />
      <path fill="#b86210" d="M478 142q22-14 37 3-24 18-37-3m65 4q2-12 13-5l-5 6Zm-88 11-24 10 45-7-15 15 35-17Z" />
      <circle cx="498" cy="144" r="10" fill="#fff8da" />
      <circle cx="501" cy="143" r="6.4" fill="#103751" />
      <circle cx="503" cy="140" r="2" fill="white" />
      <path d="M544 158q42 19 43-9" fill="none" stroke="#ffbf23" strokeWidth="5" strokeLinecap="round" />

      {/* Curved deck and piers */}
      <path fill="#08375e" d="m92 260 35 20 5 27h29l5-31 35-19Zm233-6 48 23 4 39h37l4-40 44-24Z" />
      <path fill="#176595" d="m141 280 20-3-4 30h-13Zm251-2 19-2-3 40h-16Z" />
      {[89, 159, 261, 367, 476, 550].map((x, i) => (
        <use key={x} href="#light-post" x={x} y={[259, 253, 246, 243, 243, 245][i]} />
      ))}
      <path d="M8 260Q228 227 587 234" fill="none" stroke="#084673" strokeWidth="7" strokeDasharray="2 5" />
      <path d="M8 256Q228 223 587 230" fill="none" stroke="#084673" strokeWidth="2.5" />
      <path fill="#082e51" d="M8 263q220-33 579-26v21q-345-14-579 16Z" />
      <path d="M8 264Q228 231 587 238" fill="none" stroke="#3784aa" strokeWidth="5" />
      <path fill="#074674" d="m50 287 90-6-22 5 64 4-18 8 46 9-102-1 26-8Zm204-14 196-6-21 7 79 2-118 12 41 9-23 7 39 11-110 2 33-12-16-6 25-8-57-8 34-3Z" opacity=".76" />

      {/* Broken reflections */}
      <path fill="#ffda55" d="m31 279 20-2 11 5-23 2Zm30 9 31 3-23 5Zm14 12 25-3-16 9Zm128-10 19-4-10 8-17-1Zm10 13 34-3-14 8Zm29 11 41-5-14 9Zm36 10 38-7-8 9Zm40-14 19-6 14 3-25 6Zm26-11 23-9-7 8Zm90-8 34-9-17 12Zm7 9 28 2-24 6Zm-10 19 48-6-21 10Zm-5 11 37 1-20 7Zm-18 18 39-6-24 11Zm-34 10 32 3-28 5Z" />
      <path fill="#46afd9" d="m90 355 48 3-27 4Zm91 30 27 6-46-2Zm137 18 43-6-13 7Zm174-70 61-8-32 9Z" />
      <g fill="white">
        <use href="#spark" x="161" y="324" />
        <use href="#spark" x="491" y="291" />
        <use href="#spark" x="331" y="345" />
      </g>
    </svg>
  );
}
