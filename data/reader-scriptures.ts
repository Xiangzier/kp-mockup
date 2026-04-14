// ── Types ──

export type ContentLanguage =
  | "zh_hant_classical"
  | "zh_hant_modern"
  | "zh_hans_modern"
  | "tibetan";

export type SecondaryLanguage = ContentLanguage | "off";

export interface Footnote {
  marker: string;
  text: string;
}

export interface GlossaryItem {
  term: string;
  sanskrit: string;
  tibetan: string;
  definition: string;
}

export interface TOCItem {
  id: string;
  title: string;
  segment: number;
}

export interface ScriptureSegment {
  id: number;
  tibetan?: string;
  zh_hant_classical?: string;
  zh_hant_modern?: string;
  zh_hans_modern?: string;
  footnotes?: Footnote[];
}

export interface Scripture {
  id: string;
  tohoku: string;
  title: {
    tibetan: string;
    zh_hant_classical: string;
    zh_hant_modern: string;
    zh_hans_modern: string;
  };
  availableLanguages: ContentLanguage[];
  foreword?: {
    contentZhHant?: string;
    contentZhHans?: string;
    footnotes?: Footnote[];
  };
  segments: ScriptureSegment[];
  glossary: GlossaryItem[];
  toc: TOCItem[];
  audioUrl?: string;
  connectedTexts?: {
    eighty_four_thousand?: { url: string; title_en: string };
    cbeta?: { t_number: string; translator: string; url: string }[];
  };
}

// ── Helpers ──

export function getSegmentText(
  segment: ScriptureSegment,
  lang: ContentLanguage
): string | undefined {
  switch (lang) {
    case "tibetan":
      return segment.tibetan;
    case "zh_hant_classical":
      return segment.zh_hant_classical;
    case "zh_hant_modern":
      return segment.zh_hant_modern;
    case "zh_hans_modern":
      return segment.zh_hans_modern;
    default:
      return undefined;
  }
}

export function isTibetanLanguage(
  lang: ContentLanguage | SecondaryLanguage
): boolean {
  return lang === "tibetan";
}

export function getDisplayTitle(scripture: Scripture): string {
  return scripture.title.zh_hant_classical;
}

// ── Scripture Data: Toh0020 ──

