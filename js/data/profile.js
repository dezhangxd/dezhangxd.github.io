// ============================================================
// DATA: Profile, Education, Bio
// ============================================================

const PROFILE = {
  nameEn: 'Xindi Zhang',
  nameZh: '张昕荻',
  title: {
    en: 'Associate Professor',
    zh: '副研究员'
  },
  affiliation: {
    en: '<a href="http://www.iscas.ac.cn" target="_blank" rel="noopener noreferrer">Institute of Software, <span class="nowrap-phrase">Chinese Academy of Sciences (ISCAS)</span></a>',
    zh: '<a href="http://www.iscas.ac.cn" target="_blank" rel="noopener noreferrer">中国科学院软件研究所</a>'
  },
  centerRole: {
    en: '<span class="role-title">Deputy Director</span>, <a href="http://solver.ios.ac.cn/en/" target="_blank" rel="noopener noreferrer">Constraint Solving Lab</a>',
    zh: '<a href="http://solver.ios.ac.cn/" target="_blank" rel="noopener noreferrer">约束求解与决策智能研究中心</a><span class="role-title">副主任</span>'
  },
  labRole: {
    en: '<a href="http://klss.ios.ac.cn/" target="_blank" rel="noopener noreferrer">Key Lab of System Software (CAS)</a>',
    zh: '<a href="http://klss.ios.ac.cn/" target="_blank" rel="noopener noreferrer">基础软件与系统重点实验室</a><span class="role-title">副书记</span>'
  },
  location: { en: 'Beijing, China', zh: '北京，中国' },
  email: 'dezhangxd@163.com',
  github: 'https://github.com/dezhangxd',
  googleScholar: 'https://scholar.google.com.hk/citations?user=eRVlyBEAAAAJ&hl=zh-CN',
  orcid: 'https://orcid.org/0000-0001-5541-7194',
  avatar: 'images/avatar.png',
  lastUpdated: { en: 'Dec. 16, 2026', zh: '2026年12月16日' },

  bioEn: [
    'My research interests are <span style="color:#dc2626">constraint solving</span>, <span style="color:#dc2626">formal methods</span>, <span style="color:#dc2626">EDA</span>, and <span style="color:#dc2626">agent security</span>.'
  ],
  bioZh: [
    '研究方向包括 <span style="color:#dc2626">约束求解</span>、<span style="color:#dc2626">形式化方法</span>、<span style="color:#dc2626">EDA</span>、<span style="color:#dc2626">Agent 安全</span>。'
  ],
  highlightsEn: [
    'SAT Association "Fahiem Bacchus PhD Thesis Award" (<span style="color:#dc2626">first from Asia</span>), SAT Conference "Best Paper Award" (<span style="color:#dc2626">first from Asia</span>)',
    'International SAT, SMT, FLoC Competitions <span style="color:#dc2626">champion</span> 20+, including the <span style="color:#dc2626">first Chinese</span> SMT competition championship',
    'Developer of high-performance open-source parallel formal verification tools; contributor to EDA² "Computing Power Infrastructure White Paper"',
    'SAT and EDA tools adopted by HW and multiple EDA companies'
  ],
  highlightsZh: [
    '国际SAT协会"最佳博士论文奖"（<span style="color:#dc2626">亚洲首个</span>），国际SAT会议"最佳论文奖"（<span style="color:#dc2626">亚洲首个</span>）',
    '国际SAT、SMT、FLoC等<span style="color:#dc2626">冠军</span>20+项，<span style="color:#dc2626">中国首个</span>国际SMT比赛冠军',
    '高性能开源并行形式化验证工具，参编EDA²《算力底座白皮书》',
    'SAT及EDA工具落地HW及多家EDA企业'
  ],
  recruiting: {
    zh: '长期招收科研实习生、博士后、工程师，报考研究生请提前邮件联系。',
    en: 'Recruiting research interns, postdocs, and engineers year-round. Prospective graduate students are welcome to contact me via email in advance.'
  }
};

