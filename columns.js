// 书架按 shelf 分排，各排独立编号，卷内按 studies 排序。slug 用小写英文、数字和短横线，发布后尽量保持不变。
// 每项子研究对应 studies/<slug>.html。art 可以选 bridge、ranges、lorenz 或 ginkgo。
const columns = [
  {"slug":"mathematical-methods","shelf":"methods","binding":"ash","title":"Mathematical Methods","subject":"Theorems & Algorithms","art":"bridge","plateArt":"martingale","catalogue":"mathematical-methods.html","intro":"每篇从命题出发，给出算法与证明。沿研究手记回看实验，或从论文出发，按学科探索新方法。","parts":[{"id":"P","name":"Probability and Distributions"},{"id":"I","name":"Statistical Inference"},{"id":"B","name":"Bayesian Computation"},{"id":"S","name":"Statistical Learning"},{"id":"T","name":"Time Series and State Space Models"},{"id":"O","name":"Optimization and Numerical Methods"},{"id":"G","name":"Geometric Learning and Retrieval"},{"id":"D","name":"Deep Learning"},{"id":"R","name":"Rough Paths and Signatures"},{"id":"C","name":"Sequential Inference and Calibration"},{"id":"H","name":"High-Dimensional Statistics"},{"id":"K","name":"Kernel Methods and Distribution Shift"},{"id":"L","name":"Online Learning and Bandits"},{"id":"Q","name":"Reinforcement Learning"},{"id":"F","name":"High-Frequency Econometrics"},{"id":"J","name":"Limit Order Books and Queues"},{"id":"E","name":"Market Making and Execution"},{"id":"M","name":"Continuous-Time and Generative Models"},{"id":"A","name":"Causal Inference and Policy Evaluation"}],"studies":[{"code":"P01","slug":"math-conditional","volume":"P","title":"Conditional Probability in Cascaded Classifiers"},{"code":"P02","slug":"math-covariance","volume":"P","title":"Covariance under Linear Transformations"},{"code":"P03","slug":"math-whitening","volume":"P","title":"Gaussian Whitening and Marginal Likelihood"},{"code":"P04","slug":"math-student","volume":"P","title":"Student’s t and Hansen’s Skewed t"},{"code":"I01","slug":"math-sign-flip","volume":"I","title":"Exact Sign-Flip Tests"},{"code":"I02","slug":"math-holm","volume":"I","title":"Holm’s Step-Down Procedure"},{"code":"I03","slug":"math-bh","volume":"I","title":"The Benjamini–Hochberg Procedure"},{"code":"I04","slug":"math-block","volume":"I","title":"Simultaneous Intervals with the Block Bootstrap"},{"code":"I05","slug":"math-budget","volume":"I","title":"Selection Bias in Finite Searches"},{"code":"I06","slug":"math-measurement","volume":"I","title":"Measurement Error and Attenuation"},{"code":"B01","slug":"math-normal-shrinkage","volume":"B","title":"Normal Conjugacy and Shrinkage"},{"code":"B02","slug":"math-local-fdr","volume":"B","title":"Local False Discovery Rates"},{"code":"B03","slug":"math-horseshoe","volume":"B","title":"The Horseshoe Prior"},{"code":"B04","slug":"math-meanfield","volume":"B","title":"Mean-Field Variational Inference"},{"code":"B05","slug":"math-ffbs","volume":"B","title":"Forward Filtering and Backward Sampling"},{"code":"B06","slug":"math-slice","volume":"B","title":"Slice Sampling and Parameter Interweaving"},{"code":"S01","slug":"math-isotonic","volume":"S","title":"Isotonic Regression and PAVA"},{"code":"S02","slug":"math-ridge","volume":"S","title":"Ridge Regression"},{"code":"S03","slug":"math-logit","volume":"S","title":"Weighted Logistic Regression"},{"code":"S04","slug":"math-rank","volume":"S","title":"Pairwise Ranking Loss"},{"code":"S05","slug":"math-edf","volume":"S","title":"Local Effective Degrees of Freedom"},{"code":"S06","slug":"math-foba","volume":"S","title":"Forward–Backward Group Selection"},{"code":"S07","slug":"math-huber","volume":"S","title":"Huber Loss and Robust Splines"},{"code":"T01","slug":"math-gas","volume":"T","title":"Score-Driven Models with Student’s t Innovations"},{"code":"T02","slug":"math-hmm","volume":"T","title":"Hidden Markov Models"},{"code":"T03","slug":"math-coupled","volume":"T","title":"Coupled and Supervised Hidden Markov Models"},{"code":"T04","slug":"math-garch","volume":"T","title":"ARMA–GARCH Models"},{"code":"T05","slug":"math-jump","volume":"T","title":"Sparse Jump Models"},{"code":"T06","slug":"math-lag","volume":"T","title":"Gaussian Lag Kernels"},{"code":"T07","slug":"math-state","volume":"T","title":"Dynamic Factors and Kalman Filtering"},{"code":"T08","slug":"math-wavelet","volume":"T","title":"Discrete Wavelet Transforms"},{"code":"O01","slug":"math-tv-dual","volume":"O","title":"Total Variation Denoising"},{"code":"O02","slug":"math-admm","volume":"O","title":"ADMM for Trend Filtering"},{"code":"O03","slug":"math-em","volume":"O","title":"Regularized Expectation Maximization"},{"code":"O04","slug":"math-als","volume":"O","title":"Alternating Least Squares with Missing Data"},{"code":"O05","slug":"math-gradient","volume":"O","title":"Projected Gradient Methods"},{"code":"G01","slug":"math-hyperplane","volume":"G","title":"Random Hyperplanes for Neighbor Search"},{"code":"G02","slug":"math-dbscan","volume":"G","title":"Density-Based Clustering with DBSCAN"},{"code":"G03","slug":"math-spectral","volume":"G","title":"Spectral Clustering"},{"code":"G04","slug":"math-hierarchy","volume":"G","title":"Hierarchical Clustering"},{"code":"G05","slug":"math-embedding","volume":"G","title":"Multiview Distances and Multidimensional Scaling"},{"code":"G06","slug":"math-gw","volume":"G","title":"Gromov–Wasserstein Transport"},{"code":"D01","slug":"math-gru","volume":"D","title":"Gated Recurrent Units"},{"code":"D02","slug":"math-dilated","volume":"D","title":"Dilated Causal Convolutions"},{"code":"D03","slug":"math-lstm","volume":"D","title":"Long Short-Term Memory"},{"code":"D04","slug":"math-attention","volume":"D","title":"Scaled Dot-Product Self-Attention"},{"code":"D05","slug":"math-residual","volume":"D","title":"Residual Connections and Gradient Flow"},{"code":"D06","slug":"math-gating","volume":"D","title":"Learned Gates for Multiband Features"},{"code":"R01","slug":"math-chen-area","volume":"R","title":"Chen’s Identity and Signed Area"},{"code":"R02","slug":"math-lead-lag","volume":"R","title":"Lead–Lag Lifts and Quadratic Variation"},{"code":"R03","slug":"math-shuffle","volume":"R","title":"The Shuffle Product of Signatures"},{"code":"R04","slug":"math-signature-pde","volume":"R","title":"The Signature Kernel and Its Goursat Equation"},{"code":"R05","slug":"math-sewing","volume":"R","title":"The Sewing Lemma"},{"code":"R06","slug":"math-rough-integral","volume":"R","title":"Controlled Paths and Rough Integration"},{"code":"C01","slug":"math-ville","volume":"C","title":"Test Supermartingales and Ville’s Inequality"},{"code":"C02","slug":"math-confidence-sequence","volume":"C","title":"Gaussian Mixture Confidence Sequences"},{"code":"C03","slug":"math-e-bh","volume":"C","title":"The e-BH Procedure"},{"code":"C04","slug":"math-split-conformal","volume":"C","title":"Conformalized Quantile Regression"},{"code":"C05","slug":"math-weighted-conformal","volume":"C","title":"Weighted Conformal Prediction"},{"code":"C06","slug":"math-adaptive-conformal","volume":"C","title":"Adaptive Conformal Inference"},{"code":"H01","slug":"math-covariance-shrinkage","volume":"H","title":"Covariance Shrinkage toward a Scaled Identity"},{"code":"H02","slug":"math-mp-resolvent","volume":"H","title":"The Marchenko–Pastur Resolvent"},{"code":"H03","slug":"math-spiked-covariance","volume":"H","title":"The Spiked Covariance Threshold"},{"code":"H04","slug":"math-lasso-cone","volume":"H","title":"A Prediction Bound for the Lasso"},{"code":"H05","slug":"math-gaussian-knockoffs","volume":"H","title":"Gaussian Model-X Knockoffs"},{"code":"H06","slug":"math-knockoff-plus","volume":"H","title":"The Knockoff+ Threshold"},{"code":"K01","slug":"math-representer","volume":"K","title":"The Representer Theorem and Kernel Ridge Regression"},{"code":"K02","slug":"math-kernel-mmd","volume":"K","title":"Maximum Mean Discrepancy"},{"code":"K03","slug":"math-kernel-hsic","volume":"K","title":"The Hilbert–Schmidt Independence Criterion"},{"code":"K04","slug":"math-fourier-features","volume":"K","title":"Random Fourier Features"},{"code":"K05","slug":"math-sinkhorn","volume":"K","title":"Entropic Transport and Sinkhorn Scaling"},{"code":"K06","slug":"math-wasserstein-risk","volume":"K","title":"Wasserstein Robust Regression"},{"code":"L01","slug":"math-hedge","volume":"L","title":"Exponential Weights and Expert Regret"},{"code":"L02","slug":"math-mirror-descent","volume":"L","title":"Online Mirror Descent"},{"code":"L03","slug":"math-universal-portfolio","volume":"L","title":"Universal Portfolios"},{"code":"L04","slug":"math-exp3","volume":"L","title":"EXP3 with Importance-Weighted Losses"},{"code":"L05","slug":"math-self-normalized","volume":"L","title":"Self-Normalized Martingale Bounds"},{"code":"L06","slug":"math-optimistic-bandit","volume":"L","title":"Optimism in Linear Bandits"},{"code":"Q01","slug":"math-bellman-evaluation","volume":"Q","title":"Bellman Policy Evaluation"},{"code":"Q02","slug":"math-policy-iteration","volume":"Q","title":"Policy Improvement and Value Iteration"},{"code":"Q03","slug":"math-projected-td","volume":"Q","title":"Projected Temporal Differences"},{"code":"Q04","slug":"math-tabular-q","volume":"Q","title":"Convergence of Tabular Q-Learning"},{"code":"Q05","slug":"math-policy-gradient","volume":"Q","title":"Policy Gradients and Baselines"},{"code":"Q06","slug":"math-gae","volume":"Q","title":"Generalized Advantage Estimation"},{"code":"Q07","slug":"math-performance-difference","volume":"Q","title":"Policy Improvement and Trust Regions"},{"code":"Q08","slug":"math-ppo-clipping","volume":"Q","title":"PPO Clipping and Policy Distance"},{"code":"Q09","slug":"math-soft-bellman","volume":"Q","title":"Entropy-Regularized Control"},{"code":"Q10","slug":"math-sequential-dr","volume":"Q","title":"Sequential Doubly Robust Evaluation"},{"code":"F01","slug":"math-bipower-variation","volume":"F","title":"Realized Variance and Bipower Variation"},{"code":"F02","slug":"math-hayashi-yoshida","volume":"F","title":"Asynchronous Covariance"},{"code":"F03","slug":"math-two-scale-variance","volume":"F","title":"Two Time Scales under Noise"},{"code":"F04","slug":"math-epps-effect","volume":"F","title":"The Epps Effect under Poisson Sampling"},{"code":"F05","slug":"math-pre-averaging","volume":"F","title":"Pre-Averaging under Noise"},{"code":"F06","slug":"math-roll-spread","volume":"F","title":"Bid–Ask Bounce and the Roll Spread"},{"code":"J01","slug":"math-queue-reactive","volume":"J","title":"Queue-Reactive Birth and Death Processes"},{"code":"J02","slug":"math-queue-depletion","volume":"J","title":"The Race to Queue Depletion"},{"code":"J03","slug":"math-fifo-fill","volume":"J","title":"FIFO Fill Probabilities"},{"code":"J04","slug":"math-order-flow-imbalance","volume":"J","title":"Queue Imbalance and Order Flow Imbalance"},{"code":"J05","slug":"math-microprice","volume":"J","title":"The Micro-Price as a Limit"},{"code":"J06","slug":"math-hawkes-branching","volume":"J","title":"Hawkes Processes and Branching"},{"code":"J07","slug":"math-hawkes-likelihood","volume":"J","title":"The Exponential Hawkes Likelihood"},{"code":"E01","slug":"math-glosten-milgrom","volume":"E","title":"Adverse Selection and the Spread"},{"code":"E02","slug":"math-kyle-auction","volume":"E","title":"Price Impact in a Kyle Auction"},{"code":"E03","slug":"math-reservation-prices","volume":"E","title":"Inventory and Reservation Prices"},{"code":"E04","slug":"math-inventory-hjb","volume":"E","title":"A Finite-Inventory Quoting Equation"},{"code":"E05","slug":"math-limit-market-split","volume":"E","title":"Splitting Market and Limit Orders"},{"code":"E06","slug":"math-almgren-chriss","volume":"E","title":"Risk and Temporary Impact"},{"code":"E07","slug":"math-transient-impact","volume":"E","title":"Transient Impact and Resilience"},{"code":"M01","slug":"math-neural-cde","volume":"M","title":"Order Effects in Neural CDEs"},{"code":"M02","slug":"math-ode-adjoint","volume":"M","title":"Continuous and Discrete Adjoints"},{"code":"M03","slug":"math-tweedie-score","volume":"M","title":"Tweedie’s Formula and Denoising"},{"code":"M04","slug":"math-ddpm-bridge","volume":"M","title":"The Gaussian Bridge in DDPMs"},{"code":"M05","slug":"math-flow-matching","volume":"M","title":"Conditional Flow Matching"},{"code":"M06","slug":"math-probability-flow","volume":"M","title":"The Probability Flow ODE"},{"code":"A01","slug":"math-propensity-score","volume":"A","title":"Propensity Scores and Adjustment"},{"code":"A02","slug":"math-aipw","volume":"A","title":"Augmented Inverse Probability Weighting"},{"code":"A03","slug":"math-partialling-out","volume":"A","title":"Cross-Fitted Partialling Out"},{"code":"A04","slug":"math-local-treatment-effect","volume":"A","title":"Instrumental Variables and LATE"},{"code":"A05","slug":"math-bandit-evaluation","volume":"A","title":"Evaluating a Logged Bandit Policy"},{"code":"A06","slug":"math-synthetic-control","volume":"A","title":"Synthetic Controls and Identification"}]},
  {
    slug: 'industry-rotation',
    title: '基于量价的低频行业轮动初探',
    wrapAt: 5,
    subject: 'Industry Rotation',
    art: 'ranges',
    binding: 'evergreen',
    plateArt: 'rotation', // 独立设置扉页插画，保留封面山纹
    catalogue: 'industry-rotation.html',
    intro: '每月从 30 个行业中选出最多 5 个。从最初的打分规则写到最后的成交，也保留中途放弃的办法。',
    // parts 仅定义卷序，文章及上下篇仍由 studies 的顺序决定。
    parts: [
      {
        "id": "A",
        "name": "行业轮动从哪里开始"
      },
      {
        "id": "B",
        "name": "从财报到成交"
      },
      {
        "id": "C",
        "name": "遗传编程能找到什么"
      },
      {
        "id": "D",
        "name": "相似公式、家族与信号寿命"
      },
      {
        "id": "E",
        "name": "动态因子库怎样变成持仓"
      },
      {
        "id": "F",
        "name": "未来十二个月的赢家能不能提前挑出来"
      },
      {
        "id": "G",
        "name": "把 GP 改作市场状态输入"
      },
      {
        "id": "H",
        "name": "四期等权与双 Beta"
      },
      {
        "id": "I",
        "name": "公式库与主动调权"
      },
      {
        "id": "J",
        "name": "从训练目标到最后一笔成交"
      },
      {
        "id": "K",
        "name": "最后的反证"
      },
      {
        "id": "Z",
        "name": "工程与证据保全"
      }
    ],
    // turningPoint 记录该篇改变了什么。填写后书页、总目及文章会同步显示金叶。
    studies: [
      {
        "slug": "industry-rotation-a1",
        "code": "A1",
        "volume": "A",
        "status": "local",
        "title": "同一天选行业，两套静态组合把第五个名额给了不同行业",
        "researchPeriod": "2026 年 7 月 11 日 至 7 月 27 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-a2",
        "code": "A2",
        "volume": "A",
        "status": "local",
        "title": "43 个财务与预期指标，25 个在收益检验以前就出局了",
        "researchPeriod": "2026 年 7 月 11 日 至 7 月 31 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-a3",
        "code": "A3",
        "volume": "A",
        "status": "local",
        "title": "把相邻行业的涨幅算进来，长短两段历史给出了相反答案",
        "researchPeriod": "2026 年 7 月 11 日 至 7 月 27 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-a4",
        "code": "A4",
        "turningPoint": "引入市场状态后，同一组概率既决定选哪些行业，也决定留多少现金。",
        "volume": "A",
        "status": "local",
        "title": "同一组三状态概率，既改变行业排名，也改变现金仓位",
        "researchPeriod": "2026 年 7 月 11 日 至 7 月 27 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-a5",
        "code": "A5",
        "volume": "A",
        "status": "local",
        "title": "三种状态的概率完全相同，两版组合年化相差 9.67 个百分点",
        "researchPeriod": "2026 年 7 月 11 日 至 7 月 27 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-a6",
        "code": "A6",
        "volume": "A",
        "status": "local",
        "title": "118 份行业因子报告全部交齐，这一批的合格名单却是空的",
        "researchPeriod": "2026 年 8 月 1 日 至 8 月 4 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-b1",
        "code": "B1",
        "volume": "B",
        "status": "local",
        "title": "一次相差 4,665 条记录的回放，错在把下载日当成了成分日",
        "researchPeriod": "2026 年 7 月 20 日 至 7 月 31 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-b2",
        "code": "B2",
        "volume": "B",
        "status": "local",
        "title": "剔除上市前的财报后，275 个行业月换了名次，前五名只变过一次",
        "researchPeriod": "2026 年 9 月 15 日 至 12 月 14 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-b3",
        "code": "B3",
        "volume": "B",
        "status": "local",
        "title": "七个财务指标聚成三组，从十一项扩到十六项后收益没有稳定提高",
        "researchPeriod": "2026 年 7 月 21 日 至 8 月 3 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-b4",
        "code": "B4",
        "volume": "B",
        "status": "local",
        "title": "股票排名有预测力，选股组合仍然跑输原来的行业配置",
        "researchPeriod": "2026 年 7 月 16 日 至 7 月 20 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-b4-1",
        "code": "B4.1",
        "volume": "B",
        "status": "local",
        "title": "小波门控只在一段验证期过关，四项新因子让选股账户少赚了钱",
        "researchPeriod": "2026 年 7 月 16 日 至 7 月 18 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-b5",
        "code": "B5",
        "volume": "B",
        "status": "local",
        "title": "行业预算不动，风险优化的优势仍会随年份反转",
        "researchPeriod": "2026 年 7 月 25 日 至 7 月 28 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-b6",
        "code": "B6",
        "volume": "B",
        "status": "local",
        "title": "让风格预测决定方向，让不确定性限制仓位",
        "researchPeriod": "2026 年 7 月 25 日",
        "mode": "plan",
        "periodLabel": "计划时间"
      },
      {
        "slug": "industry-rotation-c1",
        "code": "C1",
        "turningPoint": "程序生成的冠军公式在次年落后，促使我们分别检验生成和筛选两步。",
        "volume": "C",
        "status": "local",
        "title": "公式树长深了，训练冠军在下一年掉得更远",
        "researchPeriod": "2026 年 8 月 5 日 至 8 月 14 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-c2",
        "code": "C2",
        "volume": "C",
        "status": "local",
        "title": "换了评分规则，能找到更好的公式，却更难选出赢家",
        "researchPeriod": "2026 年 8 月 15 日 至 8 月 24 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-c2-1",
        "code": "C2.1",
        "volume": "C",
        "status": "local",
        "title": "按表达式树分群，DBSCAN 把半数公式留在簇外",
        "researchPeriod": "2026 年 8 月 24 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-c3",
        "code": "C3",
        "volume": "C",
        "status": "local",
        "title": "好公式可以成批找到，冠军却很难提前认出",
        "researchPeriod": "2026 年 8 月 25 日 至 8 月 27 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-c4",
        "code": "C4",
        "volume": "C",
        "status": "local",
        "title": "误用第一年成绩代替十年汇总，重算后入选组的优势消失了",
        "researchPeriod": "2026 年 9 月 5 日 至 9 月 6 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-c5",
        "code": "C5",
        "volume": "C",
        "status": "local",
        "title": "重做三百六十次搜索，训练分数与未来表现只剩很弱的联系",
        "researchPeriod": "2026 年 9 月 6 日 至 9 月 7 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-c5-1",
        "code": "C5.1",
        "volume": "C",
        "status": "local",
        "title": "保序回归仅在一折胜过直线，四折解释量都为负",
        "researchPeriod": "2026 年 9 月 3 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-c6",
        "code": "C6",
        "volume": "C",
        "status": "local",
        "title": "命中更多好公式，入选名单的平均成绩却下降了",
        "researchPeriod": "2026 年 9 月 7 日 至 9 月 21 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-c7",
        "code": "C7",
        "volume": "C",
        "status": "local",
        "title": "给打乱的收益也做六十四代选优，历史高分照样出现",
        "researchPeriod": "2026 年 9 月 23 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-d1",
        "code": "D1",
        "volume": "D",
        "status": "local",
        "title": "相似公式的分歧能提示波动，追到共同祖先却丢了方向",
        "researchPeriod": "2026 年 8 月 31 日 至 9 月 9 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-d1-1",
        "code": "D1.1",
        "volume": "D",
        "status": "local",
        "title": "四种距离连续五年同向，原定检验却永远过不了关",
        "researchPeriod": "2026 年 8 月 27 日 至 8 月 28 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-d1-2",
        "code": "D1.2",
        "volume": "D",
        "status": "local",
        "title": "小波压低了误差，也给公式群添了虚假的记忆",
        "researchPeriod": "2026 年 8 月 29 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-d2",
        "code": "D2",
        "volume": "D",
        "status": "local",
        "title": "四百多万条公式里，八成沿着家谱连到了一起",
        "researchPeriod": "2026 年 9 月 20 日 至 9 月 25 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-d3",
        "code": "D3",
        "volume": "D",
        "status": "local",
        "title": "筛出了 755 个候选家族，子代的优势仍随时期反转",
        "researchPeriod": "2026 年 9 月 23 日 至 9 月 30 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-d4",
        "code": "D4",
        "volume": "D",
        "status": "local",
        "title": "给因子再留六个月，预测斜率反而拖累了判断",
        "researchPeriod": "2026 年 9 月 30 日 至 10 月 1 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-d4-1",
        "code": "D4.1",
        "volume": "D",
        "status": "local",
        "title": "知道噪声协方差，动态样条仍只在突变场景胜过静态均值",
        "researchPeriod": "2026 年 10 月 1 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-d5",
        "code": "D5",
        "volume": "D",
        "status": "local",
        "title": "门控能跟上模拟突变，却没能提前排出变化的大小",
        "researchPeriod": "2026 年 10 月 2 日 至 10 月 3 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-d5-1",
        "code": "D5.1",
        "volume": "D",
        "status": "local",
        "title": "马蹄先验放宽了跳变月的收缩，下一月预测仍落后于静态估计",
        "researchPeriod": "2026 年 10 月 2 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-d5-2",
        "code": "D5.2",
        "volume": "D",
        "status": "local",
        "title": "一千条公式一起估计，排序却在换到下月预测后才转正",
        "researchPeriod": "2026 年 10 月 2 日 至 10 月 3 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-d6",
        "code": "D6",
        "volume": "D",
        "status": "local",
        "title": "稀疏信号能被找到，纯噪声也曾让规则放行",
        "researchPeriod": "2026 年 10 月 3 日 至 10 月 5 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-d7",
        "code": "D7",
        "volume": "D",
        "status": "local",
        "title": "三年筛选的均值略高，早年选出的两年规则却在后期落后",
        "researchPeriod": "2026 年 9 月 21 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-d8",
        "code": "D8",
        "volume": "D",
        "status": "local",
        "title": "换回旧邻域后，平均相关从 0.0317 升到 0.1883，证据仍不够",
        "researchPeriod": "2026 年 9 月 7 日 至 9 月 13 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-d8-1",
        "code": "D8.1",
        "volume": "D",
        "status": "local",
        "title": "用两季各自的距离匹配区域，32 区仅有 99 次对应通过复核",
        "researchPeriod": "2026 年 9 月 7 日 至 9 月 8 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-d9",
        "code": "D9",
        "volume": "D",
        "status": "local",
        "title": "十种公式形态，只有一对能在相同复杂度下比较",
        "researchPeriod": "2026 年 9 月 13 日 至 9 月 14 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-e1",
        "code": "E1",
        "turningPoint": "逐年重建因子库时，我们只让当时已有足够检验记录的公式入选。",
        "volume": "E",
        "status": "local",
        "title": "发现了三十万个公式，第一年仍然无从选起",
        "researchPeriod": "2026 年 10 月 9 日 至 12 月 16 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-e2",
        "code": "E2",
        "volume": "E",
        "status": "local",
        "title": "三十个长期名额选得更准，逐月偏差却更大",
        "researchPeriod": "2026 年 10 月 6 日 至 10 月 11 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-e2-1",
        "code": "E2.1",
        "volume": "E",
        "status": "local",
        "title": "动态收缩改善了排序，残差目标的均方误差却增至 2.45 倍",
        "researchPeriod": "2026 年 10 月 11 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-e2-2",
        "code": "E2.2",
        "volume": "E",
        "status": "local",
        "title": "Student t 得分过滤减弱了极端值对位置的拉动，预测改善却只出现在一组",
        "researchPeriod": "2026 年 10 月 11 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-e3",
        "code": "E3",
        "volume": "E",
        "status": "local",
        "title": "高波动状态占了半数概率，两种方差却几乎相等",
        "researchPeriod": "2026 年 10 月 7 日 至 10 月 30 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-e4",
        "code": "E4",
        "volume": "E",
        "status": "local",
        "title": "全期领先的组合，在新增的十八个月里落后了",
        "researchPeriod": "2026 年 10 月 7 日 至 10 月 8 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-e5",
        "code": "E5",
        "volume": "E",
        "status": "local",
        "title": "两条策略都接入了 V4，只有一条用它给因子分配权重",
        "researchPeriod": "2026 年 10 月 8 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-f1",
        "code": "F1",
        "volume": "F",
        "status": "local",
        "title": "挑出全年的好因子，前三个月却未必排得准",
        "researchPeriod": "2026 年 10 月 18 日 至 10 月 20 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-f2",
        "code": "F2",
        "volume": "F",
        "status": "local",
        "title": "估得更准的概率，挑出了更差的三十个因子",
        "researchPeriod": "2026 年 10 月 22 日 至 11 月 16 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-f2-1",
        "code": "F2.1",
        "volume": "F",
        "status": "local",
        "title": "第十八步删去的变量，第三十九步又回来了",
        "researchPeriod": "2026 年 11 月 1 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-f3",
        "code": "F3",
        "volume": "F",
        "status": "local",
        "title": "市场状态记得更久，入选因子却没有更准",
        "researchPeriod": "2026 年 10 月 28 日 至 11 月 2 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-f4",
        "code": "F4",
        "volume": "F",
        "status": "local",
        "title": "让随机对照也看见未来，四项风险调整检验都没有过关",
        "researchPeriod": "2026 年 11 月 16 日 至 11 月 17 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-f5",
        "code": "F5",
        "turningPoint": "因子改为一年选一次后，我们逐月核对最终买入的五个行业发生了哪些变化。",
        "volume": "F",
        "status": "local",
        "title": "按年挑因子，按月买行业",
        "researchPeriod": "2026 年 10 月 18 日 至 11 月 21 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-f6",
        "code": "F6",
        "volume": "F",
        "status": "local",
        "title": "从八胜放宽到六胜，填了 891 个席位，胜率却回到五成",
        "researchPeriod": "2026 年 11 月 22 日 至 11 月 27 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-f7",
        "code": "F7",
        "volume": "F",
        "status": "local",
        "title": "月均多赚 33 个基点，扣掉风险贡献却少了 28 个",
        "researchPeriod": "2026 年 11 月 26 日 至 12 月 14 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-f7-1",
        "code": "F7.1",
        "volume": "F",
        "status": "local",
        "title": "GARCH 收窄了预测区间，十二个日频模型的排序信号仍然偏弱",
        "researchPeriod": "2026 年 11 月 26 日 至 11 月 27 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-f8",
        "code": "F8",
        "volume": "F",
        "status": "local",
        "title": "把 228 个指标压成三个，平均误差下降，前三十名却换了近九成六",
        "researchPeriod": "2026 年 10 月 27 日 至 10 月 28 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-f8-1",
        "code": "F8.1",
        "volume": "F",
        "status": "local",
        "title": "价值风格的高状态，随后二十一天的估计反而为负",
        "researchPeriod": "2026 年 10 月 27 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "methodArticle": true
      },
      {
        "slug": "industry-rotation-g1",
        "code": "G1",
        "turningPoint": "先算出十种风格能解释多少超额收益，再区分事后解释和事前预测。",
        "volume": "G",
        "status": "local",
        "title": "事后五强的超额收益，六成落在十个风格方向上",
        "researchPeriod": "2026 年 12 月 14 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-g2",
        "code": "G2",
        "volume": "G",
        "status": "local",
        "title": "合并 24 条公式后，风格预测更准，前五行业却选得更差",
        "researchPeriod": "2026 年 12 月 14 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-g3",
        "code": "G3",
        "volume": "G",
        "status": "local",
        "title": "只买五个行业，学完整张排名表也有用",
        "researchPeriod": "2026 年 12 月 14 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-g4",
        "code": "G4",
        "volume": "G",
        "status": "local",
        "title": "换过七组公式，全排序只在两组拿到第一",
        "researchPeriod": "2026 年 12 月 14 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-h1",
        "code": "H1",
        "volume": "H",
        "status": "local",
        "title": "正确月份的五行业毛收益排第一，时间对应的联合检验仍未通过",
        "researchPeriod": "2026 年 12 月 15 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-h2",
        "code": "H2",
        "volume": "H",
        "status": "local",
        "title": "四份不同日期的观察，共同预测一个持有月",
        "researchPeriod": "2026 年 12 月 15 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-h3",
        "code": "H3",
        "volume": "H",
        "status": "local",
        "title": "删除两项市场敏感度，四期模型少赚了，领先却扩大了",
        "researchPeriod": "2026 年 12 月 15 日 至 12 月 16 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-h4",
        "code": "H4",
        "volume": "H",
        "status": "local",
        "title": "双 Beta 换个坐标，重训后前五名单有八成变了",
        "researchPeriod": "2026 年 12 月 15 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-h5",
        "code": "H5",
        "volume": "H",
        "status": "local",
        "title": "新增一项风险暴露，选出的行业可能靠原有方向赚钱",
        "researchPeriod": "2026 年 12 月 15 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-h6",
        "code": "H6",
        "turningPoint": "原先的优势几乎消失。比较选行业的能力之前，要先让组合承担相近的市场风险。",
        "volume": "H",
        "status": "local",
        "title": "把全指 Beta 拉到同一目标，四期模型的月均优势从 49.72 降至 0.03 个基点",
        "researchPeriod": "2026 年 12 月 16 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-i1",
        "code": "I1",
        "volume": "I",
        "status": "local",
        "title": "从 192 到 734 个家族，先把拟合的自由度固定下来",
        "researchPeriod": "2026 年 12 月 16 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-i2",
        "code": "I2",
        "volume": "I",
        "status": "local",
        "title": "同样 48 条公式，进了大池只剩约三分之一的打分影响",
        "researchPeriod": "2026 年 12 月 16 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-i3",
        "code": "I3",
        "volume": "I",
        "status": "local",
        "title": "归因总数对上了，8.31 个基点却记错了名字",
        "researchPeriod": "2026 年 12 月 16 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-i4",
        "code": "I4",
        "volume": "I",
        "status": "local",
        "title": "关掉宽度的两个输入，组合仍然改变了市场暴露",
        "researchPeriod": "2026 年 12 月 16 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-i5",
        "code": "I5",
        "volume": "I",
        "status": "local",
        "title": "事后在六档中择优，年化中位数达 32.83%，训练出的规则只用两档",
        "researchPeriod": "2026 年 12 月 16 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-i6",
        "code": "I6",
        "volume": "I",
        "status": "local",
        "title": "保留早期训练月份有利于重训，继续增加公式却拖累了行业组合",
        "researchPeriod": "2026 年 12 月 16 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-j1",
        "code": "J1",
        "volume": "J",
        "status": "local",
        "title": "学习涨幅的模型赚得更多，学习五强特征的模型回撤更小",
        "researchPeriod": "2026 年 12 月 16 日 至 12 月 17 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-j2",
        "code": "J2",
        "volume": "J",
        "status": "local",
        "title": "两套分数可以直接平均，先排名再投票会换掉第五名",
        "researchPeriod": "2026 年 12 月 16 日 至 12 月 17 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-j3",
        "code": "J3",
        "volume": "J",
        "status": "local",
        "title": "残差能解释一次换仓的损失，却没帮我们挑出该换的月份",
        "researchPeriod": "2026 年 12 月 17 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-j4",
        "code": "J4",
        "volume": "J",
        "status": "local",
        "title": "72 张选票定下五个行业，换成股票后领先者变了",
        "researchPeriod": "2026 年 12 月 14 日 至 12 月 17 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-j5",
        "code": "J5",
        "volume": "J",
        "status": "local",
        "title": "账本从七十六期延到七十八期，最后一笔是估值",
        "researchPeriod": "2026 年 12 月 17 日 至 12 月 24 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-k1",
        "code": "K1",
        "volume": "K",
        "status": "local",
        "title": "低 IC 公式每月多赚了 47 个基点，随机公式改善得更多",
        "researchPeriod": "2026 年 12 月 17 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-k2",
        "code": "K2",
        "volume": "K",
        "status": "local",
        "title": "把量价换成白噪声，五行业组合仍有 3.93% 的年化中位数",
        "researchPeriod": "2026 年 12 月 17 日",
        "mode": "study",
        "periodLabel": "研究时间"
      },
      {
        "slug": "industry-rotation-k3",
        "code": "K3",
        "turningPoint": "随机搜索得到同样多的尝试机会。控制市场风险后，结果反转，仍待新月份检验。",
        "volume": "K",
        "status": "local",
        "title": "同样评价 224 条公式，进化搜索的优势随市场风险约束改变",
        "researchPeriod": "2026 年 12 月 17 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "extendedMath": true
      },
      {
        "slug": "industry-rotation-z1",
        "code": "Z1",
        "volume": "Z",
        "status": "local",
        "title": "同一个六月底，旧组合结算，新组合才刚生成",
        "researchPeriod": "2026 年 7 月 11 日 至 8 月 28 日",
        "mode": "archive",
        "periodLabel": "记录时间"
      },
      {
        "slug": "industry-rotation-z2",
        "code": "Z2",
        "volume": "Z",
        "status": "local",
        "title": "旧运行显示完成，翻到原件却是一份未通过的检查表",
        "researchPeriod": "2026 年 10 月 9 日 至 12 月 17 日",
        "mode": "archive",
        "periodLabel": "记录时间"
      }
    ],
  },
  {
    slug: 'daily-long-short',
    title: '日频多空策略',
    subject: 'Daily Long-Short',
    art: 'deviations',
    binding: 'evergreen',
    intro: '从底仓和订单出发，沿着隔夜价差、因子搜索和逐日选股，追踪一笔减持最后为账户留下了多少。',
    parts: [
  {
    "id": "A",
    "name": "基础配置"
  },
  {
    "id": "B",
    "name": "市场机制与 Alpha 假说"
  },
  {
    "id": "C",
    "name": "从一条公式到一篮子因子"
  },
  {
    "id": "D",
    "name": "预测进入账户"
  },
  {
    "id": "E",
    "name": "减持、回补与替代选择"
  }
],
    studies: [{
      slug: 'daily-long-short-a1',
      code: 'A1',
      volume: 'A',
      status: 'local',
      title: 'T+1 约束下的中证全指日频复制与缺失权重估计',
      researchPeriod: '2026 年 12 月 25 日',
      mode: 'study',
      periodLabel: '研究时间',
      keywords: '指数复制 中证全指 相对多空 可卖股数 过夜库存 股息 月末权重 现金 缺失权重 T+1'
    }, {
      slug: 'daily-long-short-a2',
      code: 'A2',
      volume: 'A',
      status: 'local',
      title: '中证全指日频复制的跟踪误差与减持约束',
      researchPeriod: '2026 年 12 月 25 日',
      mode: 'study',
      periodLabel: '研究时间',
      keywords: '中证全指 日频复制 T+1 跟踪误差 减持约束 可售库存 资金规模 最低佣金 整手 交易成本 压力日 低配额度 五期权重 5 亿元 A3'
    }, {
      "slug": "daily-long-short-a3",
      "code": "A3",
      "volume": "A",
      "status": "local",
      "title": "底仓卖出一千股，配股后持仓少了一千三百股",
      "researchPeriod": "2026 年 12 月 25 日 至 12 月 26 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "旧仓与跨日权益 旧仓 计划金额 D01 基点 QtBacktest v1 · 20261225 A4 · fixed01 与三个补充模块 v01 A5 · scale v01 / audit v03 A6 · bridge v02 / probe v01 换窗和换限价锚 旧仓与付款顺序 四档被动底仓 配股登记与解锁"
    }, {
      "slug": "daily-long-short-a4",
      "code": "A4",
      "volume": "A",
      "status": "local",
      "title": "次晨双腿退出率从 26% 升至 84%，隔夜交易仍拖累底仓",
      "researchPeriod": "2026 年 12 月 26 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "分账与独立退出 A7 V、S、P 双腿退出 双边开仓额 基点 B2 · net01 A7 · zero02 / primary01 A7 · submissions03 / matched01 / same01 A7 · pricing01 / stats01 / results01 零主动复核 同笔开仓的次晨 把未退出交易放回 调整单笔与预算"
    }, {
      slug: 'daily-long-short-b1',
      code: 'B1',
      volume: 'B',
      status: 'local',
      title: '151 条 A 股市场假说中，八项通过多重检验校正',
      researchPeriod: '2026 年 12 月 25 日 至 12 月 26 日',
      mode: 'study',
      periodLabel: '研究时间',
      keywords: '中证全指 多空 Alpha 市场机制 151 条假说 检验筛选 Holm 八项 选股 择时 执行 低开回补 隔夜日间 行业龙头 尾盘放量 流动性 邻股 加价一分 拆单 累计取整 余股'
    },
    {
      "slug": "daily-long-short-b2",
      "code": "B2",
      "volume": "B",
      "status": "local",
      "title": "尾盘放量股隔夜回落，独立往返却让账户少了 232 万元",
      "researchPeriod": "2026 年 12 月 26 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "放量后的隔夜回落 bp 空白单 复位 标价 Holm 校正 B1 条件复核 · B04.04、B03.06 B2.D.01 · signal02、label02 B2 · acct02、net01、lifecycle02 201901020003 复查未通过的题 剥离波动解释 逐笔追踪复位 核对金额与费用"
    },
    {
      "slug": "daily-long-short-b3",
      "code": "B3",
      "volume": "B",
      "status": "local",
      "title": "四条价格信号都通过检验，四个主动账户都落后于底仓",
      "researchPeriod": "2026 年 12 月 26 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "四条价格线索同场复验 零主动 减持 双侧按时平完率 bp B3–B6 · protocol b36_stats01、b36_results01 b36_b3loss03、b36_b3summary01 隔夜与白天分开 普通同行也在传递 替换流动性邻股 直接按九点三五分排 沿隔夜成交逐项拆账"
    },
    {
      "slug": "daily-long-short-b4",
      "code": "B4",
      "volume": "B",
      "status": "local",
      "title": "单做隔夜减持少亏了，放宽下单额度又扩大了亏损",
      "researchPeriod": "2026 年 12 月 26 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "隔夜减持与扩量上限 隔夜输家 回补 窗口总额 参与率 bp B3 · night B3.1 至 B3.6 · b3xplan01、b3xfinal01 B3.1、B3.5 · b3capplan01、b3capfinal01 把赢家送到竞价 给反向交易配对照 用真实成交核对扩量 追查唯一的正差额"
    },
    {
      "slug": "daily-long-short-c1",
      "code": "C1",
      "volume": "C",
      "status": "local",
      "title": "遗传搜索的候选均分连续二十季领先随机组，组合对基础库的优势未获确认",
      "researchPeriod": "2026 年 12 月 26 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "候选均分与十条名单 GP AUC 前推 基点 GP1 · 20261226T220100Z GP1 · 同批诊断 首代到第九代 十条公式交卷 把废稿也计入预算"
    },
    {
      "slug": "daily-long-short-c2",
      "code": "C2",
      "volume": "C",
      "status": "local",
      "title": "逐个挑选因子提高了组合排序，入选的单项尖子反而更少",
      "researchPeriod": "2026 年 12 月 26 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "逐个挑出十条公式 AUC 偏秩相关 逐个加入 GP1 · 20261226T220100Z GP2.1 至 GP2.3 · 20261226T230900Z 补全四格 核对三十项属性 分开换人和调权"
    },
    {
      "slug": "daily-long-short-c3",
      "code": "C3",
      "volume": "C",
      "status": "local",
      "title": "网格搜索降低了入选因子的相似度，却留下更少通过下季复核的公式",
      "researchPeriod": "2026 年 12 月 26 日 至 12 月 27 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "分格搜索与格内继承 MAP-Elites 确认数 亲本 格内继承 GP3.1 · 20261226T233600Z GP3.1 补充 · 20261227T003500Z GP3.1d · 20261227T021920Z 全池与前五十 把名额扩到一百 混合预算与稳定性 让同格后代接替"
    },
    {
      "slug": "daily-long-short-c4",
      "code": "C4",
      "volume": "C",
      "status": "local",
      "title": "第 21 个因子单独更强，加入组合后却落后了",
      "researchPeriod": "2026 年 12 月 27 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "亲缘与追加一席 AUC 父代 偏秩相关 贪心 GP3.2a · 20261227T030955Z GP3.2b/c · 20261227T112552Z 错开亲缘记录 等量扰动父代 锁定跟进额度 算入八百次试探"
    },
    {
      "slug": "daily-long-short-c5",
      "code": "C5",
      "volume": "C",
      "status": "local",
      "title": "残差评分里，五只未上涨的股票放大了一整天的权重",
      "researchPeriod": "2026 年 12 月 27 日 至 12 月 28 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "残差尺度与更新位置 二阶残差 冻结 AUC 基点 GP3.2d · 20261227T140910Z GP3.2d-N · 20261227T162142Z GP3.2e · 20261227T175053Z 替换与预选 三段残差搜索 修正每日分母 四轮分开计价"
    },
    {
      "slug": "daily-long-short-c6",
      "code": "C6",
      "volume": "C",
      "status": "local",
      "title": "遗传搜索找到了更强的单个冠军，二十因子的优势仍未确认",
      "researchPeriod": "2026 年 12 月 28 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "单个冠军与二十席 候选库 模板 低相关代表 全局校正 GP3.2f · 20261228T011603Z GP3.3 · 20261228T022350Z 原库重选 固定名单改权 匹配局部修改 锁定十种模板"
    },
    {
      "slug": "daily-long-short-c7",
      "code": "C7",
      "volume": "C",
      "status": "local",
      "title": "单因子排第 815 名，加入二十因子组合的贡献却排第一",
      "researchPeriod": "2026 年 12 月 28 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "入围与夺冠的标准 AUC RankIC G1 ／ G2 QD ／ Q5 bp D01 GP3.1 补充 · 20261227T003500Z_d01 GP3.2c · 20261227T112552Z_d01 20261228 · GP review 20261228 · GP objective review 追加候选的预筛 冠军的两把尺子"
    },
    {
      "slug": "daily-long-short-d1",
      "code": "D1",
      "volume": "D",
      "status": "local",
      "title": "普通遗传规划少付了 269 万元，费后优势仍待确认",
      "researchPeriod": "2026 年 12 月 28 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "固定预测进入总账 P 基点 盯市 AUC GP1、GP3.1 补充、GP3.3 20261228T103639Z_d01 20261228T130905Z_d01 共同失手 只看换掉的股票 同底仓入场 各自滚动五年"
    },
    {
      "slug": "daily-long-short-d2",
      "code": "D2",
      "volume": "D",
      "status": "local",
      "title": "八条选股路线并排检验，提升树拉开了头尾价差",
      "researchPeriod": "2026 年 12 月 28 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "八路并行比较 毛差 AUC 目标换手 D01 20261228T134234Z_d01 20261228T103639Z_d01 2026 年 12 月 28 日 · OpenAlex 题名记录 东方机器选股模型 Ver 1.0 与华泰人工智能选股周报 A 与 E 的筛选目标 B 的组合搜索 C 与 D 的直接拟合 F 的五日名单 G 与 H 的代价 文献扩散的旁证"
    },
    {
      "slug": "daily-long-short-d3",
      "code": "D3",
      "volume": "D",
      "status": "local",
      "title": "提升树账户领先四组主动对照，相对底仓的增量仍未确认",
      "researchPeriod": "2026 年 12 月 28 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "提升树进入账户 P 同起点 跟踪波动 GB 20261228T134234Z_d01 · direct02 20261228T103639Z_d01 20261228T155925Z_d01 同起点的九步 连续五年的总账 固定名单的第五天"
    },
    {
      "slug": "daily-long-short-e1",
      "code": "E1",
      "volume": "E",
      "status": "local",
      "title": "低分减持领先配对股票，少做一笔仍是有力对照",
      "researchPeriod": "2026 年 12 月 28 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "卖单的两个对手 GB P 在外减持 跟踪风险 Holm 校正 L3.1、L3.2 · 20261228T170730Z L4.1、L4.2 · 20261228T212305Z 换掉低分名单 替换资金去向 从零主动底仓再出发 买入补偿风险"
    },
    {
      "slug": "daily-long-short-e2",
      "code": "E2",
      "volume": "E",
      "status": "local",
      "title": "延续旧减持省下换仓费用，上日排名也能保留大部分收益",
      "researchPeriod": "2026 年 12 月 29 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "留仓与换仓的代价 延续 GB bp 跟踪风险 L5.1、L5.2 · 20261229T012238Z L6.1 至 L6.3 · 20261229T023918Z 按排名留下旧仓 跳过整篮子交易 只换留仓的次序 追踪分数来路 共用风险上限"
    },
    {
      "slug": "daily-long-short-e3",
      "code": "E3",
      "volume": "E",
      "status": "local",
      "title": "在同一批新增减持单中，当日排名胜过抽签和昨日排名",
      "researchPeriod": "2026 年 12 月 29 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "新卖单的取舍 GB 分位 跟踪风险 bp L7.1 至 L7.3 · 20261229T121116Z L8.1 至 L8.3 · 20261229T134653Z 限定可换的整单 把每日减持分成五批 对齐四种持仓 连续账户各自结算 每对只能留一单 只用历史修正波动"
    },
    {
      "slug": "daily-long-short-e4",
      "code": "E4",
      "volume": "E",
      "status": "local",
      "title": "减持最低一成比换到下一成每次多得 5,483 元",
      "researchPeriod": "2026 年 12 月 29 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "入池边界与跨日损益 GB G0 P 基点 低配 L8.1、L8.2 L9.1 · 20261229T154731Z_d01 L9.2 L9.3 池内连续取舍 还原前一日决策 跨过入选线"
    },
    {
      "slug": "daily-long-short-e5",
      "code": "E5",
      "volume": "E",
      "status": "local",
      "title": "补上撤单对照后，5,483 元的差距主要来自替代单的损失",
      "researchPeriod": "2026 年 12 月 29 日",
      "mode": "study",
      "periodLabel": "研究时间",
      "keywords": "撤单与缺项复核 A、N、O P 跟踪波动 费后净差 基点 L9.3 与对照缺项清单 L10.1 · 20261229T190759Z_d01 L10.2 L10.3 只撤可换的订单 连续缩量与回补 独立选池与成交"
    }
    ]
  },
  {
    slug: 'backtest',
    title: '回测器',
    subject: 'Backtesting Engine',
    shelf: 'methods',
    binding: 'graphite',
    art: 'clockwork',
    intro: '本卷介绍回测器的职责边界、信息时序、交易协议以及市场数据对撮合的约束。',
    parts: [{id: 'A', name: '回测系统的架构与执行协议'}],
    studies: [
      {
        slug: 'backtest-a1',
        code: 'A1',
        volume: 'A',
        status: 'local',
        title: '外部策略生成交易指令，回测器模拟执行与记账',
        researchPeriod: '2026 年 12 月 25 日',
        mode: 'study',
        periodLabel: '研究时间',
        keywords: '架构 职责边界 外部策略 目标仓位 限价委托 部分成交 撤单 延迟 600 股 QtBacktest'
      },
      {
        slug: 'backtest-a2',
        code: 'A2',
        volume: 'A',
        status: 'local',
        title: '回测的信息边界由四个时钟共同确定',
        researchPeriod: '2026 年 12 月 25 日',
        mode: 'study',
        periodLabel: '研究时间',
        keywords: '四个时钟 可见信息 决策时点 行情视图 下单延迟 200 毫秒 分钟线 前视 停牌 撮合 回报发布'
      },
      {
        slug: 'backtest-a3',
        code: 'A3',
        volume: 'A',
        status: 'local',
        title: '交易协议区分请求登记、委托受理与成交确认',
        researchPeriod: '2026 年 12 月 25 日',
        mode: 'study',
        periodLabel: '研究时间',
        keywords: '通信协议 API 1.0 MinuteSession Frame TimedBatch LimitOrder Cancel Receipt Report 幂等 请求号 拒单 撤单'
      },
      {
        slug: 'backtest-a4',
        code: 'A4',
        volume: 'A',
        status: 'local',
        title: '账户按实际成交记账，持仓与可卖数量分别核算',
        researchPeriod: '2026 年 12 月 25 日',
        mode: 'study',
        periodLabel: '研究时间',
        keywords: '账户 T+1 冻结资金 可用库存 最低佣金 现金分红 公司行动 复权 隔夜损益 日内损益'
      },
      {
        slug: 'backtest-a5',
        code: 'A5',
        volume: 'A',
        status: 'local',
        title: '严格复算、原股数重投与重新决策的约束不同',
        researchPeriod: '2026 年 12 月 25 日',
        mode: 'study',
        periodLabel: '研究时间',
        keywords: '冻结委托 FrozenOrders DailyReplay iter_reissued 格式 JSONL 协议 复算 重投 重新决策 容量 002581 收盘代理 校验'
      },
      {
        slug: 'backtest-a6',
        code: 'A6',
        volume: 'A',
        status: 'local',
        title: '分钟成交估计与 L2 订单簿重建需要不同的市场证据',
        researchPeriod: '2026 年 12 月 25 日',
        mode: 'study',
        periodLabel: '研究时间',
        keywords: '未来扩展 分钟成交量 VWAP 成交量加权均价 逐笔 订单簿 队列 L2 市场冲击 流动性缺口 被动回放 校准'
      },
    ]
  },
  {
    "slug": "vibe-quant",
    "title": "vibe quant",
    "subject": "Notes on AI & Inquiry",
    "shelf": "miscellany",
    "binding": "indigo",
    "art": "breadth",
    "plateArt": "breadth",
    "intro": "从七月的一份委派到十二月的一张撤单。九篇笔记，记下我和 AI 一起做研究时，怎样学会怀疑自己的问题。",
    "parts": [
      {
        "id": "A",
        "name": "七月至八月 · 从委派到技能"
      },
      {
        "id": "B",
        "name": "九月 · 给 AI 的结论找反证"
      },
      {
        "id": "C",
        "name": "十二月二十四至二十五日 · 从写作到研究范式"
      },
      {
        "id": "D",
        "name": "十二月二十八日 · 目标与广度优先"
      },
      {
        "id": "E",
        "name": "十二月二十九日 · 缺席的对照"
      }
    ],
    "studies": [
      {
        "slug": "vibe-quant-a1",
        "code": "A1",
        "volume": "A",
        "status": "local",
        "title": "把研究交给 AI 之前，我先写下保留旧方案的条件",
        "researchPeriod": "2026 年 7 月 25 日 至 7 月 31 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "给委派留下反证 有状态账户 验证期 测试期 技能 生效日 20260725T081434Z_fa9e2542 7 月 27 日研报技能记录与 TeX 输出说明 7 月 30 日架构审计及次日补遗 20260731T020036Z_cf3b8e30 等权方案留下 研报可以交接 两份指数同一列 未来事件留在原表"
      },
      {
        "slug": "vibe-quant-a2",
        "code": "A2",
        "volume": "A",
        "status": "local",
        "title": "九项 AI 技能的来历和七次合并的理由",
        "researchPeriod": "2026 年 8 月 1 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "把经验写成技能 记录的键 首披和修订 隔离样例 运行身份 候选 20260801T045733Z_d63ab798 增量数据接入 1.0.0 任务后技能归纳及因子全流程 1.0.0 七项合并 四选二的样例 拿掉完成记录"
      },
      {
        "slug": "vibe-quant-b1",
        "code": "B1",
        "volume": "B",
        "status": "local",
        "title": "两次审计都写下了 360，第二次才有逐项证据",
        "researchPeriod": "2026 年 9 月 5 日 至 9 月 6 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "同一个数字的两种依据 GP case PIT 截止日 20260905T140756Z_9c1b1ed5 20260905T151605Z_70e4feee 20260905T161851Z_835b9b07 20260906T013238Z_411e4dfc 20260906T021606Z_58a5dc90 撤回逐项断言 逐格复原旧值 对齐交付版本"
      },
      {
        "slug": "vibe-quant-c1",
        "code": "C1",
        "volume": "C",
        "status": "local",
        "title": "研报写最后的选择，手札留住改变判断的那一步",
        "researchPeriod": "2026 年 12 月 24 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "给两种写作分工 技能 秩 IC 基点 残差收益 行业轮动第十二版 行业轮动 F5 20261121T001451Z_fc84f0f3 20261121T022358Z_5274b274 研报的五处重点 一篇串起十四次推导与复核"
      },
      {
        "slug": "vibe-quant-c2",
        "code": "C2",
        "volume": "C",
        "status": "local",
        "title": "二十五个反例把研究经验写成了可以反驳的判断",
        "researchPeriod": "2026 年 12 月 25 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "用反例写成研究范式 低 IC 基点 同时区间 均方误差 研究范式 1.0.0 20261217T112818Z_dca7f34b 20261216T143844Z_d1bbd1a0 20261001T202505Z_0692a2be 给估计器真值 把反例写进技能"
      },
      {
        "slug": "vibe-quant-d1",
        "code": "D1",
        "volume": "D",
        "status": "local",
        "title": "同一个满分，能选出两份完全不同的名单",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "目标先于搜索 AUC RankIC GP 基点 12 月 28 日 · 目标与组合 GP3.1 · 12 月 28 日事后比较 四只股票 换筛选依据 区分头尾 改写遗传个体"
      },
      {
        "slug": "vibe-quant-d2",
        "code": "D2",
        "volume": "D",
        "status": "local",
        "title": "第五个方向也该有第一次实验",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "先覆盖同层 同层 返回点 候选 12 月 28 日 · 研究顺序 20261228T134234Z_d01 20261228T155925Z_d01 字段错位 缺少分母 期限线索"
      },
      {
        "slug": "vibe-quant-d3",
        "code": "D3",
        "volume": "D",
        "status": "local",
        "title": "把能让自己改判的证据写在开工之前",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "每个问题先过六问 独立问题 冻结 未决 研究范式 2.0 · 六问 审视简记 · 仓库延误 第一次设计 照原样复现 从断点恢复"
      },
      {
        "slug": "vibe-quant-e1",
        "code": "E1",
        "volume": "E",
        "status": "local",
        "title": "两张订单相差五千四百八十三元，第三个选择改变了解释",
        "researchPeriod": "2026 年 12 月 29 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "找回撤单的选择 O P 跟踪波动 基点 20261229T154731Z_d01 20261229T190759Z_d01 研究立题与缺项复核 同一张计划 连续的仓位 独立选池"
      }
    ]
  },
];

