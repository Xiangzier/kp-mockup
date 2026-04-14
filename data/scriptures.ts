export type KangyurCategory = "經部" | "律部" | "般若部";
export type TengyurCategory =
  | "禮讚部"
  | "般若部"
  | "中觀部"
  | "經疏部"
  | "唯識部"
  | "阿毘達磨部"
  | "律部"
  | "本生部"
  | "書翰部"
  | "因明部"
  | "聲明部"
  | "醫方明部"
  | "工巧明部"
  | "雜部"
  | "修身部"
  | "阿底沙小部集";

export type Collection = "甘珠爾" | "丹珠爾";

export interface Scripture {
  toh: string;
  title: string;
  collection: Collection;
  category: KangyurCategory | TengyurCategory;
  summary: string;
}

export const kangyurCollections: KangyurCategory[] = [
  "經部",
  "律部",
  "般若部",
];

export const tengyurCollections: TengyurCategory[] = [
  "禮讚部",
  "般若部",
  "中觀部",
  "經疏部",
  "唯識部",
  "阿毘達磨部",
  "律部",
  "本生部",
  "書翰部",
  "因明部",
  "聲明部",
  "醫方明部",
  "工巧明部",
  "雜部",
  "修身部",
  "阿底沙小部集",
];

export const scriptures: Scripture[] = [
  {
    toh: "Toh0020",
    title: "《聖般若波羅蜜多二十五門大乘經》",
    collection: "甘珠爾",
    category: "般若部",
    summary:
      "本經闡述般若波羅蜜多之二十五門，揭示大乘空性智慧的甚深義理，引導修行者趣入般若正見。",
  },
  {
    toh: "Toh0023",
    title: "《一切如來母一字般若波羅蜜多經》",
    collection: "甘珠爾",
    category: "般若部",
    summary:
      "以一字總攝般若波羅蜜多之精義，開示一切如來之母——般若智慧的究竟法門。",
  },
  {
    toh: "Toh4011",
    title: "《普賢行願品龍樹釋》",
    collection: "丹珠爾",
    category: "經疏部",
    summary:
      "龍樹菩薩對《普賢行願品》的疏釋，闡明普賢十大願王的深層義理與修持方法。",
  },
  {
    toh: "Toh4045",
    title: "《菩薩戒品釋》",
    collection: "丹珠爾",
    category: "唯識部",
    summary:
      "詳細解說菩薩戒律之各項學處，為大乘行者持守菩薩戒提供系統性的指導。",
  },
  {
    toh: "Toh3992",
    title: "《大乘伽耶山頂經疏》",
    collection: "丹珠爾",
    category: "經疏部",
    summary:
      "對《伽耶山頂經》的詳盡疏解，闡釋大乘修道次第及菩薩行的核心要義。",
  },
];
