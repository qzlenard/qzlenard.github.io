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
    "slug": "daily-long-short",
    "title": "日频多空策略",
    "subject": "Daily Long-Short",
    "art": "deviations",
    "binding": "evergreen",
    "intro": "研究以中证全指复制账户为基准，检验短期价格信号、因子筛选与减持策略在交易约束和费用下的实际表现。",
    "parts": [
      {
        "id": "A",
        "name": "指数复制与交易约束"
      },
      {
        "id": "B",
        "name": "市场机制与信号检验"
      },
      {
        "id": "C",
        "name": "因子搜索与组合筛选"
      },
      {
        "id": "D",
        "name": "模型预测与账户收益"
      },
      {
        "id": "E",
        "name": "减持、回补与替代方案"
      }
    ],
    "studies": [
      {
        "slug": "daily-long-short-a1",
        "code": "A1",
        "volume": "A",
        "status": "local",
        "title": "联合估计降低了中证全指月末成分权重的平均误差",
        "researchPeriod": "2026 年 12 月 25 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "指数权重估计 指数复制 中证全指 相对多空 可卖股数 过夜库存 股息 月末权重 现金 缺失权重 T+1"
      },
      {
        "slug": "daily-long-short-a2",
        "code": "A2",
        "volume": "A",
        "status": "local",
        "title": "中证全指复制账户的低跟踪误差不能保证减持能力",
        "researchPeriod": "2026 年 12 月 25 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "跟踪误差与减持 中证全指 日频复制 T+1 跟踪误差 减持约束 可售库存 资金规模 最低佣金 整手 交易成本 压力日 低配额度 5 期权重 5 亿元 A3"
      },
      {
        "slug": "daily-long-short-a3",
        "code": "A3",
        "volume": "A",
        "status": "local",
        "title": "配股登记日的减持同时影响后续认购数量与可卖库存",
        "researchPeriod": "2026 年 12 月 25 日 至 12 月 26 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "配股与可卖库存 旧仓与跨日权益 旧仓 计划金额 D01 基点 QtBacktest v1 · 20261225 A4 · fixed01 与 3 个补充模块 v01 A5 · scale v01 / audit v03 A6 · bridge v02 / probe v01 换窗和换限价锚 旧仓与付款顺序 4 档被动底仓 配股登记与解锁"
      },
      {
        "slug": "daily-long-short-a4",
        "code": "A4",
        "volume": "A",
        "status": "local",
        "title": "分账后隔夜交易的完整退出率上升，费后收益仍低于基准",
        "researchPeriod": "2026 年 12 月 26 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "隔夜交易分账 分账与独立退出 A7 V、S、P 双腿退出 双边开仓额 基点 B2 · net01 A7 · zero02 / primary01 A7 · submissions03 / matched01 / same01 A7 · pricing01 / stats01 / results01 无主动交易复核 同笔开仓的次晨 把未退出交易放回 调整单笔与预算"
      },
      {
        "slug": "daily-long-short-b1",
        "code": "B1",
        "volume": "B",
        "status": "local",
        "title": "151 项 A 股市场假说中有 8 项通过多重检验校正",
        "researchPeriod": "2026 年 12 月 25 日 至 12 月 26 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "市场假说检验 中证全指 多空 Alpha 市场机制 151 条假说 检验筛选 Holm 8 项 选股 择时 执行 低开回补 隔夜日间 行业龙头 尾盘放量 流动性 邻股 加价 1 分 拆单 累计取整 余股"
      },
      {
        "slug": "daily-long-short-b2",
        "code": "B2",
        "volume": "B",
        "status": "local",
        "title": "尾盘放量股隔夜相对走弱，主动交易的费后收益低于底仓",
        "researchPeriod": "2026 年 12 月 26 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "尾盘放量与隔夜收益 放量后的隔夜回落 bp 空白单 复位 标价 Holm 校正 B1 条件复核 · B04.04、B03.06 B2.D.01 · signal02、label02 B2 · acct02、net01、lifecycle02 201901020003 复查未通过的题 剥离波动解释 逐笔追踪复位 核对金额与费用"
      },
      {
        "slug": "daily-long-short-b3",
        "code": "B3",
        "volume": "B",
        "status": "local",
        "title": "4 项价格信号通过统计检验，费后均未显示超额收益",
        "researchPeriod": "2026 年 12 月 26 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "价格信号与净收益 4 条价格线索同场复验 无主动交易 减持 双侧按时平完率 bp B3–B6 · protocol b36_stats01、b36_results01 b36_b3loss03、b36_b3summary01 隔夜与白天分开 普通同行也在传递 替换流动性邻股 直接按 09:35排 沿隔夜成交逐项拆账"
      },
      {
        "slug": "daily-long-short-b4",
        "code": "B4",
        "volume": "B",
        "status": "local",
        "title": "隔夜单侧减持缩小了相对基准的收益缺口，取消下单限额后缺口扩大",
        "researchPeriod": "2026 年 12 月 26 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "单侧减持与规模 隔夜减持与扩量上限 隔夜输家 回补 窗口总额 参与率 bp B3 · night B3.1 至 B3.6 · b3xplan01、b3xfinal01 B3.1、B3.5 · b3capplan01、b3capfinal01 把赢家送到竞价 给反向交易配对照 用真实成交核对扩量 追查唯一的正差额"
      },
      {
        "slug": "daily-long-short-c1",
        "code": "C1",
        "volume": "C",
        "status": "local",
        "title": "遗传规划提高了候选因子的平均排序能力，组合表现未显著优于基础因子库",
        "researchPeriod": "2026 年 12 月 26 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "候选因子与组合 候选均分与 10 条名单 GP AUC 前推 基点 GP1 · 20261226T220100Z GP1 · 同批诊断 首代到第 9 代 10 条公式交卷 把废稿也计入预算"
      },
      {
        "slug": "daily-long-short-c2",
        "code": "C2",
        "volume": "C",
        "status": "local",
        "title": "按边际贡献逐步筛选因子提高了组合的涨跌排序能力",
        "researchPeriod": "2026 年 12 月 26 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "因子边际贡献 逐个挑出 10 条公式 AUC 偏秩相关 逐个加入 GP1 · 20261226T220100Z GP2.1 至 GP2.3 · 20261226T230900Z 补全 4 格 核对 30 项属性 分开换人和调权"
      },
      {
        "slug": "daily-long-short-c3",
        "code": "C3",
        "volume": "C",
        "status": "local",
        "title": "分格搜索降低了入选因子的相关性，也减少了通过跨季复核的因子",
        "researchPeriod": "2026 年 12 月 26 日 至 12 月 27 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "分格搜索与复核 分格搜索与格内继承 MAP-Elites 确认数 亲本 格内继承 GP3.1 · 20261226T233600Z GP3.1 补充 · 20261227T003500Z GP3.1d · 20261227T021920Z 全池与前 50 把名额扩到 100 混合预算与稳定性 让同格后代接替"
      },
      {
        "slug": "daily-long-short-c4",
        "code": "C4",
        "volume": "C",
        "status": "local",
        "title": "定向修改提高了新增因子的独立得分，但组合增量低于随机搜索",
        "researchPeriod": "2026 年 12 月 27 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "新增因子的贡献 亲缘与追加 1 席 AUC 父代 偏秩相关 贪心 GP3.2a · 20261227T030955Z GP3.2b/c · 20261227T112552Z 错开亲缘记录 等量扰动父代 锁定跟进额度 算入 800 次试探"
      },
      {
        "slug": "daily-long-short-c5",
        "code": "C5",
        "volume": "C",
        "status": "local",
        "title": "以样本数平方为分母降低了涨跌失衡日期对残差评分的影响",
        "researchPeriod": "2026 年 12 月 27 日 至 12 月 28 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "残差评分尺度 残差尺度与更新位置 2 阶残差 冻结 AUC 基点 GP3.2d · 20261227T140910Z GP3.2d-N · 20261227T162142Z GP3.2e · 20261227T175053Z 替换与预选 3 段残差搜索 修正每日分母 4 轮分开计价"
      },
      {
        "slug": "daily-long-short-c6",
        "code": "C6",
        "volume": "C",
        "status": "local",
        "title": "遗传规划改善了最优单因子的排序表现，20 因子组合的优势未获确认",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "搜索方法与组合 单个冠军与 20 席 候选库 模板 低相关代表 全局校正 GP3.2f · 20261228T011603Z GP3.3 · 20261228T022350Z 原库重选 固定名单改权 匹配局部修改 锁定 10 种模板"
      },
      {
        "slug": "daily-long-short-c7",
        "code": "C7",
        "volume": "C",
        "status": "local",
        "title": "开发期内按单因子得分预筛降低了新增因子的平均组合贡献",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "单因子预筛 入围与夺冠的标准 AUC RankIC G1 ／ G2 QD ／ Q5 bp D01 GP3.1 补充 · 20261227T003500Z_d01 GP3.2c · 20261227T112552Z_d01 20261228 · GP review 20261228 · GP objective review 追加候选的预筛 冠军的 2 把尺子"
      },
      {
        "slug": "daily-long-short-d1",
        "code": "D1",
        "volume": "D",
        "status": "local",
        "title": "遗传规划组合的交易费用低于随机组合，费后收益差异未达显著水平",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "因子组合交易成本 固定预测进入总账 P 基点 盯市 AUC GP1、GP3.1 补充、GP3.3 20261228T103639Z_d01 20261228T130905Z_d01 共同失手 只看换掉的股票 同底仓入场 各自滚动 5 年"
      },
      {
        "slug": "daily-long-short-d2",
        "code": "D2",
        "volume": "D",
        "status": "local",
        "title": "梯度提升树的高低分组收益差高于随机搜索和遗传规划组合",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "模型排序能力 8 路并行比较 毛差 AUC 目标换手 D01 20261228T134234Z_d01 20261228T103639Z_d01 2026 年 12 月 28 日 · OpenAlex 题名记录 东方机器选股模型 Ver 1.0 与华泰人工智能选股周报 A 与 E 的筛选目标 B 的组合搜索 C 与 D 的直接拟合 F 的 5 日名单 G 与 H 的代价 文献扩散的旁证"
      },
      {
        "slug": "daily-long-short-d3",
        "code": "D3",
        "volume": "D",
        "status": "local",
        "title": "梯度提升树账户的费后收益高于 4 组主动对照，未显著超过被动底仓",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "主动策略收益比较 提升树进入账户 P 同起点 跟踪波动 GB 20261228T134234Z_d01 · direct02 20261228T103639Z_d01 20261228T155925Z_d01 同起点的 9 步 连续 5 年的总账 固定名单的第 5 天"
      },
      {
        "slug": "daily-long-short-e1",
        "code": "E1",
        "volume": "E",
        "status": "local",
        "title": "减持低分股的收益高于配对减持，相对被动持仓的增益尚未确认",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "低分股减持效应 卖单的 2 个对手 GB P 在外减持 跟踪风险 Holm 校正 L3.1、L3.2 · 20261228T170730Z L4.1、L4.2 · 20261228T212305Z 换掉低分名单 替换资金去向 从无主动交易底仓再出发 买入补偿风险"
      },
      {
        "slug": "daily-long-short-e2",
        "code": "E2",
        "volume": "E",
        "status": "local",
        "title": "延续减持可降低换仓费用，更新排名的额外收益尚未确认",
        "researchPeriod": "2026 年 12 月 29 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "减持延续与换仓 留仓与换仓的代价 延续 GB bp 跟踪风险 L5.1、L5.2 · 20261229T012238Z L6.1 至 L6.3 · 20261229T023918Z 按排名留下旧仓 跳过整篮子交易 只换留仓的次序 追踪分数来路 共用风险上限"
      },
      {
        "slug": "daily-long-short-e3",
        "code": "E3",
        "volume": "E",
        "status": "local",
        "title": "按当日排名筛选新增减持订单可提高短期收益，连续账户增益未获确认",
        "researchPeriod": "2026 年 12 月 29 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "新增减持订单筛选 新卖单的取舍 GB 分位 跟踪风险 bp L7.1 至 L7.3 · 20261229T121116Z L8.1 至 L8.3 · 20261229T134653Z 限定可换的整单 把每日减持分成 5 批 对齐 4 种持仓 连续账户各自结算 每对只能留 1 单 只用历史修正波动"
      },
      {
        "slug": "daily-long-short-e4",
        "code": "E4",
        "volume": "E",
        "status": "local",
        "title": "减持最低评分组股票的短期收益高于相邻组",
        "researchPeriod": "2026 年 12 月 29 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "减持分组边界 入池边界与跨日损益 GB G0 P 基点 低配 L8.1、L8.2 L9.1 · 20261229T154731Z_d01 L9.2 L9.3 池内连续取舍 还原前一日决策 跨过入选线"
      },
      {
        "slug": "daily-long-short-e5",
        "code": "E5",
        "volume": "E",
        "status": "local",
        "title": "替代减持方案的短期收益显著低于撤单方案",
        "researchPeriod": "2026 年 12 月 29 日",
        "mode": "study",
        "periodLabel": "研究时间",
        "keywords": "撤单与缩量对照 撤单与缺项复核 A、N、O P 跟踪波动 费后净差 基点 L9.3 与对照缺项清单 L10.1 · 20261229T190759Z_d01 L10.2 L10.3 只撤可换的订单 连续缩量与回补 独立选池与成交"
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
    "intro": "AI 可以加快研究进度。研究者仍须明确要解决的问题，选择合理的比较对象，并说明什么证据会改变自己的判断。\n",
    "parts": [
      {
        "id": "A",
        "name": "7 至 8 月 · 研究分工与技能归纳"
      },
      {
        "id": "B",
        "name": "9 月 · 独立复核"
      },
      {
        "id": "C",
        "name": "12 月 24 至 25 日 · 研究记录与对照"
      },
      {
        "id": "D",
        "name": "12 月 28 日 · 研究目标与广度优先"
      },
      {
        "id": "E",
        "name": "12 月 29 日 · 交易决策"
      }
    ],
    "studies": [
      {
        "slug": "vibe-quant-a1",
        "code": "A1",
        "volume": "A",
        "status": "local",
        "title": "研究者应对 AI 辅助研究的结论负责",
        "researchPeriod": "2026 年 7 月 25 日 至 7 月 31 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "直觉 委派 研究责任 研究者的责任"
      },
      {
        "slug": "vibe-quant-a2",
        "code": "A2",
        "volume": "A",
        "status": "local",
        "title": "AI 技能的复用取决于明确的适用条件",
        "researchPeriod": "2026 年 8 月 1 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "skill 经验复用 财报修订 首次披露 技能的归纳"
      },
      {
        "slug": "vibe-quant-b1",
        "code": "B1",
        "volume": "B",
        "status": "local",
        "title": "独立复核需要重新核对原始证据",
        "researchPeriod": "2026 年 9 月 5 日 至 9 月 6 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "反证 审计 数据核对 独立复核"
      },
      {
        "slug": "vibe-quant-c1",
        "code": "C1",
        "volume": "C",
        "status": "local",
        "title": "研究记录应当说明判断改变的原因",
        "researchPeriod": "2026 年 12 月 24 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "研报 研究手札 复盘 判断的变化"
      },
      {
        "slug": "vibe-quant-c2",
        "code": "C2",
        "volume": "C",
        "status": "local",
        "title": "有效的对照实验能够区分不同的解释",
        "researchPeriod": "2026 年 12 月 25 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "对照实验 解释 研究范式 对照的作用"
      },
      {
        "slug": "vibe-quant-d1",
        "code": "D1",
        "volume": "D",
        "status": "local",
        "title": "评价指标应当反映实际决策的得失",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "预测 目标 选股 排名 评价指标"
      },
      {
        "slug": "vibe-quant-d2",
        "code": "D2",
        "volume": "D",
        "status": "local",
        "title": "研究方向的取舍应以初步比较为依据",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "广度优先 研究次序 分支 广度优先"
      },
      {
        "slug": "vibe-quant-d3",
        "code": "D3",
        "volume": "D",
        "status": "local",
        "title": "实验应在开始前明确否定假设的条件",
        "researchPeriod": "2026 年 12 月 28 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "事前审视 假设 反证 实验设计 实验前的判断"
      },
      {
        "slug": "vibe-quant-e1",
        "code": "E1",
        "volume": "E",
        "status": "local",
        "title": "评估交易价值需要比较不交易时的结果",
        "researchPeriod": "2026 年 12 月 29 日",
        "mode": "archive",
        "periodLabel": "记录时间",
        "keywords": "撤单 减持 成交 不交易的选择"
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
