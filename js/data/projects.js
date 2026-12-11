// ============================================================
// DATA: Research Projects (主持与参与科研项目)
// Note: Intentionally omits grant/project/contract numbers.
// roleGroup: 'pi' | 'participant'
// status: 'ongoing' | 'completed'
// ============================================================

const PROJECTS = [
  // ── 主持项目 (Principal Investigator) ───────────────────────
  {
    roleGroup: 'pi',
    period: '2026.01 – 2028.12',
    status: 'ongoing',
    titleZh: '面向数据通路逻辑等价性验证的并行SAT求解技术研究',
    titleEn: 'Parallel SAT Solving for Datapath Logic Equivalence Checking',
    sourceZh: '国家自然科学基金青年科学基金项目（C类）',
    sourceEn: 'NSFC Young Scientists Fund (Category C)',
    roleZh: '主持',
    roleEn: 'PI',
    fundingZh: '30 万元',
    fundingEn: '300K RMB'
  },
  {
    roleGroup: 'pi',
    period: '2026.10 – 2027.10',
    status: 'ongoing',
    titleZh: '形式化可验证Agent行为安全检测',
    titleEn: 'Formally Verifiable Agent Behavioral Safety Detection',
    sourceZh: '企业委托项目（横向）',
    sourceEn: 'Industry-Sponsored Research Project',
    roleZh: '主持',
    roleEn: 'PI'
  },
  {
    roleGroup: 'pi',
    period: '2024.07 – 2026.07',
    status: 'completed',
    titleZh: '面向乘法器等价性验证的专用并行SAT求解器研究',
    titleEn: 'Specialized Parallel SAT Solver for Multiplier Equivalence Checking',
    sourceZh: '中国科学院特别研究助理资助项目',
    sourceEn: 'CAS Special Research Assistant Funding Program',
    roleZh: '主持',
    roleEn: 'PI',
    fundingZh: '80 万元',
    fundingEn: '800K RMB'
  },

  // ── 参与项目 (Core Member & Participant) ────────────────────
  {
    roleGroup: 'participant',
    period: '2026.05 – 2029.04',
    status: 'ongoing',
    titleZh: '智能化对称密码分析与设计研究',
    titleEn: 'Intelligent Cryptanalysis and Design of Symmetric Cryptography',
    sourceZh: '国家网络空间安全科技重大专项',
    sourceEn: 'National Cyberspace Security Science and Technology Major Project',
    roleZh: '骨干',
    roleEn: 'Core Member',
    fundingZh: '2500 万元',
    fundingEn: '25M RMB'
  },
  {
    roleGroup: 'participant',
    period: '2023.12 – 2028.11',
    status: 'ongoing',
    titleZh: '信息安全关键领域核心算法研究及算法库构建',
    titleEn: 'Core Algorithms and Algorithm Library for Key Areas of Information Security',
    sourceZh: '国家重点研发计划',
    sourceEn: 'National Key R&D Program of China',
    roleZh: '骨干',
    roleEn: 'Core Member',
    fundingZh: '1200 万元',
    fundingEn: '12M RMB'
  },
  {
    roleGroup: 'participant',
    period: '2026.01 – 2030.12',
    status: 'ongoing',
    titleZh: 'SAT求解算法的理论分析与新型求解器',
    titleEn: 'Theoretical Analysis of SAT Algorithms and Novel SAT Solvers',
    sourceZh: '国家自然科学基金重点项目',
    sourceEn: 'NSFC Key Program',
    roleZh: '参与',
    roleEn: 'Participant',
    fundingZh: '227 万元',
    fundingEn: '2.27M RMB'
  },
  {
    roleGroup: 'participant',
    period: '2026.01 – 2029.12',
    status: 'ongoing',
    titleZh: '面向EDA应用的基于电路学习的SAT和SMT混合求解方法',
    titleEn: 'Circuit Learning-Driven Hybrid SAT/SMT Solving for EDA Applications',
    sourceZh: '国家自然科学基金 NSFC-RGC 国际（地区）合作研究项目',
    sourceEn: 'NSFC-RGC Joint Research Scheme',
    roleZh: '参与',
    roleEn: 'Participant',
    fundingZh: '100 万元',
    fundingEn: '1M RMB'
  },
  {
    roleGroup: 'participant',
    period: '2022.11 – 2025.12',
    status: 'completed',
    titleZh: 'RISC-V基础软件专项（课题3-3：面向RISC-V的先进EDA技术）',
    titleEn: 'CAS Strategic Priority Research Program (Class A): Advanced EDA Technologies for RISC-V',
    sourceZh: '中国科学院战略性先导科技专项（A类）',
    sourceEn: 'CAS Strategic Priority Research Program (Class A)',
    roleZh: '参与',
    roleEn: 'Participant',
    fundingZh: '918.96 万元',
    fundingEn: '9.19M RMB'
  },
  {
    roleGroup: 'participant',
    period: '2025.08 – 2026.08',
    status: 'completed',
    titleZh: '负载资源推理仿真技术合作项目',
    titleEn: 'Workload Resource Reasoning and Simulation Technology Collaboration',
    sourceZh: '企业委托项目（横向）',
    sourceEn: 'Industry-Sponsored Research Project',
    roleZh: '参与',
    roleEn: 'Participant'
  },
  {
    roleGroup: 'participant',
    period: '2025.03 – 2026.03',
    status: 'completed',
    titleZh: '数字仿真工具中的约束随机过程性能优化算法',
    titleEn: 'Performance Optimization Algorithms for Constrained Randomization in Digital Simulation Tools',
    sourceZh: '企业委托项目（横向）',
    sourceEn: 'Industry-Sponsored Research Project',
    roleZh: '参与',
    roleEn: 'Participant'
  },
  {
    roleGroup: 'participant',
    period: '2021.12 – 2022.12',
    status: 'completed',
    titleZh: '形式化约束方程组的高效增量求解',
    titleEn: 'Efficient Incremental Solving for Formal Constraint Systems',
    sourceZh: '企业委托项目（横向）',
    sourceEn: 'Industry-Sponsored Research Project',
    roleZh: '参与',
    roleEn: 'Participant'
  },
  {
    roleGroup: 'participant',
    period: '2021.02 – 2022.02',
    status: 'completed',
    titleZh: '等价性验证SAT求解器算法',
    titleEn: 'SAT Solver Algorithms for Equivalence Checking',
    sourceZh: '企业委托项目（横向）',
    sourceEn: 'Industry-Sponsored Research Project',
    roleZh: '参与',
    roleEn: 'Participant'
  }
];