const EDUCATION = [
  {
    period: { en: 'Nov. 2026 – Present', zh: '2026年11月 – 至今' },
    degree: {
      en: 'Associate Professor, Deputy Director of Constraint Solving Lab',
      zh: '副研究员，研究中心副主任，重点实验室党支部副书记'
    },
    institution: { en: 'Institute of Software, Chinese Academy of Sciences', zh: '中国科学院软件研究所' },
    location: { en: 'Beijing, China', zh: '北京，中国' },
    dept: {
      en: '<a href="http://solver.ios.ac.cn/en/" target="_blank" rel="noopener noreferrer">Constraint Solving Lab</a> · <a href="http://klss.ios.ac.cn/" target="_blank" rel="noopener noreferrer">Key Lab of System Software (CAS)</a>',
      zh: '<a href="http://solver.ios.ac.cn/" target="_blank" rel="noopener noreferrer">约束求解与决策智能研究中心</a> · <a href="http://klss.ios.ac.cn/" target="_blank" rel="noopener noreferrer">基础软件与系统重点实验室</a>'
    },
    detail: {
      en: 'Deputy Director of Constraint Solving Lab since Dec. 2026.',
      zh: '2026年12月起任约束求解与决策智能研究中心副主任。'
    }
  },
  {
    period: { en: 'Jul. 2024 – Oct. 2026', zh: '2024年7月 – 2026年10月' },
    degree: { en: 'Specially Appointed Assistant Professor & Post-Doctor', zh: '特别研究助理，博士后，重点实验室党支部副书记' },
    institution: { en: 'Institute of Software, Chinese Academy of Sciences', zh: '中国科学院软件研究所' },
    location: { en: 'Beijing, China', zh: '北京，中国' },
    dept: {
      en: 'Key Lab of System Software (CAS) & State Key Lab of Computer Science',
      zh: '基础软件与系统重点实验室 & 计算机科学国家重点实验室'
    },
    detail: { en: 'Cooperative Supervisor: Prof. Shaowei Cai.', zh: '合作导师：蔡少伟研究员。' }
  },
  {
    period: { en: 'Aug. 2018 – Jun. 2024', zh: '2018年8月 – 2024年6月' },
    degree: { en: 'M.S. & Ph.D. (Direct Doctoral Program)', zh: '硕博连读' },
    institution: { en: 'Institute of Software, Chinese Academy of Sciences', zh: '中国科学院软件研究所' },
    location: { en: 'Beijing, China', zh: '北京，中国' },
    dept: { en: 'State Key Lab of Computer Science', zh: '计算机科学国家重点实验室' },
    detail: { en: 'Supervisor: Prof. Shaowei Cai.', zh: '导师：蔡少伟研究员。' }
  },
  {
    period: { en: 'Aug. 2014 – Jul. 2018', zh: '2014年8月 – 2018年7月' },
    degree: { en: 'B.Eng. in Software Engineering & B.A. in Finance', zh: '软件工程学士 & 金融学学士' },
    institution: { en: 'Jilin University', zh: '吉林大学' },
    location: { en: 'Changchun, China', zh: '长春，中国' },
    dept: { en: 'College of Software · School of Economics', zh: '软件学院 · 经济学院' },
    detail: { en: '(Excellence Engineer Training Program)', zh: '（卓越工程师培养计划）' }
  }
];

