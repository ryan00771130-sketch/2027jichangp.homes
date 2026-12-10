export interface QaTopic {
  questionSlug: string;
  questionTitle: string;
  category: '预算与性价比' | '办公与AI开发' | '不限时与备用' | '流媒体与游戏' | '设备与协议';
  shortAnswer: string;
  detailedAnalysis: string;
  recommendedSlugs: string[];
  updatedAt: string;
}

export const QA_TOPICS: QaTopic[] = [
  {
    questionSlug: 'best-iplc-under-15-yuan-2027',
    questionTitle: '2027年预算15元以内最值得买的IEPL专线机场是哪家？',
    category: '预算与性价比',
    shortAnswer: '预算 15 元/月以内，首选神行加速（年付 ¥96/年约 ¥8/月，月付用 sx0077 8折后 ¥15.9）与大佬云（年付 ¥96/年，月付用 dly88 8折后 ¥15.99）。',
    detailedAnalysis: '在 2027 年，通过“年付特惠小包”或“月付叠加 8 折优惠券”，完全可以在 8–16 元价格带用上真正的 IEPL 跨境内网专线。神行加速与大佬云均支持不限设备数与 VLESS 新协议，晚高峰 4K 播放与日常办公表现远超普通公网中转。',
    recommendedSlugs: ['shenxing-jiasu', 'dalaoyun'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'most-stable-for-coding-and-remote-work',
    questionTitle: '长期办公与写代码用哪家 IEPL 专线最稳定？',
    category: '办公与AI开发',
    shortAnswer: '开发者与远程办公首选大佬云（2024 年稳健运营，全线 IEPL）与极连云（全 IPLC 最高 2.5Gbps，全节点 1x 倍率）。',
    detailedAnalysis: '写代码对长连接（SSH、GitHub、Cursor、Docker 拉取）的稳定性要求极高。大佬云与极连云均采用纯内网专线架构，晚高峰丢包率接近零，且不限制同时在线设备数，笔记本、台式机与手机可无缝协同。',
    recommendedSlugs: ['dalaoyun', 'jilianyun'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'pay-as-you-go-no-expiry-backup',
    questionTitle: '有哪些支持一次性不限时按量付费的备用专线机场？',
    category: '不限时与备用',
    shortAnswer: '神行加速（100G ¥99）、云界线（50G ¥48.88 起）、环球梯（30G ¥39 永久包）与光速云（247G ¥147 永久 C 套餐）均为真专线不限时优选。',
    detailedAnalysis: '主力机场难免遇到偶发维护或本地宽带路由波动。在客户端中备一个一次性不限时专线流量包作为 Fallback 备用组，平时零过期焦虑，关键时刻能秒切接管网络。',
    recommendedSlugs: ['shenxing-jiasu', 'yunjiexian', 'guangsuyun'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-annual-plan-under-100-yuan',
    questionTitle: '百元以内年付高性价比 IEPL 机场推荐哪几家？',
    category: '预算与性价比',
    shortAnswer: '梯子云（¥89/年 60GB/月）、神行加速（¥96/年 60GB/月）、大佬云（¥96/年 60GB/月）与光速云（¥99/年 69GB/月）均在百元以内。',
    detailedAnalysis: '百元以内年付小包折合每月仅 7.4–8.25 元，非常适合日常查资料、刷推、收发邮件与轻量 AI 办公用户。所有入选品牌均提供全平台通用订阅且不限设备数。',
    recommendedSlugs: ['tiziyun', 'shenxing-jiasu', 'guangsuyun'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-chatgpt-claude-cursor',
    questionTitle: '稳定使用 ChatGPT、Claude 和 Cursor 不降智用哪家？',
    category: '办公与AI开发',
    shortAnswer: '优先选择原生 IP 解锁完善、提供纯净落地的极连云、大佬云与梯子云，并配合规则模式锁定单一美西/日本节点。',
    detailedAnalysis: 'AI 平台风控核心看落地 IP 纯净度与地区稳定性。极连云与梯子云均对 ChatGPT、Claude 做了专项原生 IP 适配，配合客户端固定分流策略可彻底告别频繁人机验证。',
    recommendedSlugs: ['jilianyun', 'dalaoyun', 'tiziyun'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-under-10-yuan-for-students',
    questionTitle: '学生党每月 10 元以内大流量专线怎么选？',
    category: '预算与性价比',
    shortAnswer: '直接入手环球梯学生套餐（¥96/年，约 ¥8/月）、神行加速年付特惠（¥96/年）或梯子云年度保活方案（¥89/年）。',
    detailedAnalysis: '相比低价公网直连机场动辄晚高峰断流，直接用 89–96 元入手一线品牌的年度学生/特惠小包，每月 60GB 真 IEPL 专线流量足够查论文、看 YouTube 与刷 GitHub。',
    recommendedSlugs: ['huanqiuti', 'tiziyun', 'shenxing-jiasu'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-netflix-disney-4k',
    questionTitle: '看 Netflix、Disney+ 和 YouTube 4K 不缓冲选哪家？',
    category: '流媒体与游戏',
    shortAnswer: '榴莲云（最高 800GB/月大流量）、极连云（2.5Gbps IPLC 原生解锁）与神行加速晚高峰 4K 拖拽几乎零缓冲。',
    detailedAnalysis: '4K HDR 流媒体每小时消耗约 5–7GB 流量，既需要晚高峰高吞吐专线，也需要充足的月流量配额。榴莲云猫山王/大黑刺与神行尊享包均能轻松覆盖重度影音需求。',
    recommendedSlugs: ['liulianyun', 'jilianyun', 'shenxing-jiasu'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-anime-taiwan-japan',
    questionTitle: '看巴哈姆特动画疯、B站港澳台和日服游戏用哪家？',
    category: '流媒体与游戏',
    shortAnswer: '闪电鼠（IEPL 低延迟双协议）与隐形人（原生 IP 流媒体全解锁）在港台与日本线路的延迟和解锁率表现突出。',
    detailedAnalysis: '动画疯与日服游戏对台湾/日本落地 IP 要求极高。闪电鼠与隐形人均支持全节点 1x 倍率，不会因为切到游戏或流媒体节点而加倍扣费。',
    recommendedSlugs: ['shandianshu', 'yinxingren'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-unlimited-devices-family',
    questionTitle: '支持不限设备数、适合全家或室友共享的机场有哪些？',
    category: '预算与性价比',
    shortAnswer: '本白皮书收录的 15 家主流专线（包括神行加速、大佬云、榴莲云、云界线等）全部明确支持不限制同时在线设备数。',
    detailedAnalysis: '现代用户通常拥有手机、平板、电脑、电视盒子与软路由多台终端。选择不限设备数且全节点 1x 倍率的品牌，家庭共享或大流量套餐合租都更省心。',
    recommendedSlugs: ['shenxing-jiasu', 'liulianyun', 'feiv'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-iphone-shadowrocket',
    questionTitle: 'iPhone / iPad 用 Shadowrocket（小火箭）及 iOS 识别码最省心的是哪家？',
    category: '设备与协议',
    shortAnswer: '神行加速（识别码 sxjs）、大佬云（dly）、榴莲云（lly）、云界线（yjx）、闪电鼠（sds）、环球梯（hqt）均提供专属 iOS 识别码与一键导入。',
    detailedAnalysis: '配合专属 iOS 识别码或官网一键导入小火箭功能，苹果用户无需手动复制复杂订阅链接，30 秒即可完成分流规则配置并开启按需连接。',
    recommendedSlugs: ['shenxing-jiasu', 'dalaoyun', 'yunjiexian'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-openwrt-soft-router',
    questionTitle: '家里装了 OpenWrt 软路由（OpenClash / PassWall2）推荐哪家？',
    category: '设备与协议',
    shortAnswer: '闪电鼠（VLESS + SS 双协议）、幕光加速（低 CPU 占用 SS 协议）与极连云（Trojan + SS）对软路由兼容性最佳。',
    detailedAnalysis: '部分入门级 ARM 软路由 CPU 性能有限，使用 Shadowsocks 或 Trojan 协议配合 1x 倍率专线节点，可以在保持千兆吞吐的同时大幅降低路由器发热。',
    recommendedSlugs: ['shandianshu', 'muguang', 'jilianyun'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-tiktok-crossborder-ecommerce',
    questionTitle: '做 TikTok 运营、跨境电商需要独立纯净静态 IP 用哪家？',
    category: '办公与AI开发',
    shortAnswer: '光速云（¥680/月纯净静态原生家宽 IP）、飞V（原生 IP 独享黄金专线）与灵动云/浪网定制线路包均可提供独享公网 IP。',
    detailedAnalysis: '跨境店铺与 TikTok 矩阵运营严禁使用多人混用的共享机房 IP。通过一线品牌的 ¥680/月独享定制方案，可获得独立带宽与专属原生静态 IP，极大降低风控关联风险。',
    recommendedSlugs: ['guangsuyun', 'feiv', 'lingdongyun'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-china-mobile-broadband',
    questionTitle: '中国移动宽带晚高峰容易丢包，用哪类专线机场最稳？',
    category: '设备与协议',
    shortAnswer: '移动宽带用户务必选择全线 IEPL / IPLC 跨境内网专线，如神行加速、大佬云与闪跃，彻底绕开移动公网出口拥堵。',
    detailedAnalysis: '移动宽带晚高峰公网出国绕路严重，唯有走国内三网优化入口直通 IEPL/IPLC 内网专线，才能保证延迟恒定与 4K 秒开。',
    recommendedSlugs: ['shenxing-jiasu', 'dalaoyun', 'shanyue'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-northern-china-unicom',
    questionTitle: '北方联通/电信用户直连日韩与美西低延迟选哪家？',
    category: '设备与协议',
    shortAnswer: '飞V（BGP Anycast 多线调度 + IEPL）、梯子云（BGP 三网优化 + IEPL）与浪网（WaveNet）对北方多线入口调度优化出色。',
    detailedAnalysis: 'BGP 多线智能调度能根据用户所在省份自动分配最近的国内入口，避免北方用户强行绕道华南，显著降低访问日韩与美西节点的物理延迟。',
    recommendedSlugs: ['feiv', 'tiziyun', 'langwang'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-with-vless-reality-anytls-2027',
    questionTitle: '2027年支持 VLESS 等新一代抗封锁协议的专线机场有哪些？',
    category: '设备与协议',
    shortAnswer: '神行加速、大佬云、云界线、环球梯、梯子云与浪网（WaveNet）均已全面部署 VLESS 协议栈。',
    detailedAnalysis: 'VLESS 协议去除了冗余加密开销，在 Mihomo（Clash Verge Rev）与 Sing-box 内核下兼具高吞吐与强抗审查特征，是 2027 年的主流首选协议。',
    recommendedSlugs: ['shenxing-jiasu', 'dalaoyun', 'langwang'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-beginners-with-dedicated-app',
    questionTitle: '完全不懂技术的小白，有没有自带一键客户端的专线机场？',
    category: '设备与协议',
    shortAnswer: '神行加速、大佬云、榴莲云、云界线等 15 家主流品牌均同时提供官方自研一键客户端与通用订阅，新手登录即用。',
    detailedAnalysis: '小白用户无需研究复杂的分流规则文件，直接下载官网提供的 Windows/macOS/Android 自研客户端登录账号即可一键连接。',
    recommendedSlugs: ['shenxing-jiasu', 'dalaoyun', 'liulianyun'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-enterprise-high-sla',
    questionTitle: '团队办公或大流量商用（1TB–2TB/月）推荐哪几家？',
    category: '办公与AI开发',
    shortAnswer: '浪网（最高 2.0TB/月商业版）、飞V（最高 1.8TB/月商业方案）、隐形人/梯子云（1.6TB/月）与环球梯（1.2TB 极客版）均适合重度商用。',
    detailedAnalysis: '企业或工作室多人共用时，全节点 1x 倍率与不限设备数至关重要，可避免团队成员同时在线被踢或流量莫名翻倍消耗。',
    recommendedSlugs: ['langwang', 'feiv', 'huanqiuti'],
    updatedAt: '2027-01-12',
  },
  {
    questionSlug: 'best-for-academic-research-google-scholar',
    questionTitle: '高校科研检索 Google Scholar、IEEE 与 Zotero 同步用哪家？',
    category: '办公与AI开发',
    shortAnswer: '灵动云（Trojan 协议穿透校园网能力强，年付 ¥99/年 70GB/月）与神行加速（¥96/年 IEPL 专线）最适合科研与校园网环境。',
    detailedAnalysis: '高校校园网常对非常规端口进行限速或拦截，Trojan 与 VLESS 基于标准 443 端口伪装，配合纯净专线落地可流畅检索 Google Scholar 与同步文献库。',
    recommendedSlugs: ['lingdongyun', 'shenxing-jiasu'],
    updatedAt: '2027-01-12',
  },
];

export function getQaBySlug(slug: string): QaTopic | undefined {
  return QA_TOPICS.find((q) => q.questionSlug === slug);
}

export const HERO_PAIN_POINTS = [
  {
    id: 'budget-15',
    label: '百元内年付 / 8折试错',
    question: '预算 ¥96/年或月付 8 折，2027 最值得买的 IEPL 专线是哪两家？',
    slugs: ['shenxing-jiasu', 'dalaoyun'],
  },
  {
    id: 'payg-backup',
    label: '不限时备用流量包',
    question: '不想每月浪费流量，有哪些一次性不限时专线流量包？',
    slugs: ['yunjiexian', 'guangsuyun'],
  },
  {
    id: 'work-pro',
    label: '重度办公与 4K 流媒体',
    question: '写代码、稳用 AI 工具与 4K 追剧大流量选哪两家？',
    slugs: ['liulianyun', 'jilianyun'],
  },
  {
    id: 'student-lite',
    label: '学生党与极客大流量',
    question: '既要 ¥39 永久备用包，又要 1.2TB 极客或双协议兼容选哪两家？',
    slugs: ['huanqiuti', 'shandianshu'],
  },
];