// 册号只在所属书架内计数。网址与收藏始终按 slug 识别。
const columnShelves=[
  {id:'methods',title:'方法与工具',subtitle:'Methods & Tools',prefix:'M',start:0},
  {id:'strategies',title:'策略研究',subtitle:'Strategy Research',prefix:'S',start:1},
  {id:'miscellany',title:'杂谈笔记',subtitle:'Miscellany',prefix:'N',start:1}
];
const columnCodes=new Map();
for(const shelf of columnShelves){
  shelf.books=columns.filter(book=>(book.shelf||'strategies')===shelf.id);
  shelf.books.forEach((book,i)=>columnCodes.set(book.slug,shelf.prefix+String(shelf.start+i).padStart(2,'0')))
}
const columnNumber=i=>columnCodes.get(columns[i].slug);

// 三处共用同一枚金叶。读者的收藏仍由原有的书签控件管理。
function turnLeaf() {
  const leaf=document.createElementNS('http://www.w3.org/2000/svg','svg');
  leaf.setAttribute('viewBox','0 0 20 20');
  leaf.setAttribute('width','15');
  leaf.setAttribute('height','15');
  leaf.setAttribute('aria-hidden','true');
  leaf.style.cssText='display:inline-block;vertical-align:-.2em;flex:none;margin-right:3px';
  leaf.innerHTML='<path fill="currentColor" d="M3.6 15.9C.7 5.7 11.5 5 18 1.7c-.1 9.8-4 16.2-12.9 15L15 6.1C10 10.3 6.3 13.6 3.6 15.9Z"/><path d="M2 18 11 9" fill="none" stroke="currentColor" stroke-linecap="round"/>';
  return leaf
}

