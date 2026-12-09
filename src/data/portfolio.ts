import rawArticles from './portfolio-articles.json';

export interface ArticleTextSegment {
  text: string;
  bold?: boolean;
}

export type ArticleBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text?: string; strong?: boolean; segments?: ArticleTextSegment[] }
  | { type: 'image'; src: string; caption?: string }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface PortfolioArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  badge: string;
  wordCount: number;
  readMinutes: number;
  excerpt: string;
  blocks: ArticleBlock[];
}

export const PORTFOLIO_ARTICLES = rawArticles as Record<string, PortfolioArticle>;

export function getArticle(id: string): PortfolioArticle {
  const article = PORTFOLIO_ARTICLES[id];
  if (!article) {
    throw new Error(`Missing portfolio article: ${id}`);
  }
  return article;
}

export function getArticleImageCount(article: PortfolioArticle): number {
  return article.blocks.filter((b) => b.type === 'image').length;
}

export function getArticleFirstImage(article: PortfolioArticle): string | undefined {
  const img = article.blocks.find((b) => b.type === 'image');
  return img && img.type === 'image' ? img.src : undefined;
}

export interface PortfolioNavSection {
  id: string;
  num: string;
  label: string;
  shortLabel: string;
  summary: string;
  cover: string;
  badge: string;
}

export const PORTFOLIO_SECTIONS: PortfolioNavSection[] = [
  {
    id: 'writing',
    num: '01',
    label: '多类型内容撰写',
    shortLabel: '内容撰写',
    summary: '品牌文案、产品场景文、行业深度洞察与大型活动报道 12 篇原稿全文直读',
    cover: '/images/covers/cover-tob-matrix.svg',
    badge: '4 大品类 · 12 篇原文',
  },
  {
    id: 'launch-marketing',
    num: '02',
    label: '新品营销能力',
    shortLabel: '新品营销',
    summary: '以「达观圈圈」0→1 上线为例，完整展示总览定调、双主文解读、场景文与 5 周排期规划',
    cover: '/images/covers/cover-gtm-brand.svg',
    badge: '达观圈圈 · 全链路 GTM',
  },
  {
    id: 'video-aigc',
    num: '03',
    label: 'AIGC 与视频剪辑能力',
    shortLabel: 'AIGC 视频',
    summary: 'AIGC 脚本分镜、视觉生成与竖屏短视频剪辑 Demo 展示（持续制作更新中）',
    cover: '/images/covers/cover-aigc-ui.svg',
    badge: '3 条 Demo · 制作中',
  },
  {
    id: 'social-ops',
    num: '04',
    label: '新媒体平台运营',
    shortLabel: '新媒体运营',
    summary: '小红书 ToC 教育爆文起盘与 ToB 行业号跨平台重构实战，附真实笔记与痛点库截图',
    cover: '/images/covers/cover-xhs-viral.svg',
    badge: '峰值 3,000+ 互动',
  },
];

export interface WritingColumn {
  key: string;
  title: string;
  subtitle: string;
  articleIds: string[];
}

export const WRITING_COLUMNS: WritingColumn[] = [
  {
    key: 'brand',
    title: '品牌文案',
    subtitle: '榜单背书 · 客户捷报 · 标杆案例',
    articleIds: ['brand-aicloud', 'brand-jiebao', 'brand-guojin'],
  },
  {
    key: 'product',
    title: '产品文章',
    subtitle: '法务 · 制造 · 贸易金融场景',
    articleIds: ['prod-legal', 'prod-mfg', 'prod-fin'],
  },
  {
    key: 'industry',
    title: '行业文章',
    subtitle: '落地洞察 · 竞品横评 · 技术趋势',
    articleIds: ['ind-landing', 'ind-confluence', 'ind-ontology'],
  },
  {
    key: 'event',
    title: '活动文案',
    subtitle: '高端论坛 · 生态大会 · 全员赛事',
    articleIds: ['evt-yabuli', 'evt-huawei', 'evt-hackathon'],
  },
];

export const LAUNCH_MARKETING_IDS = {
  overview: 'qq-overview',
  main1: 'qq-main-1',
  main2: 'qq-main-2',
  scenario: 'qq-onboarding',
  plan: 'qq-launch-plan',
} as const;

