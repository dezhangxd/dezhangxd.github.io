// ============================================================
// DATA: Invited Talks & Presentations
// ============================================================

const TALKS = [
  {
    period: '2026.11',
    titleZh: '约束求解驱动的安全分析与可靠性验证',
    titleEn: 'Constraint-Solving-Driven Security Analysis and Reliability Verification',
    eventZh: '2026开源鸿蒙技术大会 (安全论坛)',
    eventEn: 'OpenHarmony Technical Conference 2026 (Security Forum)',
    slides: 'https://drive.google.com/file/d/10cvgLGldreckZRVa8Tw4ucAhkWI6ISrM/view?usp=sharing'
  },
  {
    period: '2026.11',
    titleZh: '电路表征SAT求解及等价性验证',
    titleEn: 'Circuit-Based SAT Solving and Equivalence Checking',
    eventZh: '中国科学院工业人工智能研究所',
    eventEn: 'Institute of AI for Industries, CAS',
    slides: 'https://drive.google.com/file/d/1iRJAoexCrLUl4O8r-7T4f-Vvswn29LnU/view?usp=sharing'
  },
  {
    period: '2026.08',
    titleZh: 'SAT求解及其应用 (3 min)',
    titleEn: 'SAT Solving and Its Applications (3 min)',
    eventZh: '全国理论计算机科学学术年会 NCTCS 2026 (青年学者快闪)',
    eventEn: 'NCTCS 2026 (Young Scholar Flash Talk)',
    slides: 'https://drive.google.com/file/d/1W6EIg7povZoW2sgw_xDVuL9c84yl38Jx/view?usp=sharing'
  },
  {
    period: '2026.08',
    titleZh: 'SAT求解及密码分析应用',
    titleEn: 'SAT Solving and Its Applications in Cryptanalysis',
    eventZh: 'HCP 2026 难解问题的理论、算法与应用研讨会 (山东大学)',
    eventEn: 'HCP 2026 (Shandong University)',
    slides: 'https://drive.google.com/file/d/1QaXUOc78B5jihTvdZoVhoVybQIrQ2MbK/view?usp=sharing'
  },
  {
    period: '2026.07',
    titleZh: '基于SAT的形式化验证方法',
    titleEn: 'SAT-Based Formal Verification Methods',
    eventZh: '北京中关村学院',
    eventEn: 'Zhongguancun Academy',
    slides: 'https://drive.google.com/file/d/1P7urM6oSeJmM7hjNTDlIsnM0R5TmeTSQ/view?usp=sharing'
  },
  {
    period: '2026.06',
    titleZh: '并行SAT求解及等价性验证',
    titleEn: 'Parallel SAT Solving and Equivalence Checking',
    eventZh: 'CCF 走进高校 (浙江理工大学)',
    eventEn: 'CCF University Tour (Zhejiang Sci-Tech University)',
    slides: 'https://drive.google.com/file/d/1hjmAYnwSOKdUzd9zTtzoSbkqHn6XAKFC/view?usp=sharing'
  },
  {
    period: '2026.05',
    titleZh: 'FastLEC：基于混合引擎的并行数据通路等价性验证 (25 min)',
    titleEn: 'FastLEC: Parallel Datapath Equivalence Checking with Hybrid Engines (25 min)',
    eventZh: 'FM 2026 (日本东京)',
    eventEn: 'FM 2026 (Tokyo, Japan)',
    slides: 'https://drive.google.com/file/d/1Gla35rp5nhIafP90iYyguHsnUz6IdiHU/view?usp=sharing'
  },
  {
    period: '2025.11–12',
    titleZh: 'SAT求解及EDA形式化技术简述 (1.5h)',
    titleEn: 'Introduction to SAT Solving and EDA Formal Methods (1.5h)',
    eventZh: '东北师范大学、吉林大学、西南交通大学、西华大学等',
    eventEn: 'Northeast Normal Univ., Jilin Univ., Southwest Jiaotong Univ., Xihua Univ., etc.',
    slides: 'https://drive.google.com/file/d/1ZWCkSxQtjxcmgxabGTk7m_Dehx4gmSgU/view?usp=sharing'
  },
  {
    period: '2025.11',
    titleZh: '异构并行SAT求解及组合等价性验证 （20 min）',
    titleEn: 'Heterogeneous Parallel SAT Solving and Combinational Equivalence Checking (20 min)',
    eventZh: 'ChinaSoft 2025 (优秀青年学者论坛)',
    eventEn: 'ChinaSoft 2025 (Young Scholar Forum)',
    slides: 'https://drive.google.com/file/d/1GtHEi7hxW6RGDv0VaD9XFs5fQeKlIoyR/view?usp=sharing'
  },
  {
    period: '2025.11',
    titleZh: 'EDA形式化验证的并行算法 (30 min)',
    titleEn: 'Parallel Algorithms for EDA Formal Verification (30 min)',
    eventZh: 'ChinaSoft 2025 (EDA前沿技术论坛)',
    eventEn: 'ChinaSoft 2025 (EDA Front-end Technology Forum)',
    slides: 'https://drive.google.com/file/d/1Qfg_Y718x2oSnPshWemyr0clbrNsArwq/view?usp=sharing'
  },
  {
    period: '2025.08',
    titleZh: 'CCF形式化方法专委会青年学术论坛——形式化方法在基础软件中的应用 (主席)',
    titleEn: 'CCF Formal Methods Youth Forum – Formal Methods in System Software (Chair)',
    eventZh: 'CCF形式化方法专委会',
    eventEn: 'CCF Technical Committee on Formal Methods',
    video: 'https://www.bilibili.com/video/BV19NePzNEus/'
  },
  {
    period: '2025.05',
    titleZh: 'SAT与等价性验证研究进展 (1.5h)',
    titleEn: 'Advances on SAT and Equivalence Checking (1.5h)',
    eventZh: 'ISEDA 2025 (Tutorial)',
    eventEn: 'ISEDA 2025 (Tutorial)',
    slides: 'https://drive.google.com/file/d/1Ox7Yq_sJ8JS13g2iTAeDv7YMNJKBYc6V/view?usp=sharing'
  },
  {
    period: '2024.08',
    titleZh: 'SAT求解及其EDA应用简述 (40 min)',
    titleEn: 'Introduction to SAT Solving and Its EDA Applications (40 min)',
    eventZh: '中国科学院计算技术研究所',
    eventEn: 'Institute of Computing Technology, CAS',
    slides: 'https://drive.google.com/file/d/1tc0NuzxFKerDiG4Gwvwpt3ioOzxbb8Yl/view?usp=drive_link'
  },
  {
    period: '2024.06',
    titleZh: '坐稳"冷"板凳，在不变中拥抱变化 (20 min)',
    titleEn: 'Staying Focused: Embracing Change Through Perseverance (20 min)',
    eventZh: '中国科学院计算技术研究所',
    eventEn: 'Institute of Computing Technology, CAS',
    slides: 'https://drive.google.com/file/d/1K1ys-Rm6M869t1jrY0nvjZghg6EE1lD1/view?usp=drive_link',
    book: '学有所承——研究生毕业传承会撷',
    book_link: 'https://item.jd.com/14503703.html?spmTag=YTAyNDAuYjAwMjQ5My5jMDAwMDQwMjcuMSUyM3NrdV9jYXJk'
  },
  {
    period: '2024.05',
    titleZh: 'SAT求解及其EDA应用简述 (40 min)',
    titleEn: 'Introduction to SAT Solving and Its EDA Applications (40 min)',
    eventZh: '华为技术有限公司',
    eventEn: 'Huawei Technologies Co., Ltd',
    slides: 'https://drive.google.com/file/d/11aES8RAHj51R6ZapxCq8RQ7cquij_MTI/view?usp=drive_link'
  },
  {
    period: '2024.05',
    titleZh: '实用布尔SAT求解技术 (1 h)',
    titleEn: 'Practical Boolean SAT Solving Techniques (1 h)',
    eventZh: 'ISEDA 2024 (Tutorial)',
    eventEn: 'ISEDA 2024 (Tutorial)',
    slides: 'https://drive.google.com/file/d/1Mof18xxn7wczmYeJp5pyLyFnpfgKsiwR/view?usp=drive_link'
  },
  {
    period: '2023.12',
    titleZh: 'SAT/SMT混合求解器、预处理与并行求解 (1 h)',
    titleEn: 'Hybrid Solvers, Preprocessing, and Parallel Solvers for SAT/SMT (1 h)',
    eventZh: 'KouShare',
    eventEn: 'KouShare',
    slides: 'https://drive.google.com/file/d/1WtbYNH2ZF07p5ioMRNjpbzQUTDIbQ-pG/view?usp=drive_link',
    video: 'https://www.koushare.com/live/details/22342'
  },
  {
    period: '2023.07',
    titleZh: 'SAT并行求解与密码学求解应用 (1 h)',
    titleEn: 'Parallel SAT Solving and Cryptographic Applications (1 h)',
    eventZh: '夏令营学术报告',
    eventEn: 'Summer Camp Academic Talk',
    slides: 'https://drive.google.com/file/d/1BmaTYf6kDrHjnzAmfSxn2l4gS6g5xDlM/view?usp=sharing'
  }
];