const toh0020: Scripture = {
  id: "toh0020",
  tohoku: "Toh0020",
  title: {
    tibetan:
      "འཕགས་པ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོ་ཉི་ཤུ་རྩ་ལྔ་པ་ཞེས་བྱ་བ་ཐེག་པ་ཆེན་པོའི་མདོ",
    zh_hant_classical: "《聖般若波羅蜜多二十五門大乘經》",
    zh_hant_modern: "《聖般若波羅蜜多二十五門大乘經》",
    zh_hans_modern: "《圣般若波罗蜜多二十五门大乘经》",
  },
  availableLanguages: [
    "tibetan",
    "zh_hant_classical",
    "zh_hant_modern",
    "zh_hans_modern",
  ],
  foreword: {
    contentZhHant: `佛陀在須彌山頂諸天夜居處，與諸大比丘、菩薩、諸天、非人鬼神等共處之時，透過二十五法，向以祕密主金剛手菩薩為首的大眾宣說此一般若波羅蜜多的口訣教授。

原經並無跋文，也不屬於傳統所謂《十七部母子般若經》（ཡུབ་སྲས་བཅུ་བདུན）之一。根據負責執行德格大藏經編纂工作的徐欽．楚臣仁欽（ཞུ་ཆེན་ལོ་ཙཱ་བ་ཚུལ་ཆེན་རིན་ཆེན། 1697-1774）考證，本經是由班智達無垢友（Vimalamitra, circa 8th）所整理的（དག་པར་མཛད），其序分情節可見於桑耶寺「遍淨轉繞殿」（བསམ་ཡས་དགེ་རྒྱས་ཀྱི་སྐོར་ཁང）上方壁面的繪畫中；我們可據此推測，在18世紀編纂德格版大藏經時，藏地的學者們是認同本經屬於「前譯時期譯作」的。徐欽亦指出，本經並未收入蔡巴噶舉版本《甘珠爾》（ཚལ་བ་བཀའ་འགྱུར）的「般若部」，而是收入蔡巴版大藏經的「十萬怛特羅部」（རྒྱུད་འབུམ）之中。此外，從本經所列聞法眷屬的身分以及經文中出現專屬密宗的詞彙（如：「大焰」[འབར་བ་ཆེན་པོ]）等證據加以考量，本經很可能係屬密宗經典。`,
    contentZhHans: `佛陀在须弥山顶诸天夜居处，与诸大比丘、菩萨、诸天、非人鬼神等共处之时，透过二十五法，向以秘密主金刚手菩萨为首的大众宣说此一般若波罗蜜多的口诀教授。

原经并无跋文，也不属于传统所谓《十七部母子般若经》（ཡུབ་སྲས་བཅུ་བདུན）之一。根据负责执行德格大藏经编纂工作的徐钦·楚臣仁钦（ཞུ་ཆེན་ལོ་ཙཱ་བ་ཚུལ་ཆེན་རིན་ཆེན། 1697-1774）考证，本经是由班智达无垢友（Vimalamitra, circa 8th）所整理的（དག་པར་མཛད），其序分情节可见于桑耶寺"遍净转绕殿"（བསམ་ཡས་དགེ་རྒྱས་ཀྱི་སྐོར་ཁང）上方壁面的绘画中；我们可据此推测，在18世纪编纂德格版大藏经时，藏地的学者们是认同本经属于"前译时期译作"的。徐钦亦指出，本经并未收入蔡巴噶举版本《甘珠尔》（ཚལ་བ་བཀའ་འགྱུར）的"般若部"，而是收入蔡巴版大藏经的"十万怛特罗部"（རྒྱུད་འབུམ）之中。此外，从本经所列闻法眷属的身分以及经文中出现专属密宗的词汇（如："大焰"[འབར་བ་ཆེན་པོ]）等证据加以考量，本经很可能系属密宗经典。`,
    footnotes: [],
  },

  toc: [
    { id: "title", title: "經題", segment: 1 },
    { id: "homage", title: "禮敬", segment: 4 },
    { id: "setting", title: "法會因緣", segment: 5 },
    { id: "vajrapani", title: "金剛手赴會", segment: 6 },
    { id: "teaching", title: "世尊開示", segment: 7 },
    { id: "gates", title: "二十五門", segment: 8 },
    { id: "rejoice", title: "聞法歡喜", segment: 34 },
    { id: "colophon", title: "經題與跋", segment: 35 },
  ],

  segments: [
    // 1 — Sanskrit title (Tibetan + scriptural languages only)
    {
      id: 1,
      tibetan:
        "༄༅༅། །རྒྱ་གར་སྐད་དུ། །ཨཱརྱ་པཉྩ་བིངྴ་ཏི་ཀ་པྲཛྙཱ་པཱ་ར་མི་ཏཱ་མུ་ཁ་ནཱ་མ་མ་ཧཱ་ཡཱ་ན་སཱུ་ཏྲ།",
      zh_hant_classical:
        "梵語：Āryapañcaviṃśatikaprajñāpāramitāmukhanāmamahāyānasūtra.",
    },
    // 2 — Tibetan title (Tibetan + scriptural languages only)
    {
      id: 2,
      tibetan:
        "བོད་སྐད་དུ། འཕགས་པ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོ་ཉི་ཤུ་རྩ་ལྔ་པ་ཞེས་བྱ་བ་ཐེག་པ་ཆེན་པོའི་མདོ།",
      zh_hant_classical:
        "藏譯：'phags pa shes rab kyi pha rol tu phyin pa'i sgo nyi shu rtsa lnga pa zhe bya ba theg pa chen po'i mdo/",
    },
    // 3 — Chinese title
    {
      id: 3,
      zh_hant_classical: "漢譯：聖般若波羅蜜多二十五門大乘經",
      zh_hant_modern: "聖般若波羅蜜多二十五門大乘經",
      zh_hans_modern: "圣般若波罗蜜多二十五门大乘经",
    },
    // 4 — Homage
    {
      id: 4,
      tibetan:
        "སངས་རྒྱས་དང་། བྱང་ཆུབ་སེམས་དཔའ་ཐམས་ཅད་ལ་ཕྱག་འཚལ་ལོ། །",
      zh_hant_classical: "頂禮一切佛菩薩。",
      zh_hant_modern: "頂禮一切佛菩薩。",
      zh_hans_modern: "顶礼一切佛菩萨。",
    },
    // 5 — Setting
    {
      id: 5,
      tibetan:
        "འདི་སྐད་བདག་གིས་ཐོས་པ་དུས་གཅིག་ན། །བཅོམ་ལྡན་འདས་རི་རབ་ཀྱི་ཟོམ་ལ་ལྷ་ཐམས་ཅད་ཀྱི་མཚན་མོའི་གནས་ན་བྱང་ཆུབ་སེམས་དཔའ་བྱེ་བ་ཁྲག་ཁྲིག་འབུམ་ཕྲག་དུ་མ་དང་ཐབས་ཅིག་ཏུ་བཞུགས་ཏེ། དེ་ནས་བཅོམ་ལྡན་འདས་ལྷ་དང། ལྷའི་བུ་དང་། ལྷ་མ་ཡིན་དང་། རླུང་ལྷ་དང་། ནམ་མཁའ་ལྡིང་དང་། ཀླུ་དང་། གནོད་སྦྱིན་དང་། མིའམ་ཅི་དང་། སྲིན་པོ་དང་། རིག་སྔགས་འཆང་ཐམས་ཅད་དང་། འབྱུང་པོ་དང་། ལོག་འདྲེན་དང་། ཤ་ཟ་དང་། སྣང་བ་དང་། མི་སྣང་བའི་མ་མོའི་ཚོགས་ཤིན་ཏུ་མང་ཞིང་རྒྱ་ཆེ་བ་དཔག་ཚད་ལྔའི་དཀྱིལ་འཁོར་དུ་འདུས་པ་ཤ་སྟག་དང་། དགེ་སློང་སྟོང་ཉིས་བརྒྱ་ལྔ་བཅུས་བསྐོར་ཅིང་མདུན་དུ་བདར་ནས་ཆོས་སྟོན་ཏོ། །",
      zh_hant_classical:
        "如是我聞：一時，世尊在須彌山頂諸天夜居處，與無量百千萬億菩薩俱。爾時一切諸天、天子、阿修羅、風神、迦樓羅、龍、夜叉、緊那羅、羅剎、持明咒者，及諸部多、邪師、畢舍遮、有形無形鬼母大眾等，極多甚廣，悉皆集會於此五百由旬道場；亦有比丘千二百五十人，周匝圍遶，列坐於前。［世尊］即為說法。",
      zh_hant_modern:
        "如是我聞，一時，世尊在須彌山頂、一切天人夜間的居所，與百千萬億菩薩共會一處。所有的天人、天子、阿修羅、風神、迦樓羅、龍、夜叉、緊那羅、羅剎以及持明咒者，還有極為廣大眾多的魑魅魍魎、顛倒的導師、畢舍遮、有形鬼母、無形鬼母等大眾圍繞在世尊身旁，［他們］全都聚集於這處廣達五百由旬的道場之中。［此外也有］一千二百五十位比丘圍繞著［世尊］，位列前方。隨後，［世尊］開始說法。",
      zh_hans_modern:
        "如是我闻，一时，世尊在须弥山顶、一切天人夜间的居所，与百千万亿菩萨共会一处。所有的天人、天子、阿修罗、风神、迦楼罗、龙、夜叉、紧那罗、罗刹以及持明咒者，还有极为广大众多的魑魅魍魉、颠倒的导师、毕舍遮、有形鬼母、无形鬼母等大众围绕在世尊身旁，［他们］全都聚集于这处广达五百由旬的道场之中。［此外也有］一千二百五十位比丘围绕着［世尊］，位列前方。随后，［世尊］开始说法。",
      footnotes: [
        {
          marker: "3",
          text: "「須彌山頂」即帝釋天主所居之善見城（Sudarśana），為三十三天之中心。",
        },
      ],
    },
    // 6 — Vajrapani arrives
    {
      id: 6,
      tibetan:
        "དེ་ནས་བྱང་ཆུབ་སེམས་དཔའ་སེམས་དཔའ་ཆེན་པོ་ལག་ན་རྡོ་རྗེ་རྡོ་རྗེའི་རིགས་ཐམས་ཅད་ཀྱིས་ཡོངས་སུ་བསྐོར་ཅིང་། རིག་པའི་ཚོགས་དང་། ཕྱག་རྒྱའི་ཚོགས་དེ་དག་ཐམས་ཅད་དང་། རིག་སྔགས་འཆང་བྱེ་བ་ཕྲག་དུ་མས་ཡོངས་སུ་བསྐོར་ནས་བཅོམ་ལྡན་འདས་ག་ལ་བ་དེར་སོང་སྟེ་ཕྱིན་ནས། བར་སྣང་ལས་བབས་ནས་བཅོམ་ལྡན་འདས་ཀྱི་ཞབས་ལ་མགོ་བོས་ཕྱག་འཚལ་ཏེ། བཅོམ་ལྡན་འདས་ལ་ལན་གསུམ་བསྐོར་བ་བྱས་ནས། ཕྱོགས་གཅིག་ཏུ་འདུག་པ་དང།",
      zh_hant_classical:
        "爾時金剛手菩薩摩訶薩為一切金剛部大眾圍遶，復為明者眾、手印眾及多俱胝持明咒者周匝圍遶，往詣世尊所，從空中下，禮世尊足，遶佛三匝，卻坐一面。",
      zh_hant_modern:
        "金剛手菩薩摩訶薩身邊圍繞著一切金剛部大眾，而一切明者大眾、手印大眾、數以千萬計的持明咒者們，也重重環繞著他。［他們］紛紛前往世尊所在之處，從天而降，以頭頂禮世尊的雙足，並轉繞世尊三圈後，便退坐於一旁。",
      zh_hans_modern:
        "金刚手菩萨摩诃萨身边围绕着一切金刚部大众，而一切明者大众、手印大众、数以千万计的持明咒者们，也重重环绕着他。［他们］纷纷前往世尊所在之处，从天而降，以头顶礼世尊的双足，并转绕世尊三圈后，便退坐于一旁。",
      footnotes: [
        {
          marker: "4",
          text: "「金剛手」（Vajrapāṇi）為八大菩薩之一，密法之主，持金剛杵護持佛法。",
        },
      ],
    },
    // 7 — Buddha begins teaching
    {
      id: 7,
      tibetan:
        "དེ་ནས་བཅོམ་ལྡན་འདས་ཀྱིས་གསང་བའི་བདག་པོ་ཆེན་པོ་ལག་ན་རྡོ་རྗེ་ལ་བཀའ་སྩལ་པ། གསང་བ་པའི་བདག་པོ་ཉི་ཤུ་རྩ་ལྔ་པོ་འདི་དག་ནི་ངའི་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོ་ཡིན་ནོ། །",
      zh_hant_classical:
        "爾時世尊告大祕密主金剛手曰：「祕密主！此等二十五法，是我之般若波羅蜜多門。",
      zh_hant_modern:
        "接著，世尊向大祕密主金剛手開示道：「祕密主！這二十五法，是我的般若波羅蜜多之門。",
      zh_hans_modern:
        "接着，世尊向大秘密主金刚手开示道：「秘密主！这二十五法，是我的般若波罗蜜多之门。",
    },
    // 8 — Homage before gates
    {
      id: 8,
      tibetan:
        "སངས་རྒྱས་དང་། བྱང་ཆུབ་སེམས་དཔའ་ཐམས་ཅད་ལ་ཕྱག་འཚལ་ལོ། །",
      zh_hant_classical: "「頂禮一切佛菩薩。",
      zh_hant_modern: "「頂禮一切佛菩薩。",
      zh_hans_modern: "「顶礼一切佛菩萨。",
    },
    // 7–31: The 25 gates
    {
      id: 9,
      tibetan:
        "ༀ་བྱང་ཆུབ་ཀྱི་སེམས་ཀྱི་རྡོ་རྗེ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡（Oṃ），菩提心金剛是般若波羅蜜多門；",
      zh_hant_modern: "嗡，菩提心金剛是般若波羅蜜多門；",
      zh_hans_modern: "嗡，菩提心金刚是般若波罗蜜多门；",
    },
    {
      id: 10,
      tibetan:
        "ༀ་ཀུན་ཏུ་བཟང་པོའི་སྤྱོད་པ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，普賢行是般若波羅蜜多門；",
      zh_hant_modern: "嗡，普賢行是般若波羅蜜多門；",
      zh_hans_modern: "嗡，普贤行是般若波罗蜜多门；",
    },
    {
      id: 11,
      tibetan:
        "ༀ་ཡིད་བཞིན་གྱི་ནོར་བུ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，如意寶是般若波羅蜜多門；",
      zh_hant_modern: "嗡，如意寶是般若波羅蜜多門；",
      zh_hans_modern: "嗡，如意宝是般若波罗蜜多门；",
    },
    {
      id: 12,
      tibetan:
        "ༀ་འགོག་པ་མེད་པ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，無滅是般若波羅蜜多門；",
      zh_hant_modern: "嗡，無滅是般若波羅蜜多門；",
      zh_hans_modern: "嗡，无灭是般若波罗蜜多门；",
    },
    {
      id: 13,
      tibetan:
        "ༀ་སྐྱེ་བར་འགྱུར་བ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，當生是般若波羅蜜多門；",
      zh_hant_modern: "嗡，當生是般若波羅蜜多門；",
      zh_hans_modern: "嗡，当生是般若波罗蜜多门；",
    },
    {
      id: 14,
      tibetan:
        "ༀ་རྣམ་པར་ཤེས་པ་ཐམས་ཅད་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，一切識是般若波羅蜜多門；",
      zh_hant_modern: "嗡，一切識是般若波羅蜜多門；",
      zh_hans_modern: "嗡，一切识是般若波罗蜜多门；",
    },
    {
      id: 15,
      tibetan:
        "ༀ་འབར་བ་ཆེན་པོའི་ཆོས་ཉིད་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，大燄法性是般若波羅蜜多門；",
      zh_hant_modern: "嗡，大燄法性是般若波羅蜜多門；",
      zh_hans_modern: "嗡，大焰法性是般若波罗蜜多门；",
    },
    {
      id: 16,
      tibetan:
        "ༀ་བརྩོན་འགྲུས་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，精進是般若波羅蜜多門；",
      zh_hant_modern: "嗡，精進是般若波羅蜜多門；",
      zh_hans_modern: "嗡，精进是般若波罗蜜多门；",
    },
    {
      id: 17,
      tibetan:
        "ༀ་ཐམས་ཅད་དུ་འགྲོ་བ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，遍行一切是般若波羅蜜多門；",
      zh_hant_modern: "嗡，遍行一切是般若波羅蜜多門；",
      zh_hans_modern: "嗡，遍行一切是般若波罗蜜多门；",
    },
    {
      id: 18,
      tibetan:
        "ༀ་རྡོ་རྗེ་ཐམས་ཅད་བརྟན་པའི་སེམས་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，金剛一切堅固心是般若波羅蜜多門；",
      zh_hant_modern: "嗡，金剛一切堅固心是般若波羅蜜多門；",
      zh_hans_modern: "嗡，金刚一切坚固心是般若波罗蜜多门；",
    },
    {
      id: 19,
      tibetan:
        "ༀ་དེ་བཞིན་གཤེགས་པ་ཐམས་ཅད་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，一切如來是般若波羅蜜多門；",
      zh_hant_modern: "嗡，一切如來是般若波羅蜜多門；",
      zh_hans_modern: "嗡，一切如来是般若波罗蜜多门；",
    },
    {
      id: 20,
      tibetan:
        "ༀ་རང་བཞིན་རྣམ་པར་དག་པའི་ཆོས་ཉིད་ཡེ་ཤེས་རྣམ་པར་དག་པ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，自性清淨之清淨法性智是般若波羅蜜多門；",
      zh_hant_modern: "嗡，自性清淨之清淨法性智是般若波羅蜜多門；",
      zh_hans_modern: "嗡，自性清净之清净法性智是般若波罗蜜多门；",
    },
    {
      id: 21,
      tibetan:
        "ༀ་ལས་རྣམ་པར་སྦྱོང་བ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，淨治業是般若波羅蜜多門；",
      zh_hant_modern: "嗡，淨治業是般若波羅蜜多門；",
      zh_hans_modern: "嗡，净治业是般若波罗蜜多门；",
    },
    {
      id: 22,
      tibetan:
        "ༀ་ངེས་པར་གནོད་མཛེས་རྡོ་རྗེ་ཅན་ཕཊ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical:
        "嗡，決定妙害具金剛之『泮吒』（phaṭ）字是般若波羅蜜多門；",
      zh_hant_modern:
        "嗡，決定妙害具金剛之『泮吒』（phaṭ）字是般若波羅蜜多門；",
      zh_hans_modern:
        "嗡，决定妙害具金刚之『泮吒』（phaṭ）字是般若波罗蜜多门；",
    },
    {
      id: 23,
      tibetan:
        "ༀ་འདོད་པ་ལ་འདོད་ཆགས་རྣམ་པར་དག་པ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，欲貪清淨是般若波羅蜜多門；",
      zh_hant_modern: "嗡，欲貪清淨是般若波羅蜜多門；",
      zh_hans_modern: "嗡，欲贪清净是般若波罗蜜多门；",
    },
    {
      id: 24,
      tibetan:
        "ༀ་མགྱོགས་པའི་རྡོ་རྗེ་ཅན་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，迅疾金剛是般若波羅蜜多門；",
      zh_hant_modern: "嗡，迅疾金剛是般若波羅蜜多門；",
      zh_hans_modern: "嗡，迅疾金刚是般若波罗蜜多门；",
    },
    {
      id: 25,
      tibetan:
        "ༀ་ཧཱུཾ་ཐམས་ཅད་དུ་འགྲོ་བ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，『吽』（hūṃ）行於一切是般若波羅蜜多門；",
      zh_hant_modern: "嗡，『吽』（hūm）行於一切是般若波羅蜜多門；",
      zh_hans_modern: "嗡，『吽』（hūm）行于一切是般若波罗蜜多门；",
    },
    {
      id: 26,
      tibetan:
        "ༀ་ཧྲཱིཿ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，『醯唎』（hrīh）是般若波羅蜜多門；",
      zh_hant_modern: "嗡，『醯唎』（hrīh）是般若波羅蜜多門；",
      zh_hans_modern: "嗡，『醯唎』（hrīh）是般若波罗蜜多门；",
    },
    {
      id: 27,
      tibetan:
        "ༀ་ཨ་ཞེས་བྱ་བའི་སྒོ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，『阿』（a）字門是般若波羅蜜多門；",
      zh_hant_modern: "嗡，『阿』（a）字門是般若波羅蜜多門；",
      zh_hans_modern: "嗡，『阿』（a）字门是般若波罗蜜多门；",
    },
    {
      id: 28,
      tibetan:
        "ༀ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，般若波羅蜜多是般若波羅蜜多門；",
      zh_hant_modern: "嗡，般若波羅蜜多是般若波羅蜜多門；",
      zh_hans_modern: "嗡，般若波罗蜜多是般若波罗蜜多门；",
    },
    {
      id: 29,
      tibetan:
        "ཨོཾ་ཨྃ་བ་ཧཱུྃ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，『暗縛吽』（aṃ va hūṃ）是般若波羅蜜多門；",
      zh_hant_modern: "嗡，『暗縛吽』（am va hūm）是般若波羅蜜多門；",
      zh_hans_modern: "嗡，『暗缚吽』（am va hūm）是般若波罗蜜多门；",
    },
    {
      id: 30,
      tibetan:
        "ༀ་ཨེ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，『伊』（e）是般若波羅蜜多門；",
      zh_hant_modern: "嗡，『伊』（e）是般若波羅蜜多門；",
      zh_hans_modern: "嗡，『伊』（e）是般若波罗蜜多门；",
    },
    {
      id: 31,
      tibetan:
        "ༀ་དེ་བཞིན་གཤེགས་པ་ཐམས་ཅད་ཀྱི་སྐུའི་མཆོག་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，一切如來最勝身是般若波羅蜜多門；",
      zh_hant_modern: "嗡，一切如來最勝身是般若波羅蜜多門；",
      zh_hans_modern: "嗡，一切如来最胜身是般若波罗蜜多门；",
    },
    {
      id: 32,
      tibetan:
        "ༀ་དེ་བཞིན་གཤེགས་པ་ཐམས་ཅད་ཀྱི་གསུང་རྣམ་པར་དག་པ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，一切如來清淨語是般若波羅蜜多門；",
      zh_hant_modern: "嗡，一切如來清淨語是般若波羅蜜多門；",
      zh_hans_modern: "嗡，一切如来清净语是般若波罗蜜多门；",
    },
    {
      id: 33,
      tibetan:
        "ༀ་དེ་བཞིན་གཤེགས་པ་ཐམས་ཅད་ཀྱི་ཐུགས་རྡོ་རྗེ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོའོ། །",
      zh_hant_classical: "嗡，一切如來意金剛是般若波羅蜜多門。」",
      zh_hant_modern: "嗡，一切如來意金剛是般若波羅蜜多門。」",
      zh_hans_modern: "嗡，一切如来意金刚是般若波罗蜜多门。」",
    },
    // 34 — Rejoicing
    {
      id: 34,
      tibetan:
        "བཅོམ་ལྡན་འདས་ཀྱིས་དེ་སྐད་ཅེས་བཀའ་སྩལ་པ་ནས། བྱུང་ཆུབ་སེམས་དཔའ་སེམས་དཔའ་ཆེན་པོ་ལག་ན་རྡོ་རྗེ་དང་། ཐམས་ཅད་དང་ལྡན་པའི་འཁོར་དེ་དག་དང་། ལྷ་དང་། མི་དང་། ལྷ་མ་ཡིན་དང་། དྲི་ཟར་བཅས་པའི་འཇིག་རྟེན་ཡི་རངས་ཏེ། འཅོམ་ལྡན་འདས་ཀྱིས་གསུངས་པ་ལ་མངོན་པར་བསྟོད་དོ༎ ༎",
      zh_hant_classical:
        "世尊說是語已，金剛手菩薩摩訶薩及諸眷屬、天、人、阿修羅、乾闥婆等世間［大眾］，皆大歡喜，於世尊所說，稱揚讚歎。",
      zh_hant_modern:
        "世尊給予此番開示後，金剛手菩薩摩訶薩及一切眷屬大眾，天、人、阿修羅、乾闥婆等世間大眾皆大歡喜，咸皆稱揚讚歎世尊所言。",
      zh_hans_modern:
        "世尊给予此番开示后，金刚手菩萨摩诃萨及一切眷属大众，天、人、阿修罗、乾闼婆等世间大众皆大欢喜，咸皆称扬赞叹世尊所言。",
    },
    // 35 — Colophon
    {
      id: 35,
      tibetan:
        "འཕགས་པ་ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པའི་སྒོ་ཉི་ཤུ་རྩ་ལྔ་པ་ཞེས་བྱ་བ་ཐེག་པ་ཆེན་པོའི་མདོ་རྫོགས་སོ༎ ༎ སྐད་གསར་ཆད་ཀྱིས་བཅོས་ནས་གཏན་ལ་ཕབ་པ༎ ༎",
      zh_hant_classical:
        "聖般若波羅蜜多二十五門大乘經　［跋］依釐訂後之新字改定並抉擇",
      zh_hant_modern:
        "聖般若波羅蜜多二十五門大乘經　［跋］依釐訂後之新字改定並抉擇",
      zh_hans_modern:
        "圣般若波罗蜜多二十五门大乘经　［跋］依厘订后之新字改定并抉择",
    },
  ],

  glossary: [
    {
      term: "般若波羅蜜多",
      sanskrit: "Prajñāpāramitā",
      tibetan: "ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པ",
      definition:
        "智慧到彼岸。六波羅蜜多之第六，大乘佛法的核心——超越世間分別的究竟智慧。",
    },
    {
      term: "金剛手",
      sanskrit: "Vajrapāṇi",
      tibetan: "ལག་ན་རྡོ་རྗེ",
      definition:
        "八大菩薩之一，持金剛杵者，為密法之主，護持佛法的大力菩薩。",
    },
    {
      term: "菩提心",
      sanskrit: "Bodhicitta",
      tibetan: "བྱང་ཆུབ་ཀྱི་སེམས",
      definition:
        "覺悟之心。為利益一切眾生而誓願成佛的殊勝發心，大乘修行的根本動力。",
    },
    {
      term: "如來",
      sanskrit: "Tathāgata",
      tibetan: "དེ་བཞིན་གཤེགས་པ",
      definition:
        "佛的十號之一，意為「如實而來」或「如實而去」，指證悟真如實相的覺者。",
    },
    {
      term: "普賢",
      sanskrit: "Samantabhadra",
      tibetan: "ཀུན་ཏུ་བཟང་པོ",
      definition:
        "普遍賢善之意。普賢菩薩以大行願著稱，代表一切諸佛的廣大行願。",
    },
    {
      term: "由旬",
      sanskrit: "Yojana",
      tibetan: "དཔག་ཚད",
      definition:
        "古印度計量距離的單位，約相當於七至十六公里，經中常用以形容極廣大的空間。",
    },
    {
      term: "阿修羅",
      sanskrit: "Asura",
      tibetan: "ལྷ་མ་ཡིན",
      definition:
        "六道之一，非天。福報似天而因嫉妒瞋恚而不及天人，常與天人爭鬥。",
    },
    {
      term: "迦樓羅",
      sanskrit: "Garuḍa",
      tibetan: "ནམ་མཁའ་ལྡིང",
      definition:
        "金翅鳥，天龍八部之一。以龍為食的巨大神鳥，象徵降伏煩惱的力量。",
    },
  ],

  audioUrl: "/audio-placeholder.mp3",

  connectedTexts: {
    eighty_four_thousand: {
      url: "https://read.84000.co/translation/toh20.html",
      title_en:
        "The Noble Mahāyāna Sūtra on the Twenty-Five Doors of the Perfection of Wisdom",
    },
  },
};

// ── Export ──

export const scriptures: Record<string, Scripture> = {
  toh0020: toh0020,
};

export function getScripture(id: string): Scripture | undefined {
  return scriptures[id];
}
