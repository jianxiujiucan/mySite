import { mkdir, writeFile } from "node:fs/promises";

const paper = "#f7f5ef";
const ink = "#514549";
const accent = "#514549";

const works = [
  { file: "ning-jing", chars: ["宁", "静", "致", "远"], height: 1000 },
  { file: "guan-shan", chars: ["观", "山"], height: 960 },
  { file: "ting-yu", chars: ["听", "雨"], height: 1000 },
  { file: "shou-zhuo", chars: ["守", "拙"], height: 800 },
  { file: "xing-yun", chars: ["行", "云"], height: 960 },
  { file: "zhi-zu", chars: ["知", "足"], height: 1000 },
];

await mkdir("web/public/images/calligraphy", { recursive: true });
await mkdir("web/public/images/projects", { recursive: true });

for (const [index, work] of works.entries()) {
  const fontSize = work.chars.length === 4 ? 190 : 270;
  const startY = work.chars.length === 4 ? 205 : 340;
  const step = work.chars.length === 4 ? 195 : 285;
  const characters = work.chars
    .map(
      (char, charIndex) =>
        `<text x="400" y="${startY + charIndex * step}" text-anchor="middle" font-family="KaiTi, STKaiti, SimSun, serif" font-size="${fontSize}" fill="${ink}">${char}</text>`,
    )
    .join("\n");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 ${work.height}">
  <rect width="800" height="${work.height}" fill="${paper}"/>
  <path d="M65 0V${work.height}M735 0V${work.height}" stroke="#afac9d" stroke-width="2"/>
  <path d="M0 70H800M0 ${work.height - 70}H800" stroke="#afac9d" stroke-width="2"/>
  ${characters}
  <rect x="590" y="${work.height - 175}" width="70" height="70" rx="4" fill="${accent}"/>
  <text x="625" y="${work.height - 137}" text-anchor="middle" font-family="SimSun, serif" font-size="25" fill="${paper}">宁静</text>
  <text x="625" y="${work.height - 112}" text-anchor="middle" font-family="SimSun, serif" font-size="25" fill="${paper}">之印</text>
  <text x="90" y="${work.height - 85}" font-family="serif" font-size="18" fill="#6a6063">练习 ${String(index + 1).padStart(2, "0")}</text>
</svg>`;
  await writeFile(`web/public/images/calligraphy/${work.file}.svg`, svg);
}

const projectSvgs = {
  "personal-site": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
    <rect width="1200" height="800" fill="#afac9d"/>
    <rect x="110" y="90" width="980" height="620" rx="10" fill="#fcfaf5"/>
    <path d="M110 160H1090" stroke="#514549" stroke-width="3"/>
    <circle cx="160" cy="125" r="10" fill="#514549"/><circle cx="195" cy="125" r="10" fill="#afac9d"/>
    <circle cx="600" cy="280" r="75" fill="#afac9d"/><circle cx="600" cy="260" r="28" fill="#514549"/>
    <path d="M540 335C550 300 575 290 600 290C625 290 650 300 660 335" fill="#514549"/>
    <path d="M450 390H750" stroke="#514549" stroke-width="12"/>
    <path d="M510 425H690" stroke="#6a6063" stroke-width="5"/>
    <g transform="translate(230 510)"><rect width="160" height="110" fill="#afac9d"/><rect x="195" width="160" height="110" fill="#afac9d"/><rect x="390" width="160" height="110" fill="#f7f5ef"/><rect x="585" width="160" height="110" fill="#514549"/></g>
  </svg>`,
  "photo-journal": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
    <rect width="1200" height="800" fill="#f7f5ef"/>
    <rect x="95" y="85" width="1010" height="630" rx="10" fill="#fcfaf5"/>
    <text x="150" y="175" font-family="serif" font-size="54" fill="#514549">山间光线</text>
    <text x="150" y="215" font-family="sans-serif" font-size="18" letter-spacing="5" fill="#6a6063">PHOTO JOURNAL</text>
    <g transform="translate(150 275)"><g><rect width="400" height="330" fill="#afac9d"/><circle cx="290" cy="85" r="45" fill="#afac9d"/><path d="M0 280L150 95L265 235L330 155L400 245V330H0Z" fill="#514549"/><path d="M0 300L130 195L230 270L310 220L400 290V330H0Z" fill="#514549"/></g><g transform="translate(440)"><rect width="400" height="155" fill="#afac9d"/><path d="M0 130L120 35L210 120L300 55L400 130V155H0Z" fill="#afac9d"/><rect y="175" width="400" height="155" fill="#f7f5ef"/><circle cx="95" cy="250" r="42" fill="#514549"/><path d="M0 330L150 225L250 305L330 245L400 300V330H0Z" fill="#514549"/></g></g>
  </svg>`,
  "calligraphy-archive": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
    <rect width="1200" height="800" fill="#f7f5ef"/>
    <rect x="105" y="80" width="990" height="640" rx="10" fill="#fcfaf5"/>
    <g font-family="KaiTi, STKaiti, serif" text-anchor="middle" fill="#514549"><text x="330" y="330" font-size="190">宁</text><text x="330" y="520" font-size="190">静</text><text x="600" y="310" font-size="155">观</text><text x="600" y="475" font-size="155">山</text><text x="855" y="340" font-size="180">听</text><text x="855" y="530" font-size="180">雨</text></g>
    <g fill="#514549"><rect x="405" y="555" width="55" height="55"/><rect x="655" y="510" width="55" height="55"/><rect x="915" y="565" width="55" height="55"/></g>
    <path d="M490 145V640M745 145V640" stroke="#afac9d" stroke-width="2"/>
  </svg>`,
};

for (const [name, svg] of Object.entries(projectSvgs)) {
  await writeFile(`web/public/images/projects/${name}.svg`, svg);
}