// 文章保留各自独立的正文与图表，页眉和相邻篇目的标记从目录读取。
function showStudyTurns(){
  const meta=document.querySelector('.mast .meta');
  if(!meta||!document.getElementById('studyMark'))return;
  const owner=columns.find(c=>c.studies.some(s=>location.pathname.endsWith('/'+s.slug+'.html')));
  if(!owner?.catalogue)return;
  const turns=owner.studies.filter(s=>s.turningPoint);
  const current=turns.find(s=>location.pathname.endsWith('/'+s.slug+'.html'));
  const css=document.createElement('style');
  css.textContent=[
   ':root{--turn-ink:#885b0c}[data-night]{--turn-ink:#f1cd78}',
   '.mast.is-turn h1,.mast.is-turn h1 span,.mast.is-turn h1 em,.mast .overline a.turn-link,.neighbors a.is-turn,.neighbors a.is-turn small{color:var(--turn-ink)}',
   '.mast .overline a.turn-link{display:inline-flex;align-items:center;white-space:nowrap;letter-spacing:0;font:600 12px/1.4 var(--sans,sans-serif)}',
   '@media(max-width:470px){.turn-link span{display:none}.mast .overline a.turn-link{margin-left:-2px}.mast.is-turn .overline .when{max-width:calc(100% - 86px)}}',
   '.mast .overline a.turn-link:hover,.neighbors a.is-turn:hover{text-decoration:underline;text-underline-offset:3px}'
  ].join('');
  document.head.append(css);
  if(current){
    meta.closest('.mast').classList.add('is-turn');
    const link=document.createElement('a');
    link.href='../'+owner.catalogue+'#turns';
    link.className='turn-link';
    link.title=current.turningPoint;
    link.setAttribute('aria-label','研究转折 · 查看全部转折篇目');
    const name=document.createElement('span');
    name.textContent='研究转折';
    link.append(turnLeaf(),name);
    meta.closest('.mast').querySelector('.overline b').after(link);
  }
  for(const link of document.querySelectorAll('.neighbors a')){
    const turn=turns.find(s=>link.pathname.endsWith('/'+s.slug+'.html'));
    if(!turn)continue;
    link.classList.add('is-turn');
    link.title=turn.turningPoint;
    link.querySelector('small')?.append('　',turnLeaf(),'研究转折');
  }
}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{
  for(const label of document.querySelectorAll('[data-book-label]')){
    const slug=label.dataset.bookLabel;
    const shelf=columnShelves.find(s=>s.books.some(book=>book.slug===slug));
    if(shelf)label.textContent=shelf.subtitle+'　/　'+columnCodes.get(slug)
  }
  showStudyTurns()
},{once:true});
