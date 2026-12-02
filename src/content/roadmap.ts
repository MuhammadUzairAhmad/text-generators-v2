export type ToolCategoryKey =
  | "unicode"
  | "social"
  | "frames"
  | "effects"
  | "signatures";

interface UpcomingToolItem {
  id: string;
  categoryKey: ToolCategoryKey;
  sampleOutput: string;
}

// Upcoming tools shown for user and search-engine awareness prior to tool rollout.
export const UPCOMING_TOOLS: UpcomingToolItem[] = [
  {
    id: "textStyles",
    categoryKey: "unicode",
    sampleOutput: "𝔗𝔢𝔵𝔱 𝔖𝔱𝔶𝔩𝔢𝔰 · 𝓣𝓮𝔁𝓽 · 𝕋𝕖𝕩𝕥",
  },
  {
    id: "fancyText",
    categoryKey: "social",
    sampleOutput: "꧁༺ 𝔉𝔞𝔫𝔠𝔶 𝔗𝔢𝔵𝔱 ༻꧂",
  },
  {
    id: "bracket",
    categoryKey: "frames",
    sampleOutput: "【Ｂ】【ｒ】【ａ】【ｃ】【ｋ】【ｅ】【ｔ】",
  },
  {
    id: "bold",
    categoryKey: "unicode",
    sampleOutput: "𝐁𝐨𝐥𝐝 𝐔𝐧𝐢𝐜𝐨𝐝𝐞 𝐋𝐞𝐭𝐭𝐞𝐫𝐬",
  },
  {
    id: "italic",
    categoryKey: "unicode",
    sampleOutput: "𝑆𝑙𝑎𝑛𝑡𝑒𝑑 𝐼𝑡𝑎𝑙𝑖𝑐 𝑇𝑒𝑥𝑡",
  },
  {
    id: "smallCaps",
    categoryKey: "unicode",
    sampleOutput: "ꜱᴍᴀʟʟ ᴄᴀᴘꜱ ʟᴇᴛᴛᴇʀꜱ",
  },
  {
    id: "cursive",
    categoryKey: "unicode",
    sampleOutput: "𝒞𝓊𝓇𝓈𝒾𝓋ℯ 𝒮𝒸𝓇𝒾𝓅𝓉",
  },
  {
    id: "glitch",
    categoryKey: "effects",
    sampleOutput: "G̸l̶i̵t̷c̸h̶ ̷T̸e̶x̵t̷",
  },
  {
    id: "cursed",
    categoryKey: "effects",
    sampleOutput: "C̸̛u̵̚r̶͠s̴̎e̵͛d̸̓",
  },
  {
    id: "signature",
    categoryKey: "signatures",
    sampleOutput: "Alex Morgan — 62 Fonts & Pad",
  },
  {
    id: "hashtag",
    categoryKey: "social",
    sampleOutput: "#Typography #Design #Tools",
  },
];
