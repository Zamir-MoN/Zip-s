"use client";

import React from "react";

/**
 * Exact continuous organic ribbon & heart SVG paths extracted from cafeotto.framer.website
 * All share stroke-width="28", round caps & joins, seamlessly flipping color at every section seam.
 */

export const RIBBON_PATHS = {
  heroTop:
    "M-39.9 567.0C-39.8 567.0 184.7 633.2 300.0 630.0C421.1 626.6 550.0 542.2 670.1 540.0C783.0 537.9 909.5 582.8 1000.0 607.5C1065.1 625.3 1111.2 658.3 1165.1 664.2C1214.4 669.6 1265.0 638.6 1310.1 648.0C1354.9 657.4 1400.8 683.7 1435.0 720.0C1475.5 762.9 1525.5 832.8 1525.5 900.0",
  welcomeHeart:
    "M598.5 0.0C598.5 48.4 602.9 98.3 584.3 144.5C562.6 198.1 508.5 242.8 463.1 297.5C408.4 363.4 330.1 506.8 277.2 511.3C243.1 514.2 206.0 463.7 186.2 436.9C170.9 416.1 156.4 389.5 159.4 370.8C162.0 354.5 180.1 334.1 194.5 329.5C208.5 325.0 231.3 332.8 244.1 341.9C256.7 350.8 271.0 370.4 271.0 383.2C270.9 394.3 258.3 412.8 250.3 414.2C243.0 415.5 229.3 405.0 225.5 395.6C220.5 383.2 226.1 357.1 233.8 341.9C241.4 326.9 256.4 310.7 271.0 304.7C284.8 298.9 305.0 298.5 318.5 304.7C332.9 311.3 348.8 329.1 353.6 346.0C359.2 365.3 352.0 394.1 343.3 416.3C334.1 439.8 315.5 461.1 297.8 482.4C278.7 505.3 261.2 534.8 231.7 548.5C194.7 565.7 105.9 536.0 85.5 561.0C67.1 583.6 74.5 648.6 99.8 680.0C136.7 726.0 249.7 750.3 342.0 765.0C457.1 783.3 608.0 760.7 741.0 756.5C874.0 752.2 1044.3 709.0 1140.0 739.5C1204.3 760.0 1282.5 789.9 1282.5 850.0",
  menuRight:
    "M1282.5 0.0C1282.5 37.4 1277.6 76.0 1296.8 111.3C1322.6 159.1 1417.3 178.4 1453.5 244.8C1505.7 340.3 1499.3 500.2 1510.5 667.5C1526.7 909.1 1528.8 1305.4 1510.5 1557.5C1496.9 1745.4 1505.0 1948.3 1439.3 2047.0C1395.8 2112.2 1312.5 2127.1 1254.0 2158.3C1204.1 2184.8 1111.5 2172.5 1111.5 2225.0",
  lazySusan:
    "M1111.5 0.0C1111.5 47.3 1164.2 71.0 1211.3 101.0C1283.3 146.9 1524.7 212.6 1524.8 212.6",
  clothesline:
    "M1458.6 59.4C1458.5 59.4 1244.0 115.0 1147.7 132.0C1065.6 146.5 994.7 158.6 917.3 160.0C839.0 161.4 759.4 139.7 680.5 140.0C601.6 140.3 522.0 163.3 443.7 162.0C366.3 160.7 294.2 134.2 213.3 133.0C123.5 131.6 -0.9 119.7 -71.3 160.0C-132.8 195.3 -176.8 267.6 -199.5 338.0C-225.3 417.8 -222.9 539.4 -199.5 620.0C-179.2 690.1 -149.0 764.5 -85.5 800.0C3.0 849.5 198.0 805.1 328.5 806.0C445.5 806.8 553.0 796.9 661.3 806.0C766.1 814.8 862.8 829.1 968.5 858.0C1087.9 890.6 1339.5 867.6 1339.5 1000.0",
  reservationRight:
    "M1339.5 0.0C1339.5 19.3 1364.8 36.7 1360.9 53.9C1356.1 74.9 1296.6 93.6 1296.8 113.1C1296.9 132.4 1330.8 154.6 1360.9 170.2C1408.2 194.6 1528.6 162.8 1567.5 217.6C1635.5 313.2 1555.2 709.5 1496.3 861.6C1458.5 959.1 1339.5 988.2 1339.5 1077.0",
  footerHeart:
    "M1339.5 0.0C1339.5 37.6 1342.3 76.0 1332.4 112.5C1321.9 151.1 1303.8 196.6 1275.4 225.0C1246.6 253.6 1194.7 286.6 1160.0 282.8C1127.4 279.2 1091.1 236.7 1072.0 210.8C1057.1 190.6 1043.1 164.9 1046.0 146.8C1048.5 131.0 1066.1 111.3 1080.0 106.8C1093.5 102.4 1115.6 109.9 1128.0 118.8C1140.2 127.5 1154.1 146.4 1154.0 158.8C1153.9 169.5 1141.8 187.4 1134.0 188.8C1126.9 190.0 1113.7 179.8 1110.0 170.8C1105.1 158.8 1110.5 133.5 1118.0 118.8C1125.4 104.3 1139.9 88.6 1154.0 82.8C1167.4 77.2 1187.0 76.7 1200.0 82.8C1213.9 89.2 1229.3 106.4 1234.0 122.8C1239.4 141.5 1232.4 169.4 1224.0 190.8C1215.1 213.5 1197.1 234.2 1180.0 254.8C1161.5 277.0 1116.0 318.8 1116.0 318.8",
  polaroidHeart:
    "M 56.4 92 C 56.4 92 27.5 72.6 19.4 61.8 C 13.2 53.3 7.3 42.5 8.5 34.9 C 9.6 28.3 16.9 20 22.8 18.1 C 28.5 16.3 37.8 19.4 43 23.1 C 48.1 26.8 53.9 34.7 53.9 39.9 C 53.9 44.4 48.7 52 45.5 52.5 C 42.5 53 37 48.8 35.4 45 C 33.3 39.9 35.6 29.3 38.8 23.1 C 41.8 17 48 10.5 53.9 8 C 59.5 5.7 67.7 5.5 73.2 8 C 79.1 10.7 85.5 17.9 87.5 24.8 C 89.7 32.7 86.8 44.4 83.3 53.4 C 79.5 62.9 72 71.6 64.8 80.2 C 57 89.6 37.9 107.1 37.9 107.1",
  priceStickerBg:
    "M3.5 6.2C22 3.6 58 2 95.4 2.6C97.6 18 97 37 98.6 53.4C70 55 34 56.4 5.6 58.4C3 41 4.4 24 3.5 6.2Z",
};

export function HeroTopRibbon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1425 900"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        data-draw-path="hero-top"
        d="M-60 560 C 120 550, 260 645, 420 658 C 510 666, 565 695, 598.5 900"
        stroke="#efe6d2"
        strokeWidth="28"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PolaroidHeartSvg({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 116"
      fill="none"
      aria-hidden="true"
    >
      <path
        data-draw-path="polaroid-heart"
        d={RIBBON_PATHS.polaroidHeart}
        stroke="#0d3f87"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="#efe6d2" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="#efe6d2" stroke="none" />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="#efe6d2" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="#0d3f87" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function MinusIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
