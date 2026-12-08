// WordForge (词根活字铺) — pure deterministic rules.
// No DOM, no Math.random, no Date: only S and the seeded tools passed in by GAKernel.
(() => {
  const DATA = {
    tiles: {
      // Slot A — Prefixes, Greek/Latin first roots, and compound modifiers
      tele:  { text: 'tele-',  role: 'root',     en: 'far',        zh: '远距离', icon: 'far' },
      micro: { text: 'micro-', role: 'root',     en: 'tiny',       zh: '微小',   icon: 'tiny' },
      auto:  { text: 'auto-',  role: 'root',     en: 'self',       zh: '自己',   icon: 'self' },
      photo: { text: 'photo-', role: 'root',     en: 'light',      zh: '光线',   icon: 'spark' },
      bio:   { text: 'bio-',   role: 'root',     en: 'life',       zh: '生命',   icon: 'leaf' },
      geo:   { text: 'geo-',   role: 'root',     en: 'earth',      zh: '地球',   icon: 'globe' },
      re:    { text: 're-',    role: 'affix',    en: 'again',      zh: '再次',   icon: 'loop' },
      pre:   { text: 'pre-',   role: 'affix',    en: 'before',     zh: '预先',   icon: 'rewind' },
      un:    { text: 'un-',    role: 'affix',    en: 'undo / not', zh: '解开/反', icon: 'undo' },
      ex:    { text: 'ex-',    role: 'affix',    en: 'out',        zh: '向外',   icon: 'out' },
      im:    { text: 'im-',    role: 'affix',    en: 'in',         zh: '向内',   icon: 'in' },
      trans: { text: 'trans-', role: 'affix',    en: 'across',     zh: '跨越',   icon: 'across' },
      sun:   { text: 'sun',    role: 'compound', en: 'sun',        zh: '太阳',   icon: 'sun' },
      moon:  { text: 'moon',   role: 'compound', en: 'moon',       zh: '月亮',   icon: 'moon' },
      rain:  { text: 'rain',   role: 'compound', en: 'rain',       zh: '雨水',   icon: 'rain' },
      sub:   { text: 'sub-',   role: 'affix',    en: 'under',      zh: '在下方', icon: 'down' },
      over:  { text: 'over-',  role: 'affix',    en: 'above',      zh: '越过',   icon: 'over' },
      in:    { text: 'in-',    role: 'affix',    en: 'inside',     zh: '室内/内', icon: 'inside' },
      out:   { text: 'out-',   role: 'affix',    en: 'outside',    zh: '户外/外', icon: 'outside' },
      snow:  { text: 'snow',   role: 'compound', en: 'snow',       zh: '雪花',   icon: 'snow' },
      foot:  { text: 'foot',   role: 'compound', en: 'foot',       zh: '脚',     icon: 'foot' },

      // Slot B — Core roots & compound head words
      scope:  { text: '-scope',  role: 'root',     en: 'look',   zh: '看/镜',  icon: 'eye' },
      phone:  { text: '-phone',  role: 'root',     en: 'sound',  zh: '声音',   icon: 'sound' },
      graph:  { text: '-graph',  role: 'root',     en: 'write',  zh: '写/绘',  icon: 'pen' },
      logy:   { text: '-logy',   role: 'root',     en: 'study',  zh: '学科',   icon: 'book' },
      port:   { text: '-port',   role: 'affix',    en: 'carry',  zh: '运送',   icon: 'box' },
      view:   { text: '-view',   role: 'affix',    en: 'see',    zh: '观看',   icon: 'eye' },
      lock:   { text: '-lock',   role: 'affix',    en: 'lock',   zh: '锁具',   icon: 'lock' },
      pack:   { text: '-pack',   role: 'affix',    en: 'pack',   zh: '打包',   icon: 'bag' },
      light:  { text: 'light',   role: 'compound', en: 'light',  zh: '光芒',   icon: 'beam' },
      coat:   { text: 'coat',    role: 'compound', en: 'coat',   zh: '外套',   icon: 'coat' },
      way:    { text: 'way',     role: 'compound', en: 'path',   zh: '道路',   icon: 'road' },
      marine: { text: '-marine', role: 'root',     en: 'sea',    zh: '海洋',   icon: 'wave' },
      flow:   { text: 'flow',    role: 'compound', en: 'stream', zh: '流动',   icon: 'flow' },
      door:   { text: 'door',    role: 'compound', en: 'door',   zh: '门户',   icon: 'door' },
      ball:   { text: 'ball',    role: 'compound', en: 'ball',   zh: '球',     icon: 'ball' },
    },
    beats: [
      { id: 'morning', a: ['tele', 'micro', 'auto', 'photo', 'bio', 'geo'], b: ['scope', 'phone', 'graph', 'logy'] },
      { id: 'noon',    a: ['re', 'pre', 'un', 'ex', 'im', 'trans'],         b: ['port', 'view', 'lock', 'pack'] },
      { id: 'dusk',    a: ['sun', 'moon', 'rain'],                          b: ['light', 'coat'] },
      { id: 'evening', a: ['sub', 'over', 'in', 'out', 'snow', 'foot'],     b: ['way', 'marine', 'flow', 'door', 'ball'] },
    ],
    words: {
      telescope:  { ipa: '/ˈtel.ɪ.skoʊp/',   en: 'telescope (look far away)',        zh: '望远镜（看远方）' },
      microscope: { ipa: '/ˈmaɪ.krə.skoʊp/', en: 'microscope (look at tiny things)', zh: '显微镜（看微小）' },
      telephone:  { ipa: '/ˈtel.ɪ.foʊn/',    en: 'telephone (sound from afar)',      zh: '电话（远距传声）' },
      microphone: { ipa: '/ˈmaɪ.krə.foʊn/',  en: 'microphone (tiny voice booster)',  zh: '麦克风（放大微声）' },
      autograph:  { ipa: '/ˈɔː.tə.ɡræf/',    en: 'autograph (self-written name)',    zh: '亲笔签名（自己写）' },
      photograph: { ipa: '/ˈfoʊ.tə.ɡræf/',   en: 'photograph (picture drawn by light)', zh: '照片（光绘画面）' },
      telegraph:  { ipa: '/ˈtel.ɪ.ɡræf/',    en: 'telegraph (writing across distance)', zh: '电报（远距发报）' },
      micrograph: { ipa: '/ˈmaɪ.krə.ɡræf/',  en: 'micrograph (tiny-scale image)',    zh: '显微图（微缩绘制）' },
      biology:    { ipa: '/baɪˈɒl.ə.dʒi/',   en: 'biology (study of life)',          zh: '生物学（研究生命）' },
      geology:    { ipa: '/dʒiˈɒl.ə.dʒi/',   en: 'geology (study of the earth)',     zh: '地质学（研究地球）' },

      export:     { ipa: '/ɪkˈspɔːrt/',      en: 'export (carry goods out)',         zh: '出口（运送出去）' },
      import:     { ipa: '/ɪmˈpɔːrt/',       en: 'import (carry goods in)',          zh: '进口（运送进来）' },
      transport:  { ipa: '/trænˈspɔːrt/',    en: 'transport (carry across)',         zh: '运输（跨越运送）' },
      report:     { ipa: '/rɪˈpɔːrt/',       en: 'report (carry news back)',         zh: '报告（再次带回消息）' },
      preview:    { ipa: '/ˈpriː.vjuː/',     en: 'preview (see beforehand)',         zh: '预览（提前查看）' },
      review:     { ipa: '/rɪˈvjuː/',        en: 'review (look over again)',         zh: '复习/回顾（再次看）' },
      unlock:     { ipa: '/ʌnˈlɒk/',         en: 'unlock (undo a lock)',             zh: '解锁（解开锁）' },
      relock:     { ipa: '/ˌriːˈlɒk/',       en: 'relock (lock again)',              zh: '重新上锁（再次锁）' },
      unpack:     { ipa: '/ʌnˈpæk/',         en: 'unpack (open a packed bag)',       zh: '拆包（解开打包）' },
      repack:     { ipa: '/ˌriːˈpæk/',       en: 'repack (pack again)',              zh: '重新打包（再次打包）' },
      prepack:    { ipa: '/ˌpriːˈpæk/',      en: 'prepack (pack beforehand)',        zh: '预包装（预先打包）' },

      sunlight:   { ipa: '/ˈsʌn.laɪt/',      en: 'sunlight (light from the sun)',    zh: '阳光（太阳的光）' },
      moonlight:  { ipa: '/ˈmuːn.laɪt/',     en: 'moonlight (light from the moon)',  zh: '月光（月亮的光）' },
      raincoat:   { ipa: '/ˈreɪn.koʊt/',     en: 'raincoat (coat for the rain)',     zh: '雨衣（挡雨外套）' },

      subway:     { ipa: '/ˈsʌb.weɪ/',       en: 'subway (underground train path)',  zh: '地铁（地下轨道）' },
      submarine:  { ipa: '/ˌsʌb.məˈriːn/',   en: 'submarine (undersea vessel)',      zh: '潜艇（海底船只）' },
      overflow:   { ipa: '/ˌoʊ.vərˈfloʊ/',   en: 'overflow (spill above the rim)',   zh: '溢出（越过流淌）' },
      inflow:     { ipa: '/ˈɪn.floʊ/',       en: 'inflow (flowing inward)',          zh: '流入（向内流动）' },
      outflow:    { ipa: '/ˈaʊt.floʊ/',      en: 'outflow (flowing outward)',        zh: '流出（向外流动）' },
      indoor:     { ipa: '/ˈɪn.dɔːr/',       en: 'indoor (inside a building)',       zh: '室内的（门内）' },
      outdoor:    { ipa: '/ˈaʊt.dɔːr/',      en: 'outdoor (outside in open air)',    zh: '户外的（门外）' },
      snowball:   { ipa: '/ˈsnoʊ.bɔːl/',     en: 'snowball (ball packed of snow)',   zh: '雪球（雪捏的球）' },
      football:   { ipa: '/ˈfʊt.bɔːl/',      en: 'football (ball kicked by foot)',   zh: '足球（脚踢的球）' },
    },
    pairs: {
      'tele+scope':  ['telescope'],
      'micro+scope': ['microscope'],
      'tele+phone':  ['telephone'],
      'micro+phone': ['microphone'],
      'auto+graph':  ['autograph'],
      'photo+graph': ['photograph'],
      'tele+graph':  ['telegraph'],
      'micro+graph': ['micrograph'],
      'bio+logy':    ['biology'],
      'geo+logy':    ['geology'],

      'ex+port':     ['export'],
      'im+port':     ['import'],
      'trans+port':  ['transport'],
      're+port':     ['report'],
      'pre+view':    ['preview'],
      're+view':     ['review'],
      'un+lock':     ['unlock'],
      're+lock':     ['relock'],
      'un+pack':     ['unpack'],
      're+pack':     ['repack'],
      'pre+pack':    ['prepack'],

      'sun+light':   ['sunlight'],
      'moon+light':  ['moonlight'],
      'rain+coat':   ['raincoat'],

      'sub+way':     ['subway'],
      'sub+marine':  ['submarine'],
      'over+flow':   ['overflow'],
      'in+flow':     ['inflow'],
      'out+flow':    ['outflow'],
      'in+door':     ['indoor'],
      'out+door':    ['outdoor'],
      'snow+ball':   ['snowball'],
      'foot+ball':   ['football'],
    },
    targets: [
      // Morning — Greek combining roots
      { w: 'telescope',  beat: 'morning', a: 'tele',  b: 'scope',  kind: 'root',     who: 'astro',   clueEn: 'look at far-away stars',       clueZh: '观测遥远星空' },
      { w: 'microscope', beat: 'morning', a: 'micro', b: 'scope',  kind: 'root',     who: 'doc',     clueEn: 'look at tiny hidden cells',    clueZh: '观察微小细胞' },
      { w: 'telephone',  beat: 'morning', a: 'tele',  b: 'phone',  kind: 'root',     who: 'courier', clueEn: 'carry a voice far away',       clueZh: '远距离传递声音' },
      { w: 'microphone', beat: 'morning', a: 'micro', b: 'phone',  kind: 'root',     who: 'singer',  clueEn: 'boost a tiny whisper',         clueZh: '放大细微声音' },
      { w: 'autograph',  beat: 'morning', a: 'auto',  b: 'graph',  kind: 'root',     who: 'singer',  clueEn: 'name written by oneself',      clueZh: '本人亲手写下的签名' },
      { w: 'photograph', beat: 'morning', a: 'photo', b: 'graph',  kind: 'root',     who: 'kid',     clueEn: 'picture drawn with light',     clueZh: '用光线绘出的照片' },
      { w: 'biology',    beat: 'morning', a: 'bio',   b: 'logy',   kind: 'root',     who: 'doc',     clueEn: 'the study of living things',   clueZh: '研究生命的学科' },
      { w: 'geology',    beat: 'morning', a: 'geo',   b: 'logy',   kind: 'root',     who: 'astro',   clueEn: 'the study of earth and rocks', clueZh: '研究地球岩石的学科' },

      // Noon — Action prefixes + verb roots
      { w: 'export',     beat: 'noon',    a: 'ex',    b: 'port',   kind: 'affix',    who: 'captain', clueEn: 'carry cargo out overseas',     clueZh: '把货物运往国外' },
      { w: 'import',     beat: 'noon',    a: 'im',    b: 'port',   kind: 'affix',    who: 'captain', clueEn: 'bring goods in from abroad',   clueZh: '从国外运进货物' },
      { w: 'transport',  beat: 'noon',    a: 'trans', b: 'port',   kind: 'affix',    who: 'courier', clueEn: 'carry crates across towns',    clueZh: '跨城运送物资' },
      { w: 'report',     beat: 'noon',    a: 're',    b: 'port',   kind: 'affix',    who: 'courier', clueEn: 'carry news back again',        clueZh: '带回消息写报告' },
      { w: 'preview',    beat: 'noon',    a: 'pre',   b: 'view',   kind: 'affix',    who: 'singer',  clueEn: 'see a show before opening',    clueZh: '正式开演前预先看' },
      { w: 'review',     beat: 'noon',    a: 're',    b: 'view',   kind: 'affix',    who: 'kid',     clueEn: 'look over class notes again',  clueZh: '再次翻看复习笔记' },
      { w: 'unlock',     beat: 'noon',    a: 'un',    b: 'lock',   kind: 'affix',    who: 'captain', clueEn: 'undo the latch on a chest',    clueZh: '解开宝箱上的锁' },
      { w: 'unpack',     beat: 'noon',    a: 'un',    b: 'pack',   kind: 'affix',    who: 'kid',     clueEn: 'undo a travel bag on arrival', clueZh: '到站后打开行李包' },
      { w: 'repack',     beat: 'noon',    a: 're',    b: 'pack',   kind: 'affix',    who: 'courier', clueEn: 'pack the parcel again neatly', clueZh: '把包裹重新打包好' },

      // Dusk — Compound lesson
      { w: 'sunlight',   beat: 'dusk',    a: 'sun',   b: 'light',  kind: 'compound', who: 'kid',     clueEn: 'warm light from the sun',      clueZh: '来自太阳的温暖光芒' },
      { w: 'raincoat',   beat: 'dusk',    a: 'rain',  b: 'coat',   kind: 'compound', who: 'courier', clueEn: 'a coat worn against the rain', clueZh: '遮风挡雨的外套' },

      // Evening — Mixed spatial prefixes & compounds
      { w: 'subway',     beat: 'evening', a: 'sub',   b: 'way',    kind: 'affix',    who: 'courier', clueEn: 'train path under the street',  clueZh: '街道下方的地铁轨道' },
      { w: 'submarine',  beat: 'evening', a: 'sub',   b: 'marine', kind: 'affix',    who: 'captain', clueEn: 'vessel diving under the sea',  clueZh: '潜入深海的潜艇' },
      { w: 'overflow',   beat: 'evening', a: 'over',  b: 'flow',   kind: 'affix',    who: 'doc',     clueEn: 'water spilling above the rim', clueZh: '水面越过杯口溢出' },
      { w: 'indoor',     beat: 'evening', a: 'in',    b: 'door',   kind: 'affix',    who: 'singer',  clueEn: 'stage kept inside the hall',   clueZh: '设在室内的活动' },
      { w: 'outdoor',    beat: 'evening', a: 'out',   b: 'door',   kind: 'affix',    who: 'astro',   clueEn: 'camp set outside in open air', clueZh: '在户外的露营活动' },
      { w: 'snowball',   beat: 'evening', a: 'snow',  b: 'ball',   kind: 'compound', who: 'kid',     clueEn: 'a round ball packed of snow',  zh: '雪球', clueZh: '用雪团成的球' },
      { w: 'football',   beat: 'evening', a: 'foot',  b: 'ball',   kind: 'compound', who: 'kid',     clueEn: 'a ball kicked with your foot', clueZh: '用脚踢的球' },
    ],
  };

  // Difficulty ladder: 0 apprentice .. 3 master. Index 1 is default.
  const LADDER = {
    orders:       [[3, 2, 2, 2], [4, 4, 2, 4], [4, 4, 2, 4], [4, 5, 2, 5]],
    goal:         [4, 12, 13, 15],
    patience:     [11, 9, 7, 5],
    lamps:        [8, 5, 4, 3],
    mistakeCosts: [0, 1, 1, 1],
    extraA:       [0, 2, 99, 99],
    extraB:       [0, 1, 99, 99],
  };

  const BEAT_IDS = DATA.beats.map((b) => b.id);
  const LESSONS = new Set(['morning', 'dusk']);
  const FIRST = DATA.targets.find((x) => x.w === 'telescope');
  const FIRST_RACK = { beat: 'morning', a: ['tele', 'micro'], b: ['scope'] };

  function shuffle(list, t) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = t.int(0, i);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function plan(S, t, d) {
    S.difficulty = d;
    S.goal = LADDER.goal[d];
    S.patienceMax = LADDER.patience[d];
    S.lamps = LADDER.lamps[d];
    S.lampsMax = LADDER.lamps[d];
    S.mistakeCost = LADDER.mistakeCosts[d];
    S.orders = [];
    S.racks = [];
    DATA.beats.forEach((beat, bi) => {
      const pool = DATA.targets.filter((x) => x.beat === beat.id && x.w !== FIRST.w);
      let picked;
      if (bi === 0) {
        picked = [FIRST, ...shuffle(pool, t).slice(0, LADDER.orders[d][bi] - 1)];
      } else if (beat.id === 'evening') {
        // Ensure every evening shift tests both compounds (K3) and spatial prefixes (K1/K2)
        const comps = shuffle(pool.filter((x) => x.kind === 'compound'), t);
        const affs = shuffle(pool.filter((x) => x.kind !== 'compound'), t);
        const wantCount = LADDER.orders[d][bi];
        const compCount = Math.min(comps.length, wantCount >= 4 ? 2 : 1);
        picked = shuffle([...comps.slice(0, compCount), ...affs.slice(0, wantCount - compCount)], t);
      } else {
        picked = shuffle(pool, t).slice(0, LADDER.orders[d][bi]);
      }
      const needA = new Set(picked.map((x) => x.a));
      const needB = new Set(picked.map((x) => x.b));
      const decoyA = shuffle(beat.a.filter((x) => !needA.has(x)), t).slice(0, LADDER.extraA[d]);
      const decoyB = shuffle(beat.b.filter((x) => !needB.has(x)), t).slice(0, LADDER.extraB[d]);
      const keepA = new Set([...needA, ...decoyA]);
      const keepB = new Set([...needB, ...decoyB]);
      S.racks.push({
        beat: beat.id,
        a: beat.a.filter((x) => keepA.has(x)),
        b: beat.b.filter((x) => keepB.has(x)),
      });
      for (const x of picked) S.orders.push({ w: x.w, beat: bi, who: x.who });
    });
    S.patience = S.patienceMax;
  }

  const target = (S) => DATA.targets.find((x) => x.w === S.orders[S.at].w);
  const rack = (S) => (S.at === 0 ? FIRST_RACK : S.racks[S.orders[Math.min(S.at, S.orders.length - 1)].beat]);
  const made = (a, b) => DATA.pairs[`${a}+${b}`] || [];

  function nextCustomer(S) {
    S.at += 1;
    S.slotA = '';
    S.slotB = '';
    S.patience = S.patienceMax;
    S.tries = 0;
    S.dimmed = false;
  }

  function dim(S, ev, mistake) {
    if (S.dimmed || LESSONS.has(BEAT_IDS[S.orders[S.at].beat]) || (mistake && !S.mistakeCost)) return;
    S.lamps -= 1;
    S.dimmed = true;
    ev.cost = 1;
  }

  function resolve(S) {
    const want = target(S);
    const words = made(S.slotA, S.slotB);
    const ev = {
      kind: '',
      a: S.slotA,
      b: S.slotB,
      want: want.w,
      made: words[0] || '',
      at: S.at,
      who: S.orders[S.at].who,
    };
    if (words.includes(want.w)) {
      ev.kind = 'right';
      ev.made = want.w;
      const tip = Math.max(0, S.patience);
      S.served += 1;
      S.coins += 10 + tip;
      S.reward += 1;
      S.banners.push({ word: want.w, a: want.a, b: want.b, who: ev.who });
      S.events.push(ev);
      nextCustomer(S);
      return true;
    }
    ev.kind = words.length ? 'wrong' : 'fake';
    dim(S, ev, true);
    S.patience -= 1;
    S.reward -= 0.5;
    S.tries += 1;
    if (ev.kind === 'wrong') S.blunders.push({ word: words[0], want: want.w });
    S.events.push(ev);
    S.slotA = '';
    S.slotB = '';
    return false;
  }

  function makeTools(S) {
    const rand = () => {
      S._rng = (S._rng + 0x6d2b79f5) >>> 0;
      let x = S._rng;
      x = Math.imul(x ^ (x >>> 15), x | 1);
      x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
    return { rand, int: (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1)) };
  }

  const R = {
    init(seed, t) {
      const S = {
        difficulty: 1,
        at: 0,
        served: 0,
        coins: 0,
        banners: [],
        blunders: [],
        events: [],
        reward: 0,
        slotA: '',
        slotB: '',
        tries: 0,
        dimmed: false,
        walkouts: 0,
        last: 'none',
      };
      plan(S, t, 1);
      return S;
    },
    actions(S) {
      const out = [];
      if (S.at < S.orders.length) {
        const r = rack(S);
        if (!S.slotA) for (const id of r.a) out.push({ id: `a-${id}`, type: 'prefix', part: id, slot: 'a' });
        if (!S.slotB) for (const id of r.b) out.push({ id: `b-${id}`, type: 'root', part: id, slot: 'b' });
        if (S.slotA || S.slotB) out.push({ id: 'clear', type: 'clear' });
      }
      out.push({ id: 'wait', idle: true, type: 'wait' });
      return out;
    },
    apply(S, act) {
      S.events = [];
      S.reward = 0;
      if (R.status(S) !== 'playing') return;
      if (act.slot === 'a') S.slotA = act.part;
      else if (act.slot === 'b') S.slotB = act.part;
      else if (act.id === 'clear') { S.slotA = ''; S.slotB = ''; }
      S.patience -= 1;
      const served = S.slotA && S.slotB ? resolve(S) : false;
      if (!served && S.patience <= 0 && S.at < S.orders.length) {
        const ev = { kind: 'walkout', at: S.at, who: S.orders[S.at].who, want: target(S).w };
        dim(S, ev, false);
        S.walkouts += 1;
        S.reward -= 1;
        S.events.push(ev);
        nextCustomer(S);
      }
      S.last = S.events.length ? S.events[S.events.length - 1].kind : 'none';
      const st = R.status(S);
      if (st === 'won') S.reward += 2;
      if (st === 'lost') S.reward -= 2;
    },
    status(S) {
      if (S.lamps <= 0) return 'lost';
      if (S.at >= S.orders.length) return S.served >= S.goal ? 'won' : 'lost';
      return 'playing';
    },
    progress(S) {
      return Math.min(1, S.served / S.goal);
    },
    phase(S) {
      return BEAT_IDS[S.orders[Math.min(S.at, S.orders.length - 1)].beat];
    },
    tags(S, act) {
      if (!act.slot || S.at >= S.orders.length) return [];
      const want = target(S);
      const out = [];
      if (want.kind === 'compound') {
        const ok = act.slot === 'a' ? act.part === want.a : act.part === want.b;
        out.push(ok ? 'K3:follow' : 'K3:violate');
      } else if (act.slot === 'a') {
        out.push(act.part === want.a ? 'K1:follow' : 'K1:violate');
      } else {
        out.push(act.part === want.b ? 'K2:follow' : 'K2:violate');
      }
      // K4: real attested English combination vs non-word press jam
      if (act.slot === 'a' && S.slotB) {
        out.push(made(act.part, S.slotB).length ? 'K4:follow' : 'K4:violate');
      } else if (act.slot === 'b' && S.slotA) {
        out.push(made(S.slotA, act.part).length ? 'K4:follow' : 'K4:violate');
      }
      return out;
    },
    env: {
      observe(S) {
        const done = S.at >= S.orders.length;
        const want = done ? null : target(S);
        const r = rack(S);
        const part = (id) => ({ id, sense: DATA.tiles[id].en });
        return {
          phase: R.phase(S),
          customer: Math.min(S.at, S.orders.length),
          orders: S.orders.length,
          served: S.served,
          goal: S.goal,
          lamps: Math.max(0, S.lamps),
          patience: Math.max(0, S.patience),
          patienceMax: S.patienceMax,
          wantClue: want ? want.clueEn : '',
          wantKind: want ? want.kind : '',
          wantAHint: want ? DATA.tiles[want.a].en : '',
          wantBHint: want ? DATA.tiles[want.b].en : '',
          rackA: r.a.map(part),
          rackB: r.b.map(part),
          slotA: S.slotA,
          slotB: S.slotB,
          last: S.last,
        };
      },
      reward(S) {
        return S.reward;
      },
      task({ difficulty }) {
        return { difficulty };
      },
      setup(S, task) {
        const d = Number.isInteger(task?.spec?.difficulty) ? task.spec.difficulty : (task?.difficulty ?? 1);
        const tools = makeTools(S);
        S.served = 0;
        S.coins = 0;
        S.banners = [];
        S.blunders = [];
        S.at = 0;
        S.slotA = '';
        S.slotB = '';
        S.tries = 0;
        S.dimmed = false;
        S.walkouts = 0;
        S.last = 'none';
        plan(S, tools, Math.max(0, Math.min(3, d)));
      },
      verify(S) {
        const outcome = R.status(S);
        if (outcome === 'playing') return null;
        return {
          success: outcome === 'won',
          outcome,
          score: S.served,
          metrics: {
            served: S.served,
            coins: S.coins,
            lamps: Math.max(0, S.lamps),
            walkouts: S.walkouts,
          },
        };
      },
      counterfactual(S) {
        const variants = [{ ...S, _rng: (S._rng ^ 0x5bd1e995) >>> 0 }];
        const later = S.orders.map((o, i) => i).filter((i) => i > S.at);
        if (later.length >= 2) {
          const orders = S.orders.map((o) => ({ ...o }));
          const [i, j] = [later[later.length - 1], later[later.length - 2]];
          if (orders[i].beat === orders[j].beat) [orders[i], orders[j]] = [orders[j], orders[i]];
          variants.push({ ...S, orders });
        }
        return variants;
      },
    },
  };

  R.DATA = DATA;
  R.rack = rack;
  R.target = (S) => (S.at < S.orders.length ? target(S) : null);
  R.LADDER = LADDER;
  R.LESSONS = LESSONS;
  window.GAME_RULES = R;
})();
