export interface ProjectMetric {
  value: string;
  label: string;
  tone?: 'blue' | 'green' | 'amber' | 'rose';
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'ToC 社媒与爆文' | 'ToB 内容与品牌' | '双投放增长' | 'AI 与视觉工程';
  highlightBadge: string;
  period: string;
  cover: string;
  summary: string;
  metrics: ProjectMetric[];
  before: string;
  after: string;
  actions: string[];
  deliverables: string[];
  images: ProjectImage[];
  featured?: boolean;
}

export const PROJECT_CATEGORIES = [
  '全部',
  'ToC 社媒与爆文',
  'ToB 内容与品牌',
  '双投放增长',
  'AI 与视觉工程',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'xhs-viral-system',
    title: '小红书原生爆文与痛点选题库体系',
    subtitle: '把内容当成「选题假设 → 测试 → 周复盘」的可复制增长系统',
    category: 'ToC 社媒与爆文',
    highlightBadge: '峰值 3,000+ 赞藏评',
    period: 'ToC 社媒增长实践',
    cover: '/images/covers/cover-xhs-viral.svg',
    summary:
      '用社科用研思维搭建 K12 教育类小红书矩阵起盘流程：品类竞品拆解、家长与学生双视角痛点库、6:4 原生/信息流建库与周度数据复盘。',
    metrics: [
      { value: '3,000+', label: '参与账号单篇最高赞藏评', tone: 'rose' },
      { value: '50+ 篇', label: '累计原创产出（10+ 篇进高表现池）', tone: 'blue' },
      { value: '1,620', label: '自产单篇最高赞藏互动', tone: 'green' },
    ],
    before:
      '盲目追热点、发完即止，缺乏受众画像与竞品参照，内容表现波动大，单篇偶尔起量却说不清为什么爆、下一篇怎么复制。',
    after:
      '建立「人群 × 痛点 × 场景 × 情绪 × 转化意图」双视角选题池，按周追踪曝光、点击、收藏与评论，反向优化封面信息密度与开头钩子。',
    actions: [
      '完成中小学阅读全品类竞品调研，拆解同类产品卖点、标题句式与评论区高频痛点。',
      '围绕小初家长与孩子双视角建立结构化痛点信息库，沉淀干货图谱、互动话题、权威书单、情绪痛点 4 类打法。',
      '原生内容与信息流内容按 6:4 协同规划，持续输出高收藏可视化图谱与评论区自然发酵话题。',
    ],
    deliverables: ['品类竞品调研表', '双视角用户痛难点库', '小红书周复盘 SOP'],
    images: [
      {
        src: '/images/portfolio/c_xhs_camel.jpg',
        alt: '骆驼祥子人物关系图谱小红书笔记',
        caption: '视觉干货图谱代表作：1,142 赞 · 478 收藏，强收藏实用价值',
      },
      {
        src: '/images/portfolio/c_xhs_lit.jpg',
        alt: '开放讨论型文学书单小红书笔记',
        caption: '开放讨论钩子代表作：712 赞 · 485 藏 · 431 评，评论区自然发酵',
      },
      {
        src: '/images/portfolio/c_research_cat.jpg',
        alt: '中小学阅读品类竞品调研表',
        caption: '品类竞品拆解表：横向对比结构、营销卖点与用户反馈',
      },
      {
        src: '/images/portfolio/c_pain_bank.jpg',
        alt: '双视角用户痛难点信息库',
        caption: '用户痛难点信息库：按人群/场景/情绪/转化意图结构化沉淀',
      },
    ],
    featured: true,
  },
  {
    id: 'tob-matrix-storytelling',
    title: 'ToB 企业级 AI 全矩阵内容重构与故事化改写',
    subtitle: '把复杂技术产品翻译成客户听得懂的业务故事，并实现“一鱼多吃”',
    category: 'ToB 内容与品牌',
    highlightBadge: '51+ 篇 · 13 大平台',
    period: '达观数据 · 市场内容运营',
    cover: '/images/covers/cover-tob-matrix.svg',
    summary:
      '围绕 B 端决策链路主笔行业横评、产品场景、顶刊算法科普与活动战报，沉淀 Before/After 故事改写方法、同一篇跨平台重构 SOP 与公域自然阅读破千案例。',
    metrics: [
      { value: '51+ 篇', label: '3.5 个月主笔全品类内容', tone: 'blue' },
      { value: '13 平台', label: '公众号/官网/实名号/行业号/小红书矩阵', tone: 'green' },
      { value: '1,474', label: '一点资讯 B 端原创单篇自然阅读峰值', tone: 'amber' },
    ],
    before:
      '传统产品稿平铺“多智能体支持起草/审查/比对”，技术术语密集、缺乏真实职场代入感，读者 3 秒划走；且一篇长文只发一个渠道，内容复用率低。',
    after:
      '切入“周五下午 4 点收到周一要签的合同”等高压职场瞬间，用“46 页合同 + 320 页标书 + 1 处质保期冲突”建立证据链；同一篇深度长文按平台语境重构为官网/知乎长文 + 小红书 9 页信息图卡。',
    actions: [
      '行业横评抢占选型与搜索/GEO 心智：《对标 Glean，国产替代怎么选？》《11 款 AI 办公智能体选型指南》等。',
      '产品场景聚焦一线业务痛点：法务合同审核、制造采购付款审核、贸易金融单证审核等。',
      '沉淀跨部门 9 页产品部写作协作 SOP，把个人手感变成团队可复用的生产标准。',
    ],
    deliverables: ['13 平台矩阵分发体系', '同一篇《对标 Glean》跨平台重构样例', '产品部写作协作 SOP'],
    images: [
      {
        src: '/images/portfolio/xhs_contract_01.jpg',
        alt: '采购合同 AI 审核流光故事卡封面',
        caption: '强冲突场景封面：把功能说明书改写成职场高压故事',
      },
      {
        src: '/images/portfolio/xhs_contract_02.jpg',
        alt: '周五下午四点合同痛点故事页',
        caption: '场景具象化：让目标法务/业务读者 3 秒对号入座',
      },
      {
        src: '/images/portfolio/xhs_glean_01.jpg',
        alt: '对标 Glean 小红书信息图卡封面',
        caption: '同一篇 3,000 字长文拆解重构为小红书 9 页图卡',
      },
      {
        src: '/images/portfolio/yidian_organic_reads.jpg',
        alt: '一点资讯 B 端原创自然阅读后台数据',
        caption: 'B 端原创在公域自然流多篇破千，新品文点击率 11.9%–13.5%',
      },
    ],
    featured: true,
  },
  {
    id: 'baidu-sem-optimization',
    title: '百度 SEM 搜索推广降本增效与预算重构',
    subtitle: '针对 10 万级余额“平滑用一年”目标，两周观测周消费降 40%、CPC 降 48%',
    category: '双投放增长',
    highlightBadge: '消费 -40% · CPC -48%',
    period: '达观数据 · SEM 投放实战',
    cover: '/images/covers/cover-baidu-sem.svg',
    summary:
      '系统诊断账户历史消费结构，识别 Top 20 关键词占据 77.3% 消费的结构性浪费，通过停低效词、系数分层调价与日预算保护线，在降耗同时提升整体点击率。',
    metrics: [
      { value: '-40%', label: '调整后两周周均消费（¥6,714 → ¥4,032）', tone: 'green' },
      { value: '+79%', label: '同期整体点击率 CTR（1.49% → 2.67%）', tone: 'amber' },
      { value: '-48%', label: '同期平均点击单价 CPC（¥4.74 → ¥2.46）', tone: 'blue' },
    ],
    before:
      '账户余额按原节奏消耗过快，大词与宽泛词吞噬大量预算，点击率偏低，且存在历史框架保证金与词包版本混杂的问题。',
    after:
      '建立关键词版本追踪机制（v1–v6 逐轮留档），精准停掉 8 个低效高耗词，执行首期系数 ×0.67 与日预算安全线，并坚持严谨数据归因口径。',
    actions: [
      '按消费降序拆解关键词结构，定位 Top 20 词消耗占比 77.3% 的核心杠杆点。',
      '分阶段执行停词、调价与新品词包上线，保持点击量平稳的同时压缩无效曝光。',
      '坚持严谨统计口径：未打通后端客资归因时绝不注水倒算 CPL，另输出 3 套商务止损方案。',
    ],
    deliverables: ['百度搜索推广一年期调整方案', 'Before/After 周度观测对比表', 'v1–v6 关键词调优版本档案'],
    images: [
      {
        src: '/images/portfolio/chart_sem_trend.png',
        alt: '百度 SEM 周度调优趋势对比图',
        caption: '调整前后周均消费、CTR 与 CPC 趋势对比（商业脱敏）',
      },
    ],
    featured: true,
  },
  {
    id: 'paid-feed-and-kol',
    title: '小红书信息流投流素材复盘与达人协作 SOP',
    subtitle: '把素材表现拆解成可分析变量，独立制作单篇累计消耗 10w+ 投流素材',
    category: '双投放增长',
    highlightBadge: '单篇消耗 10w+',
    period: 'ToC 效果投放与达人协作',
    cover: '/images/covers/cover-paid-feed.svg',
    summary:
      '参与代理商信息流素材把控与数据复盘，提炼“点击 → 完读 → 互动收藏 → 放量复用”4 步拆解模型，并独立沉淀小红书达人全链路建联与产品 Brief 文档。',
    metrics: [
      { value: '10w+', label: '独立制作单篇素材累计投流消耗峰值', tone: 'blue' },
      { value: '4 步模型', label: 'CTR / 完读 / 赞藏评 / 放量稳定性复盘', tone: 'green' },
      { value: '全链路', label: '达人建联 → 脚本审核 → Brief 标准化', tone: 'amber' },
    ],
    before:
      '信息流素材起量依赖个别创意灵感，代理商与外部达人交付质量参差不齐，返工沟通成本高，难以稳定复制跑量方向。',
    after:
      '建立定量素材变量归因复盘框架（对比题材、人设、封面信息密度与卖点结构），并用标准化图文 Brief 管好外部达人与代理商。',
    actions: [
      '每次素材复盘围绕 4 个核心指标发问：CTR 看标题封面、完读看正文节奏、赞藏评看信息/情绪价值、消耗稳定性看是否值得放大。',
      '独立撰写高跑量素材数据分析与变量归因复盘报告，将共性规律反哺内部与代理商下一批制作。',
      '独立完成达人建联、需求对齐、脚本审核到成片交付，并将卖点与配图规范沉淀为可复用 Brief。',
    ],
    deliverables: ['4 步信息流素材复盘模型', '高跑量素材变量归因报告', '小红书达人产品协作 Brief'],
    images: [
      {
        src: '/images/portfolio/c_ad_top5k.jpg',
        alt: '高跑量素材数据分析复盘报告（脱敏）',
        caption: '高消耗素材定量拆解复盘（核心商业数据已脱敏）',
      },
      {
        src: '/images/portfolio/c_ad_breakdown.jpg',
        alt: '信息流素材题材与封面变量归因拆解',
        caption: '按题材、人设与封面维度拆解跑量差异',
      },
      {
        src: '/images/portfolio/c_kol_brief.jpg',
        alt: '小红书达人产品 Brief 协作文档',
        caption: '标准化图文 Brief，统一产品卖点与视觉规范，显著降低返工',
      },
      {
        src: '/images/portfolio/c_ad_summary.jpg',
        alt: '高表现素材规律总结',
        caption: '爆款素材规律沉淀，指导代理商与内部持续迭代',
      },
    ],
    featured: false,
  },
  {
    id: 'gtm-brand-and-events',
    title: '新品 12 周 GTM 传播规划、行业奖项与大型活动',
    subtitle: '从品类定位破局到 340+ 人 AI 黑客松与 2 项权威行业优秀案例落地',
    category: 'ToB 内容与品牌',
    highlightBadge: '2 项行业奖 · 340+ 人赛事',
    period: '达观数据 & 校园活动实战',
    cover: '/images/covers/cover-gtm-brand.svg',
    summary:
      '参与新品「达观圈圈」0→1 上线传播规划，以“AI 不该只交答案，要交结果”定义差异化坐标；同步落地 2 项标杆案例奖项申报与多场大型线上/线下活动。',
    metrics: [
      { value: '12 周', label: '新品 4 波阶梯传播规划与首月落地', tone: 'blue' },
      { value: '2 项', label: '行业优秀案例奖项申报成功入选', tone: 'amber' },
      { value: '340+ 人', label: '参与 1024 AI 黑客松筹备与 24h 宣发', tone: 'green' },
    ],
    before:
      'AI 办公赛道陷入“对话助手”红海同质化竞争；企业级大客户项目成果专业门槛高，难以直接转化为外部评审与市场听得懂的品牌背书。',
    after:
      '为新品梳理差异化品类叙事与 4 阶段传播节奏（预热 → 发布引爆 → 场景渗透 → POC 转化），并同步打通搜索词承接与行业奖项申报材料体系。',
    actions: [
      '起草新品 12 周传播规划，落地总览母稿、双主文、上新海报与百度 SEM 品牌/品类词包承接。',
      '负责国金证券联合申报材料与入编稿（获 2026 上海 AI 应用生态大会优秀案例）及装备制造集团匿名详稿（入选 2026 世界物联网大会案例集）。',
      '参与 340+ 人 1024 AI Hackathon 筹备、互动周边统筹与赛后 24 小时品牌战报；另具备「抖音百校百号」单场 10w+ 浏览活动策划经验。',
    ],
    deliverables: ['新品 12 周 GTM 传播规划', '2 项行业案例奖项申报稿与架构图', '大型活动宣发与战报体系'],
    images: [
      {
        src: '/images/portfolio/hack_scene_1.jpg',
        alt: '340+ 人 1024 AI 黑客松现场',
        caption: '参与 340+ 人 1024 AI Hackathon 现场筹备与赛后 24h 品牌报道',
      },
      {
        src: '/images/portfolio/quanquan_main1_hero.jpg',
        alt: '新品上线主文视觉',
        caption: '新品上线首月核心内容资产与品类定位传播',
      },
      {
        src: '/images/portfolio/award_guojin.jpg',
        alt: '2026 上海 AI 应用生态大会优秀案例证书',
        caption: '负责国金证券联合申报材料，获评上海 AI 应用生态大会优秀案例',
      },
      {
        src: '/images/portfolio/award_iot.jpg',
        alt: '2026 世界物联网大会案例集证书',
        caption: '负责制造集团脱敏申报详稿与架构整理，入选世界物联网大会案例集',
      },
    ],
    featured: true,
  },
  {
    id: 'aigc-visual-and-workflow',
    title: 'AIGC 视觉设计规范与 AI 提效工作流实践',
    subtitle: '用“规范文档 + 组件参考 + 提示词模板”让非设计岗也能稳定产出大厂级配图',
    category: 'AI 与视觉工程',
    highlightBadge: '1024 探花奖 · 视觉 SOP',
    period: 'AI-Native 工作流探索',
    cover: '/images/covers/cover-aigc-ui.svg',
    summary:
      '沉淀浅蓝平面 UI 风格 AIGC 配图设计规范与 5 类参考组件库，配合 HTML 图卡批量生成脚本提效；并在 340+ 人全员 AI 比赛中 24 小时独立完成企业级落地方案获职能赛道探花奖。',
    metrics: [
      { value: '探花奖', label: '1024 全员 AI 比赛职能赛道第 3 名', tone: 'amber' },
      { value: '5 类组件', label: '浅蓝平面 UI 规范 + 通用 Prompt 包', tone: 'blue' },
      { value: '6 大 Agent', label: '抽象出市场部 AI 工作台 PRD 原型', tone: 'green' },
    ],
    before:
      '日常使用 AI 生图风格飘忽不定、文字易乱码、难以复用；营销团队使用 AI 多停留在零散问答，缺乏标准工作流。',
    after:
      '制定严格的视觉红线、参考色板、构图模板与质检清单，实现“先定观点关系、再选构图、局部微调”的工程化出图；并用 Claude / Codex / R / Python 串起选题、出图与复盘。',
    actions: [
      '编写《浅蓝平面 UI 配图可复用设计规范》，固化色板、圆角浮层、线性图标、反馈组件与 5 种可选构图。',
      '24 小时独立完成《宏方集团 AI 落地应用方案》，搭建“5 板块 × 5 场景”与价值×难度四象限并测算量化收益，获职能赛道探花奖。',
      '在校企合作项目中将市场部高频内容任务抽象为 6 大 AI Agent 工作台 PRD，探索内容运营的 AI-Native 形态。',
    ],
    deliverables: ['AIGC 浅蓝平面 UI 设计规范与 Prompt 包', '1024 比赛获奖方案 PPT', '市场部 AI 工作台 PRD'],
    images: [
      {
        src: '/images/portfolio/quanquan_ui_1.png',
        alt: '浅蓝平面 UI 风格 AIGC 配图样例',
        caption: '浅蓝平面 UI 视觉规范落地样例：风格统一、清爽克制、适合手机阅读',
      },
      {
        src: '/images/portfolio/award_1024_personal.jpg',
        alt: '1024 AI 比赛职能赛道探花奖证书',
        caption: '340+ 人全员 AI 比赛个人获奖：职能赛道探花奖（第 3 名）',
      },
      {
        src: '/images/portfolio/hongfang_s4.jpg',
        alt: '宏方集团 AI 落地方案展示页',
        caption: '24 小时独立完成的企业级 AI 落地方案与价值×难度四象限拆解',
      },
    ],
    featured: false,
  },
];