export const LAUNCH_PLAN_HIGHLIGHTS = [
  { label: '周一 · 主文 ×5', desc: '组织协同 / 开放调度 / 一句话指令 / 轻量部署 / 安全追溯' },
  { label: '周三 · 场景文 ×5', desc: '新人入职 / 投标复用 / 巡检周报 / 项目复盘 / 资费查询' },
  { label: '周四 · 选型文 ×5', desc: '外部矩阵定向分发，抢占智能体选型与对比搜索心智' },
];

export interface VideoDemoItem {
  id: string;
  index: string;
  title: string;
  tag: string;
  concept: string;
  tools: string[];
  status: 'upcoming' | 'ready';
  videoSrc?: string;
  poster?: string;
}

export const VIDEO_DEMOS: VideoDemoItem[] = [
  {
    id: 'video-demo-1',
    index: 'DEMO 01',
    title: 'AIGC 品牌概念短片',
    tag: '品牌视觉叙事',
    concept: '从创意脚本、分镜提示词到动态镜头生成与配乐剪辑，探索 AI 原生品牌表达。',
    tools: ['脚本分镜', 'AIGC 生视频', '节奏剪辑'],
    status: 'upcoming',
  },
  {
    id: 'video-demo-2',
    index: 'DEMO 02',
    title: '产品痛点场景短视频',
    tag: '强冲突开场',
    concept: '将 B 端复杂产品价值转译为 60 秒强代入职场故事，兼顾前 3 秒钩子与信息密度。',
    tools: ['故事改写', '画面包装', '字幕动效'],
    status: 'upcoming',
  },
  {
    id: 'video-demo-3',
    index: 'DEMO 03',
    title: 'AI 行业热点轻科普',
    tag: '信息可视化',
    concept: '把晦涩技术概念拆成节奏明快的竖屏轻科普，提升完播率与收藏转发价值。',
    tools: ['热点拆解', '信息图动效', '口播剪辑'],
    status: 'upcoming',
  },
];

export interface SocialMetric {
  value: string;
  label: string;
}

export interface SocialMediaAsset {
  src: string;
  alt: string;
  title: string;
  metric?: string;
  caption: string;
  ratio: 'portrait' | 'landscape';
}

export interface SocialOpsCase {
  id: string;
  badge: string;
  title: string;
  summary: string;
  metrics: SocialMetric[];
  highlights: string[];
  notes: SocialMediaAsset[];
  evidences: SocialMediaAsset[];
}

