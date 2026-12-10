const translations = {
  en: {
    description: "Causo Studio makes indie games and tools for making them. Explore the studio’s approach, its game Quebranto, and its open-source work.",
    skip: "Skip to content",
    navigation: "Main navigation",
    language: "Page language",
    studio: "The studio",
    projects: "Projects",
    hero: "Indie games and the tools to make them.",
    meetStudio: "Get to know the studio",
    logo: "Causo Studio seal with pencil-drawn flowers, leaves, and buildings",
    coopTitle: "Playing together",
    coop: "A second controller is an invitation to whoever’s nearby. That’s what draws the studio to local co-op adventures, including split-screen play. Playing together can turn into a story only the people who were there can tell.",
    storiesTitle: "Stories worth exploring",
    stories: "A song, a landscape, or a tale heard in passing can be the beginning of a world. Playing is a way to discover what lies behind those details, a little at a time.",
    brandTitle: "Between flowers and façades",
    brand: "In the logo, flowers grow taller than the buildings, and the façades lean the other way. One drawing holds both the city where the work takes shape and the places the stories come from.",
    gameImage: "A werewolf in a cattle pen under the night sky in Quebranto",
    gameCategory: "In development · Windows and macOS",
    game: "A soulslike rooted in Brazilian folklore.",
    gameLink: "Explore Quebranto",
    toolCategory: "Open-source tool",
    tool: "A multiplayer backend written in Go that runs on your own infrastructure.",
    toolLink: "View the project on GitHub",
    contact: "Contact",
  },
  ja: {
    description: "Causo Studioは、インディーゲームとゲーム制作ツールを手がけるスタジオです。スタジオの考え方や『Quebranto』、オープンソースのプロジェクトをご紹介します。",
    skip: "本文へ移動",
    navigation: "メインナビゲーション",
    language: "表示言語",
    studio: "スタジオについて",
    projects: "プロジェクト",
    hero: "インディーゲームと、その制作を支えるツール。",
    meetStudio: "スタジオを知る",
    logo: "花や葉、街並みを鉛筆で描いたCauso Studioのロゴ",
    coopTitle: "一緒に遊ぶ",
    coop: "コントローラーがもうひとつあれば、そばにいる人を誘えます。そんなきっかけから、画面分割など、同じ場所で一緒に遊べる冒険に惹かれます。一緒に遊んだ時間が、その場にいた人たちにしか語れない物語になることもあります。",
    storiesTitle: "その先が気になる物語",
    stories: "ふと耳にした歌や昔話、目に留まった風景。そんな小さなきっかけから、ひとつの世界が始まることがあります。遊びながら、その断片の向こうにあるものを少しずつ見つけていきます。",
    brandTitle: "花と街並みのあいだ",
    brand: "ロゴの花は建物をしのぐほど大きく、街並みは花とは別の向きに傾いています。一枚の絵の中に、作品をつくる街と、物語が生まれる場所が収まっています。",
    gameImage: "夜空の下、家畜の囲い場に立つ人狼（『Quebranto』）",
    gameCategory: "開発中のゲーム · Windows／macOS",
    game: "ブラジルの民間伝承を題材にしたソウルライク。",
    gameLink: "Quebrantoを知る",
    toolCategory: "オープンソースツール",
    tool: "自前のインフラで運用できる、Go製のマルチプレイヤー用バックエンド。",
    toolLink: "GitHubでプロジェクトを見る",
    contact: "お問い合わせ",
  },
};

const defaultLanguage = "pt-BR";
const storageKey = "causo-studio-language";

export function initLanguages() {
  const select = document.querySelector("#language");
  const elements = [...document.querySelectorAll("[data-copy]")].map((element) => {
    const attribute = element.dataset.copyAttr;
    return {
      element,
      attribute,
      key: element.dataset.copy,
      original: attribute ? element.getAttribute(attribute) : element.textContent,
    };
  });

  function applyLanguage(language) {
    const copy = translations[language];
    for (const { element, attribute, key, original } of elements) {
      const value = copy?.[key] ?? original;
      if (attribute) element.setAttribute(attribute, value);
      else element.textContent = value;
    }
    document.documentElement.lang = language;
    select.value = language;
  }

  let language = defaultLanguage;
  try {
    const saved = localStorage.getItem(storageKey);
    if (Object.hasOwn(translations, saved)) language = saved;
  } catch {
    // The selector also works without storage.
  }

  applyLanguage(language);
  select.hidden = false;
  select.addEventListener("change", () => {
    applyLanguage(select.value);
    try {
      localStorage.setItem(storageKey, select.value);
    } catch {
      // Keep the language selection for this visit.
    }
  });
}
