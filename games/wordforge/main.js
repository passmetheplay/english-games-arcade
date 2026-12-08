// WordForge v2.0 — Real-time Paper-Cut Letterpress Arcade
// Real countdown timer, Combo & Fever mode, VIP orders, Hint power-up, 4 themed stages & auto TTS.
(() => {
  const params = new URLSearchParams(location.search);
  const $ = (s) => document.querySelector(s);
  const A = window.GAAudio;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lang = params.get('lang') === 'en' ? 'en' : 'zh-CN';

  // ---------- Dictionary & 4 Progressive Stages ----------
  const TILES = {
    tele:  { text: 'tele-',  en: 'far',       zh: '远距离', icon: 'far' },
    micro: { text: 'micro-', en: 'tiny',      zh: '微小',   icon: 'tiny' },
    auto:  { text: 'auto-',  en: 'self',      zh: '自己',   icon: 'self' },
    photo: { text: 'photo-', en: 'light',     zh: '光线',   icon: 'spark' },
    bio:   { text: 'bio-',   en: 'life',      zh: '生命',   icon: 'leaf' },
    geo:   { text: 'geo-',   en: 'earth',     zh: '地球',   icon: 'globe' },
    re:    { text: 're-',    en: 'again',     zh: '再次',   icon: 'loop' },
    pre:   { text: 'pre-',   en: 'before',    zh: '预先',   icon: 'rewind' },
    un:    { text: 'un-',    en: 'undo',      zh: '解开/反', icon: 'undo' },
    ex:    { text: 'ex-',    en: 'out',       zh: '向外',   icon: 'out' },
    im:    { text: 'im-',    en: 'in',        zh: '向内',   icon: 'in' },
    trans: { text: 'trans-', en: 'across',    zh: '跨越',   icon: 'across' },
    sun:   { text: 'sun',    en: 'sun',       zh: '太阳',   icon: 'sun' },
    moon:  { text: 'moon',   en: 'moon',      zh: '月亮',   icon: 'moon' },
    rain:  { text: 'rain',   en: 'rain',      zh: '雨水',   icon: 'rain' },
    snow:  { text: 'snow',   en: 'snow',      zh: '雪花',   icon: 'snow' },
    foot:  { text: 'foot',   en: 'foot',      zh: '脚',     icon: 'foot' },
    sub:   { text: 'sub-',   en: 'under',     zh: '在下方', icon: 'down' },
    over:  { text: 'over-',  en: 'above',     zh: '越过',   icon: 'over' },
    in:    { text: 'in-',    en: 'inside',    zh: '室内/内', icon: 'inside' },
    out:   { text: 'out-',   en: 'outside',   zh: '户外/外', icon: 'outside' },

    scope:  { text: '-scope',  en: 'look',   zh: '看/镜', icon: 'eye' },
    phone:  { text: '-phone',  en: 'sound',  zh: '声音',  icon: 'sound' },
    graph:  { text: '-graph',  en: 'write',  zh: '写/绘', icon: 'pen' },
    logy:   { text: '-logy',   en: 'study',  zh: '学科',  icon: 'book' },
    port:   { text: '-port',   en: 'carry',  zh: '运送',  icon: 'box' },
    view:   { text: '-view',   en: 'see',    zh: '观看',  icon: 'eye' },
    lock:   { text: '-lock',   en: 'lock',   zh: '锁具',  icon: 'lock' },
    pack:   { text: '-pack',   en: 'pack',   zh: '打包',  icon: 'bag' },
    light:  { text: 'light',   en: 'light',  zh: '光芒',  icon: 'beam' },
    coat:   { text: 'coat',    en: 'coat',   zh: '外套',  icon: 'coat' },
    ball:   { text: 'ball',    en: 'ball',   zh: '球',    icon: 'ball' },
    way:    { text: 'way',     en: 'path',   zh: '道路',  icon: 'road' },
    marine: { text: '-marine', en: 'sea',    zh: '海洋',  icon: 'wave' },
    flow:   { text: 'flow',    en: 'stream', zh: '流动',  icon: 'flow' },
    door:   { text: 'door',    en: 'door',   zh: '门户',  icon: 'door' },
  };

  const WORDS = {
    telescope:  { a: 'tele',  b: 'scope',  ipa: '/ˈtel.ɪ.skoʊp/',   en: 'telescope',  zh: '望远镜',   clueEn: 'Look at far-away stars',       clueZh: '观测遥远星空的仪器', who: 'astro' },
    microscope: { a: 'micro', b: 'scope',  ipa: '/ˈmaɪ.krə.skoʊp/', en: 'microscope', zh: '显微镜',   clueEn: 'Look at tiny hidden cells',    clueZh: '观察微小细胞的仪器', who: 'doc' },
    telephone:  { a: 'tele',  b: 'phone',  ipa: '/ˈtel.ɪ.foʊn/',    en: 'telephone',  zh: '电话',     clueEn: 'Carry a voice far away',       clueZh: '把声音传到远方',     who: 'courier' },
    microphone: { a: 'micro', b: 'phone',  ipa: '/ˈmaɪ.krə.foʊn/',  en: 'microphone', zh: '麦克风',   clueEn: 'Boost a tiny whisper',         clueZh: '放大细微声音的话筒', who: 'singer' },
    autograph:  { a: 'auto',  b: 'graph',  ipa: '/ˈɔː.tə.ɡræf/',    en: 'autograph',  zh: '亲笔签名', clueEn: 'Name written by oneself',      clueZh: '本人亲手写下的签名', who: 'singer' },
    photograph: { a: 'photo', b: 'graph',  ipa: '/ˈfoʊ.tə.ɡræf/',   en: 'photograph', zh: '照片',     clueEn: 'Picture drawn with light',     clueZh: '用光线绘出的照片',   who: 'kid' },
    telegraph:  { a: 'tele',  b: 'graph',  ipa: '/ˈtel.ɪ.ɡræf/',    en: 'telegraph',  zh: '电报',     clueEn: 'Send written signals afar',    clueZh: '远距离发出的电报',   who: 'courier' },
    biology:    { a: 'bio',   b: 'logy',   ipa: '/baɪˈɒl.ə.dʒi/',   en: 'biology',    zh: '生物学',   clueEn: 'The study of living things',   clueZh: '研究生命的学科',     who: 'doc' },
    geology:    { a: 'geo',   b: 'logy',   ipa: '/dʒiˈɒl.ə.dʒi/',   en: 'geology',    zh: '地质学',   clueEn: 'The study of earth and rocks', clueZh: '研究地球岩石的学科', who: 'astro' },

    export:     { a: 'ex',    b: 'port',   ipa: '/ɪkˈspɔːrt/',      en: 'export',     zh: '出口',     clueEn: 'Carry cargo out overseas',     clueZh: '把货物运到国外去',   who: 'captain' },
    import:     { a: 'im',    b: 'port',   ipa: '/ɪmˈpɔːrt/',       en: 'import',     zh: '进口',     clueEn: 'Bring goods in from abroad',   clueZh: '把货物从国外运进来', who: 'captain' },
    transport:  { a: 'trans', b: 'port',   ipa: '/trænˈspɔːrt/',    en: 'transport',  zh: '运输',     clueEn: 'Carry crates across towns',    clueZh: '跨越城市运送货物',   who: 'courier' },
    report:     { a: 're',    b: 'port',   ipa: '/rɪˈpɔːrt/',       en: 'report',     zh: '报告',     clueEn: 'Carry news back again',        clueZh: '带回消息写汇报',     who: 'courier' },
    preview:    { a: 'pre',   b: 'view',   ipa: '/ˈpriː.vjuː/',     en: 'preview',    zh: '预览',     clueEn: 'See a show before opening',    clueZh: '开演前提前看一眼',   who: 'singer' },
    review:     { a: 're',    b: 'view',   ipa: '/rɪˈvjuː/',        en: 'review',     zh: '复习/回顾', clueEn: 'Look over notes again',       clueZh: '把笔记再看一遍复习', who: 'kid' },
    unlock:     { a: 'un',    b: 'lock',   ipa: '/ʌnˈlɒk/',         en: 'unlock',     zh: '解锁',     clueEn: 'Undo the latch on a chest',    clueZh: '解开宝箱上的锁',     who: 'captain' },
    unpack:     { a: 'un',    b: 'pack',   ipa: '/ʌnˈpæk/',         en: 'unpack',     zh: '拆包',     clueEn: 'Open a packed travel bag',     clueZh: '把打包的行李打开',   who: 'kid' },
    repack:     { a: 're',    b: 'pack',   ipa: '/ˌriːˈpæk/',       en: 'repack',     zh: '重新打包', clueEn: 'Pack the parcel again',        clueZh: '把包裹重新打好包',   who: 'courier' },

    sunlight:   { a: 'sun',   b: 'light',  ipa: '/ˈsʌn.laɪt/',      en: 'sunlight',   zh: '阳光',     clueEn: 'Warm rays from the sun',       clueZh: '太阳洒下的光芒',     who: 'kid' },
    moonlight:  { a: 'moon',  b: 'light',  ipa: '/ˈmuːn.laɪt/',     en: 'moonlight',  zh: '月光',     clueEn: 'Soft silver light from moon',  clueZh: '月亮洒下的银光',     who: 'astro' },
    raincoat:   { a: 'rain',  b: 'coat',   ipa: '/ˈreɪn.koʊt/',     en: 'raincoat',   zh: '雨衣',     clueEn: 'A coat worn against rain',     clueZh: '挡风遮雨的外套',     who: 'courier' },
    snowball:   { a: 'snow',  b: 'ball',   ipa: '/ˈsnoʊ.bɔːl/',     en: 'snowball',   zh: '雪球',     clueEn: 'A ball packed from snow',      clueZh: '用雪捏成的圆球',     who: 'kid' },
    football:   { a: 'foot',  b: 'ball',   ipa: '/ˈfʊt.bɔːl/',      en: 'football',   zh: '足球',     clueEn: 'A ball kicked with your foot', clueZh: '用脚踢的球',         who: 'kid' },

    subway:     { a: 'sub',   b: 'way',    ipa: '/ˈsʌb.weɪ/',       en: 'subway',     zh: '地铁',     clueEn: 'Train path under the street',  clueZh: '建在街道下方的铁路', who: 'courier' },
    submarine:  { a: 'sub',   b: 'marine', ipa: '/ˌsʌb.məˈriːn/',   en: 'submarine',  zh: '潜艇',     clueEn: 'Vessel diving under the sea',  clueZh: '潜入海底的船只',     who: 'captain' },
    overflow:   { a: 'over',  b: 'flow',   ipa: '/ˌoʊ.vərˈfloʊ/',   en: 'overflow',   zh: '溢出',     clueEn: 'Water spilling above the rim', clueZh: '水漫过杯口流出来',   who: 'doc' },
    indoor:     { a: 'in',    b: 'door',   ipa: '/ˈɪn.dɔːr/',       en: 'indoor',     zh: '室内的',   clueEn: 'Inside a building',            clueZh: '设在门里的室内活动', who: 'singer' },
    outdoor:    { a: 'out',   b: 'door',   ipa: '/ˈaʊt.dɔːr/',      en: 'outdoor',    zh: '户外的',   clueEn: 'Outside in the open air',      clueZh: '在门外进行的户外活动', who: 'astro' },
  };

  const EXTRA_PAIRS = {
    'micro+graph': { word: 'micrograph', zh: '显微图', en: 'micrograph' },
    're+lock':     { word: 'relock',     zh: '重新上锁', en: 'relock' },
    'pre+pack':    { word: 'prepack',    zh: '预包装', en: 'prepack' },
    'in+flow':     { word: 'inflow',     zh: '流入', en: 'inflow' },
    'out+flow':    { word: 'outflow',    zh: '流出', en: 'outflow' },
  };

  function lookupPair(a, b) {
    for (const [w, info] of Object.entries(WORDS)) {
      if (info.a === a && info.b === b) return { word: w, zh: info.zh, en: info.en, ipa: info.ipa };
    }
    const ex = EXTRA_PAIRS[`${a}+${b}`];
    if (ex) return { word: ex.word, zh: ex.zh, en: ex.en, ipa: '' };
    return null;
  }

  const STAGES = [
    {
      id: 1,
      nameZh: '第 1 关 · 星空实验室',
      nameEn: 'Stage 1 · Science Lab',
      ruleZh: '希腊词根：前块定范围，后块定工具/学科',
      ruleEn: 'Greek roots: front = scale/field, back = tool/study',
      rackA: ['tele', 'micro', 'auto', 'photo', 'bio', 'geo'],
      rackB: ['scope', 'phone', 'graph', 'logy'],
      pool: ['telescope', 'microscope', 'telephone', 'microphone', 'autograph', 'photograph', 'biology', 'geology'],
      fixedFirst: 'telescope',
      count: 6,
      baseTime: 22,
    },
    {
      id: 2,
      nameZh: '第 2 关 · 港口邮局',
      nameEn: 'Stage 2 · Harbour Post',
      ruleZh: '动作前缀：方向/再次/反义 + 动词词根',
      ruleEn: 'Action prefixes: direction/again/undo + verb root',
      rackA: ['ex', 'im', 'trans', 're', 'pre', 'un'],
      rackB: ['port', 'view', 'lock', 'pack'],
      pool: ['export', 'import', 'transport', 'report', 'preview', 'review', 'unlock', 'unpack', 'repack'],
      count: 6,
      baseTime: 18,
    },
    {
      id: 3,
      nameZh: '第 3 关 · 四季童话',
      nameEn: 'Stage 3 · Everyday Compounds',
      ruleZh: '日常复合词：两个独立单词直接拼成新词',
      ruleEn: 'Compounds: two whole words join directly',
      rackA: ['sun', 'moon', 'rain', 'snow', 'foot'],
      rackB: ['light', 'coat', 'ball'],
      pool: ['sunlight', 'moonlight', 'raincoat', 'snowball', 'football'],
      count: 5,
      baseTime: 16,
    },
    {
      id: 4,
      nameZh: '第 4 关 · 全城高峰',
      nameEn: 'Stage 4 · Grand Rush',
      ruleZh: '空间前缀 + 复合词混合终极挑战！',
      ruleEn: 'Mixed spatial prefixes & compounds finale!',
      rackA: ['sub', 'over', 'in', 'out', 'snow', 'foot'],
      rackB: ['way', 'marine', 'flow', 'door', 'ball'],
      pool: ['subway', 'submarine', 'overflow', 'indoor', 'outdoor', 'snowball', 'football'],
      count: 7,
      baseTime: 15,
    },
  ];

  // ---------- i18n ----------
  const COPY = {
    'zh-CN': {
      title: '词根活字铺',
      sub: '看客人要什么词，趁倒计时结束前拼出真实英语单词！',
      how1t: '① 看线索找词根', how1d: '根据客人气泡里的中文含义与双图标，拆出前缀+词根。',
      how2t: '② 拼合自动压印', how2d: '左边点 1 块 + 右边点 1 块自动印词并朗读英语发音。',
      how3t: '③ 连击触发狂热', how3d: '连对 4 词进入 🔥 FEVER（时间冻结 + 双倍得分），VIP 单回血！',
      speedLabel: '节奏速度：',
      speeds: ['轻松 (无压力)', '标准节奏', '极速挑战'],
      startBtn: '开始营业 ▶',
      rackA: '选前缀 / 词首',
      rackB: '选词根 / 词尾',
      hintBtn: (n) => `💡 提示 (${n})`,
      clearBtn: '清空重选',
      bookBtn: '📖 词表',
      langBtn: 'EN',
      muteOn: '🔊 音效',
      muteOff: '🔇 静音',
      pause: '暂停',
      resume: '继续',
      speak: '🔊 朗读',
      queueLabel: '下一位排队',
      vipTag: '👑 VIP 加急 · 双倍分 + 回血',
      feverBanner: (s) => `🔥 FEVER 狂热模式！时间冻结 · 双倍得分 (${s}s)`,
      comboIdle: '连击 0',
      comboText: (n) => `🔥 ${n} 连击`,
      feverLabel: '🔥 FEVER x2!',
      score: (n) => `${n} 分`,
      progress: (a, b) => `本关 ${a}/${b}`,
      slotEmptyA: '① 点左边',
      slotEmptyB: '② 点右边',
      guideA: '先点 tele-（远距离）',
      guideB: '再点 -scope（看/镜）',
      who: { astro: '观星师', doc: '生物学家', courier: '邮差', singer: '歌者', captain: '船长', kid: '小读者' },
      resRight: (a, b, w, zh) => `✅ ${a} + ${b} = ${w}（${zh}）`,
      resWrong: (w, zh) => `⚠️ 拼出了真词「${w}」（${zh}），但不是客人要的！`,
      resFake: (a, b) => `❌ 卡壳！「${a}」+「${b}」不是标准英语词`,
      resTimeout: (w, zh) => `⏰ 超时了！客人想要的是 ${w}（${zh}）`,
      stageStamp: (n) => `STAGE ${n} CLEAR`,
      stageClearTitle: (name) => `🎉 通关：${name}`,
      stageClearDesc: '点击下方任意单词可以重听英语发音，准备迎接下一关新词根！',
      nextStageBtn: (n) => `进入第 ${n} 关 ▶`,
      finishBtn: '查看总成绩 🏆',
      bookTitle: '📖 已印出的单词词根表',
      bookHint: '游戏已自动暂停。点击任意卡片朗读英语发音：',
      bookEmpty: '还没有印出单词，快去完成第一单吧！',
      closeBook: '继续营业 ▶',
      pauseTitle: '工坊暂停中',
      restart: '重新开店',
      endWinStamp: 'ALL STAGES CLEARED!',
      endLoseStamp: 'SHIFT OVER',
      endWinTitle: '🏆 传奇词根印刷大师！',
      endLoseTitle: '灯火熄灭，再来一局！',
      endScore: (s) => `总得分：${s} 分`,
      endCombo: (c) => `最高连击：${c} 连击`,
      endCount: (n) => `本次学会并印出：${n} 个英语单词`,
      endWordsTitle: '点击下方单词复习发音',
      againBtn: '再来一局 ▶',
      copyBtn: '复制战绩',
      copied: '已复制！',
    },
    en: {
      title: 'WordForge',
      sub: 'Read the customer clue and forge real English words before time runs out!',
      how1t: '1. Read the Clue', how1d: 'Match the meaning & dual icons to a prefix + root.',
      how2t: '2. Snap to Print', how2d: 'Tap 1 left block + 1 right block to print & hear audio.',
      how3t: '3. Combo & Fever', how3d: '4 in a row triggers FEVER (frozen timer + 2x score). VIP heals!',
      speedLabel: 'Pace:',
      speeds: ['Relaxed', 'Standard', 'Turbo'],
      startBtn: 'Open Shop ▶',
      rackA: 'Pick Prefix / First',
      rackB: 'Pick Root / Second',
      hintBtn: (n) => `💡 Hint (${n})`,
      clearBtn: 'Clear',
      bookBtn: '📖 Words',
      langBtn: '中文',
      muteOn: '🔊 Sound',
      muteOff: '🔇 Muted',
      pause: 'Pause',
      resume: 'Resume',
      speak: '🔊 Speak',
      queueLabel: 'Up Next',
      vipTag: '👑 VIP Rush · 2x Score + Heal',
      feverBanner: (s) => `🔥 FEVER MODE! Timer Frozen · 2x Score (${s}s)`,
      comboIdle: 'Combo 0',
      comboText: (n) => `🔥 ${n}x Combo`,
      feverLabel: '🔥 FEVER x2!',
      score: (n) => `${n} pts`,
      progress: (a, b) => `Goal ${a}/${b}`,
      slotEmptyA: '1. Pick Left',
      slotEmptyB: '2. Pick Right',
      guideA: 'Tap tele- (far)',
      guideB: 'Now tap -scope (look)',
      who: { astro: 'Stargazer', doc: 'Biologist', courier: 'Courier', singer: 'Singer', captain: 'Captain', kid: 'Reader' },
      resRight: (a, b, w) => `✅ ${a} + ${b} = ${w}`,
      resWrong: (w) => `⚠️ That makes "${w}" — real word, wrong order!`,
      resFake: (a, b) => `❌ Jam! "${a}" + "${b}" is not a real word.`,
      resTimeout: (w) => `⏰ Time up! Customer wanted "${w}".`,
      stageStamp: (n) => `STAGE ${n} CLEAR`,
      stageClearTitle: (name) => `🎉 Cleared: ${name}`,
      stageClearDesc: 'Tap any word chip below to hear pronunciation, then head to the next stage!',
      nextStageBtn: (n) => `Start Stage ${n} ▶`,
      finishBtn: 'See Final Score 🏆',
      bookTitle: '📖 Forged Wordbook',
      bookHint: 'Timer paused. Click any card to hear English pronunciation:',
      bookEmpty: 'No words printed yet — forge your first word!',
      closeBook: 'Back to Shop ▶',
      pauseTitle: 'Shop Paused',
      restart: 'Restart',
      endWinStamp: 'ALL STAGES CLEARED!',
      endLoseStamp: 'SHIFT OVER',
      endWinTitle: '🏆 Master Wordsmith!',
      endLoseTitle: 'Out of Hearts — Try Again!',
      endScore: (s) => `Final Score: ${s}`,
      endCombo: (c) => `Best Combo: ${c}x`,
      endCount: (n) => `Words Forged: ${n}`,
      endWordsTitle: 'Tap any word to review pronunciation',
      againBtn: 'Play Again ▶',
      copyBtn: 'Copy Result',
      copied: 'Copied!',
    },
  };
  const C = () => COPY[lang];

  // ---------- Icons & Puppets ----------
  const PAL = {
    sky: '#dbbd93', surface: '#f7e6c3', ink: '#382d31', accent: '#a1432f',
    onAccent: '#fff0cc', danger: '#863c43', success: '#4f6555', mid: '#796e7a',
    night: '#26242e', ground: '#b78961',
  };

  const ICON_PATHS = {
    far:     `<path d="M4 18L18 6M12 6h6v6M4 12a8 8 0 0 1 8-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="19" cy="5" r="2" fill="${PAL.accent}"/>`,
    tiny:    `<circle cx="12" cy="12" r="2.2" fill="${PAL.accent}"/><path d="M3 12h4M17 12h4M12 3v4M12 17v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2"/>`,
    self:    `<circle cx="12" cy="7.5" r="3.5" fill="${PAL.sky}" stroke="currentColor" stroke-width="2"/><path d="M5.5 20c.8-4 3.2-6 6.5-6s5.7 2 6.5 6" fill="${PAL.accent}" stroke="currentColor" stroke-width="2"/>`,
    spark:   `<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" fill="#e6a23c" stroke="currentColor" stroke-width="1.8"/>`,
    leaf:    `<path d="M5 19C6 10 12 5 20 4c-1 8-6 14-15 15z" fill="${PAL.success}" stroke="currentColor" stroke-width="1.8"/><path d="M5 19l9-9" stroke="${PAL.surface}" stroke-width="1.6"/>`,
    globe:   `<circle cx="12" cy="12" r="8.5" fill="${PAL.success}" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17" fill="none" stroke="currentColor" stroke-width="1.5"/>`,
    loop:    `<path d="M18 10a6.5 6.5 0 1 0 1 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M18 5v5h-5" fill="none" stroke="${PAL.accent}" stroke-width="2.2" stroke-linecap="round"/>`,
    rewind:  `<path d="M11 6l-7 6 7 6V6zM20 6l-7 6 7 6V6z" fill="${PAL.accent}" stroke="currentColor" stroke-width="1.6"/>`,
    undo:    `<path d="M6 6l12 12M18 6L6 18" stroke="${PAL.accent}" stroke-width="2.8" stroke-linecap="round"/>`,
    out:     `<rect x="3" y="5" width="9" height="14" rx="1" fill="${PAL.sky}" stroke="currentColor" stroke-width="1.8"/><path d="M10 12h10M16 8l4 4-4 4" fill="none" stroke="${PAL.accent}" stroke-width="2.4" stroke-linecap="round"/>`,
    in:      `<rect x="12" y="5" width="9" height="14" rx="1" fill="${PAL.sky}" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h11M10 8l4 4-4 4" fill="none" stroke="${PAL.success}" stroke-width="2.4" stroke-linecap="round"/>`,
    across:  `<path d="M3 12h18M16 7l5 5-5 5M8 7l-5 5 5 5" fill="none" stroke="${PAL.accent}" stroke-width="2.2" stroke-linecap="round"/>`,
    sun:     `<circle cx="12" cy="12" r="4.5" fill="#e6a23c" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,
    moon:    `<path d="M16.5 14.5A6.5 6.5 0 0 1 9.5 7.5a6.5 6.5 0 1 0 7 7z" fill="#e6a23c" stroke="currentColor" stroke-width="1.8"/>`,
    rain:    `<path d="M6 12a4 4 0 0 1 7.6-1.4A3.2 3.2 0 1 1 16 16H7a3 3 0 0 1-1-4z" fill="${PAL.mid}" stroke="currentColor" stroke-width="1.6"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3" stroke="${PAL.success}" stroke-width="2" stroke-linecap="round"/>`,
    down:    `<path d="M3 7h18" stroke="currentColor" stroke-width="2.2"/><path d="M12 10v10M8 16l4 4 4-4" fill="none" stroke="${PAL.accent}" stroke-width="2.4" stroke-linecap="round"/>`,
    over:    `<path d="M4 17c2-8 14-8 16 0" fill="none" stroke="${PAL.accent}" stroke-width="2.4" stroke-linecap="round"/><path d="M16 14l4 3-3 3" fill="none" stroke="${PAL.accent}" stroke-width="2.2" stroke-linecap="round"/><path d="M3 18h18" stroke="currentColor" stroke-width="1.8"/>`,
    inside:  `<path d="M4 10l8-6 8 6v10H4z" fill="${PAL.sky}" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="14" r="3" fill="${PAL.success}"/>`,
    outside: `<path d="M3 11l6-5 6 5v9H3z" fill="${PAL.sky}" stroke="currentColor" stroke-width="1.8"/><circle cx="19" cy="7" r="3" fill="#e6a23c" stroke="currentColor" stroke-width="1.5"/>`,
    snow:    `<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke="${PAL.success}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="2.2" fill="${PAL.surface}" stroke="currentColor" stroke-width="1.4"/>`,
    foot:    `<path d="M7 18c0-4 2-9 5-10s5 2 5 5c0 4-2 6-5 7-2.5.5-5-.5-5-2z" fill="${PAL.ground}" stroke="currentColor" stroke-width="1.8"/><circle cx="10" cy="6" r="1.4" fill="currentColor"/><circle cx="13" cy="5.5" r="1.3" fill="currentColor"/>`,

    eye:     `<path d="M2.5 12S6.2 6.5 12 6.5 21.5 12 21.5 12 17.8 17.5 12 17.5 2.5 12 2.5 12z" fill="${PAL.surface}" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.2" fill="${PAL.accent}"/>`,
    sound:   `<path d="M4 9h4l5-4v14l-5-4H4z" fill="${PAL.ground}" stroke="currentColor" stroke-width="1.8"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="${PAL.accent}" stroke-width="2" stroke-linecap="round"/>`,
    pen:     `<path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" fill="${PAL.accent}" stroke="currentColor" stroke-width="1.8"/><path d="M14 6l3 3" stroke="${PAL.surface}" stroke-width="1.6"/>`,
    book:    `<path d="M3 6c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1V6z" fill="${PAL.surface}" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v13" stroke="currentColor" stroke-width="1.6"/>`,
    box:     `<path d="M4 8l8-4 8 4v9l-8 4-8-4V8z" fill="${PAL.ground}" stroke="currentColor" stroke-width="1.8"/><path d="M4 8l8 4 8-4M12 12v9" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
    lock:    `<rect x="5" y="10" width="14" height="10" rx="2" fill="#e6a23c" stroke="currentColor" stroke-width="1.8"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/>`,
    bag:     `<rect x="4" y="8" width="16" height="12" rx="2" fill="${PAL.ground}" stroke="currentColor" stroke-width="1.8"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8"/>`,
    beam:    `<path d="M12 3l3 7h-6l3-7zM6 20l4-9h4l4 9H6z" fill="#e6a23c" stroke="currentColor" stroke-width="1.6"/>`,
    coat:    `<path d="M7 4l5 2 5-2 3 5-3 2v9H7v-9L4 9l3-5z" fill="${PAL.accent}" stroke="currentColor" stroke-width="1.8"/><path d="M12 6v14" stroke="${PAL.surface}" stroke-width="1.6"/>`,
    road:    `<path d="M7 20L10 4h4l3 16H7z" fill="${PAL.mid}" stroke="currentColor" stroke-width="1.8"/><path d="M12 6v3M12 11v3M12 16v3" stroke="${PAL.surface}" stroke-width="1.8" stroke-linecap="round"/>`,
    wave:    `<path d="M3 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0" fill="none" stroke="${PAL.success}" stroke-width="2.4" stroke-linecap="round"/>`,
    flow:    `<path d="M4 8c4-3 12 3 16 0M4 14c4-3 12 3 16 0M16 11l4 3-4 3" fill="none" stroke="${PAL.success}" stroke-width="2.2" stroke-linecap="round"/>`,
    door:    `<rect x="6" y="3" width="12" height="18" rx="1" fill="${PAL.ground}" stroke="currentColor" stroke-width="1.8"/><circle cx="15" cy="12" r="1.4" fill="${PAL.ink}"/>`,
    ball:    `<circle cx="12" cy="12" r="8" fill="${PAL.surface}" stroke="currentColor" stroke-width="2"/><path d="M8 7l4 3 4-3M6 14l6-1 6 1" fill="none" stroke="${PAL.accent}" stroke-width="1.6"/>`,
  };
  const iconSvg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[name] || ICON_PATHS.spark}</svg>`;

  const CAST = {
    astro:   { coat: PAL.night,   trim: '#e6a23c',   hat: 'pointy' },
    doc:     { coat: PAL.success, trim: PAL.surface, hat: 'glasses' },
    courier: { coat: PAL.accent,  trim: PAL.sky,     hat: 'cap' },
    singer:  { coat: PAL.danger,  trim: PAL.onAccent, hat: 'plume' },
    captain: { coat: PAL.ink,     trim: '#e6a23c',   hat: 'sailor' },
    kid:     { coat: PAL.ground,  trim: PAL.accent,  hat: 'tuft' },
  };

  function puppetSvg(who, mood = 'idle') {
    const c = CAST[who] || CAST.kid;
    const mouth = mood === 'joy'
      ? `<path d="M68 88q12 12 24 0" fill="none" stroke="${PAL.ink}" stroke-width="3.2" stroke-linecap="round"/>`
      : mood === 'angry' || mood === 'sweat'
        ? `<path d="M70 94q10-9 20 0" fill="none" stroke="${PAL.danger}" stroke-width="3.2" stroke-linecap="round"/>`
        : `<path d="M72 89q8 4 16 0" fill="none" stroke="${PAL.ink}" stroke-width="2.6" stroke-linecap="round"/>`;
    const eyes = mood === 'joy'
      ? `<path d="M63 72q6-6 12 0M85 72q6-6 12 0" fill="none" stroke="${PAL.ink}" stroke-width="3" stroke-linecap="round"/>`
      : mood === 'angry'
        ? `<circle cx="69" cy="74" r="3.5" fill="${PAL.ink}"/><circle cx="91" cy="74" r="3.5" fill="${PAL.ink}"/><path d="M62 66l13 4M98 66l-13 4" stroke="${PAL.danger}" stroke-width="3" stroke-linecap="round"/>`
        : `<circle cx="69" cy="73" r="3.6" fill="${PAL.ink}"/><circle cx="91" cy="73" r="3.6" fill="${PAL.ink}"/>`;
    const sweat = mood === 'sweat' ? '<path d="M108 58c4 6 4 12 0 14s-6-4-4-10z" fill="#60a5fa" stroke="#382d31" stroke-width="1.6"/>' : '';
    let headGear = '';
    if (c.hat === 'pointy') headGear = `<path d="M46 50L80 6l34 44z" fill="${PAL.night}" stroke="${PAL.ink}" stroke-width="3"/><circle cx="80" cy="30" r="5" fill="#e6a23c"/>`;
    else if (c.hat === 'glasses') headGear = `<circle cx="69" cy="73" r="10" fill="none" stroke="${PAL.ink}" stroke-width="2.6"/><circle cx="91" cy="73" r="10" fill="none" stroke="${PAL.ink}" stroke-width="2.6"/><path d="M79 73h2" stroke="${PAL.ink}" stroke-width="2.6"/>`;
    else if (c.hat === 'cap') headGear = `<path d="M52 50c4-18 52-18 56 0z" fill="${PAL.accent}" stroke="${PAL.ink}" stroke-width="3"/><path d="M46 50h70" stroke="${PAL.ink}" stroke-width="4" stroke-linecap="round"/>`;
    else if (c.hat === 'plume') headGear = `<path d="M56 48c8-16 40-16 48 0z" fill="${PAL.danger}" stroke="${PAL.ink}" stroke-width="3"/><path d="M98 44c12-16 20-20 12-30-8 4-14 14-14 26z" fill="${PAL.surface}" stroke="${PAL.ink}" stroke-width="2.4"/>`;
    else if (c.hat === 'sailor') headGear = `<rect x="52" y="34" width="56" height="16" rx="4" fill="${PAL.surface}" stroke="${PAL.ink}" stroke-width="3"/><rect x="52" y="44" width="56" height="7" fill="${PAL.night}"/>`;
    else headGear = `<path d="M68 42c6-12 18-12 24 0" fill="${PAL.ink}"/>`;

    return `<svg viewBox="0 0 160 210" aria-hidden="true">
      <ellipse cx="80" cy="198" rx="48" ry="8" fill="${PAL.ink}" opacity="0.22"/>
      <path d="M38 196l10-78c4-14 18-20 32-20s28 6 32 20l10 78z" fill="${c.coat}" stroke="${PAL.ink}" stroke-width="3.2"/>
      <path d="M64 102l16 32 16-32" fill="${c.trim}" stroke="${PAL.ink}" stroke-width="2.6"/>
      <circle cx="80" cy="74" r="30" fill="${PAL.surface}" stroke="${PAL.ink}" stroke-width="3.2"/>
      <circle cx="58" cy="82" r="4.5" fill="${PAL.accent}" opacity="0.28"/>
      <circle cx="102" cy="82" r="4.5" fill="${PAL.accent}" opacity="0.28"/>
      ${eyes}${mouth}${headGear}${sweat}
    </svg>`;
  }

  // ---------- Game State ----------
  const SPEED_MULT = [1.55, 1.0, 0.72]; // 0 relaxed, 1 standard, 2 turbo
  const G = {
    screen: 'start', // start | playing | paused | book | stageClear | end
    speed: 1,
    stageIdx: 0,
    hearts: 3,
    maxHearts: 3,
    score: 0,
    combo: 0,
    bestCombo: 0,
    feverLeft: 0,
    hints: 2,
    hintTarget: null, // { slot, id }
    orders: [],
    orderIdx: 0,
    timeLeft: 20,
    timeMax: 20,
    slotA: '',
    slotB: '',
    mood: 'idle',
    holdUntil: 0,
    lastResult: null, // { kind, word, a, b, zh }
    ruling: null,
    forgedAll: [],
    forgedStage: [],
    shake: 0,
    particles: [],
    wonAll: false,
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function currentStage() { return STAGES[G.stageIdx]; }
  function currentOrder() { return G.orders[G.orderIdx] || null; }

  function setupStage(idx) {
    G.stageIdx = idx;
    const st = currentStage();
    const rest = shuffle(st.pool.filter((w) => w !== st.fixedFirst));
    const list = st.fixedFirst ? [st.fixedFirst, ...rest.slice(0, st.count - 1)] : rest.slice(0, st.count);
    G.orders = list.map((w, i) => ({
      word: w,
      vip: idx >= 1 && i === list.length - 1, // Last customer of stages 2-4 is a VIP rush!
    }));
    G.orderIdx = 0;
    G.forgedStage = [];
    G.hints = Math.min(3, G.hints + (idx > 0 ? 1 : 0));
    G.slotA = '';
    G.slotB = '';
    G.hintTarget = null;
    G.ruling = null;
    G.lastResult = null;
    G.holdUntil = 0;
    loadOrderTimer();
    G.screen = 'playing';
    renderAll();
  }

  function loadOrderTimer() {
    const st = currentStage();
    const ord = currentOrder();
    if (!ord) return;
    const base = st.baseTime * SPEED_MULT[G.speed];
    G.timeMax = ord.vip ? Math.max(10, Math.round(base * 0.8)) : Math.round(base);
    G.timeLeft = G.timeMax;
    G.mood = 'idle';
  }

  function startNewGame() {
    G.hearts = 3;
    G.score = 0;
    G.combo = 0;
    G.bestCombo = 0;
    G.feverLeft = 0;
    G.hints = 2;
    G.forgedAll = [];
    G.wonAll = false;
    setupStage(0);
  }

  // ---------- FX Helpers ----------
  const fx = $('#fx');
  const ctx2d = fx.getContext('2d');
  let DPR = devicePixelRatio || 1;

  function resizeFx() {
    DPR = devicePixelRatio || 1;
    document.body.classList.toggle('tall', innerWidth < 820 || innerWidth / innerHeight < 0.88);
    const r = $('#world').getBoundingClientRect();
    fx.width = Math.round(r.width * DPR);
    fx.height = Math.round(r.height * DPR);
    fx.style.width = `${r.width}px`;
    fx.style.height = `${r.height}px`;
  }

  function centerOf(el) {
    const wr = $('#world').getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - wr.left + r.width / 2, y: r.top - wr.top + r.height / 2 };
  }

  function burst(x, y, n, color) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 2 + Math.random() * 4.5;
      G.particles.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2.2,
        life: 1, decay: 0.016 + Math.random() * 0.016, size: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI, color,
      });
    }
  }

  function popText(text, el, cls = '') {
    const pt = centerOf(el);
    const d = document.createElement('div');
    d.className = `float-pop ${cls}`;
    d.textContent = text;
    d.style.left = `${pt.x}px`;
    d.style.top = `${pt.y - 20}px`;
    $('#floatLayer').appendChild(d);
    setTimeout(() => d.remove(), 980);
  }

  // ---------- Core Gameplay Actions ----------
  function pickTile(slot, id) {
    if (G.screen !== 'playing' || performance.now() < G.holdUntil) return;
    A.unlock();
    A.play('pick');
    if (slot === 'a') G.slotA = id;
    else G.slotB = id;

    if (G.hintTarget && G.hintTarget.slot === slot && G.hintTarget.id === id) {
      G.hintTarget = null;
    }

    const pt = centerOf(slot === 'a' ? $('#slotA') : $('#slotB'));
    burst(pt.x, pt.y, 10, PAL.ink);

    if (G.slotA && G.slotB) {
      resolvePair();
    } else {
      renderAll();
    }
  }

  function resolvePair() {
    const ord = currentOrder();
    const want = WORDS[ord.word];
    const found = lookupPair(G.slotA, G.slotB);
    const pt = centerOf($('#printedSheet'));

    if (found && found.word === ord.word) {
      // SUCCESS!
      G.combo += 1;
      if (G.combo > G.bestCombo) G.bestCombo = G.combo;
      const isFever = G.feverLeft > 0;
      const mult = (isFever ? 2 : 1) * (ord.vip ? 2 : 1);
      const timeBonus = Math.round(G.timeLeft * 5);
      const pts = (100 + G.combo * 20 + timeBonus) * mult;
      G.score += pts;

      // Every 3 combo refills a hint
      if (G.combo % 3 === 0 && G.hints < 3) {
        G.hints += 1;
        popText(lang === 'zh-CN' ? '💡 提示 +1!' : '💡 +1 Hint!', $('#hintBtn'), 'bonus');
      }

      // 4 combo triggers FEVER!
      if (G.combo >= 4 && G.combo % 4 === 0) {
        G.feverLeft = 8;
        A.play('fever');
        popText('🔥 FEVER TIME! x2', $('#customer'), 'bonus');
        burst(pt.x, pt.y - 60, 36, '#e6a23c');
      } else {
        A.play('stamp', G.combo);
      }

      // VIP heals 1 heart
      if (ord.vip && G.hearts < G.maxHearts) {
        G.hearts += 1;
        popText('❤️ +1', $('#hearts'), 'bonus');
      }

      A.speak(ord.word);
      burst(pt.x, pt.y, 24, PAL.accent);
      burst(pt.x, pt.y - 16, 16, '#e6a23c');
      popText(`+${pts}${G.combo >= 2 ? ` · ${G.combo}x!` : ''}`, $('#printedSheet'), isFever || ord.vip ? 'bonus' : '');
      G.shake = 0.6;
      G.mood = 'joy';

      const entry = { word: ord.word, a: want.a, b: want.b, zh: want.zh, en: want.en, ipa: want.ipa };
      if (!G.forgedAll.some((x) => x.word === ord.word)) G.forgedAll.push(entry);
      G.forgedStage.push(entry);

      G.lastResult = { kind: 'right', word: ord.word, ipa: want.ipa, detail: `${TILES[want.a].text} + ${TILES[want.b].text} · ${lang === 'zh-CN' ? want.zh : want.en}` };
      G.ruling = { tone: 'success', text: C().resRight(TILES[want.a].text, TILES[want.b].text, ord.word, want.zh), word: ord.word };
      G.holdUntil = performance.now() + 920;
      G.hintTarget = null;
      renderAll();

      setTimeout(() => {
        if (G.screen !== 'playing') return;
        G.slotA = '';
        G.slotB = '';
        G.lastResult = null;
        G.orderIdx += 1;
        if (G.orderIdx >= G.orders.length) {
          A.play('stageClear');
          G.screen = 'stageClear';
        } else {
          loadOrderTimer();
        }
        renderAll();
      }, 940);
    } else {
      // WRONG REAL WORD OR FAKE WORD
      G.combo = 0;
      G.mood = 'angry';
      G.shake = 0.7;
      // Only Stage 1 first order is gentle (no heart lost), later mistakes cost time + heart
      const isGentle = G.stageIdx === 0 && G.orderIdx === 0;
      if (!isGentle) {
        G.timeLeft = Math.max(2, G.timeLeft - 3);
        G.hearts -= 1;
      }

      if (found) {
        A.play('wrong');
        A.speak(found.word);
        burst(pt.x, pt.y, 16, PAL.danger);
        popText(isGentle ? '再试一次' : '-1 ❤️', $('#printedSheet'), 'bad');
        G.lastResult = { kind: 'wrong', word: found.word, ipa: found.ipa || '', detail: lang === 'zh-CN' ? found.zh : found.en };
        G.ruling = { tone: 'danger', text: C().resWrong(found.word, found.zh), word: found.word };
      } else {
        A.play('fake');
        burst(pt.x, pt.y, 18, PAL.ink);
        popText(isGentle ? '不是真词' : '-1 ❤️', $('#printedSheet'), 'bad');
        G.lastResult = { kind: 'fake', word: `${G.slotA}${G.slotB} ?`, ipa: '', detail: lang === 'zh-CN' ? '无法组成英语词' : 'Not a real word' };
        G.ruling = { tone: 'danger', text: C().resFake(TILES[G.slotA].text, TILES[G.slotB].text), word: '' };
      }

      G.holdUntil = performance.now() + 750;
      renderAll();

      setTimeout(() => {
        if (G.screen !== 'playing') return;
        G.slotA = '';
        G.slotB = '';
        G.lastResult = null;
        if (G.hearts <= 0) {
          A.play('gameOver');
          G.wonAll = false;
          G.screen = 'end';
        }
        renderAll();
      }, 760);
    }
  }

  function handleTimeout() {
    const ord = currentOrder();
    if (!ord) return;
    const want = WORDS[ord.word];
    A.play('timeout');
    G.combo = 0;
    G.hearts -= 1;
    G.mood = 'angry';
    G.ruling = { tone: 'danger', text: C().resTimeout(ord.word, want.zh), word: ord.word };
    popText('-1 ❤️', $('#customer'), 'bad');
    G.slotA = '';
    G.slotB = '';
    G.hintTarget = null;
    G.holdUntil = performance.now() + 850;
    renderAll();

    setTimeout(() => {
      if (G.screen !== 'playing') return;
      if (G.hearts <= 0) {
        A.play('gameOver');
        G.wonAll = false;
        G.screen = 'end';
      } else {
        G.orderIdx += 1;
        if (G.orderIdx >= G.orders.length) {
          A.play('stageClear');
          G.screen = 'stageClear';
        } else {
          loadOrderTimer();
        }
      }
      renderAll();
    }, 860);
  }

  function useHint() {
    if (G.screen !== 'playing' || G.hints <= 0 || performance.now() < G.holdUntil) return;
    const ord = currentOrder();
    if (!ord) return;
    const want = WORDS[ord.word];
    A.unlock();
    A.play('hint');
    G.hints -= 1;
    if (G.slotA !== want.a) {
      G.slotA = '';
      G.hintTarget = { slot: 'a', id: want.a };
    } else {
      G.slotB = '';
      G.hintTarget = { slot: 'b', id: want.b };
    }
    G.timeLeft = Math.min(G.timeMax, G.timeLeft + 4);
    renderAll();
  }

  // ---------- Render ----------
  function renderStart() {
    const ov = $('#startOverlay');
    ov.hidden = G.screen !== 'start';
    if (ov.hidden) return;
    const c = C();
    $('#startTitle').textContent = c.title;
    $('#startSub').textContent = c.sub;
    $('#howToGrid').innerHTML = `
      <div class="howto-step"><strong>${c.how1t}</strong><span>${c.how1d}</span></div>
      <div class="howto-step"><strong>${c.how2t}</strong><span>${c.how2d}</span></div>
      <div class="howto-step"><strong>${c.how3t}</strong><span>${c.how3d}</span></div>
    `;
    $('#speedLabel').textContent = c.speedLabel;
    const sb = $('#speedBtns');
    sb.innerHTML = '';
    c.speeds.forEach((label, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ga-button speed-btn';
      b.textContent = label;
      if (G.speed === idx) b.setAttribute('aria-pressed', 'true');
      b.addEventListener('click', () => { G.speed = idx; renderStart(); });
      sb.appendChild(b);
    });
    $('#startBtn').textContent = c.startBtn;
  }

  function renderHud() {
    const c = C();
    const st = currentStage();
    let heartsHtml = '';
    for (let i = 0; i < G.maxHearts; i++) {
      heartsHtml += `<span class="heart-icon${i >= G.hearts ? ' lost' : ''}">❤️</span>`;
    }
    $('#hearts').innerHTML = heartsHtml;
    $('#stageBadge').textContent = lang === 'zh-CN' ? st.nameZh : st.nameEn;
    $('#progressPill').textContent = c.progress(Math.min(G.orderIdx, G.orders.length), G.orders.length);

    const cw = $('#comboWrap');
    const isFever = G.feverLeft > 0;
    cw.classList.toggle('fever', isFever);
    cw.classList.toggle('hot', !isFever && G.combo >= 2);
    $('#comboText').textContent = isFever ? c.feverLabel : (G.combo > 0 ? c.comboText(G.combo) : c.comboIdle);
    const fillPct = isFever ? (G.feverLeft / 8) * 100 : ((G.combo % 4) / 4) * 100;
    $('#feverFill').style.width = `${Math.max(0, Math.min(100, fillPct))}%`;

    $('#scorePill').textContent = c.score(G.score);
    $('#bookBtn').textContent = `${c.bookBtn} (${G.forgedAll.length})`;
    $('#langBtn').textContent = c.langBtn;
    $('#muteBtn').textContent = A.muted ? c.muteOff : c.muteOn;
    $('#pauseBtn').textContent = G.screen === 'paused' ? c.resume : c.pause;

    $('#world').classList.toggle('fever-mode', isFever);
    const fb = $('#feverBanner');
    fb.hidden = !isFever;
    if (isFever) fb.textContent = c.feverBanner(Math.ceil(G.feverLeft));
  }

  function renderStage() {
    const c = C();
    const st = currentStage();
    const ord = currentOrder();

    // Hung word banners
    $('#banners').innerHTML = G.forgedStage.slice(-8).map((x) =>
      `<span class="word-banner">${x.word}</span>`
    ).join('');

    // Waiting queue preview
    $('#queueLabel').textContent = c.queueLabel;
    const nexts = G.orders.slice(G.orderIdx + 1, G.orderIdx + 3);
    $('#queue').innerHTML = nexts.map((o) => {
      const w = WORDS[o.word];
      return `<div class="queue-item">${o.vip ? '<span class="queue-vip">👑 VIP</span>' : ''}<div class="queue-puppet">${puppetSvg(w.who, 'idle')}</div></div>`;
    }).join('');

    if (!ord) return;
    const want = WORDS[ord.word];
    const urgent = G.timeLeft <= 5 && G.feverLeft <= 0;
    const showMood = G.mood === 'idle' && urgent ? 'sweat' : G.mood;

    $('#vipCrown').hidden = !ord.vip;
    if (ord.vip) $('#vipCrown').textContent = c.vipTag;

    const art = $('#customerArt');
    const aKey = `${want.who}|${showMood}`;
    if (art.dataset.key !== aKey) {
      art.dataset.key = aKey;
      art.innerHTML = puppetSvg(want.who, showMood);
    }

    const bubble = $('#bubble');
    bubble.classList.toggle('vip', !!ord.vip);
    bubble.classList.toggle('urgent', urgent);
    $('#whoName').textContent = c.who[want.who] || want.who;
    $('#orderRuleHint').textContent = lang === 'zh-CN' ? st.ruleZh : st.ruleEn;

    const tt = $('#timerText');
    tt.textContent = G.feverLeft > 0 ? '❄️ FREEZE' : `⏱ ${Math.ceil(G.timeLeft)}s`;
    tt.classList.toggle('urgent', urgent);

    $('#clueIcons').innerHTML = `
      <span class="clue-icon-box">${iconSvg(TILES[want.a].icon)}</span>
      <span class="clue-plus">+</span>
      <span class="clue-icon-box">${iconSvg(TILES[want.b].icon)}</span>
    `;
    $('#wantClue').textContent = lang === 'zh-CN' ? want.clueZh : want.clueEn;
    $('#wantSub').textContent = lang === 'zh-CN'
      ? `提示：${TILES[want.a].zh} + ${TILES[want.b].zh}`
      : `Hint: ${TILES[want.a].en} + ${TILES[want.b].en}`;

    renderTimerBar();
  }

  function renderTimerBar() {
    const frac = Math.max(0, Math.min(1, G.timeLeft / Math.max(1, G.timeMax)));
    const bar = $('#patienceBar');
    bar.querySelector('i').style.width = `${frac * 100}%`;
    bar.classList.toggle('frozen', G.feverLeft > 0);
    bar.classList.toggle('warn', G.feverLeft <= 0 && frac <= 0.5 && frac > 0.25);
    bar.classList.toggle('low', G.feverLeft <= 0 && frac <= 0.25);
    const tt = $('#timerText');
    if (tt) {
      const urgent = G.timeLeft <= 5 && G.feverLeft <= 0;
      tt.textContent = G.feverLeft > 0 ? '❄️ FREEZE' : `⏱ ${Math.ceil(G.timeLeft)}s`;
      tt.classList.toggle('urgent', urgent);
    }
  }

  function renderPressAndRacks() {
    const c = C();
    const st = currentStage();
    const busy = G.screen !== 'playing' || performance.now() < G.holdUntil;
    const isFirstTutorial = G.stageIdx === 0 && G.orderIdx === 0 && !G.lastResult;

    $('#rackALabel').textContent = c.rackA;
    $('#rackBLabel').textContent = c.rackB;

    const listA = isFirstTutorial ? ['tele', 'micro'] : st.rackA;
    const listB = isFirstTutorial ? ['scope', 'phone'] : st.rackB;

    const buildRack = (slot, el, ids) => {
      const box = el.querySelector('.tiles');
      box.innerHTML = '';
      ids.forEach((id, idx) => {
        const tile = TILES[id];
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'tile';
        b.dataset.slot = slot;
        b.dataset.id = id;
        const chosen = (slot === 'a' ? G.slotA : G.slotB) === id;
        if (chosen) b.classList.add('chosen');
        const guideGlow =
          (isFirstTutorial && slot === 'a' && !G.slotA && id === 'tele') ||
          (isFirstTutorial && slot === 'b' && G.slotA === 'tele' && !G.slotB && id === 'scope') ||
          (G.hintTarget && G.hintTarget.slot === slot && G.hintTarget.id === id);
        if (guideGlow) b.classList.add('hint-glow');
        b.disabled = busy;
        const keyHint = slot === 'a' ? idx + 1 : '';
        b.innerHTML = `
          ${keyHint ? `<span class="tile-key">${keyHint}</span>` : ''}
          <span class="tile-icon">${iconSvg(tile.icon)}</span>
          <span class="tile-text">${tile.text}</span>
          <span class="tile-gloss">${lang === 'zh-CN' ? tile.zh : tile.en}</span>
        `;
        b.addEventListener('click', () => pickTile(slot, id));
        box.appendChild(b);
      });
    };

    buildRack('a', $('#rackA'), listA);
    buildRack('b', $('#rackB'), listB);

    // Press slots
    const sA = $('#slotA');
    const sB = $('#slotB');
    sA.classList.toggle('filled', !!G.slotA);
    sB.classList.toggle('filled', !!G.slotB);
    sA.innerHTML = G.slotA ? `<span class="tile-icon">${iconSvg(TILES[G.slotA].icon)}</span><span>${TILES[G.slotA].text}</span>` : c.slotEmptyA;
    sB.innerHTML = G.slotB ? `<span class="tile-icon">${iconSvg(TILES[G.slotB].icon)}</span><span>${TILES[G.slotB].text}</span>` : c.slotEmptyB;

    const sheet = $('#printedSheet');
    if (G.lastResult) {
      sheet.dataset.result = G.lastResult.kind;
      $('#printedWord').textContent = G.lastResult.word;
      $('#printedDetail').textContent = `${G.lastResult.ipa ? G.lastResult.ipa + ' · ' : ''}${G.lastResult.detail}`;
    } else {
      sheet.dataset.result = '';
      $('#printedWord').textContent = `${G.slotA || '___'} + ${G.slotB || '___'}`;
      $('#printedDetail').textContent = lang === 'zh-CN' ? '两边各选一块自动压印' : 'Pick 1 left + 1 right to print';
    }

    const hb = $('#hintBtn');
    hb.textContent = c.hintBtn(G.hints);
    hb.disabled = busy || G.hints <= 0;

    const cb = $('#clearBtn');
    cb.textContent = c.clearBtn;
    cb.disabled = busy || (!G.slotA && !G.slotB);

    // Tutorial pin on very first order only
    const pin = $('#guidePin');
    if (isFirstTutorial && G.screen === 'playing') {
      const targetBtn = !G.slotA
        ? document.querySelector('.tile[data-slot="a"][data-id="tele"]')
        : G.slotA === 'tele' && !G.slotB
          ? document.querySelector('.tile[data-slot="b"][data-id="scope"]')
          : null;
      if (targetBtn) {
        pin.textContent = !G.slotA ? c.guideA : c.guideB;
        pin.hidden = false;
        const r = targetBtn.getBoundingClientRect();
        const pw = pin.offsetWidth || 130;
        const ph = pin.offsetHeight || 32;
        pin.style.left = `${Math.max(8, Math.min(innerWidth - pw - 8, r.left + r.width / 2 - pw / 2))}px`;
        pin.style.top = `${Math.max(62, r.top - ph - 10)}px`;
      } else {
        pin.hidden = true;
      }
    } else {
      pin.hidden = true;
    }
  }

  function renderRuling() {
    const box = $('#ruling');
    if (!G.ruling || G.screen !== 'playing') {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    box.dataset.tone = G.ruling.tone;
    $('#rulingMain').textContent = G.ruling.text;
    const sb = $('#speakBtn');
    sb.hidden = !G.ruling.word;
    sb.textContent = C().speak;
  }

  function renderModals() {
    const c = C();

    // Stage clear
    const so = $('#stageOverlay');
    so.hidden = G.screen !== 'stageClear';
    if (!so.hidden) {
      const st = currentStage();
      $('#stageStamp').textContent = c.stageStamp(st.id);
      $('#stageClearTitle').textContent = c.stageClearTitle(lang === 'zh-CN' ? st.nameZh : st.nameEn);
      $('#stageClearDesc').textContent = c.stageClearDesc;
      const box = $('#stageWords');
      box.innerHTML = '';
      G.forgedStage.forEach((x) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'word-chip';
        b.textContent = `🔊 ${x.a} + ${x.b} = ${x.word} (${x.zh})`;
        b.addEventListener('click', () => A.speak(x.word));
        box.appendChild(b);
      });
      const isLast = G.stageIdx >= STAGES.length - 1;
      $('#nextStageBtn').textContent = isLast ? c.finishBtn : c.nextStageBtn(st.id + 1);
    }

    // Wordbook
    const bo = $('#bookOverlay');
    bo.hidden = G.screen !== 'book';
    if (!bo.hidden) {
      $('#bookTitle').textContent = c.bookTitle;
      $('#bookHint').textContent = G.forgedAll.length ? c.bookHint : c.bookEmpty;
      const bl = $('#bookList');
      bl.innerHTML = '';
      G.forgedAll.forEach((x) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'book-item';
        b.innerHTML = `<strong>🔊 ${x.word} <small style="display:inline">${x.ipa}</small></strong><small>${TILES[x.a].text}(${TILES[x.a].zh}) + ${TILES[x.b].text}(${TILES[x.b].zh}) = ${x.zh}</small>`;
        b.addEventListener('click', () => A.speak(x.word));
        bl.appendChild(b);
      });
      $('#closeBookBtn').textContent = c.closeBook;
    }

    // Pause
    const po = $('#pauseOverlay');
    po.hidden = G.screen !== 'paused';
    if (!po.hidden) {
      $('#pauseTitle').textContent = c.pauseTitle;
      $('#resumeBtn').textContent = c.resume;
      $('#pauseRestartBtn').textContent = c.restart;
    }

    // Final end
    const eo = $('#endOverlay');
    eo.hidden = G.screen !== 'end';
    if (!eo.hidden) {
      $('#endStamp').textContent = G.wonAll ? c.endWinStamp : c.endLoseStamp;
      $('#endTitle').textContent = G.wonAll ? c.endWinTitle : c.endLoseTitle;
      $('#endScore').textContent = c.endScore(G.score);
      $('#endCombo').textContent = c.endCombo(G.bestCombo);
      $('#endCount').textContent = c.endCount(G.forgedAll.length);
      $('#endWordsTitle').textContent = c.endWordsTitle;
      const ew = $('#endWords');
      ew.innerHTML = '';
      G.forgedAll.forEach((x) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'word-chip';
        b.textContent = `🔊 ${x.word} · ${x.zh}`;
        b.addEventListener('click', () => A.speak(x.word));
        ew.appendChild(b);
      });
      $('#againBtn').textContent = c.againBtn;
      $('#copyBtn').textContent = c.copyBtn;
    }
  }

  function renderAll() {
    document.documentElement.lang = lang;
    document.title = `${C().title} · WordForge`;
    renderStart();
    renderHud();
    renderStage();
    renderPressAndRacks();
    renderRuling();
    renderModals();
  }

  // ---------- Event Wiring ----------
  $('#startBtn').addEventListener('click', () => {
    A.unlock();
    A.play('pick');
    startNewGame();
  });

  $('#slotA').addEventListener('click', () => {
    if (G.slotA && G.screen === 'playing') { A.play('clear'); G.slotA = ''; renderPressAndRacks(); }
  });
  $('#slotB').addEventListener('click', () => {
    if (G.slotB && G.screen === 'playing') { A.play('clear'); G.slotB = ''; renderPressAndRacks(); }
  });
  $('#clearBtn').addEventListener('click', () => {
    if (G.screen !== 'playing') return;
    A.play('clear');
    G.slotA = '';
    G.slotB = '';
    renderPressAndRacks();
  });
  $('#hintBtn').addEventListener('click', useHint);

  $('#speakBtn').addEventListener('click', () => {
    if (G.ruling?.word) A.speak(G.ruling.word);
  });

  $('#bookBtn').addEventListener('click', () => {
    if (G.screen === 'playing') { G.screen = 'book'; renderAll(); }
    else if (G.screen === 'book') { G.screen = 'playing'; renderAll(); }
  });
  $('#closeBookBtn').addEventListener('click', () => { G.screen = 'playing'; renderAll(); });

  $('#langBtn').addEventListener('click', () => {
    lang = lang === 'zh-CN' ? 'en' : 'zh-CN';
    const u = new URL(location.href);
    u.searchParams.set('lang', lang);
    history.replaceState(null, '', u);
    renderAll();
  });

  $('#muteBtn').addEventListener('click', () => { A.muted = !A.muted; renderHud(); });

  $('#pauseBtn').addEventListener('click', () => {
    if (G.screen === 'playing') { G.screen = 'paused'; renderAll(); }
    else if (G.screen === 'paused') { G.screen = 'playing'; renderAll(); }
  });
  $('#resumeBtn').addEventListener('click', () => { G.screen = 'playing'; renderAll(); });
  $('#pauseRestartBtn').addEventListener('click', startNewGame);

  $('#nextStageBtn').addEventListener('click', () => {
    if (G.stageIdx >= STAGES.length - 1) {
      G.wonAll = true;
      G.screen = 'end';
      renderAll();
    } else {
      setupStage(G.stageIdx + 1);
    }
  });

  $('#againBtn').addEventListener('click', startNewGame);
  $('#copyBtn').addEventListener('click', async () => {
    const txt = `WordForge 词根活字铺 · ${G.score}分 · 最高${G.bestCombo}连击 · 印出${G.forgedAll.length}词: ${G.forgedAll.map((x) => x.word).join(', ')}`;
    try { await navigator.clipboard.writeText(txt); $('#copyBtn').textContent = C().copied; } catch {}
  });

  addEventListener('keydown', (e) => {
    if (G.screen !== 'playing') return;
    if (e.key === 'Backspace' || e.key === 'Escape') { G.slotA = ''; G.slotB = ''; renderPressAndRacks(); }
    if (e.key === 'h' || e.key === 'H') useHint();
    const n = Number(e.key);
    if (n >= 1 && n <= 6) {
      const btn = document.querySelectorAll('#rackA .tile')[n - 1];
      if (btn && !btn.disabled) btn.click();
    }
  });

  // ---------- Main Real-Time Loop ----------
  let lastT = performance.now();
  function tick(tms) {
    const dt = Math.min(0.05, (tms - lastT) / 1000);
    lastT = tms;

    if (G.screen === 'playing' && tms >= G.holdUntil && currentOrder()) {
      const isFirstTutorial = G.stageIdx === 0 && G.orderIdx === 0;
      if (G.feverLeft > 0) {
        G.feverLeft = Math.max(0, G.feverLeft - dt);
        renderHud();
      } else if (!isFirstTutorial) {
        // Real-time countdown (paused on the very first tutorial order so newcomers never panic!)
        G.timeLeft -= dt;
        if (G.timeLeft <= 0) {
          G.timeLeft = 0;
          handleTimeout();
        }
      }
      renderTimerBar();
      const urgent = G.timeLeft <= 5 && G.feverLeft <= 0;
      if (urgent && $('#customerArt').dataset.key !== `${WORDS[currentOrder().word].who}|sweat` && G.mood === 'idle') {
        renderStage();
      }
    }

    // Idle stage motion + urgent jitter
    if (!reduceMotion && G.screen === 'playing') {
      const cust = $('#customerArt');
      const urgent = G.timeLeft <= 5 && G.feverLeft <= 0 && G.mood === 'idle';
      const bob = Math.sin(tms / (urgent ? 120 : 420)) * (urgent ? 5 : 3);
      const tilt = Math.sin(tms / (urgent ? 100 : 720)) * (urgent ? 3.5 : 1.5);
      cust.style.transform = `translateY(${bob.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;
    }

    if (G.shake > 0) {
      const a = reduceMotion ? 0 : G.shake * 7;
      $('#pressBed').style.transform = `translate(${((Math.random() - 0.5) * a).toFixed(1)}px, ${((Math.random() - 0.5) * a).toFixed(1)}px)`;
      G.shake = Math.max(0, G.shake - dt * 3.8);
      if (!G.shake) $('#pressBed').style.transform = '';
    }

    // Canvas particles
    const w = fx.width / DPR;
    const h = fx.height / DPR;
    ctx2d.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx2d.clearRect(0, 0, w, h);

    if (!reduceMotion) {
      const moteCount = G.feverLeft > 0 ? 36 : 14;
      for (let i = 0; i < moteCount; i++) {
        const py = ((i * 157 + tms * (G.feverLeft > 0 ? 0.11 : 0.032)) % (h + 30)) - 15;
        const px = ((i * 173) % Math.max(1, w)) + Math.sin(tms / 600 + i) * 24;
        ctx2d.fillStyle = G.feverLeft > 0 ? '#e6a23c' : (i % 2 === 0 ? PAL.onAccent : PAL.accent);
        ctx2d.globalAlpha = G.feverLeft > 0 ? 0.72 : 0.38;
        ctx2d.fillRect(px, py, G.feverLeft > 0 ? 6 : 4, G.feverLeft > 0 ? 6 : 4);
      }
      ctx2d.globalAlpha = 1;
    }

    G.particles = G.particles.filter((p) => (p.life -= p.decay) > 0);
    for (const p of G.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      ctx2d.save();
      ctx2d.translate(p.x, p.y);
      ctx2d.rotate(p.rot + (1 - p.life) * 4);
      ctx2d.globalAlpha = Math.min(1, p.life * 1.4);
      ctx2d.fillStyle = p.color;
      ctx2d.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx2d.restore();
    }

    requestAnimationFrame(tick);
  }

  addEventListener('resize', () => { resizeFx(); renderAll(); });
  resizeFx();
  renderAll();
  requestAnimationFrame(tick);
})();