export const SOCIAL_OPS_CASES: SocialOpsCase[] = [
  {
    id: 'xhs-toc',
    badge: 'ToC 教育矩阵 · 小红书起盘',
    title: '小红书原生爆文与双视角痛点选题体系',
    summary:
      '用社科用研思维搭建 K12 阅读类小红书起盘流程：拒绝盲目追热点，先完成品类竞品拆解与家长/学生双视角痛点建库，按 6:4 统筹原生内容与信息流素材，并通过周度曝光—点击—收藏—评论复盘持续复制高互动笔记。',
    metrics: [
      { value: '3,000+', label: '参与账号单篇最高赞藏评' },
      { value: '50+ 篇', label: '累计原创产出（10+ 篇进高表现池）' },
      { value: '1,620', label: '自产单篇最高赞藏互动' },
    ],
    highlights: [
      '建立「人群 × 痛点 × 场景 × 情绪 × 转化意图」结构化痛点库，沉淀干货图谱、互动话题、权威书单、情绪痛点 4 类打法。',
      '以高信息密度视觉图谱（如名著人物关系图）拉升收藏率，以开放式观点问题撬动评论区自然讨论。',
      '同步沉淀外部达人建联、脚本审核与图文 Brief 协作规范，减少返工并稳定放大跑量素材。',
    ],
    notes: [
      {
        src: '/images/portfolio/c_xhs_camel.jpg',
        alt: '骆驼祥子人物关系图谱小红书笔记截图',
        title: '视觉干货图谱代表作',
        metric: '1,142 赞 · 478 收藏',
        caption: '将名著考点可视化为清晰人物关系图谱，精准击中家长与学生收藏刚需。',
        ratio: 'portrait',
      },
      {
        src: '/images/portfolio/c_xhs_lit.jpg',
        alt: '开放讨论型文学书单小红书笔记截图',
        title: '开放讨论钩子代表作',
        metric: '712 赞 · 485 藏 · 431 评',
        caption: '通过高共鸣书单话题引发评论区自发补充与交流，撬动自然推荐流。',
        ratio: 'portrait',
      },
    ],
    evidences: [
      {
        src: '/images/portfolio/c_research_cat.jpg',
        alt: '中小学阅读品类竞品调研表',
        title: '品类竞品拆解表',
        caption: '横向对比同类产品内容结构、高频卖点与评论区真实反馈。',
        ratio: 'landscape',
      },
      {
        src: '/images/portfolio/c_pain_bank.jpg',
        alt: '双视角用户痛难点信息库',
        title: '双视角用户痛难点库',
        caption: '围绕小初家长与学生双视角结构化沉淀选题池，让爆款可复用。',
        ratio: 'landscape',
      },
    ],
  },
  {
    id: 'xhs-tob',
    badge: 'ToB 行业号 · 跨平台内容重构',
    title: 'B 端小红书「玩转大模型」与公域矩阵“一鱼多吃”',
    summary:
      '把严肃的企业级 AI 深度长文，按平台阅读习惯改写为适合手机滑动阅读的小红书流光故事卡与 9 页信息图卡，并同步分发至 13 个公域内容平台，实现 B 端原创在一点资讯等公域自然流单篇破千。',
    metrics: [
      { value: '51+ 篇', label: '3.5 个月主笔全品类 B 端内容' },
      { value: '13 平台', label: '公众号 / 官网 / 小红书 / 行业号矩阵' },
      { value: '1,474', label: '一点资讯 B 端原创自然阅读峰值' },
    ],
    highlights: [
      '故事化切入：将“多智能体合同审查”改写为“周五下午 4 点收到周一要签的采购合同”，让法务与业务读者 3 秒对号入座。',
      '一鱼多吃重构：同一篇 3,000 字《对标 Glean》深度横评，同步拆解为小红书 9 页轻阅读图卡，显著提升内容复用率。',
      '公域流量验证：B 端原创在一点资讯等多平台自然流多次破千，新品文点击率达 11.9%–13.5%。',
    ],
    notes: [
      {
        src: '/images/portfolio/xhs_contract_01.jpg',
        alt: '采购合同 AI 审核流光故事卡封面',
        title: '高压职场故事卡封面',
        metric: '功能稿 → 场景故事',
        caption: '把技术说明书改写成法务与采购的真实冲突瞬间，拉高首图点击。',
        ratio: 'portrait',
      },
      {
        src: '/images/portfolio/xhs_glean_01.jpg',
        alt: '对标 Glean 小红书信息图卡封面',
        title: '长文拆解 9 页图卡',
        metric: '3,000 字 → 9 页图卡',
        caption: '将深度行业选型长文重构为手机端易读、易收藏的知识图卡。',
        ratio: 'portrait',
      },
    ],
    evidences: [
      {
        src: '/images/portfolio/xhs_contract_02.jpg',
        alt: '周五下午四点合同痛点故事页',
        title: '场景具象化内页样例',
        caption: '用“46 页合同 + 320 页标书 + 1 处质保期冲突”建立真实代入感。',
        ratio: 'landscape',
      },
      {
        src: '/images/portfolio/yidian_organic_reads.jpg',
        alt: '一点资讯 B 端原创自然阅读后台数据',
        title: '公域自然流数据实证',
        caption: '一点资讯等多篇 B 端原创自然阅读破千，新品文点击率 11.9%–13.5%。',
        ratio: 'landscape',
      },
    ],
  },
];

export const ALL_PORTFOLIO_ARTICLE_ORDER: string[] = [
  ...WRITING_COLUMNS.flatMap((c) => c.articleIds),
  LAUNCH_MARKETING_IDS.overview,
  LAUNCH_MARKETING_IDS.main1,
  LAUNCH_MARKETING_IDS.main2,
  LAUNCH_MARKETING_IDS.scenario,
  LAUNCH_MARKETING_IDS.plan,
];
