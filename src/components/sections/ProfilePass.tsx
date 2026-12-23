import { profileData } from "@/data/profile";
import styles from "./ProfilePass.module.css";

// The clip follows the foreground portrait in the original 2048 × 1365 photo.
function Portrait() {
  return (
    <svg className={styles.portrait} viewBox="0 0 300 219" aria-hidden="true">
      <defs>
        <clipPath id="portrait">
          <path d="M860 960 875 709 875 618Q843 552 868 521Q853 503 876 495Q882 482 900 481L909 379Q914 350 929 376L936 472 981 419Q1017 386 1000 426L955 503Q961 532 939 611L939 630Q969 544 1012 528Q1087 509 1179 510L1187 493Q1155 465 1142 409L1130 518Q1103 399 1143 300Q1171 209 1238 190Q1300 158 1353 206Q1411 245 1417 317Q1449 353 1402 439Q1391 510 1408 561L1414 610 1426 530 1450 472Q1464 443 1462 478L1453 563 1498 463Q1525 432 1516 464L1480 573Q1511 575 1494 605Q1531 606 1502 650L1490 694 1481 818Q1539 920 1506 999L850 999Z" />
        </clipPath>
        <linearGradient id="horizon" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#dff5ff" />
          <stop offset="1" stopColor="#99dff3" />
        </linearGradient>
      </defs>
      <circle cx="150" cy="127" r="107" fill="url(#horizon)" />
      <g fill="none" stroke="#005a9c" strokeLinecap="round" strokeWidth="2.7">
        <path d="M29 49q12-4 18 3 3-12 15-15M68 38q8-3 13 1 3-7 10-9M243 47q8-1 11 4 5-6 13-6" />
      </g>
      <g transform="translate(-138 -33) scale(.24)" clipPath="url(#portrait)">
        <image href={profileData.avatar.src} width="2048" height="1365" style={{ filter: "grayscale(1) contrast(1.12)" }} />
      </g>
      <path fill="#a0e0ef" d="M0 178Q55 162 123 191T300 167V222H0Z" />
      <path fill="#60c1e5" d="M0 194Q48 211 148 184T300 189V222H0Z" />
      <path fill="#005a9c" d="M0 185C115 154 163 246 300 181V222H0Z" />
      <path fill="white" d="M0 204C85 179 186 246 300 194V222H0Z" />
    </svg>
  );
}

function Clip() {
  return (
    <svg viewBox="0 0 64 100" className={styles.clip} aria-hidden="true">
      <defs>
        <linearGradient id="chrome" x2="1" y2=".3">
          <stop stopColor="#516577" />
          <stop offset=".15" stopColor="#f9fcff" />
          <stop offset=".35" stopColor="#98a8b4" />
          <stop offset=".51" stopColor="#526477" />
          <stop offset=".79" stopColor="#edf5fa" />
          <stop offset="1" stopColor="#728191" />
        </linearGradient>
      </defs>
      <rect x="9" y="3" width="46" height="36" rx="12" stroke="#495967" strokeWidth="7" fill="none" />
      <rect x="9" y="3" width="46" height="36" rx="12" stroke="url(#chrome)" strokeWidth="5" fill="none" />
      <path d="M24 39h16v11h-16z" fill="url(#chrome)" stroke="#485665" />
      <rect x="20" y="44" width="24" height="7" rx="2" stroke="#6c7981" fill="url(#chrome)" />
      <rect x="19" y="50" width="26" height="45" rx="4" fill="url(#chrome)" stroke="#657481" />
      <rect x="23" y="55" width="18" height="27" rx="2" fill="url(#chrome)" stroke="#8394a0" />
      <circle cx="32" cy="64" r="4" stroke="#5a6876" fill="url(#chrome)" />
      <path stroke="#fff" d="M20 88h24" />
    </svg>
  );
}

export function ProfilePass() {
  return (
    <figure className={styles.pass} role="img" aria-label={profileData.avatar.alt}>
      <div className={styles.strap} />
      <Clip />
      <div className={styles.card}>
        <div className={styles.slot} />
        <Portrait />
        <div className={styles.name}>{profileData.nickname}</div>
        <div className={styles.role}>{profileData.major} · {profileData.universityShort}</div>
        <div className={styles.base}>
          <span className={styles.barcode} />
          <svg viewBox="0 0 52 42"><use href="/favicon.svg#wave" /></svg>
        </div>
      </div>
    </figure>
  );
}
