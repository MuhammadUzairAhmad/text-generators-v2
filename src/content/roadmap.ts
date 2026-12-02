export type RoadmapPhaseId = "phase-2" | "phase-3" | "phase-4" | "phase-5" | "phase-6";

export interface RoadmapToolItem {
  id: string;
  phase: RoadmapPhaseId;
  weekBadge: string;
  status: "planned" | "live";
  href?: string;
  sampleOutput: string;
  toneClass: string;
}

// Phase 1 keeps all tools as non-clickable roadmap previews until each phase launches.
export const ROADMAP_TOOLS: RoadmapToolItem[] = [
  {
    id: "textStyles",
    phase: "phase-2",
    weekBadge: "Phase 2 · Week 2",
    status: "planned",
    sampleOutput: "𝔗𝔢𝔵𝔱 𝔖𝔱𝔶𝔩𝔢𝔰 · 𝓣𝓮𝔁𝓽 · 𝕋𝕖𝕩𝕥",
    toneClass: "bg-[#eaf5f9]",
  },
  {
    id: "fancyText",
    phase: "phase-2",
    weekBadge: "Phase 2 · Week 2",
    status: "planned",
    sampleOutput: "꧁༺ 𝔉𝔞𝔫𝔠𝔶 𝔗𝔢𝔵𝔱 ༻꧂",
    toneClass: "bg-[#f8f3f4]",
  },
  {
    id: "bracket",
    phase: "phase-2",
    weekBadge: "Phase 2 · Week 2",
    status: "planned",
    sampleOutput: "【Ｂ】【ｒ】【ａ】【ｃ】【ｋ】【ｅ】【ｔ】",
    toneClass: "bg-[#faf5e9]",
  },
  {
    id: "bold",
    phase: "phase-3",
    weekBadge: "Phase 3 · Week 3",
    status: "planned",
    sampleOutput: "𝐁𝐨𝐥𝐝 𝐔𝐧𝐢𝐜𝐨𝐝𝐞 𝐋𝐞𝐭𝐭𝐞𝐫𝐬",
    toneClass: "bg-[#eff6f5]",
  },
  {
    id: "italic",
    phase: "phase-3",
    weekBadge: "Phase 3 · Week 3",
    status: "planned",
    sampleOutput: "𝑆𝑙𝑎𝑛𝑡𝑒𝑑 𝐼𝑡𝑎𝑙𝑖𝑐 𝑇𝑒𝑥𝑡",
    toneClass: "bg-[#fff0e7]",
  },
  {
    id: "smallCaps",
    phase: "phase-3",
    weekBadge: "Phase 3 · Week 3",
    status: "planned",
    sampleOutput: "ꜱᴍᴀʟʟ ᴄᴀᴘꜱ ʟᴇᴛᴛᴇʀꜱ",
    toneClass: "bg-[#f9f5ea]",
  },
  {
    id: "cursive",
    phase: "phase-3",
    weekBadge: "Phase 3 · Week 3",
    status: "planned",
    sampleOutput: "𝒞𝓊𝓇𝓈𝒾𝓋ℯ 𝒮𝒸𝓇𝒾𝓅𝓉",
    toneClass: "bg-[#faf5e9]",
  },
  {
    id: "glitch",
    phase: "phase-4",
    weekBadge: "Phase 4 · Week 4",
    status: "planned",
    sampleOutput: "G̸l̶i̵t̷c̸h̶ ̷T̸e̶x̵t̷",
    toneClass: "bg-[#eaf5f9]",
  },
  {
    id: "cursed",
    phase: "phase-4",
    weekBadge: "Phase 4 · Week 4",
    status: "planned",
    sampleOutput: "C̸̛u̵̚r̶͠s̴̎e̵͛d̸̓",
    toneClass: "bg-[#f8f3f4]",
  },
  {
    id: "signature",
    phase: "phase-5",
    weekBadge: "Phase 5 · Week 5",
    status: "planned",
    sampleOutput: "Alex Morgan — 62 Fonts & Pad",
    toneClass: "bg-[#eff6f5]",
  },
  {
    id: "hashtag",
    phase: "phase-5",
    weekBadge: "Phase 5 · Week 5",
    status: "planned",
    sampleOutput: "#Typography #Design #Tools",
    toneClass: "bg-[#fff0e7]",
  },
];