const NEWS = [
  {
    date: '2026.11',
    en: '🎉 Promoted to <strong>Associate Professor</strong> at ISCAS; 2 papers accepted by <strong>AAAI 2027 (CCF-A)</strong> and 1 paper accepted by <strong>DATE 2027 (CCF-B)</strong>.',
    zh: '🎉 晋升为中国科学院软件研究所<strong>副研究员</strong>；2篇论文被 <strong>AAAI 2027（CCF-A）</strong> 接收，1篇论文被 <strong>DATE 2027（CCF-B）</strong> 接收。'
  },
  {
    date: '2026.02',
    en: '🎉 2 papers accepted by <strong>DAC (CCF-A)</strong> and <strong>FM (CCF-A)</strong>.',
    zh: '🎉 2篇论文分别被 <strong>DAC (CCF-A)</strong> 与 <strong>FM（CCF-A）</strong> 接收。'
  },
  {
    date: '2025.08',
    en: '🎉 Awarded the <strong>Fahiem Bacchus PhD Thesis Award</strong>, SAT Association (1 winner globally per year; first from Asia). <a href="https://is.cas.cn/xwdt2016/rdxw2016/202510/t20251009_7985232.html" target="_blank">🔍</a>',
    zh: '🎉 荣获国际SAT协会 <strong>Fahiem Bacchus 最佳博士论文奖</strong>（全球每年仅一位，亚洲首个）。<a href="https://is.cas.cn/xwdt2016/rdxw2016/202510/t20251009_7985232.html" target="_blank">🔍</a>'
  },
  {
    date: '2025.08',
    en: '🎉 1 paper accepted by <strong>ASE (CCF-A)</strong>.',
    zh: '🎉 1篇论文被 <strong>ASE (CCF-A)</strong> 接收。'
  },
  {
    date: '2025.07',
    en: '🎉 PhD thesis awarded <strong>"Outstanding PhD Thesis of the Chinese Academy of Sciences"</strong>. <a href="https://is.cas.cn/xwdt2016/rdxw2016/202508/t20250828_7920645.html" target="_blank">🔍</a>',
    zh: '🎉 博士学位论文获得 <strong>"中科院优秀博士论文"</strong>。<a href="https://is.cas.cn/xwdt2016/rdxw2016/202508/t20250828_7920645.html" target="_blank">🔍</a>'
  },
  {
    date: '2025.05',
    en: '🎉 1 paper accepted by <strong>CP (CCF-B)</strong>.',
    zh: '🎉 1篇论文被 <strong>CP (CCF-B)</strong> 接收。'
  },
  {
    date: '2025.02',
    en: '🎉 4 papers accepted by <strong>DAC (CCF-A)</strong>.',
    zh: '🎉 4篇论文被 <strong>DAC (CCF-A)</strong> 接收。'
  },
  {
    date: '2024.12',
    en: '🎉 <strong>Second Prize + Enterprise Special Award</strong> at China Postgraduate IC Innovation Competition EDA Elite Challenge.',
    zh: '🎉 荣获中国研究生创"芯"大赛·EDA精英挑战赛 <strong>二等奖 + 企业特别奖</strong>。'
  },
  {
    date: '2024.08',
    en: '🎉 <strong>2nd Place</strong> in SAT Competition Cloud Track.',
    zh: '🎉 荣获国际SAT比赛云计算赛道 <strong>亚军</strong>。'
  },
  {
    date: '2024.07',
    en: '🎉 Graduate student representative, 2024 Commencement, University of Chinese Academy of Sciences. <a href="https://weibo.com/7261228880/OmhiZ7QUC" target="_blank">🔍</a>',
    zh: '🎉 中国科学院大学2024年毕业典礼，研究生代表。<a href="https://weibo.com/7261228880/OmhiZ7QUC" target="_blank">🔍</a>'
  },
  {
    date: '2024.06',
    en: '🎉 Received <strong>"President\'s Special Award"</strong>, University of Chinese Academy of Sciences. <a href="https://is.cas.cn/xwdt2016/rdxw2016/202409/t20240903_7332290.html" target="_blank">🔍</a>',
    zh: '🎉 荣获中国科学院大学 <strong>"院长奖-特别奖"</strong>。<a href="https://is.cas.cn/xwdt2016/rdxw2016/202409/t20240903_7332290.html" target="_blank">🔍</a>'
  }
];
