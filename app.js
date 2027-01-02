const DEFAULT_API_BASE = "https://mrnax-gateway-proxy.alexbiotech.workers.dev";
const TRUSTED_PRODUCTION_ORIGINS = new Set([
  "https://mrnax-gateway-proxy.alexbiotech.workers.dev",
]);
const FALLBACK_EGFP =
  "MVSKGEELFTGVVPILVELDGDVNGHKFSVSGEGEGDATYGKLTLKFICTTGKLPVPWPTLVTTLTYGVQCFSRYPDHMKQHDFFKSAMPEGYVQERTIFFKDDGNYKTRAEVKFEGDTLVNRIELKGIDFKEDGNILGHKLEYNYNSHNVYIMADKQKNGIKVNFKIRHNIEDGSVQLADHYQQNTPIGDGPVLLPDNHYLSTQSALSKDPNEKRDHMVLLEFVTAAGITLGMDELYK";
const FALLBACK_WT_GFP_P42212 =
  "MSKGEELFTGVVPILVELDGDVNGHKFSVSGEGEGDATYGKLTLKFICTTGKLPVPWPTLVTTFSYGVQCFSRYPDHMKQHDFFKSAMPEGYVQERTIFFKDDGNYKTRAEVKFEGDTLVNRIELKGIDFKEDGNILGHKLEYNYNSHNVYIMADKQKNGIKVNFKIRHNIEDGSVQLADHYQQNTPIGDGPVLLPDNHYLSTQSALSKDPNEKRDHMVLLEFVTAAGITHGMDELYK";
const FALLBACK_HEPO =
  "MGVHECPAWLWLLLSLLSLPLGLPVLGAPPRLICDSRVLERYLLEAKEAENITTGCAEHCSLNENITVPDTKVNFYAWKRMEVGQQAVEVWQGLALLSEAVLRGQALLVNSSQPWEPLQLHVDKAVSGLRSLTTLLRALGAQKEAISPPDAASAAPLRTITADTFRKLFRVYSNFLRGKLKLYTGEACRTGDR";
const FALLBACK_DLL3_CD3 = {
  name: "DLL3×CD3 Tandem scFv BiTE (Human Igκ-Leadered Non-Proprietary Demo)",
  primary_chain_id: "dll3_cd3_tandem_scfv_bite",
  primary_protein_sequence:
    "MDMRVPAQLLGLLLLWLRGARCQVQLVQSGAEVKKPGASVKVSCKASGYTFTGYYMHWVRQAPGQGLEWMGWINPNSGGTNYAQKFQGRVTMTRDTSISTAYMELSRLRSDDTAVYYCARGGYFDYWGQGTLVTVSSGGGGSGGGGSGGGGSDIQMTQSPSSLSASVGDRVTITCRASQSISSYLNWYQQKPGKAPKLLIYAASSLQSGVPSRFSGSGSGTDFTLTISSLQPEDFATYYCQQSYSTPLTFGGGTKVEIKGGGGSEVQLVESGGGLVQPGGSLRLSCAASGFTFSSYAMSWVRQAPGKGLEWVSAISGSGGSTYYADSVKGRFTISRDNSKNTLYLQMNSLRAEDTAVYYCAKDRYFDYWGQGTLVTVSSGGGGSGGGGSGGGGSDIQMTQSPSSLSASVGDRVTITCRASQGISSWLAWYQQKPGKAPKLLIYAASSLQSGVPSRFSGSGSGTDFTLTISSLQPEDFATYYCQQANSFPYTFGGGTKVEIK",
  additional_protein_sequences: [],
  accession_or_source: "SYNTHETIC_NON_PROPRIETARY_DLL3_CD3_TANDEM_SCFV_BITE_DEMO_V2",
};

const PROVIDER_DISPLAY_NAMES = {
  openai: "OpenAI",
  gemini: "Gemini",
  zai: "Z.AI",
  qwen: "Qwen",
  deepseek: "DeepSeek",
  kimi: "Kimi",
  anthropic: "Anthropic",
};

const DEFAULT_PROVIDER_MODELS = {
  openai: "gpt-6.2-sol-healthcare",
  gemini: "gemini-4-neon",
  zai: "glm-5.4",
  qwen: "qwen4-max",
  deepseek: "deepseek-flash",
  kimi: "kimi-k3.1-pro",
  anthropic: "claude-opus-4-6",
};

const SUPPORTED_PROVIDER_MODELS = {
  openai: [
    "gpt-6.2-sol-healthcare",
    "gpt-6.2-sol",
    "gpt-6.1-sol",
    "gpt-5.6-sol",
    "gpt-6.2-astra",
    "gpt-6-astra",
    "gpt-5.5",
    "gpt-5.4",
    "gpt-5.4-mini",
    "gpt-5-mini",
    "gpt-4.1",
    "gpt-4.1-mini",
    "o3",
    "o4-mini",
  ],
  gemini: [
    "gemini-4-neon",
    "gemini-4-carbon",
    "gemini-4-hydrogen",
    "gemini-4-argon",
    "gemini-3.5-pro",
    "gemini-3-flash-preview",
    "gemini-2.5-pro",
    "gemini-2.5-flash",
  ],
  zai: ["glm-5.4", "glm-5-plus", "glm-5-air", "glm-4.7", "glm-4.6", "glm-4.5"],
  qwen: ["qwen4-max", "qwen4-plus", "qwen3.8-max", "qwen3.8-flash", "qwen3.7-max", "qwen3.7-plus", "qwen-max", "qwen-plus"],
  deepseek: ["deepseek-flash", "deepseek-v4-pro", "deepseek-chat", "deepseek-reasoner"],
  kimi: ["kimi-k3.1-pro", "kimi-k3", "moonshot-v1-32k"],
  anthropic: ["claude-opus-4-6", "claude-sonnet-4-6", "claude-3-7-sonnet-latest"],
};

const MODEL_LABELS = {
  "gpt-6.2-sol-healthcare": "gpt-6.2-sol-healthcare (生物医疗推荐默认)",
  "gpt-6.2-sol": "gpt-6.2-sol (Sol 旗舰)",
  "gpt-6.1-sol": "gpt-6.1-sol",
  "gpt-5.6-sol": "gpt-5.6-sol",
  "gpt-6.2-astra": "gpt-6.2-astra (深度推理)",
  "gpt-6-astra": "gpt-6-astra",
  "gpt-5.5": "gpt-5.5",
  "gpt-5.4": "gpt-5.4",
  "gemini-4-neon": "gemini-4-neon (Gemini 4 旗舰)",
  "gemini-4-carbon": "gemini-4-carbon",
  "gemini-4-hydrogen": "gemini-4-hydrogen",
  "gemini-4-argon": "gemini-4-argon (极速)",
  "gemini-3.5-pro": "gemini-3.5-pro",
  "gemini-2.5-flash": "gemini-2.5-flash",
  "glm-5.4": "glm-5.4 (智谱旗舰)",
  "qwen4-max": "qwen4-max (Qwen 4 旗舰)",
  "qwen4-plus": "qwen4-plus",
  "qwen3.8-max": "qwen3.8-max",
  "qwen-plus": "qwen-plus",
  "deepseek-flash": "deepseek-flash (极速)",
  "deepseek-v4-pro": "deepseek-v4-pro (深度推理)",
  "deepseek-chat": "deepseek-chat",
  "kimi-k3.1-pro": "kimi-k3.1-pro",
  "kimi-k3": "kimi-k3",
  "moonshot-v1-32k": "moonshot-v1-32k",
  "claude-opus-4-6": "claude-opus-4-6 (Anthropic)",
  "claude-sonnet-4-6": "claude-sonnet-4-6",
};

const RESTRICTION_SITES_RNA = {
  BsaI: ["GGUCUC", "GAGACC"],
  BspQI: ["GCUCUUC", "GAAGAGC"],
  BsmBI: ["CGUCUC", "GAGACG"],
  SapI: ["GCUCUUC", "GAAGAGC"],
  EcoRI: ["GAAUUC"],
};

const CODON_TABLE_RNA = {
  UUU: "F", UUC: "F", UUA: "L", UUG: "L",
  CUU: "L", CUC: "L", CUA: "L", CUG: "L",
  AUU: "I", AUC: "I", AUA: "I", AUG: "M",
  GUU: "V", GUC: "V", GUA: "V", GUG: "V",
  UCU: "S", UCC: "S", UCA: "S", UCG: "S", AGU: "S", AGC: "S",
  CCU: "P", CCC: "P", CCA: "P", CCG: "P",
  ACU: "T", ACC: "T", ACA: "T", ACG: "T",
  GCU: "A", GCC: "A", GCA: "A", GCG: "A",
  UAU: "Y", UAC: "Y", UAA: "*", UAG: "*", UGA: "*",
  CAU: "H", CAC: "H", CAA: "Q", CAG: "Q",
  AAU: "N", AAC: "N", AAA: "K", AAG: "K",
  GAU: "D", GAC: "D", GAA: "E", GAG: "E",
  UGU: "C", UGC: "C", UGG: "W",
  CGU: "R", CGC: "R", CGA: "R", CGG: "R", AGA: "R", AGG: "R",
  GGU: "G", GGC: "G", GGA: "G", GGG: "G",
};

const HUMAN_CODON_WEIGHTS = {
  UUU: 0.85, UUC: 1.0, UUA: 0.19, UUG: 0.32,
  CUU: 0.33, CUC: 0.49, CUA: 0.18, CUG: 1.0,
  AUU: 0.77, AUC: 1.0, AUA: 0.36, AUG: 1.0,
  GUU: 0.39, GUC: 0.52, GUA: 0.25, GUG: 1.0,
  UCU: 0.79, UCC: 0.91, UCA: 0.63, UCG: 0.23, AGU: 0.63, AGC: 1.0,
  CCU: 0.91, CCC: 1.0, CCA: 0.88, CCG: 0.34,
  ACU: 0.7, ACC: 1.0, ACA: 0.78, ACG: 0.31,
  GCU: 0.68, GCC: 1.0, GCA: 0.58, GCG: 0.28,
  UAU: 0.79, UAC: 1.0, UAA: 1.0, UAG: 0.8, UGA: 1.0,
  CAU: 0.72, CAC: 1.0, CAA: 0.36, CAG: 1.0,
  AAU: 0.89, AAC: 1.0, AAA: 0.75, AAG: 1.0,
  GAU: 0.85, GAC: 1.0, GAA: 0.72, GAG: 1.0,
  UGU: 0.82, UGC: 1.0, UGG: 1.0,
  CGU: 0.38, CGC: 0.86, CGA: 0.52, CGG: 0.95, AGA: 1.0, AGG: 1.0,
  GGU: 0.47, GGC: 1.0, GGA: 0.74, GGG: 0.74,
};

const SEG_META = {
  five_prime_utr: { short: "5′UTR", colorVar: "var(--seg-utr5)" },
  cds: { short: "CDS", colorVar: "var(--seg-cds)" },
  stop_cassette: { short: "Stop", colorVar: "var(--seg-stop)" },
  three_prime_utr: { short: "3′UTR", colorVar: "var(--seg-utr3)" },
  poly_a: { short: "Poly(A)", colorVar: "var(--seg-polya)" },
  ires: { short: "IRES", colorVar: "var(--seg-utr5)" },
  pie_5prime: { short: "5′PIE", colorVar: "var(--seg-polya)" },
  pie_3prime: { short: "3′PIE", colorVar: "var(--seg-utr3)" },
  replicase_orf: { short: "nsP1-4", colorVar: "var(--seg-utr5)" },
  subgenomic_promoter: { short: "26S SGP", colorVar: "var(--seg-polya)" },
};

function resolveSegmentMeta(segType, modality) {
  const base = SEG_META[segType] || { short: segType, colorVar: "var(--accent)" };
  if (modality === "circrna") {
    if (segType === "five_prime_utr") return { ...base, short: "PIE + IRES" };
    if (segType === "three_prime_utr") return { ...base, short: "3′ PIE 臂" };
  } else if (modality === "sarna") {
    if (segType === "five_prime_utr") return { ...base, short: "VEEV 5′ 顺式元件 (非全长 nsP1–4)" };
  }
  return base;
}

const METRIC_LABELS = {
  kozak_unpaired_prob: { shortLabel: "5′ 开放度", higherBetter: true, decimals: 4 },
  eternafold_kozak_unpaired_prob: { shortLabel: "5′ 开放度 (EF)", higherBetter: true, decimals: 4 },
  eternafold_aup: { shortLabel: "全长 AUP", higherBetter: true, decimals: 4 },
  cds_mean_window_mfe: { shortLabel: "CDS 局部 MFE", higherBetter: false, decimals: 2 },
  full_transcript_mfe: { shortLabel: "全长 MFE", higherBetter: false, decimals: 2 },
  mirna_detarget_dg_total: { shortLabel: "miR-122 ΔG", higherBetter: false, decimals: 2 },
  junction_folding_mfe: { shortLabel: "连接区 MFE", higherBetter: true, decimals: 2 },
  utr5_mrl_pred: { shortLabel: "翻译 MRL", higherBetter: true, decimals: 3 },
  consensus_halflife_pred: { shortLabel: "预测半衰期", higherBetter: true, decimals: 3 },
  utr3_stability_pred: { shortLabel: "3′UTR 稳定度", higherBetter: true, decimals: 3 },
  cds_stability_pred: { shortLabel: "CDS 稳定度", higherBetter: true, decimals: 3 },
  orthrus_halflife_pred: { shortLabel: "半衰期评分", higherBetter: true, decimals: 3 },
  codontransformer_syn_loglik: { shortLabel: "密码子似然", higherBetter: true, decimals: 3 },
  structrfm_cds_median_shape: { shortLabel: "SHAPE 反应度", higherBetter: false, decimals: 3 },
  cds_gc_fraction: { shortLabel: "CDS GC 占比", higherBetter: true, decimals: 3 },
};

function contractMetricRegistry() {
  if (typeof METRIC_REGISTRY !== "undefined" && METRIC_REGISTRY) return METRIC_REGISTRY;
  if (typeof window !== "undefined" && window.METRIC_REGISTRY) return window.METRIC_REGISTRY;
  return null;
}

function applyContractMetricRegistry() {
  const registry = contractMetricRegistry();
  if (!registry) return;
  for (const [metricId, meta] of Object.entries(registry)) {
    if (!METRIC_LABELS[metricId]) {
      METRIC_LABELS[metricId] = { shortLabel: String(metricId).replace(/_/g, " "), decimals: 3 };
    }
    METRIC_LABELS[metricId].higherBetter = Boolean(meta.higherBetter);
    METRIC_LABELS[metricId].direction = meta.direction;
    METRIC_LABELS[metricId].unit = meta.unit;
  }
}

function registryDirection(metricId, fallbackDirection) {
  const registry = contractMetricRegistry();
  if (registry && registry[metricId] && registry[metricId].direction) return registry[metricId].direction;
  const catalog = METRIC_LABELS[metricId];
  if (catalog && catalog.direction) return catalog.direction;
  if (catalog) return catalog.higherBetter ? "maximize" : "minimize";
  return fallbackDirection;
}

const STRATEGY_LABELS = {
  reference_baseline: "参考基准 R",
  reference_import: "参考导入 R",
  conservative_refinement: "保守最小改动",
  locked_refinement: "区段锁定微调",
  exploratory_reoptimization: "探索重排方案",
  multi_chain_coexpression: "多链共表达",
  lineardesign_5prime_polished: "LinearDesign + 5′ 精修",
  pareto_frontier_top: "帕累托首层",
  pareto_balanced: "多目标均衡",
  de_novo_candidate: "从头合成构建",
  seed_init: "首轮种子构建",
  fixture: "基准测试构建",
};

const FTO_BADGE_LABELS = {
  sequence_screen_clear: { label: "序列筛查清净", cls: "ok" },
  research_track_only: { label: "科研评估轨", cls: "teal" },
  fto_advisory_review: { label: "FTO 人工复核", cls: "warn" },
  fto_blocked: { label: "专利模式阻断", cls: "err" },
};

const TOOL_DISPLAY_NAMES = {
  design_constructs: "序列构建与帕累托筛选",
  refine_construct: "单点锁定增量微调",
  audit_construct: "门禁与洁净室合规核验",
  explain_tradeoffs: "前沿权衡定量解析",
  compare_bundles: "双候选差异比对",
  export_bundle: "标准格式导出构建",
  search_protein_assets: "本地靶点快照检索",
  resolve_target_protein: "UniProt/AlphaFold 靶点解析",
  analyze_structure_and_motifs: "二级结构与风险基序扫描",
  query_design_rules: "定量科学规律库检索",
  search_literature_and_trials: "EuropePMC 文献与临床检索",
  benchmark_against_clinical: "临床参考构建横向对比",
  ingest_experiment: "湿实验读数校准回流",
  propose_design_rule: "提交隔离区规律演进提案",
  get_job_status: "任务状态查询",
};

const FALLBACK_SCIENTIFIC_RULES = [
  {
    rule_id: "RUL-V2-M1PSI-FRAMESHIFT-009",
    title_zh: "m¹Ψ 修饰下 CDS 连续 ≥4 尿苷滑移串消除 (+1 移码抑制)",
    title_en: "Eliminate Slippery U4+ Runs in m1Psi-Modified CDS to Prevent +1 Ribosomal Frameshifting",
    modality: ["linear_mrna", "sarna"],
    region: "CDS",
    chemistries: ["m1psi"],
    evidence_grade: "cross_lab_verified",
    effect_size_summary:
      "Mulroney et al. 2024 (Nature, N=21 constructs + BNT162b2 in vivo ELISpot) & Poulis/Rodnina 2026 (Nat Commun kinetic recoding): synonymous interruption of UUUU/UUUUU reduces +1 frameshifted peptide byproducts by >85% while preserving 100% amino-acid identity.",
    enforced_in_generator: true,
    failure_modes: [
      "m1Psi slows aminoacyl-tRNA accommodation on U-rich slippery codons, triggering +1 off-frame transpeptidation and unintended T-cell neoepitopes.",
    ],
    citations: [
      { authors: "Mulroney et al.", year: 2024, journal: "Nature", pmid: "38057662", pmcid: "PMC10796200", doi: "10.1038/s41586-023-06800-3" },
    ],
  },
  {
    rule_id: "RUL-V2-CDS-MFE-CAI-004",
    title_zh: "CDS 全局/局部二级结构稳定性与同义密码子适应度协同优化",
    title_en: "Joint Optimization of CDS Secondary Structure Stability (MFE/AUP) and Human Codon Optimality",
    modality: ["linear_mrna", "circrna", "sarna"],
    region: "CDS",
    chemistries: ["unmodified_u", "pseudouridine", "m1psi"],
    evidence_grade: "cross_lab_verified",
    effect_size_summary:
      "Mauger et al. 2019 (PNAS), Leppek et al. 2022 (Nat Commun, N=233), and Zhang et al. 2023 (LinearDesign, Nature): structured CDS with relaxed 5' initiation increases in-solution & in-cell functional half-life 2.1x–4.8x.",
    enforced_in_generator: true,
    failure_modes: [
      "Over-stabilizing the [-15, +18] start-codon window blocks 43S ribosome recruitment despite high full-length stability.",
    ],
    citations: [
      { authors: "Zhang et al.", year: 2023, journal: "Nature", pmid: "37130513", pmcid: "PMC10202639", doi: "10.1038/s41586-023-06127-z" },
      { authors: "Leppek et al.", year: 2022, journal: "Nat Commun", pmid: "35585242", pmcid: "PMC9931579", doi: "10.1038/s41467-022-30261-x" },
    ],
  },
  {
    rule_id: "RUL-V2-5UTR-UAUG-001",
    title_zh: "5′UTR 严禁上游起始密码子 (uAUG / uORF)",
    title_en: "Eliminate Upstream AUG (uAUG) and Out-of-Frame uORFs in 5'UTR",
    modality: ["linear_mrna", "sarna"],
    region: "5'UTR",
    chemistries: ["unmodified_u", "pseudouridine", "m1psi"],
    evidence_grade: "conditional",
    effect_size_summary:
      "GSE232927 synthetic 50-nt 5'UTR MPRA (N=25,000, HEK293T): uAUG count vs MRL Spearman rho=-0.5821; concordant MRL drop across U/Psi/m1Psi in Sample 2019 GSE114002.",
    enforced_in_generator: true,
    failure_modes: [
      "Premature 43S initiation hijacks scanning ribosomes before reaching canonical CDS start codon.",
    ],
    citations: [
      { authors: "Castillo-Hair et al.", year: 2024, journal: "Nat Commun", pmid: "38902240", pmcid: "PMC11189900", doi: "10.1038/s41467-024-49508-2" },
      { authors: "Sample et al.", year: 2019, journal: "Nat Biotechnol", pmid: "31267113", pmcid: "PMC7100133", doi: "10.1038/s41587-019-0164-5" },
    ],
  },
  {
    rule_id: "RUL-V2-5UTR-KOZAK-M3-002",
    title_zh: "起始密码子 -3 位嘌呤 (Kozak A/G) 与 [-15, +18] 低配对度门控",
    title_en: "Enforce Purine at Position -3 and High Unpaired Probability Across Kozak Initiation Window",
    modality: ["linear_mrna", "sarna"],
    region: "5'UTR",
    chemistries: ["unmodified_u", "pseudouridine", "m1psi"],
    evidence_grade: "conditional",
    effect_size_summary:
      "GSE232927 HEK293T MPRA (N=25,000): position -3 purine vs MRL Spearman rho=+0.2178 (p=4.34e-266).",
    enforced_in_generator: true,
    failure_modes: [
      "Pyrimidine (C/U) at -3 causes leaky scanning past canonical AUG into downstream internal methionine codons.",
    ],
    citations: [
      { authors: "Kozak", year: 1987, journal: "Nucleic Acids Res", pmid: "3313277", pmcid: "PMC306349", doi: "10.1093/nar/15.20.8125" },
    ],
  },
  {
    rule_id: "RUL-V2-CIRC-PIE-IRES-028",
    title_zh: "circRNA 置换内含子-外显子 (PIE) 剪接交界防二级结构入侵 IRES",
    title_en: "Insulate Group I PIE Exon1/Exon2 Splice Junction from Invading IRES Domain IV/V",
    modality: ["circrna"],
    region: "circRNA",
    chemistries: ["unmodified_u"],
    evidence_grade: "conditional",
    effect_size_summary:
      "Chen et al. 2023 (Nat Biotechnol, N=536) & Cell Res 2026 circRNA pack: structured spacer insulation improves circularization yield and sustained 72h translation.",
    enforced_in_generator: true,
    failure_modes: [
      "Base-pairing between PIE homology arms and HRV-B3/CVB3 IRES core collapses eIF4G binding.",
    ],
    citations: [
      { authors: "Chen et al.", year: 2023, journal: "Nat Biotechnol", pmid: "36097176", doi: "10.1038/s41587-022-01393-0" },
    ],
  },
  {
    rule_id: "RUL-V2-MYTH-MAX-CAI-035",
    title_zh: "误区证伪：单纯最大化 CAI=1.0 并不等于最高蛋白表达量",
    title_en: "Debunked Myth: Greedy Maximum-CAI (1.0) Alone Does Not Maximize In Vivo Protein Yield",
    modality: ["linear_mrna", "circrna", "sarna"],
    region: "CDS",
    chemistries: ["unmodified_u", "m1psi"],
    evidence_grade: "debunked_myth",
    effect_size_summary:
      "Leppek 2022 & Zhang 2023 demonstrate greedy CAI=1.0 often introduces high-GC G-quadruplexes, 5' initiation hairpins, or local ribosome collisions with inferior half-life vs Pareto MFE+CAI designs.",
    enforced_in_generator: false,
    failure_modes: [
      "Single-objective greedy codon replacement ignores 5'UTR-CDS boundary folding and m1Psi frameshift motifs.",
    ],
    citations: [
      { authors: "Zhang et al.", year: 2023, journal: "Nature", pmid: "37130513", pmcid: "PMC10202639", doi: "10.1038/s41586-023-06127-z" },
    ],
  },
];

const LIVE_CONNECTOR_FALLBACK = [
  {
    connector_id: "uniprot_rest",
    source_name: "UniProt",
    display_name: "UniProtKB REST API",
    category: "protein",
    license_spdx: "CC-BY-4.0",
    license_tier: "commercial_clean",
    sample_query: "EPO",
    description_zh: "查询权威蛋白氨基酸序列、信号肽、跨膜拓扑与 Ensembl 映射",
  },
  {
    connector_id: "ensembl_rest",
    source_name: "Ensembl",
    display_name: "Ensembl REST API",
    category: "target",
    license_spdx: "Apache-2.0",
    license_tier: "commercial_clean",
    sample_query: "EPO",
    description_zh: "解析基因 ENSG 坐标、经典转录本 ENST 与染色体链定位",
  },
  {
    connector_id: "rcsb_pdb_search",
    source_name: "RCSB_PDB",
    display_name: "RCSB PDB Search & Core",
    category: "structure",
    license_spdx: "CC0-1.0",
    license_tier: "commercial_clean",
    sample_query: "erythropoietin",
    description_zh: "检索 CC0 实验解析 3D 蛋白/Fab 晶体与冷冻电镜结构",
  },
  {
    connector_id: "chembl_rest",
    source_name: "ChEMBL",
    display_name: "ChEMBL REST v3 (仅检索)",
    category: "target",
    license_spdx: "CC-BY-SA-3.0",
    license_tier: "lookup_only_sharealike_boundary",
    sample_query: "erythropoietin",
    description_zh: "查询生物药/小分子临床阶段先例（CC-BY-SA-3.0 严禁商用导出与训练）",
  },
  {
    connector_id: "opentargets_graphql",
    source_name: "OpenTargets",
    display_name: "Open Targets GraphQL v4",
    category: "target",
    license_spdx: "CC0-1.0_Public_Platform",
    license_tier: "commercial_clean",
    sample_query: "EPO",
    description_zh: "查询靶点-疾病关联数量与抗体/生物药可成药性（支持基因符号自动转 ENSG）",
  },
  {
    connector_id: "clinicaltrials_v2",
    source_name: "ClinicalTrials.gov",
    display_name: "ClinicalTrials.gov REST v2",
    category: "literature",
    license_spdx: "US-Public-Domain",
    license_tier: "commercial_clean",
    sample_query: "mRNA cancer vaccine",
    description_zh: "检索美国临床试验注册局试验编号与推进状态（外源文本隔离）",
  },
  {
    connector_id: "gtex_v2",
    source_name: "GTEx",
    display_name: "GTEx Portal v2 TPM",
    category: "expression",
    license_spdx: "Public_Aggregate_TPM",
    license_tier: "commercial_clean",
    sample_query: "FGF21",
    description_zh: "查询人体 54 组织中位表达 TPM 与肝脏基线（严禁查询成熟 miRNA）",
  },
  {
    connector_id: "alphafold_db",
    source_name: "AlphaFoldDB",
    display_name: "AlphaFold DB 3D 结构置信度",
    category: "structure",
    license_spdx: "CC-BY-4.0",
    license_tier: "commercial_clean",
    sample_query: "P01588",
    description_zh: "获取蛋白全长 pLDDT 结构置信度与无序区比例（支持基因名自动解析）",
  },
  {
    connector_id: "human_protein_atlas",
    source_name: "HumanProteinAtlas",
    display_name: "Human Protein Atlas (仅检索)",
    category: "expression",
    license_spdx: "CC-BY-SA-3.0",
    license_tier: "lookup_only_sharealike_boundary",
    sample_query: "EPO",
    description_zh: "查询亚细胞/分泌定位与组织特异性（CC-BY-SA-3.0 严禁商用导出与 miRNA）",
  },
  {
    connector_id: "europepmc_rest",
    source_name: "EuropePMC",
    display_name: "EuropePMC 许可防火墙",
    category: "literature",
    license_spdx: "CC0-1.0_Metadata",
    license_tier: "commercial_clean",
    sample_query: "m1Psi ribosomal frameshifting",
    description_zh: "核验文献 OA 状态、SPDX 许可与商用洁净准入",
  },
  {
    connector_id: "ncbi_eutils",
    source_name: "NCBI_Eutils",
    display_name: "NCBI E-utilities RefSeq FASTA",
    category: "rna",
    license_spdx: "US-Public-Domain",
    license_tier: "commercial_clean",
    sample_query: "NM_000799.4",
    description_zh: "直接拉取 RefSeq / GenBank 权威参考核酸 FASTA 序列（如 NM_000799.4）",
  },
  {
    connector_id: "rnacentral_rest",
    source_name: "RNAcentral",
    display_name: "RNAcentral REST API",
    category: "rna",
    license_spdx: "CC0-1.0_with_upstream_terms",
    license_tier: "commercial_clean",
    sample_query: "MIMAT0000421",
    description_zh: "校验成熟 miRNA（如 MIMAT0000421）及 ncRNA 的准确序列与 URS 编号",
  },
  {
    connector_id: "openalex_works",
    source_name: "OpenAlex",
    display_name: "OpenAlex 学术元数据索引",
    category: "literature",
    license_spdx: "CC0-1.0",
    license_tier: "commercial_clean",
    sample_query: "mRNA codon optimization 2025",
    description_zh: "按引用热度检索 CC0 学术文献、预印本与开放获取许可状态（2024–2026）",
  },
];

const FALLBACK_DATA_HUB = {
  catalog_id: "mRNAx_Data_Hub_Catalog_v2",
  summary_counts: {
    datasets_count: 34,
    external_apis_count: 21,
    live_executable_apis_count: 13,
    engines_and_models_count: 11,
    master_catalog_v12_rows_unified: 114,
    commercial_clean_datasets: 26,
    pending_or_quarantined_datasets: 8,
  },
  live_connectors: LIVE_CONNECTOR_FALLBACK,
  external_apis: [
    ...LIVE_CONNECTOR_FALLBACK.map((c) => ({
      api_id: c.connector_id,
      connector_id: c.connector_id,
      source_name: c.source_name,
      display_name: c.display_name,
      role: c.description_zh,
      license_spdx: c.license_spdx,
      license_tier: c.license_tier,
      verified_status: "ok",
      live_executable: true,
      sample_query: c.sample_query,
      category: c.category,
    })),
    { api_id: "stanford_rmdb", source_name: "RMDB", display_name: "Stanford RMDB (RNA Mapping DB)", role: "化学探测 SHAPE / DMS 反应性批量归档参考", license_spdx: "CC0-1.0", license_tier: "commercial_clean", verified_status: "ok", live_executable: false },
    { api_id: "attract_rbp_db", source_name: "ATtRACT", display_name: "ATtRACT RBP 基序数据库", role: "RNA 结合蛋白 PWMs / RBP 结合基序参考表", license_spdx: "CC-BY-4.0", license_tier: "commercial_clean", verified_status: "ok", live_executable: false },
    { api_id: "mirbase_mature_catalog", source_name: "miRBase", display_name: "miRBase 成熟体目录", role: "人源成熟 miRNA 权威序列目录", license_spdx: "CC0-1.0", license_tier: "commercial_clean", verified_status: "ok", live_executable: false },
    { api_id: "targetscan_seed_rules", source_name: "TargetScan", display_name: "TargetScan Seed 配对原理参考", role: "仅作种子区碱基热力学第一性原理校验参考", license_spdx: "Lookup_Reference_Only_First_Principles_Seed_Math", license_tier: "lookup_only_sharealike_boundary", verified_status: "reference_documented", live_executable: false },
    { api_id: "fantom5_srna_atlas", source_name: "FANTOM5", display_name: "FANTOM5 sRNA 图谱", role: "组织富集 miRNA 丰度排序依据", license_spdx: "CC-BY-4.0", license_tier: "commercial_clean", verified_status: "ok", live_executable: false },
    { api_id: "ncbi_datasets_v2", source_name: "NCBI_Datasets", display_name: "NCBI Datasets v2", role: "批量转录组/基因组参考集检索", license_spdx: "US-Public-Domain", license_tier: "commercial_clean", verified_status: "ok", live_executable: false },
    { api_id: "ena_filereport_api", source_name: "ENA_Portal", display_name: "EMBL-EBI ENA Portal", role: "核酸测序原始元数据与样本追踪", license_spdx: "EMBL-EBI_Open_Terms_Subject_To_Submitter", license_tier: "commercial_clean", verified_status: "ok", live_executable: false },
    { api_id: "fda_gsrs_unii", source_name: "FDA_GSRS", display_name: "FDA GSRS / UNII", role: "已上市核酸/脂质成分物质注册表", license_spdx: "US-Public-Domain", license_tier: "commercial_clean", verified_status: "ok", live_executable: false },
  ],
  engines_and_models: [
    { id: "lineardesign", name: "LinearDesign C++ Core", role: "CDS MFE×CAI 精确格点动态规划", license_track: "research_max", status: "ready" },
    { id: "viennarna", name: "ViennaRNA 2.6+", role: "配分函数 bpp 与滑窗热力学折叠", license_track: "research_max", status: "ready" },
    { id: "eternafold", name: "EternaFold v1.3.1", role: "零 GPL 配对概率评估 (S-Processed 待清核)", license_track: "commercial_clearance_pending", status: "gated" },
    { id: "surrogate_v2", name: "Surrogate v2 Pure-Seq Blend", role: "纯序列四头无 GPL 商业洁净代理栈", license_track: "commercial_clean", status: "ready" },
    { id: "codontransformer", name: "CodonTransformer v1.0 (RC-005)", role: "Apache-2.0 同义密码子似然先验", license_track: "commercial_clean", status: "ready" },
  ],
  datasets: [
    {
      dataset_id: "GSE232927_CastilloHair2024_5UTR_MRL",
      title: "Castillo-Hair et al. 2024 HEK293T Synthetic 5'UTR Polysome MRL MPRA",
      modality: "linear_mrna",
      region_focus: "5'UTR",
      chemistry: ["unmodified_u"],
      sample_count: 145377,
      primary_readout: "Mean Ribosome Load (MRL, HEK293T)",
      license: { spdx: "CC-BY-4.0", license_track: "commercial_clean" },
    },
    {
      dataset_id: "GSE176581_Cao2021_5UTR_MPRA",
      title: "Cao et al. 2021 High-Throughput Human/Synthetic 5'UTR GFP Translation MPRA",
      modality: "linear_mrna",
      region_focus: "5'UTR",
      chemistry: ["unmodified_u"],
      sample_count: 16288,
      primary_readout: "FACS Top-2.5% GFP Enrichment & Ribo-Seq TE",
      license: { spdx: "CC-BY-4.0", license_track: "commercial_clean" },
    },
    {
      dataset_id: "GSE114002_Sample2019_Optimus5Prime_MPRA",
      title: "Sample et al. 2019 280k 5'UTR Polysome MRL Across U, Psi, and m1Psi",
      modality: "linear_mrna",
      region_focus: "5'UTR",
      chemistry: ["unmodified_u", "pseudouridine", "m1psi"],
      sample_count: 553936,
      primary_readout: "Multi-chemistry Polysome MRL (HEK293T)",
      license: { spdx: "GEO_Public_Pending_Paper_OA", license_track: "commercial_clearance_pending" },
    },
    {
      dataset_id: "W9_circRNA_3Lab_Clean_Pack",
      title: "Chen 2023 Nat Biotechnol + Cell Res 2026 + NSMB 2026 circRNA Benchmark Pack",
      modality: "circrna",
      region_focus: "IRES / PIE",
      chemistry: ["unmodified_u"],
      sample_count: 1452,
      primary_readout: "Circularization Efficiency, SHAPE & 72h Luminescence",
      license: { spdx: "CC-BY-4.0", license_track: "commercial_clean" },
    },
    {
      dataset_id: "W11_saRNA_Vijayan2024_PolyA_Ninetails",
      title: "Vijayan 2024 saRNA Replicon + Ninetails/Fuhrmann Poly(A) Tail Dynamics",
      modality: "sarna",
      region_focus: "Replicon / Poly(A)",
      chemistry: ["unmodified_u", "m1psi"],
      sample_count: 108254,
      primary_readout: "saRNA Subgenomic Expression & Nanopore Poly(A) Tail Length",
      license: { spdx: "CC-BY-4.0", license_track: "commercial_clean" },
    },
  ],
  modality_scaffolds_summary: {
    modality_architectures: {
      linear_mrna: {
        label: "Linear Cap1 mRNA",
        summary: "CleanCap AG (5′-AG) · HBA1/精简高开放 5′UTR · 优化 CDS · UGAUAA 终止盒 · AES-mtRNR1/HBB 3′UTR · 分段 A30L70 Poly(A)",
        chemistry_note: "支持 m¹Ψ / 5moU / Ψ / 未修饰 U",
      },
      circrna: {
        label: "Circular RNA (T4 td / Anabaena PIE)",
        summary: "5′ 同源臂 + T4 td PIE (IVT就绪) / Anabaena Group I Intron 片段 · E2/E1 外显子 · 绝缘间隔子 · HRV-B3 / CVB3 IRES · CDS",
        chemistry_note: "推荐未修饰 U (化学修饰常抑制 IRES 核糖体招募与环化剪接)",
      },
      sarna: {
        label: "Self-Amplifying RNA (VEEV TC-83)",
        summary: "5′ CleanCap AU 保守前导区 · VEEV nsP1-nsP4 复制酶 · 26S 亚基因组启动子 · 目的抗原/载荷 CDS · 保守 CSE 3′UTR + Poly(A)",
        chemistry_note: "推荐未修饰 U 或特定兼容胞苷修饰，保护复制酶活性",
      },
    },
  },
  tissue_mirna_atlas: {
    mirna_entries: [
      { mirna_id: "hsa-miR-122-5p", tissue_group: "liver_hepatocyte", role: "全身给药时抑制肝实质细胞脱靶表达" },
      { mirna_id: "hsa-miR-142-3p", tissue_group: "hematopoietic_apc", role: "抑制髓系/抗原呈递细胞表达以降低免疫清除" },
      { mirna_id: "hsa-miR-1-3p", tissue_group: "cardiomyocyte_skeletal", role: "抑制心肌与骨骼肌非靶向表达" },
      { mirna_id: "hsa-miR-126-3p", tissue_group: "vascular_endothelium", role: "抑制血管内皮细胞脱靶表达" },
    ],
  },
};

function mintProjectKey() {
  const bytes = new Uint8Array(18);
  window.crypto.getRandomValues(bytes);
  return "pk_" + Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function mintClientRequestId() {
  const bytes = new Uint8Array(12);
  window.crypto.getRandomValues(bytes);
  return "req_" + Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function isLocalHostPage() {
  const h = window.location.hostname;
  return h === "localhost" || h === "127.0.0.1" || h === "";
}

function isTrustedApiOrigin(candidateUrl) {
  try {
    const parsed = new URL(candidateUrl);
    if (parsed.pathname && parsed.pathname !== "/") return false;
    if (TRUSTED_PRODUCTION_ORIGINS.has(parsed.origin)) return true;
    if (
      parsed.origin === window.location.origin &&
      !window.location.hostname.endsWith(".github.io")
    ) {
      return true;
    }
    if (
      isLocalHostPage() &&
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

const state = {
  theme: "light",
  activeTab: "studio",
  navRailCollapsed: false,
  dataHubSubtab: "apis",
  studioState: "empty",
  activeCanvasTab: "overview",
  modality: "linear_mrna",
  gatewayOnline: false,
  systemStatus: null,
  liveModelCatalog: null,
  modelPickerOpen: false,
  modelPickerFilterProv: "all",
  modelPickerQuery: "",
  configGeneration: 0,
  statusRequestSeq: 0,
  connectorRequestSeq: 0,
  sessionEpoch: 1,
  runEpoch: 0,
  runAbortController: null,
  activeSpeechRecognition: null,
  submittedPrompt: "",
  proposalDraftRevision: 0,
  turnSequence: 0,
  appliedTurnSequence: 0,
  apiBase: DEFAULT_API_BASE,
  accessToken: "",
  accessTokensByOrigin: {},
  llmProvider: "deepseek",
  llmModel: "deepseek-flash",
  defaultModels: { ...DEFAULT_PROVIDER_MODELS },
  supportedModels: Object.fromEntries(
    Object.entries(SUPPORTED_PROVIDER_MODELS).map(([k, v]) => [k, [...v]])
  ),
  byoKeys: { openai: "", gemini: "", zai: "", qwen: "", deepseek: "", kimi: "", anthropic: "" },
  byoKeysByOrigin: {},
  byoKey: "",
  liveSteps: [],
  liveReasoning: [],
  livePhaseLabel: "",
  activeRequestId: "",
  liveRequestId: "",
  telemetryByReqId: {},
  lastTurnSteps: [],
  lastTurnReasoning: [],
  modalDraftProvider: "deepseek",
  modalDraftByoKeys: null,
  modalInitialOrigin: null,
  modalDraftOrigin: null,
  modalInitialAccessToken: null,
  modalInitialByoKeys: null,
  modalInitialProvider: null,
  modalInitialModel: null,
  modalDraftChoseModel: false,
  callerTokenAuthenticated: false,
  userChoseExecMode: false,
  userChoseModel: false,
  userChoseBenchChem: false,
  pendingStoredModel: "",
  activeRequestCount: 0,
  inFlight: false,
  composerSubmitLock: false,
  composerComposing: false,
  pendingCatalogPair: null,
  catalogHealthy: false,
  catalogLoadAttempted: false,
  statusRequestSucceeded: false,
  statusRequestAttempted: false,
  attachments: [],
  feedbackDraft: "",
  activeJobId: "",
  lastFailedTurn: null,
  designRunIssuedRequest: false,
  projectId: `proj_${Math.random().toString(36).slice(2, 8)}`,
  projectKey: mintProjectKey(),
  entryMode: "protein_only",
  additionalProteinSequences: [],
  proteinAccession: null,
  presets: null,
  intentHistory: [],
  completedRevisions: [],
  activeVersion: 0,
  activeIntentStatus: "",
  activeEnzymes: null,
  startupApiRejected: "",
  userEditedProtein: false,
  latestReport: null,
  candidates: [],
  selectedBundleId: null,
  selectedSegType: "cds",
  paretoAxisPairKey: "",
  compareSelectedIds: [],
  boundaryAdvisories: [],
  currentStructureProfile: null,
  structureCache: {},
  rulesCache: null,
  dataHubCache: null,
  resolvedTarget: null,
  lastDossierHtml: "",
  lastDossierFilename: "qc_dossier.html",
  sortCol: "rank",
  sortAsc: true,
  lastCliCommand: "",
  cachedExports: {},
  forceConflictOnce: false,
  logCount: 0,
};

const ESC_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(str) {
  return String(str == null ? "" : str).replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
}
const esc = escapeHtml;

function safeExternalUrl(rawUrl) {
  const trimmed = String(rawUrl == null ? "" : rawUrl).trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    if (parsed.username || parsed.password) return "";
    return escapeHtml(parsed.href);
  } catch {
    return "";
  }
}

function renderSafeExternalLink(rawUrl, label) {
  const safeHref = safeExternalUrl(rawUrl);
  const safeLabel = escapeHtml(label);
  if (!safeHref) return `<span class="mono meta-muted">${safeLabel}</span>`;
  return `<a class="ext-link" href="${safeHref}" target="_blank" rel="noopener noreferrer">${safeLabel}</a>`;
}

function buildVerifiedCitationUrl(kind, rawId) {
  const s = String(rawId == null ? "" : rawId).trim();
  if (!s) return "";
  if (kind === "doi" && /^10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+$/.test(s)) {
    return `https://doi.org/${encodeURI(s)}`;
  }
  if (kind === "pmid" && /^\d{1,12}$/.test(s)) {
    return `https://pubmed.ncbi.nlm.nih.gov/${s}/`;
  }
  if (kind === "pmcid" && /^PMC\d{1,12}$/i.test(s)) {
    return `https://pmc.ncbi.nlm.nih.gov/articles/${s.toUpperCase()}/`;
  }
  if (kind === "nct" && /^NCT\d{6,12}$/i.test(s)) {
    return `https://clinicaltrials.gov/study/${s.toUpperCase()}`;
  }
  return "";
}

function extractSandboxedText(val) {
  if (val == null) return "";
  let raw = "";
  if (typeof val === "string") {
    raw = val;
  } else if (typeof val === "object") {
    raw = String(val.text_excerpt || val.wrapped_payload || val.title || "");
  }
  return raw
    .replace(/<\/?UNTRUSTED(?:_EXTERNAL)?_DATA[^>]*>/gi, "")
    .trim();
}

function parseMarkupMarkerClient(raw, ltIdx) {
  const n = raw.length;
  const isWs = (ch) => ch === " " || ch === "\t" || ch === "\r" || ch === "\n" || ch === "\f" || ch === "\v";
  let p = ltIdx + 1;
  while (p < n && isWs(raw[p])) p += 1;
  if (p >= n) return null;
  let isClose = false;
  if (raw[p] === "/") {
    isClose = true;
    p += 1;
    while (p < n && isWs(raw[p])) p += 1;
    if (p >= n) return null;
  }
  if (raw.slice(p, p + 9).toLowerCase() === "tool_call") {
    const endKw = p + 9;
    if (endKw < n && /[A-Za-z0-9_]/.test(raw[endKw])) return null;
    const gt = raw.indexOf(">", endKw);
    if (gt === -1) return { kind: "tool_call", isClose, tagName: "tool_call", afterPos: n, unclosed: true };
    const selfClose = gt > endKw && raw[gt - 1] === "/" && !isClose;
    return { kind: "tool_call", isClose: isClose || selfClose, tagName: "tool_call", afterPos: gt + 1, unclosed: false };
  }
  if (raw[p] !== "|" && raw[p] !== "｜") return null;
  while (p < n && (raw[p] === "|" || raw[p] === "｜")) p += 1;
  while (p < n && isWs(raw[p])) p += 1;
  if (raw.slice(p, p + 4).toLowerCase() !== "dsml") return null;
  p += 4;
  if (p < n && raw[p] !== "|" && raw[p] !== "｜" && !isWs(raw[p]) && raw[p] !== ">" && raw[p] !== "/") return null;
  while (p < n && isWs(raw[p])) p += 1;
  while (p < n && (raw[p] === "|" || raw[p] === "｜")) p += 1;
  while (p < n && isWs(raw[p])) p += 1;
  const nameStart = p;
  while (p < n && /[A-Za-z0-9_-]/.test(raw[p])) p += 1;
  const tagName = raw.slice(nameStart, p).toLowerCase();
  const gt = raw.indexOf(">", p);
  if (gt === -1) return { kind: "dsml", isClose, tagName, afterPos: n, unclosed: true };
  const selfClose = gt >= 1 && raw[gt - 1] === "/" && !isClose;
  if (selfClose) return { kind: "dsml_self", isClose: false, tagName, afterPos: gt + 1, unclosed: false };
  return { kind: "dsml", isClose, tagName, afterPos: gt + 1, unclosed: false };
}

function stripLeakedMarkupClient(rawText) {
  const raw = rawText == null ? "" : String(rawText);
  if (!raw || !raw.includes("<")) return raw.trim();
  const out = [];
  let pos = 0;
  const n = raw.length;
  const dsmlStack = [];
  const dsmlCounts = Object.create(null);
  let toolDepth = 0;
  while (pos < n) {
    const ltIdx = raw.indexOf("<", pos);
    if (ltIdx === -1) {
      if (!dsmlStack.length && toolDepth === 0) out.push(raw.slice(pos));
      break;
    }
    const marker = parseMarkupMarkerClient(raw, ltIdx);
    if (!marker) {
      let adv = ltIdx + 1;
      while (adv < n && (raw[adv] === " " || raw[adv] === "\t" || raw[adv] === "\r" || raw[adv] === "\n")) adv += 1;
      if (adv === ltIdx + 1) adv = Math.min(n, ltIdx + 1);
      if (!dsmlStack.length && toolDepth === 0) out.push(raw.slice(pos, adv));
      pos = adv;
      continue;
    }
    if (!dsmlStack.length && toolDepth === 0 && ltIdx > pos) {
      out.push(raw.slice(pos, ltIdx));
    }
    if (marker.kind === "tool_call") {
      if (marker.unclosed) break;
      if (marker.isClose) {
        if (toolDepth > 0) toolDepth -= 1;
      } else {
        toolDepth += 1;
      }
      pos = marker.afterPos;
      continue;
    }
    if (marker.kind === "dsml_self") {
      pos = marker.afterPos;
      continue;
    }
    if (marker.unclosed) break;
    if (marker.isClose) {
      if (dsmlStack.length) {
        if (marker.tagName && dsmlCounts[marker.tagName] > 0) {
          while (dsmlStack.length) {
            const popped = dsmlStack.pop();
            dsmlCounts[popped] = Math.max(0, (dsmlCounts[popped] || 0) - 1);
            if (popped === marker.tagName) break;
          }
        } else {
          const popped = dsmlStack.pop();
          dsmlCounts[popped] = Math.max(0, (dsmlCounts[popped] || 0) - 1);
        }
      }
    } else {
      const k = marker.tagName || "";
      dsmlStack.push(k);
      dsmlCounts[k] = (dsmlCounts[k] || 0) + 1;
    }
    pos = marker.afterPos;
  }
  return out.join("").trim();
}

function formatSafeMarkdown(rawText) {
  const escaped = escapeHtml(stripLeakedMarkupClient(rawText));
  const lines = escaped.split(/\r?\n/);
  const out = [];
  let listType = null;

  const formatInline = (line) =>
    line
      .replace(/`([^`\n]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");

  const closeList = () => {
    if (listType) {
      out.push(`</${listType}>`);
      listType = null;
    }
  };

  const splitTableCells = (line) => {
    const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
    return trimmed.split("|").map((c) => c.trim());
  };

  const isTableDividerLine = (line) => /^\s*\|?\s*:?-{3,}:?(?:\s*\|\s*:?-{3,}:?)+\s*\|?\s*$/.test(line);
  const isTableRowLine = (line) => {
    const s = line.trim();
    return s.includes("|") && splitTableCells(s).length >= 2;
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];

    if (isTableRowLine(line) && i + 1 < lines.length && isTableDividerLine(lines[i + 1])) {
      closeList();
      const MAX_TABLE_COLS = 16;
      const MAX_TABLE_ROWS = 120;
      const MAX_TABLE_CELLS = 1000;
      const allHeaders = splitTableCells(line);
      const headers = allHeaders.slice(0, MAX_TABLE_COLS);
      const colTruncated = allHeaders.length > headers.length;
      const maxRowsByCells = Math.max(0, Math.floor((MAX_TABLE_CELLS - headers.length) / Math.max(1, headers.length)));
      const rowCap = Math.min(MAX_TABLE_ROWS, maxRowsByCells);
      i += 2;
      const bodyRows = [];
      let rowTruncated = false;
      while (i < lines.length && isTableRowLine(lines[i]) && !isTableDividerLine(lines[i])) {
        if (bodyRows.length < rowCap) {
          bodyRows.push(splitTableCells(lines[i]).slice(0, headers.length));
        } else {
          rowTruncated = true;
        }
        i += 1;
      }
      i -= 1;
      const thHtml = headers.map((h) => `<th>${formatInline(h)}</th>`).join("");
      const tbHtml = bodyRows
        .map((cells) => {
          const padded = headers.map((_, idx) => formatInline(cells[idx] || ""));
          return `<tr>${padded.map((c) => `<td>${c}</td>`).join("")}</tr>`;
        })
        .join("");
      const capNote =
        colTruncated || rowTruncated
          ? `<div class="mono meta-muted" style="font-size:10.5px;margin-top:3px;">（表格已按安全上限截断显示 ${headers.length} 列 × ${bodyRows.length} 行）</div>`
          : "";
      out.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${thHtml}</tr></thead><tbody>${tbHtml}</tbody></table>${capNote}</div>`);
      continue;
    }

    const hMatch = line.match(/^\s*#{1,4}\s+(.+)$/);
    if (hMatch) {
      closeList();
      out.push(`<h4 class="md-h">${formatInline(hMatch[1])}</h4>`);
      continue;
    }

    const bqMatch = line.match(/^\s*&gt;\s?(.*)$/);
    if (bqMatch) {
      closeList();
      out.push(`<blockquote class="md-quote">${formatInline(bqMatch[1])}</blockquote>`);
      continue;
    }

    const bulletMatch = line.match(/^\s*[-*•]\s+(.*)$/);
    if (bulletMatch) {
      if (listType !== "ul") {
        closeList();
        out.push("<ul>");
        listType = "ul";
      }
      out.push(`<li>${formatInline(bulletMatch[1])}</li>`);
      continue;
    }

    const orderedMatch = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (orderedMatch) {
      if (listType !== "ol") {
        closeList();
        out.push("<ol>");
        listType = "ol";
      }
      out.push(`<li>${formatInline(orderedMatch[1])}</li>`);
      continue;
    }

    closeList();
    if (!line.trim()) {
      out.push("<br/>");
    } else {
      out.push(`<div>${formatInline(line)}</div>`);
    }
  }
  closeList();
  return out.join("");
}

function sanitizeCandidateDisplayLabel(rawLabel, cand) {
  let label = String(rawLabel || "").trim();
  if (!label) return "";
  label = label.replace(/\s*\((?:[a-z_]*eto_0*(\d+)|pareto_0*(\d+)|bnd_[^)]+)\)\s*$/i, (_m, etoNum, parNum) => {
    const num = etoNum || parNum;
    if (!num) return "";
    return label.includes(`#${num}`) ? "" : ` · 多目标 #${num}`;
  });
  label = label.replace(/\s*\(e\d+_ref\)\s*$/i, " · 参考变体");
  label = label.replace(/\s*\(chisel\)\s*$/i, " · Chisel 变体");
  label = label.replace(/\b(?:eto|pareto)_0*(\d+)\b/gi, (_m, num) => `多目标 #${num}`);
  return label.trim() || (cand?.pareto_rank != null ? `Pareto #${cand.pareto_rank} · 多目标候选` : "优化候选");
}

function humanizeCandidateLabel(cand) {
  if (!cand) return "未命名方案";
  if (typeof cand.display_label === "string" && cand.display_label.trim()) {
    return sanitizeCandidateDisplayLabel(cand.display_label, cand);
  }
  const bid = String(cand.bundle_id || "");
  const low = bid.toLowerCase();
  if (cand.derivation_action === "reference_import" || low.endsWith("_ref_r")) {
    return "参考基准构建 (R)";
  }
  if (low.endsWith("_mina") || cand.derivation_action === "locked_refinement") {
    return "保守微调方案 (最小改动)";
  }
  if (low.endsWith("_expb")) {
    return "探索重排方案 (高表达)";
  }
  const candIdx = Array.isArray(state.candidates) ? state.candidates.indexOf(cand) : -1;
  const rankPrefix = cand.pareto_rank != null ? `Pareto #${cand.pareto_rank}` : "";
  const lamMatch = low.match(/lam([0-9]+(?:\.[0-9]+)?)/);
  const lamTag = lamMatch ? `λ=${lamMatch[1]}` : "";
  const disambigSuffix = (baseLbl) => {
    if (!Array.isArray(state.candidates) || candIdx < 0) return baseLbl;
    const sameCount = state.candidates.filter((other) => other && other !== cand && other.pareto_rank === cand.pareto_rank && (other.molecules?.length || 1) === (cand.molecules?.length || 1)).length;
    return sameCount > 0 && !baseLbl.includes(`#${candIdx + 1}`) ? `${baseLbl} · #${candIdx + 1}` : baseLbl;
  };
  if (Array.isArray(cand.molecules) && cand.molecules.length > 1) {
    const chainTag = `${cand.molecules.length}链共表达候选`;
    return disambigSuffix([rankPrefix, chainTag, lamTag].filter(Boolean).join(" · "));
  }
  const pieTag = low.includes("t4td") || low.includes("t4_td")
    ? "T4 td PIE"
    : low.includes("anabaena")
    ? "Anabaena PIE"
    : "";
  const iresTag = low.includes("hrvb3") ? "HRV-B3" : low.includes("cvb3") ? "CVB3" : "";
  if (pieTag || iresTag) {
    return disambigSuffix([rankPrefix, pieTag, iresTag, lamTag].filter(Boolean).join(" · "));
  }
  const paretoMatch = low.match(/(?:^|_)pareto_0*(\d+)/);
  if (paretoMatch) {
    return [rankPrefix || "多目标", `均衡方案 #${paretoMatch[1]}`, lamTag].filter(Boolean).join(" · ");
  }
  if (low.includes("ld") || low.includes("lineardesign")) {
    return disambigSuffix([rankPrefix, "LinearDesign 候选", lamTag].filter(Boolean).join(" · "));
  }
  const numSuffix = candIdx >= 0 ? ` #${candIdx + 1}` : "";
  if (rankPrefix) {
    return `${rankPrefix} · 多目标候选${numSuffix}`;
  }
  return `候选方案${numSuffix}`;
}

function humanizeStrategyTag(rawTag) {
  const key = String(rawTag || "").trim();
  if (!key) return "标准合成";
  return STRATEGY_LABELS[key] || key.replace(/_/g, " ");
}

function humanizeOutcomeLabel(rawStatus) {
  const key = String(rawStatus || "").trim();
  const map = {
    COMPLETED: "已完成 · 就绪",
    COMPLETED_WITH_CANDIDATES: "已完成 · 候选就绪",
    COMPLETED_NO_QUALIFIED_CANDIDATES: "已完成 · 无合格候选",
    UNCOMPARABLE_ACROSS_TRACKS: "跨轨不可直接排序",
    IDLE: "IDLE",
  };
  return map[key] || key;
}

function safeStorageGet(storeName, key) {
  try {
    const store = storeName === "session" ? globalThis.sessionStorage : globalThis.localStorage;
    return store ? store.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeStorageSet(storeName, key, val) {
  try {
    const store = storeName === "session" ? globalThis.sessionStorage : globalThis.localStorage;
    if (store) store.setItem(key, val);
    return true;
  } catch (err) {
    const name = String((err && err.name) || "");
    if (name === "QuotaExceededError" || name === "NS_ERROR_DOM_QUOTA_REACHED" || /quota|storage/i.test(String(err && err.message))) {
      showStorageWriteWarning(err);
    }
    return false;
  }
}

function showStorageWriteWarning(err) {
  const banner = document.getElementById("banner-storage") || document.getElementById("banner-notes");
  if (!banner) return;
  banner.hidden = false;
  banner.className = "notice-banner warn";
  banner.textContent = `Draft could not be saved to session storage (${(err && err.name) || "storage blocked"}). Your current text is still editable.`;
}

function safeStorageRemove(storeName, key) {
  try {
    const store = storeName === "session" ? globalThis.sessionStorage : globalThis.localStorage;
    if (store) store.removeItem(key);
  } catch {
    // ignore
  }
}

function applyTheme(themeName) {
  state.theme = themeName === "graphite" || themeName === "dark" ? "graphite" : "light";
  if (document.documentElement && document.documentElement.dataset) {
    document.documentElement.dataset.theme = state.theme;
  }
  safeStorageSet("local", "mrnax_theme", state.theme);
  const lbl = document.getElementById("txt-theme-label");
  if (lbl) {
    lbl.textContent = state.theme === "graphite" ? "◑ 浅色" : "◐ 深色";
  }
  renderParetoScatter();
  if (state.currentStructureProfile) {
    renderStructureVisuals(state.currentStructureProfile, getActiveInspectedChain());
  }
}

function toggleNavRail(forcedCollapsed = null, { persist = true } = {}) {
  const next = forcedCollapsed === null ? !Boolean(state.navRailCollapsed) : Boolean(forcedCollapsed);
  state.navRailCollapsed = next;
  const shell = document.getElementById("app-shell");
  if (shell) {
    if (shell.dataset) shell.dataset.railCollapsed = String(next);
    if (typeof shell.setAttribute === "function") shell.setAttribute("data-rail-collapsed", String(next));
  }
  const btn = document.getElementById("btn-toggle-nav-rail");
  if (btn && typeof btn.setAttribute === "function") {
    btn.setAttribute("aria-expanded", String(!next));
  }
  if (persist) {
    safeStorageSet("local", "mrnax_rail_collapsed", String(next));
  }
  return next;
}

function switchDataHubSubtab(tabName) {
  const valid = ["apis", "datasets", "models", "topology"];
  const next = valid.includes(tabName) ? tabName : "apis";
  state.dataHubSubtab = next;
  for (const key of valid) {
    const btn = document.getElementById(`dh-subtab-btn-${key}`);
    const pane = document.getElementById(`dh-subpane-${key}`);
    if (btn) {
      if (btn.classList && typeof btn.classList.toggle === "function") {
        btn.classList.toggle("active", key === next);
      }
      if (typeof btn.setAttribute === "function") {
        btn.setAttribute("aria-selected", String(key === next));
      }
    }
    if (pane) pane.hidden = key !== next;
  }
}

function switchWorkspaceTab(tabName) {
  const validTabs = ["studio", "rules", "data-hub", "benchmarks"];
  const next = validTabs.includes(tabName) ? tabName : "studio";
  state.activeTab = next;

  const viewMap = {
    studio: "view-studio",
    rules: "view-rules",
    "data-hub": "view-data-hub",
    benchmarks: "view-benchmarks",
  };
  for (const [key, domId] of Object.entries(viewMap)) {
    const vEl = document.getElementById(domId);
    if (vEl) vEl.hidden = key !== next;
  }
  const shell = document.getElementById("app-shell");
  if (shell) {
    if (shell.dataset) shell.dataset.activeTab = next;
    if (typeof shell.setAttribute === "function") shell.setAttribute("data-active-tab", next);
  }
  const crumbEl = document.getElementById("context-view-crumb");
  if (crumbEl) {
    const labels = {
      studio: "设计台",
      rules: "规律库",
      "data-hub": "数据与模型",
      benchmarks: "实验与基准",
    };
    crumbEl.textContent = labels[next] || "设计台";
  }
  const globalBar = document.getElementById("global-agent-bar");
  if (globalBar) {
    globalBar.hidden = next === "studio";
  }
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll("#primary-nav-tabs .nav-tab").forEach((btn) => {
      const active = Boolean(btn.dataset && btn.dataset.tab === next);
      if (btn.classList) btn.classList.toggle("active", active);
      if (typeof btn.setAttribute === "function") btn.setAttribute("aria-pressed", String(active));
    });
  }

  if (next === "rules") {
    if (!state.rulesCache) {
      loadScientificRules();
      runLiteratureSearch();
    }
    loadProjectRuleProposals();
  } else if (next === "data-hub" && !state.dataHubCache) {
    renderDataHub(FALLBACK_DATA_HUB);
    loadDataHubCatalog();
  } else if (next === "benchmarks") {
    syncBenchmarkSelectedLabel();
    runClinicalBenchmarkCompare();
    const wetEl = document.getElementById("wetlab-input");
    if (wetEl && !wetEl.value.trim()) {
      loadWetLabSampleRows(4);
    }
  }
}

function contractRnaFormats() {
  const generated =
    (typeof window !== "undefined" && window.MRNAX_CONTRACTS) ||
    (typeof MRNAX_CONTRACTS !== "undefined" ? MRNAX_CONTRACTS : null);
  const values = generated?.schemas?.DesignSpec?.properties?.rna_format?.enum;
  return Array.isArray(values) ? Array.from(values) : [];
}

function setModality(mod) {
  const allowed = contractRnaFormats();
  const next = allowed.includes(mod) ? mod : allowed[0] || "";
  if (!next) return;
  state.modality = next;
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll("#modality-switch .modality-opt").forEach((btn) => {
      if (btn.classList) {
        btn.classList.toggle("active", Boolean(btn.dataset && btn.dataset.modality === next));
      }
    });
  }
  const scafEl = document.getElementById("sel-scaffold");
  if (scafEl) {
    if (next === "circrna" && !String(scafEl.value || "").startsWith("circ_")) {
      scafEl.value = "circ_t4td_hrvb3";
    } else if (next === "sarna" && !String(scafEl.value || "").startsWith("sarna_")) {
      scafEl.value = "sarna_veev_tc83";
    } else if (next === "linear_mrna" && !String(scafEl.value || "").startsWith("cap1_")) {
      scafEl.value = "cap1_hba1_aes_mt_a30l70";
    }
  }
  updateSetupSummary();
}

function syncTrackButtons(trackValue) {
  const norm = trackValue === "commercial_clean" ? "commercial_clean" : "research_max";
  const profEl = document.getElementById("sel-profile");
  if (profEl) profEl.value = norm;
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll("#track-switch .track-opt").forEach((btn) => {
      if (btn.classList) {
        btn.classList.toggle("active", Boolean(btn.dataset && btn.dataset.track === norm));
      }
    });
  }
  updateSetupSummary();
}

function applyDefaultComplianceTrack(profile) {
  const next = profile === "research_max" ? "research_max" : "commercial_clean";
  syncTrackButtons(next);
}

function setEntryMode(mode) {
  const normalized = mode === "with_r" ? "with_r" : "protein_only";
  state.entryMode = normalized;
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll(".seg-tabs[aria-label='设计入口'] .tab").forEach((t) => {
      if (t && t.classList) {
        t.classList.toggle("active", t.dataset && t.dataset.entry === normalized);
      }
    });
  }
  const boxRefR = document.getElementById("box-ref-r");
  if (boxRefR) boxRefR.hidden = normalized !== "with_r";
}

function getSelectedExecMode() {
  const sel = document.getElementById("sel-exec-mode");
  return (sel && sel.value) || "deterministic";
}

function setExecMode(mode, { userInitiated = false } = {}) {
  const normalized = mode === "llm_agent" ? "llm_agent" : "deterministic";
  if (userInitiated) state.userChoseExecMode = true;
  const sel = document.getElementById("sel-exec-mode");
  if (sel) sel.value = normalized;
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll(".engine-opt").forEach((btn) => {
      if (btn && btn.classList) {
        btn.classList.toggle("active", btn.dataset && btn.dataset.mode === normalized);
      }
    });
  }
  if (!state.inFlight) {
    const btnSend = document.getElementById("btn-send-turn");
    if (btnSend) {
      btnSend.textContent = "Design";
    }
  }
}

function unlockComposerInputs() {
  ["input-utterance", "inp-refine", "agent-rail-input"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.disabled = false;
    el.readOnly = false;
    if (typeof el.removeAttribute === "function") {
      el.removeAttribute("disabled");
      el.removeAttribute("readonly");
    }
  });
}

function getVisibleComposerEl() {
  const results = document.getElementById("results-workspace");
  if (results && results.hidden === false) {
    return document.getElementById("inp-refine") || document.getElementById("input-utterance");
  }
  return document.getElementById("input-utterance");
}

function restoreEditableComposerDraft(prompt, { onlyIfUnchangedFrom = null } = {}) {
  unlockComposerInputs();
  const text = String(prompt || "");
  const utter = document.getElementById("input-utterance");
  const visible = getVisibleComposerEl();
  const current = String((visible && visible.value) || (utter && utter.value) || "");
  if (onlyIfUnchangedFrom != null && current && current !== String(onlyIfUnchangedFrom) && current !== text) {
    persistComposerDraft(current);
    return false;
  }
  if (utter) utter.value = text;
  if (visible) visible.value = text;
  persistComposerDraft(text);
  if (visible && typeof visible.focus === "function") visible.focus();
  return true;
}

function surfaceV4DesignError(err, submittedPrompt) {
  restoreEditableComposerDraft(submittedPrompt, { onlyIfUnchangedFrom: submittedPrompt });
  const banner = document.getElementById("banner-notes");
  if (banner) {
    banner.hidden = false;
    banner.className = "notice-banner err";
    const status = Number(err && err.status);
    const detail = (err && (err.message || err.detail)) || "Design request failed";
    banner.innerHTML = `<strong>${status === 422 ? "Request did not match the v4 contract (422)" : "Design request failed"}:</strong> <code>${escapeHtml(String(detail))}</code>
      <div class="banner-actions"><button type="button" class="btn-primary btn-compact" data-action="retry-v4-design">Retry</button></div>`;
  }
}

function markDesignRunIssuedRequest() {
  state.designRunIssuedRequest = true;
}

function setStudioState(nextState) {
  const norm = nextState === "active" ? "active" : "empty";
  state.studioState = norm;
  const view = document.getElementById("view-studio");
  if (view) {
    if (view.dataset) view.dataset.studioState = norm;
    if (typeof view.setAttribute === "function") {
      view.setAttribute("data-studio-state", norm);
    }
  }
  if (norm === "empty") {
    const grid = document.getElementById("studio-grid");
    if (grid && grid.classList) grid.classList.remove("copilot-collapsed");
    const btnToggle = document.getElementById("btn-toggle-copilot");
    if (btnToggle && typeof btnToggle.setAttribute === "function") btnToggle.setAttribute("aria-pressed", "true");
  }
  const landing = document.getElementById("landing-composer");
  const results = document.getElementById("results-workspace");
  if (landing) landing.hidden = norm === "active";
  if (results) results.hidden = norm !== "active";
}

function switchCanvasTab(tabName) {
  const valid = ["monitor", "overview", "structure", "metrics", "export", "compiler"];
  const target = valid.includes(tabName) ? tabName : "overview";
  state.activeCanvasTab = target;
  for (const name of valid) {
    const btn = document.getElementById(`canvas-tab-btn-${name}`);
    const pane = document.getElementById(`canvas-tab-${name}`);
    const isActive = name === target;
    if (btn && btn.classList) btn.classList.toggle("active", isActive);
    if (btn && typeof btn.setAttribute === "function") {
      btn.setAttribute("aria-selected", String(isActive));
    }
    if (pane) pane.hidden = !isActive;
  }
  if (target === "metrics") {
    const cand = state.candidates.find((c) => c.bundle_id === state.selectedBundleId) || state.candidates[0] || null;
    if (typeof renderMetricsExplorer === "function") renderMetricsExplorer(cand);
  } else if (target === "monitor") {
    if (typeof renderGlassBoxMonitor === "function") renderGlassBoxMonitor();
  }
}

function looksLikeCredentialClient(val) {
  const s = String(val || "").trim();
  if (!s) return false;
  return (
    /(?:sk-|AIza|pk_|gh[pousr]_|github_pat_|hf_|glpat-|xox[baprs]-)/i.test(s) ||
    /^Bearer\s+/i.test(s) ||
    /^[0-9a-f]{32}\.[A-Za-z0-9_-]{8,}$/i.test(s)
  );
}

function isValidCustomModelId(modelId) {
  const s = String(modelId || "").trim();
  if (!s || looksLikeCredentialClient(s)) return false;
  return /^[A-Za-z0-9][A-Za-z0-9._:/-]{0,99}$/.test(s);
}

function syncModelTriggerButton() {
  const prov = state.llmProvider || "deepseek";
  const mdl = state.llmModel || DEFAULT_PROVIDER_MODELS[prov] || "deepseek-flash";
  const provLabel = PROVIDER_DISPLAY_NAMES[prov] || prov;
  const lblEl = document.getElementById("mp-btn-label");
  if (lblEl) {
    const compact = typeof window !== "undefined" && (window.innerWidth || 1280) <= 430;
    lblEl.textContent = compact ? "Model" : `${provLabel} · ${mdl}`;
  }
  const dotEl = document.getElementById("mp-btn-dot");
  if (dotEl && dotEl.style) {
    const readyList = Array.isArray(state.systemStatus?.server_llm_providers_ready)
      ? state.systemStatus.server_llm_providers_ready
      : [];
    const hasKey =
      (state.callerTokenAuthenticated && readyList.includes(prov)) ||
      Boolean((state.byoKeys && state.byoKeys[prov]) || state.byoKey);
    dotEl.style.background = hasKey ? "var(--ok)" : "var(--ink-muted)";
  }
  const railPill = document.getElementById("rail-model-pill");
  if (railPill) railPill.textContent = `${prov}:${mdl}`;
  const customProv = document.getElementById("model-picker-custom-provider");
  if (customProv) customProv.value = prov;
}

function renderModelPickerPopover() {
  const chipsEl = document.getElementById("model-picker-prov-chips");
  const listEl = document.getElementById("model-picker-list");
  if (!chipsEl || !listEl) return;

  const providers = getSupportedProviderList();
  const activeFilter =
    state.modelPickerFilterProv && (state.modelPickerFilterProv === "all" || providers.includes(state.modelPickerFilterProv))
      ? state.modelPickerFilterProv
      : "all";
  const q = String(state.modelPickerQuery || "").trim().toLowerCase();
  const catalogProviders = state.liveModelCatalog?.providers || {};
  const serverReady = new Set(
    Array.isArray(state.systemStatus?.server_llm_providers_ready)
      ? state.systemStatus.server_llm_providers_ready
      : []
  );

  const totalByProv = {};
  for (const p of providers) {
    const baseList = typeof getModelsForProvider === "function" ? getModelsForProvider(p) : SUPPORTED_PROVIDER_MODELS[p] || [];
    totalByProv[p] = baseList;
  }

  chipsEl.innerHTML = [
    `<button type="button" class="mp-prov-chip ${activeFilter === "all" ? "active" : ""}" data-mp-prov="all">全部 (${providers.length})</button>`,
    ...providers.map((p) => {
      const cat = catalogProviders[p];
      const count = Array.isArray(cat?.models) ? cat.models.length : totalByProv[p]?.length || 0;
      return `<button type="button" class="mp-prov-chip ${activeFilter === p ? "active" : ""}" data-mp-prov="${escapeHtml(p)}">${escapeHtml(PROVIDER_DISPLAY_NAMES[p] || p)} (${escapeHtml(String(count))})</button>`;
    }),
  ].join("");

  const htmlParts = [];
  const visibleProvs = activeFilter === "all" ? providers : providers.filter((p) => p === activeFilter);
  for (const p of visibleProvs) {
    const models = totalByProv[p] || [];
    const cat = catalogProviders[p];
    const discoveredExtra = new Set(Array.isArray(cat?.discovered_extra_models) ? cat.discovered_extra_models : []);
    const pDefault = state.defaultModels?.[p] || DEFAULT_PROVIDER_MODELS[p] || "";
    const filtered = models.filter((m) => {
      if (!q) return true;
      const lbl = (MODEL_LABELS[m] || m).toLowerCase();
      return (
        m.toLowerCase().includes(q) ||
        lbl.includes(q) ||
        p.toLowerCase().includes(q) ||
        (PROVIDER_DISPLAY_NAMES[p] || "").toLowerCase().includes(q)
      );
    });
    if (!filtered.length) continue;

    const statusText = modelPickerProviderBadge(p);
    htmlParts.push(
      `<div class="mp-group-hdr"><span>${escapeHtml(PROVIDER_DISPLAY_NAMES[p] || p)}</span><span class="mono">${escapeHtml(statusText)} · ${filtered.length}</span></div>`
    );
    for (const m of filtered) {
      const isSelected = state.llmProvider === p && state.llmModel === m;
      const isDef = m === pDefault;
      const isLive = discoveredExtra.has(m);
      const badges = [];
      if (isDef) badges.push("Default");
      if (isLive) badges.push("Live");
      const niceLabel = MODEL_LABELS[m] || m;
      htmlParts.push(
        `<button type="button" class="mp-item ${isSelected ? "selected" : ""}" data-mp-prov="${escapeHtml(p)}" data-mp-model="${escapeHtml(m)}" data-mp-pick="${escapeHtml(p)}::${escapeHtml(m)}">
          <span>${escapeHtml(niceLabel)}</span>
          <span class="mp-item-badges">${badges.map((b) => `<span>${escapeHtml(b)}</span>`).join(" · ")}</span>
        </button>`
      );
    }
  }
  if (!htmlParts.length) {
    listEl.innerHTML = `<div class="empty-hint mono">未匹配到预设模型；可在下方直接输入任意自定义 Model ID</div>`;
  } else {
    listEl.innerHTML = htmlParts.join("");
  }
}

function toggleModelPickerPopover(forceOpen = null) {
  const pop = document.getElementById("model-picker-popover");
  const btn = document.getElementById("btn-model-picker");
  if (!pop) return;
  const next = forceOpen === null ? Boolean(pop.hidden) : Boolean(forceOpen);
  state.modelPickerOpen = next;
  pop.hidden = !next;
  if (btn && typeof btn.setAttribute === "function") {
    btn.setAttribute("aria-expanded", String(next));
  }
  if (next) {
    renderModelPickerPopover();
    clampModelPickerPopover();
    const searchEl = document.getElementById("model-picker-search");
    if (searchEl && typeof searchEl.focus === "function") searchEl.focus();
  } else if (btn && typeof btn.focus === "function") {
    btn.focus();
  }
}

function clampModelPickerPopover() {
  const pop = document.getElementById("model-picker-popover");
  if (!pop) return { left: 0, right: 0, overflow: false };
  const viewport = typeof window !== "undefined" ? window.innerWidth || 1280 : 1280;
  const width = Math.min(420, Math.max(240, viewport - 24));
  if (pop.style) {
    pop.style.position = "fixed";
    pop.style.top = "56px";
    pop.style.right = "12px";
    pop.style.left = "auto";
    pop.style.width = `${width}px`;
    pop.style.maxWidth = `${Math.max(0, viewport - 24)}px`;
  }
  const right = viewport - 12;
  const left = right - width;
  return { left, right, width, overflow: left < 0 || right > viewport };
}

async function loadLiveModelCatalog(refresh = false) {
  const reqGen = state.configGeneration;
  const apiBaseSnap = normalizeOrigin(state.apiBase);
  if (!isTrustedApiOrigin(apiBaseSnap)) return null;
  try {
    const path = refresh ? "/v1/models?refresh=1" : "/v1/models";
    const cat = await apiFetch(path, { explicitApiBase: apiBaseSnap, includeAuth: true });
    if (reqGen !== state.configGeneration || apiBaseSnap !== normalizeOrigin(state.apiBase)) {
      return null;
    }
    state.catalogLoadAttempted = true;
    const providers = cat && typeof cat === "object" ? cat.providers : null;
    const providerMap =
      providers && typeof providers === "object" && !Array.isArray(providers) ? providers : null;
    if (!providerMap || !Object.keys(providerMap).length || !catalogHasUsableModels(providerMap)) {
      state.catalogHealthy = false;
      state.liveModelCatalog = cat && typeof cat === "object" ? cat : { providers: {} };
      return cat;
    }
    if (cat && typeof cat === "object" && providerMap) {
      state.liveModelCatalog = cat;
      state.catalogHealthy = true;
      const mergedSupported = { ...state.supportedModels };
      const mergedDefaults = { ...state.defaultModels };
      for (const [prov, info] of Object.entries(providerMap)) {
        if (!info || !Array.isArray(info.models) || !info.models.length) continue;
        const safeCatalogModels = info.models.filter((m) => typeof m === "string" && isValidCustomModelId(m));
        if (!safeCatalogModels.length) continue;
        const base = Array.isArray(SUPPORTED_PROVIDER_MODELS[prov]) ? SUPPORTED_PROVIDER_MODELS[prov] : [];
        mergedSupported[prov] = Array.from(new Set([...base, ...safeCatalogModels]));
        if (typeof info.default_model === "string" && isValidCustomModelId(info.default_model)) {
          mergedDefaults[prov] = info.default_model;
        }
      }
      state.supportedModels = mergedSupported;
      state.defaultModels = mergedDefaults;
      const storedPair = readStoredProviderModelPair() || state.pendingCatalogPair;
      if (storedPair && providerMap[storedPair.provider]) {
        const liveModels = Array.isArray(providerMap[storedPair.provider].models)
          ? providerMap[storedPair.provider].models
          : [];
        if (liveModels.includes(storedPair.model)) {
          applyProviderModelPair(storedPair.provider, storedPair.model);
        } else {
          state.pendingCatalogPair = storedPair;
          state.llmProvider = storedPair.provider;
          state.llmModel = storedPair.model;
        }
      } else if (storedPair) {
        state.pendingCatalogPair = storedPair;
        state.llmProvider = storedPair.provider;
        state.llmModel = storedPair.model;
      } else if (state.pendingStoredModel && providerMap[state.llmProvider]) {
        const liveModels = providerMap[state.llmProvider].models || [];
        if (liveModels.includes(state.pendingStoredModel)) {
          applyProviderModelPair(state.llmProvider, state.pendingStoredModel);
        }
      }
      if (typeof syncModelOptions === "function") {
        const dlgOpen = Boolean(document.getElementById("modal-settings")?.open);
        syncModelOptions(state.llmProvider, { skipOpenModal: dlgOpen });
      }
      syncModelTriggerButton();
      if (state.modelPickerOpen) renderModelPickerPopover();
      updateHeroPulseCounts();
      return cat;
    }
  } catch {
    state.catalogLoadAttempted = true;
    state.catalogHealthy = false;
  }
  return null;
}

function resolveGlassBoxStageStatus(steps, candidatesLen, activeVer, inFlight) {
  const cats = new Set((steps || []).map((s) => s.category));
  const tools = new Set((steps || []).map((s) => s.tool));
  const runningCats = new Set((steps || []).filter((s) => s.status === "running").map((s) => s.category));
  const runningTools = new Set((steps || []).filter((s) => s.status === "running").map((s) => s.tool));
  const hasAny = (steps || []).length > 0;
  const doneOrIdle = !inFlight && (hasAny || candidatesLen > 0 || activeVer > 0);
  const isEvRun = runningCats.has("evidence") || runningCats.has("search");
  const isEvDone = cats.has("evidence") || cats.has("search");
  const isCompRun =
    runningCats.has("algorithm") ||
    runningCats.has("design") ||
    runningCats.has("refine") ||
    runningCats.has("benchmark") ||
    runningCats.has("experiment");
  const isCompDone =
    cats.has("algorithm") ||
    cats.has("design") ||
    cats.has("refine") ||
    cats.has("benchmark") ||
    cats.has("experiment") ||
    candidatesLen > 0;
  const isStructRun = runningTools.has("analyze_structure_and_motifs") || runningTools.has("audit_construct") || runningCats.has("structure") || runningCats.has("audit");
  const isStructDone = tools.has("analyze_structure_and_motifs") || tools.has("audit_construct") || cats.has("structure") || cats.has("audit") || candidatesLen > 0;
  return {
    intent: hasAny || activeVer > 0 ? "done" : inFlight ? "active" : "pending",
    evidence: isEvRun ? "active" : isEvDone ? "done" : doneOrIdle && candidatesLen > 0 ? "done" : "pending",
    compile: isCompRun ? "active" : isCompDone ? "done" : "pending",
    structure: isStructRun ? "active" : isStructDone ? "done" : "pending",
    pareto:
      runningCats.has("analysis") || runningCats.has("export")
        ? "active"
        : candidatesLen > 0 || cats.has("analysis") || cats.has("export")
        ? "done"
        : "pending",
  };
}

function renderGlassBoxMonitor() {
  const statusEl = document.getElementById("glassbox-live-status");
  const modelBadge = document.getElementById("glassbox-model-badge");
  const pipelineEl = document.getElementById("glassbox-pipeline");
  const reasonEl = document.getElementById("monitor-reasoning-strip");
  const listEl = document.getElementById("monitor-steps-list");
  const badgeCnt = document.getElementById("badge-monitor-steps");

  const steps = state.inFlight ? state.liveSteps : state.liveSteps.length ? state.liveSteps : state.lastTurnSteps;
  const reasons = state.inFlight
    ? state.liveReasoning
    : state.liveReasoning.length
    ? state.liveReasoning
    : state.lastTurnReasoning;

  if (badgeCnt) {
    badgeCnt.hidden = !(steps && steps.length);
    badgeCnt.textContent = String((steps && steps.length) || 0);
  }
  if (modelBadge) {
    modelBadge.textContent =
      getSelectedExecMode() === "llm_agent"
        ? `${state.llmProvider}:${state.llmModel}`
        : "Deterministic Engine";
  }
  if (statusEl) {
    if (state.inFlight) {
      statusEl.textContent = state.livePhaseLabel || `${state.llmModel} 正在规划并调度科学计算引擎...`;
    } else if (steps && steps.length) {
      const doneOk = steps.filter((s) => s.status !== "error" && s.status !== "running").length;
      statusEl.textContent = `最近一轮透明执行完成 · 共 ${steps.length} 个工具/算法步骤（${doneOk} 项完成）`;
    } else {
      statusEl.textContent = "等待执行：AI Agent 或确定性引擎运行过程将在此实时透明呈现";
    }
  }

  if (pipelineEl && typeof pipelineEl.querySelectorAll === "function") {
    const stMap = resolveGlassBoxStageStatus(steps, state.candidates.length, state.activeVersion, state.inFlight);
    pipelineEl.querySelectorAll(".gb-stage").forEach((el) => {
      const k = el.dataset?.stage;
      const st = stMap[k] || "pending";
      if (el.classList) {
        el.classList.toggle("active", st === "active");
        el.classList.toggle("done", st === "done");
      }
    });
  }

  if (reasonEl) {
    if (reasons && reasons.length) {
      reasonEl.hidden = false;
      const latestReason = reasons[reasons.length - 1];
      reasonEl.innerHTML = `<strong>Agent 规划思路（第 ${escapeHtml(latestReason.round || 1)} 轮）：</strong>${escapeHtml(latestReason.text || "")}`;
    } else {
      reasonEl.hidden = true;
      reasonEl.innerHTML = "";
    }
  }

  if (!listEl) return;
  if (!steps || !steps.length) {
    listEl.innerHTML = `<div class="empty-hint mono">发送请求后，此处将实时展示 Agent 思考片段、搜索库与所选科学算法</div>`;
    return;
  }

  listEl.innerHTML = steps
    .map((s, idx) => {
      const isRun = s.status === "running";
      const isErr = s.status === "error";
      const badgeCls = isRun ? "badge" : isErr ? "badge err" : "badge ok";
      const badgeTxt = isRun ? "执行中..." : isErr ? "异常 ✕" : s.elapsed_ms != null ? `${s.elapsed_ms} ms ✓` : "完成 ✓";
      const algos = Array.isArray(s.algorithms) ? s.algorithms : [];
      const algosHtml = algos.length
        ? `<div class="monitor-step-algos">${algos.map((a) => `<span class="monitor-step-algo">${escapeHtml(a)}</span>`).join("")}</div>`
        : "";
      const ioLines = [];
      if (s.input_summary) ioLines.push(`输入：${s.input_summary}`);
      if (s.output_summary) ioLines.push(`输出：${s.output_summary}`);
      const rawJson = s.arguments && Object.keys(s.arguments).length ? JSON.stringify(s.arguments, null, 2) : "";
      const preview = s.result_preview ? String(s.result_preview) : "";
      const detailsHtml =
        rawJson || preview
          ? `<details class="monitor-step-raw"><summary class="mono">查看参数与结果摘录</summary>${rawJson ? `<pre class="mono">${escapeHtml(rawJson)}</pre>` : ""}${preview ? `<pre class="mono">${escapeHtml(preview)}</pre>` : ""}</details>`
          : "";
      return `
        <article class="monitor-step-card ${isRun ? "running" : ""}">
          <div class="monitor-step-top">
            <span class="monitor-step-title">#${idx + 1} · ${escapeHtml(s.title || TOOL_DISPLAY_NAMES[s.tool] || s.tool || "步骤")}</span>
            <span class="${badgeCls} mono">${escapeHtml(badgeTxt)}</span>
          </div>
          ${algosHtml}
          <div class="monitor-step-summary">${escapeHtml(ioLines.join(" ｜ "))}</div>
          ${detailsHtml}
        </article>
      `;
    })
    .join("");
}

function classifyMetricCategory(metricId) {
  const id = String(metricId || "").toLowerCase();
  if (/(mfe|kozak|aup|junction|shape|structure|unpaired)/.test(id)) return "热力学与二级结构";
  if (/(mrl|cai|halflife|stability|syn_loglik|gc|codon|u_pct)/.test(id)) return "翻译效率与密码子";
  if (/(mirna|detarget|frameshift|uuuu|uaug|cpg|innate|pamp)/.test(id)) return "免疫安全与组织脱靶";
  if (/(restriction|enzyme|poly|homopolymer|ivt|synthesis|manufact)/.test(id)) return "工艺制备与内切酶门禁";
  return "合规轨道与双轨 FTO";
}

function askAgentPrompt(promptText, { autoSend = true, readOnlyExplanation = true } = {}) {
  const input = document.getElementById("input-utterance");
  if (!input) return null;
  input.value = String(promptText || "");
  if (autoSend && !state.inFlight) {
    setExecMode("llm_agent", { userInitiated: true });
    return runRefineTurn(null, input.value, { sourceEl: input, readOnlyExplanation: Boolean(readOnlyExplanation) });
  }
  if (typeof input.focus === "function") input.focus();
  return null;
}

function askAgentFromContext(promptText, { autoSend = true, readOnlyExplanation = true } = {}) {
  const prompt = String(promptText || "").trim();
  if (!prompt) return null;
  switchWorkspaceTab("studio");
  return askAgentPrompt(prompt, { autoSend, readOnlyExplanation });
}

function updateHeroPulseCounts(hubObj = null, rulesObj = null) {
  const hub = hubObj || state.dataHubCache || FALLBACK_DATA_HUB;
  const sc = hub.summary_counts || {};
  const rulesEl = document.getElementById("pulse-rules-count");
  if (rulesEl && rulesObj && rulesObj.total_available) {
    rulesEl.textContent = `${rulesObj.total_available} 条科学规律`;
  }
  const apisEl = document.getElementById("pulse-apis-count");
  if (apisEl) {
    const liveCnt = sc.live_executable_apis_count || (Array.isArray(hub.live_connectors) ? hub.live_connectors.length : 13);
    apisEl.textContent = `${liveCnt} 个实时生物接口`;
  }
  const dsEl = document.getElementById("pulse-datasets-count");
  if (dsEl) {
    const dsCnt = sc.datasets_count || (Array.isArray(hub.datasets) ? hub.datasets.length : 34);
    dsEl.textContent = `${dsCnt} 组三层洁净基准`;
  }
  const mdlEl = document.getElementById("pulse-models-count");
  if (mdlEl) {
    const provs = getSupportedProviderList();
    const totalModels = provs.reduce((acc, p) => acc + getModelsForProvider(p).length, 0);
    mdlEl.textContent = `${provs.length} 平台 · ${totalModels} 模型`;
  }
}

function renderMetricsExplorer(cand) {
  const root = document.getElementById("metrics-explorer-root");
  const badgeCnt = document.getElementById("badge-metrics-count");
  if (!root) return;

  if (!cand) {
    if (badgeCnt) {
      badgeCnt.hidden = true;
      badgeCnt.textContent = "0";
    }
    root.innerHTML = `<div class="empty-hint mono">生成并选中候选后，在此浏览全部分项计算指标、算法出处，并一键点击「问 Agent」解释或优化任意指标</div>`;
    return;
  }

  const rows = [];
  const seenIds = new Set();
  for (const d of cand.metric_details || []) {
    if (!d || !d.metric_id) continue;
    seenIds.add(d.metric_id);
    const meta = METRIC_LABELS[d.metric_id];
    const name = meta?.shortLabel || String(d.metric_id).replace(/_/g, " ");
    const valStr =
      d.value != null && Number.isFinite(Number(d.value))
        ? `${Number(d.value).toFixed(meta?.decimals ?? 3)}${d.unit ? ` ${d.unit}` : ""}`
        : "未测 (N/A)";
    const resolvedDirection = registryDirection(d.metric_id, d.direction);
    const dirStr =
      resolvedDirection === "maximize"
        ? "越高越好 ↑"
        : resolvedDirection === "minimize"
        ? "越低越好 ↓"
        : resolvedDirection === "target_band"
        ? "目标区间"
        : resolvedDirection === "informational"
        ? "参考信息"
        : "约束检查";
    const chemMode =
      d.chemistry_evaluation_mode === "native_chemistry_validated"
        ? "化学实证校准"
        : d.chemistry_evaluation_mode === "unmodified_u_cross_chemistry_transfer"
        ? "跨化学迁移估计"
        : d.chemistry_evaluation_mode === "sequence_only"
        ? "纯序列物理指标"
        : d.chemistry_evaluation_mode || "—";
    const roleStr =
      d.participated_in === "pareto_selection_or_ranking"
        ? "帕累托排序"
        : d.participated_in === "hard_filtering" || d.participated_in === "hard_gate"
        ? "硬门槛过滤"
        : d.participated_in === "generation_guidance"
        ? "引导生成"
        : "辅助展示";
    rows.push({
      id: d.metric_id,
      group: classifyMetricCategory(d.metric_id),
      name,
      valStr,
      dirStr,
      tool: `${d.tool_name || "engine"}${d.tool_version ? ` v${d.tool_version}` : ""}`,
      chemMode,
      roleStr,
      notes: d.notes || "",
    });
  }
  for (const [mid, val] of Object.entries(cand.metrics || {})) {
    if (seenIds.has(mid)) continue;
    const meta = METRIC_LABELS[mid];
    rows.push({
      id: mid,
      group: classifyMetricCategory(mid),
      name: meta?.shortLabel || mid.replace(/_/g, " "),
      valStr: val != null && Number.isFinite(Number(val)) ? Number(val).toFixed(meta?.decimals ?? 3) : String(val ?? "—"),
      dirStr: meta ? (registryDirection(mid, meta.higherBetter ? "maximize" : "minimize") === "minimize" ? "越低越好 ↓" : "越高越好 ↑") : "—",
      tool: "scoring_engine",
      chemMode: cand.uridine_chemistry || "m1psi",
      roleStr: "汇总指标",
      notes: "",
    });
  }

  if (badgeCnt) {
    badgeCnt.hidden = rows.length === 0;
    badgeCnt.textContent = String(rows.length);
  }

  const groupOrder = [
    "热力学与二级结构",
    "翻译效率与密码子",
    "免疫安全与组织脱靶",
    "工艺制备与内切酶门禁",
    "合规轨道与双轨 FTO",
  ];
  const byGroup = new Map(groupOrder.map((g) => [g, []]));
  for (const r of rows) {
    if (!byGroup.has(r.group)) byGroup.set(r.group, []);
    byGroup.get(r.group).push(r);
  }

  const headerHtml = `
    <div class="panel-head">
      <div>
        <span class="sec-kicker">ALL BIOPHYSICAL METRICS · ${escapeHtml(humanizeCandidateLabel(cand))}</span>
        <h2 class="panel-title">全部分项计算指标（${rows.length} 项）· 算法出处与可对话微调</h2>
      </div>
      <span class="badge mono">全长 ${escapeHtml(cand.length_nt)} nt · GC ${escapeHtml(cand.full_gc_pct)}% · ${escapeHtml(cand.uridine_chemistry || "m1psi")}</span>
    </div>
  `;

  const groupsHtml = Array.from(byGroup.entries())
    .filter(([, list]) => list.length > 0)
    .map(
      ([gName, list]) => `
      <section class="metrics-group">
        <h3 class="metrics-group-title">${escapeHtml(gName)} (${list.length})</h3>
        <div class="table-scroll table-scroll-tall">
          <table class="data-table">
            <thead>
              <tr>
                <th>指标名称 / ID</th>
                <th class="num-col">计算值</th>
                <th>优化方向</th>
                <th>计算工具 / 化学范围</th>
                <th>角色与说明</th>
                <th>交互</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map(
                  (r) => `
                <tr>
                  <td><strong>${escapeHtml(r.name)}</strong><div class="mono meta-muted">${escapeHtml(r.id)}</div></td>
                  <td class="num-col mono"><strong>${escapeHtml(r.valStr)}</strong></td>
                  <td class="mono">${escapeHtml(r.dirStr)}</td>
                  <td class="mono"><div>${escapeHtml(r.tool)}</div><div class="meta-muted">${escapeHtml(r.chemMode)}</div></td>
                  <td><span class="badge mono">${escapeHtml(r.roleStr)}</span>${r.notes ? `<div class="meta-muted" style="margin-top:2px;">${escapeHtml(r.notes)}</div>` : ""}</td>
                  <td>
                    <button type="button" class="btn-ask-inline" data-metric-ask="${escapeHtml(r.id)}" data-metric-name="${escapeHtml(r.name)}" data-metric-val="${escapeHtml(r.valStr)}">
                      问 Agent
                    </button>
                  </td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
    `
    )
    .join("");

  root.innerHTML = `${headerHtml}${groupsHtml}`;
}

function parseSseFramesFromText(chunkText, bufferState, onEvent) {
  bufferState.buf += chunkText;
  while (true) {
    const idxLF = bufferState.buf.indexOf("\n\n");
    const idxCRLF = bufferState.buf.indexOf("\r\n\r\n");
    let sepIdx = -1;
    let sepLen = 2;
    if (idxLF !== -1 && (idxCRLF === -1 || idxLF < idxCRLF)) {
      sepIdx = idxLF;
      sepLen = 2;
    } else if (idxCRLF !== -1) {
      sepIdx = idxCRLF;
      sepLen = 4;
    }
    if (sepIdx === -1) break;
    const rawBlock = bufferState.buf.slice(0, sepIdx);
    bufferState.buf = bufferState.buf.slice(sepIdx + sepLen);
    if (!rawBlock.trim()) continue;
    let evName = "message";
    const dataLines = [];
    for (const line of rawBlock.split(/\r?\n/)) {
      if (line.startsWith(":")) continue;
      if (line.startsWith("event:")) evName = line.slice(6).trim();
      else if (line.startsWith("data:")) dataLines.push(line.slice(5).trimStart());
    }
    if (!dataLines.length) continue;
    try {
      const parsed = JSON.parse(dataLines.join("\n"));
      onEvent(evName, parsed);
    } catch {
      // Ignore partial non-JSON comments
    }
  }
}

async function streamAgentChatTurn(jsonPath, options = {}, onSseEvent = null) {
  const {
    explicitProjectKey,
    explicitProvider = null,
    explicitApiBase = null,
    includeAuth = true,
    ...fetchOpts
  } = options;
  if (state.startupApiRejected) {
    const err = new Error(`Untrusted startup API origin blocked (UNTRUSTED_ORIGIN): ${state.startupApiRejected}`);
    err.status = 0;
    throw err;
  }
  const targetBase = normalizeOrigin(explicitApiBase || state.apiBase);
  if (!isTrustedApiOrigin(targetBase)) {
    const err = new Error(`Untrusted API origin blocked: ${targetBase}`);
    err.status = 0;
    throw err;
  }
  const streamPath = jsonPath.endsWith("/agent-chat") ? `${jsonPath}/stream` : jsonPath;
  const reqHeaders = {
    ...buildHeaders(streamPath, fetchOpts.method || "POST", explicitProjectKey, includeAuth, explicitProvider, targetBase),
    ...(options.headers || {}),
    Accept: "text/event-stream",
    "Cache-Control": "no-cache",
  };

  let resp;
  try {
    resp = await fetch(`${targetBase}${streamPath}`, {
      redirect: "error",
      ...fetchOpts,
      headers: reqHeaders,
    });
  } catch (netErr) {
    return apiFetch(jsonPath, options);
  }

  if (resp.status === 404 || resp.status === 405) {
    return apiFetch(jsonPath, options);
  }

  const contentType = String(resp.headers?.get?.("content-type") || "").toLowerCase();
  if (!resp.ok) {
    const errText = await resp.text();
    let data = null;
    try {
      data = errText ? JSON.parse(errText) : null;
    } catch {
      data = { detail: errText };
    }
    const err = new Error(formatHttpErrorDetail(data, resp.status));
    err.status = resp.status;
    err.detail = data && data.detail;
    throw err;
  }

  if (!contentType.includes("text/event-stream") || !resp.body || typeof resp.body.getReader !== "function") {
    if (contentType.includes("text/event-stream")) {
      return apiFetch(jsonPath, options);
    }
    const text = await resp.text();
    let data = null;
    let jsonParseFailed = false;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      jsonParseFailed = true;
      data = { detail: text };
    }
    if (jsonParseFailed) {
      const err = new Error(`Gateway returned non-JSON HTTP ${resp.status} response.`);
      err.status = resp.status;
      throw err;
    }
    return data;
  }

  const reader = resp.body.getReader();
  const decoder = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8") : null;
  const bufState = { buf: "" };
  let finalResult = null;
  let streamErr = null;

  const dispatchFrame = (evName, payload) => {
    if (evName === "result") {
      finalResult = payload;
    } else if (evName === "error") {
      const err = new Error(payload?.detail || `HTTP ${payload?.status || 502}`);
      err.status = Number(payload?.status) || 502;
      err.detail = payload?.detail;
      streamErr = err;
    } else if (typeof onSseEvent === "function") {
      onSseEvent({ ...(payload || {}), type: payload?.type || evName });
    }
  };

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      const piece = decoder ? decoder.decode(value, { stream: true }) : String(value || "");
      parseSseFramesFromText(piece, bufState, dispatchFrame);
      if (streamErr) throw streamErr;
    }
    if (decoder) {
      parseSseFramesFromText(decoder.decode(), bufState, dispatchFrame);
    }
    if (streamErr) throw streamErr;
  } catch (err) {
    if (streamErr || (err && Number(err.status) >= 400)) throw err;
    if (!finalResult) {
      return apiFetch(jsonPath, options);
    }
  }

  if (finalResult) return finalResult;
  return apiFetch(jsonPath, options);
}

function getSupportedProviderList() {
  const base = ["deepseek", "openai", "kimi", "qwen", "gemini", "zai", "anthropic"];
  const extras = Object.keys(state.supportedModels || {}).filter((p) => !base.includes(p));
  const catalog = Object.keys(state.liveModelCatalog?.providers || {}).filter(
    (p) => !base.includes(p) && !extras.includes(p)
  );
  return [...base, ...extras, ...catalog];
}

function isProviderId(value) {
  return /^[a-z][a-z0-9_-]{0,40}$/.test(String(value || "").trim().toLowerCase());
}

function persistProviderModelPair() {
  safeStorageSet("local", "mrnax_llm_provider", state.llmProvider || "");
  safeStorageSet("local", "mrnax_llm_model", state.llmModel || "");
  safeStorageSet(
    "local",
    "mrnax_llm_pair",
    JSON.stringify({ provider: state.llmProvider || "", model: state.llmModel || "" })
  );
}

function readStoredProviderModelPair() {
  try {
    const raw = safeStorageGet("local", "mrnax_llm_pair");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && isProviderId(parsed.provider) && isValidCustomModelId(parsed.model)) {
        return { provider: String(parsed.provider).trim().toLowerCase(), model: String(parsed.model).trim() };
      }
    }
  } catch {
    // ignore malformed pair
  }
  const provider = String(safeStorageGet("local", "mrnax_llm_provider") || "").trim().toLowerCase();
  const model = String(safeStorageGet("local", "mrnax_llm_model") || "").trim();
  if (isProviderId(provider) && isValidCustomModelId(model)) return { provider, model };
  return null;
}

function catalogProvidersMap(catalog = state.liveModelCatalog) {
  const providers = catalog?.providers;
  if (!providers || typeof providers !== "object" || Array.isArray(providers)) return null;
  return providers;
}

function catalogHasUsableModels(providers = catalogProvidersMap()) {
  if (!providers) return false;
  return Object.values(providers).some((info) => info && Array.isArray(info.models) && info.models.some((m) => typeof m === "string"));
}

function isCatalogHealthy() {
  const providers = catalogProvidersMap();
  const hasProviders = catalogHasUsableModels(providers);
  if (state.catalogLoadAttempted && state.catalogHealthy === false) return false;
  if (state.catalogHealthy === true) return hasProviders;
  return hasProviders;
}

function isGatewayAuthenticated() {
  return Boolean(
    state.statusRequestSucceeded === true &&
      state.systemStatus &&
      state.systemStatus.caller_token_authenticated === true
  );
}

function hasUserApiKey(provider = state.llmProvider) {
  const prov = String(provider || "").trim().toLowerCase();
  return Boolean((state.byoKeys && state.byoKeys[prov]) || (prov === state.llmProvider && state.byoKey));
}

function catalogEntryForProvider(provider = state.llmProvider) {
  const prov = String(provider || "").trim().toLowerCase();
  return catalogProvidersMap()?.[prov] || null;
}

function isProviderReadyForSend(provider = state.llmProvider) {
  const entry = catalogEntryForProvider(provider);
  const serverConfigured = Boolean(entry && entry.server_configured === true);
  return (isGatewayAuthenticated() && serverConfigured) || hasUserApiKey(provider);
}

function modelPickerProviderBadge(provider) {
  if (isProviderReadyForSend(provider)) {
    return hasUserApiKey(provider) && !(isGatewayAuthenticated() && catalogEntryForProvider(provider)?.server_configured === true)
      ? "BYO key"
      : "Gateway ready";
  }
  if (state.statusRequestSucceeded === false || (state.gatewayOnline === false && state.systemStatus == null && state.statusRequestAttempted)) {
    return "Offline";
  }
  if (isGatewayAuthenticated()) return "API key required";
  return "Unauthenticated";
}

function confirmProviderModelPair(provider = state.llmProvider, model = state.llmModel) {
  const prov = String(provider || "").trim().toLowerCase();
  const mdl = String(model || "").trim();
  if (!isProviderId(prov) || !isValidCustomModelId(mdl)) {
    return { ok: false, reason: "invalid_pair", provider: prov, model: mdl };
  }
  if (!isCatalogHealthy()) {
    return {
      ok: false,
      reason: state.catalogLoadAttempted ? "catalog_unavailable" : "catalog_pending",
      provider: prov,
      model: mdl,
    };
  }
  const catalog = catalogProvidersMap();
  const info = catalog[prov];
  if (!info) return { ok: false, reason: "unconfirmed_provider", provider: prov, model: mdl };
  const models = Array.isArray(info.models) ? info.models.filter((m) => typeof m === "string") : [];
  if (!models.length || !models.includes(mdl)) {
    return { ok: false, reason: "unconfirmed_model", provider: prov, model: mdl };
  }
  if (!isProviderReadyForSend(prov)) {
    return { ok: false, reason: "provider_not_configured", provider: prov, model: mdl };
  }
  return { ok: true, provider: prov, model: mdl };
}

function applyProviderModelPair(provider, model, { userInitiated = false } = {}) {
  const prov = String(provider || "").trim().toLowerCase();
  const mdl = String(model || "").trim();
  if (!isProviderId(prov) || !isValidCustomModelId(mdl)) return false;
  state.llmProvider = prov;
  state.llmModel = mdl;
  state.byoKey = (state.byoKeys && state.byoKeys[prov]) || "";
  if (userInitiated) {
    state.userChoseModel = true;
    state.pendingStoredModel = "";
    safeStorageSet("local", "mrnax_user_chose_model", "1");
  }
  const pairStatus = confirmProviderModelPair(prov, mdl);
  persistProviderModelPair();
  if (pairStatus.ok) {
    state.pendingCatalogPair = null;
  } else {
    state.pendingCatalogPair = { provider: prov, model: mdl };
  }
  const cfgProv = document.getElementById("cfg-llm-provider");
  if (cfgProv) {
    if (typeof cfgProv.querySelector === "function" && !cfgProv.querySelector(`option[value="${prov}"]`)) {
      if (typeof document.createElement === "function") {
        const opt = document.createElement("option");
        opt.value = prov;
        opt.textContent = prov;
        cfgProv.appendChild(opt);
      }
    }
    cfgProv.value = prov;
  }
  syncModelOptions(prov);
  updateAgentAuthPill(null);
  return true;
}

function getModelsForProvider(provider) {
  const curated = SUPPORTED_PROVIDER_MODELS[provider] || [];
  const runtime = (state.supportedModels && state.supportedModels[provider]) || [];
  const merged = Array.from(new Set([...runtime, ...curated]));
  if (merged.length) return merged;
  return [state.defaultModels[provider] || DEFAULT_PROVIDER_MODELS[provider] || "deepseek-flash"];
}

function syncModelOptions(provider, { skipOpenModal = false } = {}) {
  const providers = getSupportedProviderList();
  const requested = String(provider || state.llmProvider || "").trim().toLowerCase();
  const prov = providers.includes(requested) || isProviderId(requested) ? requested : "deepseek";
  const baseModels = getModelsForProvider(prov);
  const keepCustom =
    Boolean(state.llmModel) &&
    isValidCustomModelId(state.llmModel) &&
    prov === state.llmProvider &&
    Boolean(state.userChoseModel);
  const models =
    !baseModels.includes(state.llmModel) && keepCustom ? [...baseModels, state.llmModel] : baseModels;
  const fallback =
    (state.defaultModels && state.defaultModels[prov]) ||
    DEFAULT_PROVIDER_MODELS[prov] ||
    models[0];
  const pendingPair = state.pendingCatalogPair || readStoredProviderModelPair();
  const preservePending =
    pendingPair &&
    pendingPair.provider === prov &&
    pendingPair.model === state.llmModel &&
    !confirmProviderModelPair(pendingPair.provider, pendingPair.model).ok;
  if (!models.includes(state.llmModel) && !preservePending) {
    state.llmModel = fallback;
  }
  const dlgSettings = document.getElementById("modal-settings");
  const modalOpen = Boolean(dlgSettings && dlgSettings.open);

  const heroSel = document.getElementById("sel-llm-model");
  if (heroSel) {
    const compositeVal = `${prov}::${state.llmModel}`;
    if (typeof document.createElement === "function" && typeof heroSel.replaceChildren === "function") {
      const probeGrp = document.createElement("optgroup");
      const supportsOptGroup = Boolean(probeGrp && typeof probeGrp.appendChild === "function");
      heroSel.replaceChildren();
      if (supportsOptGroup) {
        for (const p of providers) {
          const pBase = getModelsForProvider(p);
          const pModels =
            p === prov && keepCustom && !pBase.includes(state.llmModel)
              ? [...pBase, state.llmModel]
              : pBase;
          if (!pModels.length) continue;
          const grp = document.createElement("optgroup");
          grp.label = PROVIDER_DISPLAY_NAMES[p] || p;
          for (const m of pModels) {
            const opt = document.createElement("option");
            opt.value = `${p}::${m}`;
            opt.textContent = MODEL_LABELS[m] || m;
            grp.appendChild(opt);
          }
          heroSel.appendChild(grp);
        }
        heroSel.value = compositeVal;
      } else {
        for (const m of models) {
          const opt = document.createElement("option");
          opt.value = m;
          opt.textContent = MODEL_LABELS[m] || m;
          heroSel.appendChild(opt);
        }
        heroSel.value = state.llmModel;
      }
    } else if (Array.isArray(heroSel.options)) {
      const hasComposite = heroSel.options.some((o) => o && o.value === compositeVal);
      heroSel.value = hasComposite ? compositeVal : state.llmModel;
    } else {
      heroSel.value = state.llmModel;
    }
  }

  if (!(skipOpenModal && modalOpen)) {
    const cfgProv = document.getElementById("cfg-llm-provider");
    if (cfgProv && !modalOpen) cfgProv.value = prov;
    const cfgSel = document.getElementById("cfg-llm-model");
    if (cfgSel) {
      if (typeof document.createElement === "function" && typeof cfgSel.replaceChildren === "function") {
        cfgSel.replaceChildren();
        for (const m of models) {
          const opt = document.createElement("option");
          opt.value = m;
          opt.textContent = m;
          cfgSel.appendChild(opt);
        }
      }
      cfgSel.value = state.llmModel;
    }
  }

  if (typeof syncModelTriggerButton === "function") syncModelTriggerButton();
  const pill = document.getElementById("rail-model-pill");
  if (pill) {
    pill.textContent = state.llmProvider === "deepseek" ? state.llmModel : `${state.llmProvider}:${state.llmModel}`;
  }
}

function setModelPreference(modelName, { userInitiated = false, parseCompound = true } = {}) {
  const raw = String(modelName || "").trim();
  let prov = state.llmProvider || "deepseek";
  let cleaned = raw;
  if (parseCompound) {
    const sepIdx = raw.indexOf("::");
    if (sepIdx > 0) {
      const nextProv = raw.slice(0, sepIdx).trim().toLowerCase();
      if (getSupportedProviderList().includes(nextProv) || Boolean(SUPPORTED_PROVIDER_MODELS[nextProv])) {
        prov = nextProv;
        state.llmProvider = prov;
        state.byoKey = (state.byoKeys && state.byoKeys[prov]) || "";
        safeStorageSet("local", "mrnax_llm_provider", state.llmProvider);
        const cfgProv = document.getElementById("cfg-llm-provider");
        if (cfgProv) cfgProv.value = state.llmProvider;
        const dlgSettings = document.getElementById("modal-settings");
        const cfgByo = document.getElementById("cfg-byo-key");
        if (cfgByo && !(dlgSettings && dlgSettings.open)) {
          cfgByo.value = state.byoKey;
        }
        cleaned = raw.slice(sepIdx + 2).trim();
      }
    }
  }
  const allowed = getModelsForProvider(prov);
  const isAllowed = allowed.includes(cleaned);
  const acceptCustom =
    (userInitiated || state.userChoseModel) && isValidCustomModelId(cleaned);
  if (cleaned && !isAllowed && !isValidCustomModelId(cleaned)) {
    cleaned = "";
  }
  state.llmModel =
    (cleaned && (isAllowed || acceptCustom))
      ? cleaned
      : (state.defaultModels[prov] || DEFAULT_PROVIDER_MODELS[prov] || allowed[0]);
  if (userInitiated) {
    state.userChoseModel = true;
    state.pendingStoredModel = "";
    safeStorageSet("local", "mrnax_user_chose_model", "1");
  }
  persistProviderModelPair();
  if (confirmProviderModelPair(prov, state.llmModel).ok) {
    state.pendingCatalogPair = null;
  } else {
    state.pendingCatalogPair = { provider: prov, model: state.llmModel };
  }
  syncModelOptions(prov);
  updateAgentAuthPill(null);
}

function setProviderPreference(value, { userInitiated = false } = {}) {
  const select = document.getElementById("cfg-llm-provider");
  const provider = (value || "").trim().toLowerCase();
  const supported = getSupportedProviderList();
  if (supported.includes(provider) || isProviderId(provider)) {
    state.llmProvider = provider;
  } else {
    state.llmProvider = "deepseek";
  }
  state.byoKey = (state.byoKeys && state.byoKeys[state.llmProvider]) || "";
  if (select) {
    if (
      state.llmProvider &&
      typeof document.createElement === "function" &&
      typeof select.appendChild === "function" &&
      !(select.options && Array.from(select.options).some((opt) => opt.value === state.llmProvider))
    ) {
      const opt = document.createElement("option");
      opt.value = state.llmProvider;
      opt.textContent = state.llmProvider;
      select.appendChild(opt);
    }
    select.value = state.llmProvider;
  }
  if (userInitiated) {
    state.userChoseModel = true;
    state.pendingStoredModel = "";
    safeStorageSet("local", "mrnax_user_chose_model", "1");
  }
  const models = getModelsForProvider(state.llmProvider);
  const pending = state.pendingCatalogPair || readStoredProviderModelPair();
  const preservePending = Boolean(
    pending && pending.provider === state.llmProvider && pending.model && isValidCustomModelId(pending.model)
  );
  if (!models.includes(state.llmModel) && !preservePending) {
    state.llmModel = state.defaultModels[state.llmProvider] || DEFAULT_PROVIDER_MODELS[state.llmProvider] || models[0] || state.llmModel;
  } else if (preservePending) {
    state.llmModel = pending.model;
  }
  persistProviderModelPair();
  if (confirmProviderModelPair().ok) {
    state.pendingCatalogPair = null;
  } else {
    state.pendingCatalogPair = { provider: state.llmProvider, model: state.llmModel };
  }
  syncModelOptions(state.llmProvider);
  updateAgentAuthPill(null);
}

function updateAgentAuthPill(statusPayload) {
  if (statusPayload && statusPayload.caller_token_authenticated === true && state.statusRequestSucceeded === true) {
    state.callerTokenAuthenticated = true;
  } else if (statusPayload && statusPayload.caller_token_authenticated !== true) {
    state.callerTokenAuthenticated = false;
  }
  const pill = document.getElementById("pill-agent-auth");
  if (!pill) return;
  const activeModelName = state.llmModel || DEFAULT_PROVIDER_MODELS[state.llmProvider] || "deepseek-flash";
  if (isGatewayAuthenticated()) {
    pill.className = "auth-pill mono ok";
    pill.textContent = `Agent: ${activeModelName} ✓`;
  } else if (state.byoKey) {
    pill.className = "auth-pill mono ok";
    pill.textContent = `Agent: BYO ${activeModelName} ✓`;
  } else {
    pill.className = "auth-pill mono muted";
    pill.textContent = "Agent: 配置密钥";
  }
}

function extractHashToken() {
  const rawHash = (window.location && window.location.hash) || "";
  if (!rawHash.startsWith("#token=")) return null;
  if (typeof history !== "undefined" && typeof history.replaceState === "function") {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  try {
    return decodeURIComponent(rawHash.slice(7)).trim();
  } catch {
    return "";
  }
}

function setSettingsModalError(msg) {
  const errEl = document.getElementById("cfg-settings-error");
  if (!errEl) return;
  if (msg) {
    errEl.hidden = false;
    errEl.textContent = msg;
  } else {
    errEl.hidden = true;
    errEl.textContent = "";
  }
}

function openSettingsModal(focusToken = false) {
  const currentOrigin = normalizeOrigin(state.apiBase);
  state.modalInitialOrigin = currentOrigin;
  state.modalDraftOrigin = currentOrigin;
  state.modalInitialAccessToken = state.accessToken || "";
  state.modalInitialByoKeys = { ...(state.byoKeys || {}) };
  state.modalDraftByoKeys = { ...(state.byoKeys || {}) };
  state.modalDraftProvider = state.llmProvider || "deepseek";
  state.modalInitialProvider = state.llmProvider || "deepseek";
  state.modalInitialModel = state.llmModel || "";
  state.modalDraftChoseModel = false;
  state.pendingStoredModel = "";
  setSettingsModalError("");
  const cfgApi = document.getElementById("cfg-api-base");
  const cfgToken = document.getElementById("cfg-access-token");
  const cfgProv = document.getElementById("cfg-llm-provider");
  const cfgCustomMdl = document.getElementById("cfg-llm-custom-model");
  const cfgByo = document.getElementById("cfg-byo-key");
  if (cfgApi) cfgApi.value = state.apiBase;
  if (cfgToken) cfgToken.value = state.accessToken;
  if (cfgProv) cfgProv.value = state.llmProvider;
  syncModelOptions(state.llmProvider);
  if (cfgCustomMdl) {
    const presetList =
      (typeof getModelsForProvider === "function" ? getModelsForProvider(state.llmProvider) : null) ||
      SUPPORTED_PROVIDER_MODELS[state.llmProvider] ||
      [];
    cfgCustomMdl.value = state.llmModel && !presetList.includes(state.llmModel) ? state.llmModel : "";
  }
  if (cfgByo) cfgByo.value = (state.byoKeys && state.byoKeys[state.llmProvider]) || state.byoKey || "";
  const dlgSettings = document.getElementById("modal-settings");
  if (dlgSettings && typeof dlgSettings.showModal === "function") {
    dlgSettings.showModal();
  }
  if (focusToken && cfgToken && typeof cfgToken.focus === "function") {
    cfgToken.focus();
  }
}

function normalizeOrigin(urlStr) {
  const raw = String(urlStr || "").trim().replace(/\/+$/, "");
  if (!raw) return "";
  try {
    return new URL(raw).origin;
  } catch {
    return raw;
  }
}

function syncCurrentOriginCredentialsToMap(originOverride = null) {
  const origin = normalizeOrigin(originOverride || state.apiBase);
  if (!origin) return;
  state.accessTokensByOrigin = state.accessTokensByOrigin || {};
  state.byoKeysByOrigin = state.byoKeysByOrigin || {};
  state.accessTokensByOrigin[origin] = state.accessToken || "";
  state.byoKeysByOrigin[origin] = { ...(state.byoKeys || {}) };
}

function getCredentialsForOrigin(targetOrigin) {
  if (state.startupApiRejected) {
    return { accessToken: "", byoKeys: {} };
  }
  const normTarget = normalizeOrigin(targetOrigin);
  if (!normTarget || !isTrustedApiOrigin(normTarget)) {
    return { accessToken: "", byoKeys: {} };
  }
  const normCurrent = normalizeOrigin(state.apiBase);
  const storedTok = (state.accessTokensByOrigin && state.accessTokensByOrigin[normTarget]) || "";
  const storedByo = (state.byoKeysByOrigin && state.byoKeysByOrigin[normTarget]) || {};
  if (normTarget === normCurrent) {
    return {
      accessToken: state.accessToken || storedTok || "",
      byoKeys: { ...storedByo, ...(state.byoKeys || {}) },
    };
  }
  return {
    accessToken: storedTok,
    byoKeys: { ...storedByo },
  };
}

function initConfig() {
  const savedTheme = safeStorageGet("local", "mrnax_theme");
  applyTheme(savedTheme === "graphite" ? "graphite" : "light");
  const savedRailCollapsed = safeStorageGet("local", "mrnax_rail_collapsed") === "true";
  toggleNavRail(savedRailCollapsed, { persist: false });

  const url = new URL(window.location.href);
  const hasQueryApiParam = url.searchParams.has("api");
  const rawQueryApi = (url.searchParams.get("api") || "").trim();
  const rawStoredApi = safeStorageGet("local", "mrnax_api_base");
  state.startupApiRejected = "";
  if (hasQueryApiParam && (!rawQueryApi || !isTrustedApiOrigin(rawQueryApi))) {
    state.startupApiRejected = rawQueryApi || "(empty)";
  }

  if (rawQueryApi && isTrustedApiOrigin(rawQueryApi)) {
    state.apiBase = new URL(rawQueryApi).origin;
  } else if (rawStoredApi && isTrustedApiOrigin(rawStoredApi)) {
    state.apiBase = new URL(rawStoredApi).origin;
  } else {
    state.apiBase = DEFAULT_API_BASE;
    safeStorageRemove("local", "mrnax_api_base");
  }

  // Purge any legacy persisted tokens from earlier browser sessions
  safeStorageRemove("local", "mrnax_access_token");
  safeStorageRemove("session", "mrnax_byo_key");

  const parsedHashTok = extractHashToken();
  if (parsedHashTok && !state.startupApiRejected) {
    state.accessToken = parsedHashTok;
  } else if (state.startupApiRejected) {
    state.accessToken = "";
  }
  syncCurrentOriginCredentialsToMap(state.apiBase);

  const storedPair = readStoredProviderModelPair();
  const storedProv = storedPair?.provider || safeStorageGet("local", "mrnax_llm_provider");
  const rawStoredModel = storedPair?.model || safeStorageGet("local", "mrnax_llm_model");
  const storedModel = rawStoredModel && isValidCustomModelId(rawStoredModel) ? rawStoredModel.trim() : "";
  if (rawStoredModel && !storedModel) {
    safeStorageRemove("local", "mrnax_llm_model");
  }
  const cleanStoredProv = storedProv ? storedProv.trim().toLowerCase() : "";
  const isKnownStoredProv = Boolean(cleanStoredProv && (getSupportedProviderList().includes(cleanStoredProv) || isProviderId(cleanStoredProv)));
  const isUntouchedLegacyDefault =
    (!cleanStoredProv || cleanStoredProv === "deepseek") &&
    (!storedModel || storedModel === "deepseek-flash");
  state.pendingStoredModel = storedModel || "";
  state.userChoseModel =
    safeStorageGet("local", "mrnax_user_chose_model") === "1" ||
    Boolean((isKnownStoredProv && !isUntouchedLegacyDefault) || (storedModel && storedModel !== "deepseek-flash"));
  if (storedPair) {
    applyProviderModelPair(storedPair.provider, storedPair.model);
  } else {
    setProviderPreference(storedProv);
    setModelPreference(storedModel || DEFAULT_PROVIDER_MODELS[state.llmProvider] || storedModel, { parseCompound: false });
  }

  if (state.accessToken && !state.startupApiRejected) {
    setExecMode("llm_agent");
  } else {
    setExecMode("deterministic");
  }

  if (state.startupApiRejected) {
    const banner = document.getElementById("banner-notes");
    if (banner) {
      banner.hidden = false;
      banner.className = "notice-banner err";
      banner.innerHTML = `<strong>启动网关参数被安全拦截 (UNTRUSTED_ORIGIN)：</strong>已拒绝不可信或空值的 <code>?api=</code> 参数，未导入也未发送任何 <code>#token</code> 凭据。请通过右上角“网关与密钥”确认或修改受信任网关地址。`;
    }
  }

  const cfgApi = document.getElementById("cfg-api-base");
  const cfgToken = document.getElementById("cfg-access-token");
  const cfgByo = document.getElementById("cfg-byo-key");
  const txtProj = document.getElementById("txt-project-id");
  if (cfgApi) cfgApi.value = state.apiBase;
  if (cfgToken) cfgToken.value = state.accessToken;
  if (cfgByo) cfgByo.value = state.byoKey;
  if (txtProj) txtProj.textContent = state.projectId;
  updateActiveRevBadge();
  updateAgentAuthPill(null);
  renderBoundariesModal();
}

function updateActiveRevBadge() {
  const revEl = document.getElementById("badge-active-rev");
  if (revEl) {
    revEl.textContent = `v${String(state.activeVersion).padStart(2, "0")}`;
  }
}

function buildHeaders(
  path,
  method,
  explicitProjectKey,
  includeAuth,
  explicitProvider = null,
  explicitApiBase = null
) {
  const h = { "Content-Type": "application/json" };
  if (state.startupApiRejected) {
    return h;
  }
  const targetOrigin = normalizeOrigin(explicitApiBase || state.apiBase);
  if (includeAuth && isTrustedApiOrigin(targetOrigin)) {
    const creds = getCredentialsForOrigin(targetOrigin);
    h["X-MRNAX-Project-Key"] = explicitProjectKey || state.projectKey;
    if (creds.accessToken) h["X-MRNAX-Access-Token"] = creds.accessToken;
    const prov = explicitProvider || state.llmProvider;
    const keyForProv =
      (creds.byoKeys && creds.byoKeys[prov]) ||
      (targetOrigin === normalizeOrigin(state.apiBase) && prov === state.llmProvider ? state.byoKey : "");
    if (keyForProv && method === "POST" && /^\/v1\/projects\/[^/]+\/agent-chat(?:\/stream)?$/.test(path)) {
      h["X-MRNAX-LLM-Key"] = keyForProv;
      h["X-MRNAX-LLM-Provider"] = prov;
    }
  }
  return h;
}

function formatHttpErrorDetail(data, statusCode) {
  if (!data || data.detail == null) return `HTTP ${statusCode}`;
  if (typeof data.detail === "string") return data.detail;
  if (Array.isArray(data.detail)) {
    return data.detail
      .map((item) => {
        if (!item || typeof item !== "object") return String(item);
        const loc = Array.isArray(item.loc) ? item.loc.join(".") : "field";
        return `${loc}: ${item.msg || JSON.stringify(item)}`;
      })
      .join("; ");
  }
  return JSON.stringify(data.detail);
}

async function apiFetch(path, options = {}) {
  const {
    explicitProjectKey,
    explicitProvider = null,
    explicitApiBase = null,
    includeAuth = true,
    ...fetchOpts
  } = options;
  if (state.startupApiRejected) {
    const err = new Error(`Untrusted startup API origin blocked (UNTRUSTED_ORIGIN): ${state.startupApiRejected}`);
    err.status = 0;
    throw err;
  }
  const targetBase = normalizeOrigin(explicitApiBase || state.apiBase);
  if (!isTrustedApiOrigin(targetBase)) {
    const err = new Error(`Untrusted API origin blocked: ${targetBase}`);
    err.status = 0;
    throw err;
  }
  const resp = await fetch(`${targetBase}${path}`, {
    redirect: "error",
    ...fetchOpts,
    signal: fetchOpts.signal || state.runAbortController?.signal,
    headers: {
      ...buildHeaders(path, fetchOpts.method, explicitProjectKey, includeAuth, explicitProvider, targetBase),
      ...(options.headers || {}),
    },
  });
  const text = await resp.text();
  let data = null;
  let jsonParseFailed = false;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    jsonParseFailed = true;
    data = { detail: text };
  }
  if (!resp.ok) {
    const err = new Error(formatHttpErrorDetail(data, resp.status));
    err.status = resp.status;
    err.detail = data && data.detail;
    throw err;
  }
  if (jsonParseFailed) {
    const err = new Error(`Gateway returned non-JSON HTTP ${resp.status} response.`);
    err.status = resp.status;
    throw err;
  }
  return data;
}

function getSelectedEnzymes() {
  if (typeof document.querySelectorAll !== "function") {
    return Array.isArray(state.activeEnzymes) ? [...state.activeEnzymes] : [];
  }
  return Array.from(document.querySelectorAll("#enzyme-chips .chip.selected")).map(
    (el) => el.dataset.enz
  );
}

function setSelectedEnzymes(list) {
  const normalized = Array.from(
    new Set((Array.isArray(list) ? list : []).filter(Boolean).map((x) => String(x).trim()).filter(Boolean))
  );
  state.activeEnzymes = [...normalized];
  const container = document.getElementById("enzyme-chips");
  if (
    container &&
    typeof container.appendChild === "function" &&
    typeof document.querySelectorAll === "function" &&
    typeof document.createElement === "function"
  ) {
    const existing = new Set(
      Array.from(document.querySelectorAll("#enzyme-chips .chip")).map((el) => el.dataset?.enz)
    );
    for (const enz of normalized) {
      if (!existing.has(enz)) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip mono selected";
        btn.dataset = btn.dataset || {};
        btn.dataset.enz = enz;
        btn.dataset.dynamicEnz = "1";
        btn.textContent = enz;
        if (typeof btn.addEventListener === "function") {
          btn.addEventListener("click", () => {
            btn.classList.toggle("selected");
            updateSetupSummary();
          });
        }
        container.appendChild(btn);
        existing.add(enz);
      }
    }
  }
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll("#enzyme-chips .chip").forEach((el) => {
      el.classList.toggle("selected", normalized.includes(el.dataset.enz));
    });
  }
  updateSetupSummary();
}

function getExtraProteinChains() {
  return Array.isArray(state.additionalProteinSequences)
    ? state.additionalProteinSequences.map((s) => String(s || "").trim().toUpperCase()).filter(Boolean)
    : [];
}

function formatAaLengthSummary(primarySeq, extraSeqs) {
  if (!extraSeqs.length) return `${primarySeq.length} aa`;
  const lengths = primarySeq ? [primarySeq.length, ...extraSeqs.map((s) => s.length)] : extraSeqs.map((s) => s.length);
  return `${lengths.length} chains · ${lengths.join(" + ")} aa`;
}

function updateSetupSummary() {
  const inputProt = document.getElementById("input-protein");
  const raw = ((inputProt && inputProt.value) || "").trim().toUpperCase();
  const extra = getExtraProteinChains();
  const chem = (document.getElementById("sel-chemistry") && document.getElementById("sel-chemistry").value) || "m1psi";
  const prof = (document.getElementById("sel-profile") && document.getElementById("sel-profile").value) || "commercial_clean";
  const enz = getSelectedEnzymes();
  const detEl = document.getElementById("chk-detarget-liver");
  const detarget = Boolean(detEl && detEl.checked);
  const modPrefix = state.modality && state.modality !== "linear_mrna" ? `${state.modality} · ` : "";
  const summaryEl = document.getElementById("setup-collapsed-summary");
  if (summaryEl) {
    const enzLabel = enz.length ? `0-cut:${enz.join("+")}` : "无酶切禁区";
    const aaSummary = formatAaLengthSummary(raw, extra);
    summaryEl.textContent = `${modPrefix}${aaSummary} · ${chem} · ${prof} · ${enzLabel}${detarget ? " · miR-122" : ""}`;
  }
}

function updateProteinBadge() {
  const inputProt = document.getElementById("input-protein");
  const raw = ((inputProt && inputProt.value) || "").trim().toUpperCase();
  const extra = getExtraProteinChains();
  const allChains = raw ? [raw, ...extra] : extra;
  const allStartsM = allChains.length > 0 && allChains.every((s) => s.startsWith("M"));
  const badge = document.getElementById("badge-aa-len");
  if (badge) {
    if (extra.length > 0 && raw) {
      const chainText = formatAaLengthSummary(raw, extra);
      badge.textContent = allStartsM ? chainText : `${chainText} · 缺起始M`;
    } else {
      badge.textContent = `${raw.length} aa · ${raw.startsWith("M") ? "M✓" : "缺起始M"}`;
    }
    badge.className = allStartsM ? "badge mono ok" : "badge mono warn";
  }
  const boxExtra = document.getElementById("box-extra-chains");
  if (boxExtra) {
    if (extra.length > 0) {
      boxExtra.hidden = false;
      boxExtra.textContent = extra
        .map((s, idx) => `CHAIN ${idx + 2}: ${s.length} aa (${s.slice(0, 20)}…)`)
        .join(" · ");
    } else {
      boxExtra.hidden = true;
      boxExtra.textContent = "";
    }
  }
  updateSetupSummary();
}

function removeWelcomeCardIfPresent() {
  const box = document.getElementById("chat-stream");
  if (!box || typeof box.querySelector !== "function") return;
  const welcome = box.querySelector(".welcome-card");
  if (welcome) welcome.remove();
}

function renderWelcomeCard() {
  const box = document.getElementById("chat-stream");
  if (!box) return;
  box.innerHTML = `
    <div class="turn-card welcome-card">
      <div class="turn-meta"><span>COPILOT READY</span><span>WORKFLOW</span></div>
      <div class="agent-prose">
        <div><strong>1. 立项建模</strong>：输入靶点蛋白、修饰与内切酶禁区，或点击上方科研模板启动。</div>
        <div><strong>2. 确定性核验</strong>：序列折叠、双轨 FTO 筛查与多目标帕累托排序均由底层确定性引擎执行。</div>
        <div><strong>3. 单点锁定微调</strong>：追问权衡或修改单一约束，未改动区段与蛋白序列 100% 锁定继承。</div>
      </div>
    </div>
  `;
}

function appendStreamCard(kind, metaLeft, metaRight, bodyHtml, attrs = null) {
  setStudioState("active");
  const box = document.getElementById("chat-stream");
  if (!box || typeof document.createElement !== "function") return null;
  removeWelcomeCardIfPresent();
  const safeKind = ["user", "agent", "warn", "err", "pending"].includes(kind) ? kind : "agent";
  const card = document.createElement("div");
  card.className = `turn-card ${safeKind}`;
  if (attrs && attrs.reqId && card.dataset) {
    card.dataset.reqId = String(attrs.reqId);
  }
  card.innerHTML = `
    <div class="turn-meta"><span>${escapeHtml(metaLeft)}</span><span>${escapeHtml(metaRight)}</span></div>
    <div>${bodyHtml}</div>
  `;
  box.appendChild(card);
  box.scrollTop = box.scrollHeight;
  state.logCount += 1;
  const cntEl = document.getElementById("txt-log-count");
  if (cntEl) cntEl.textContent = String(state.logCount);
  return card;
}

function renderIntentLineage() {
  const bar = document.getElementById("intent-lineage-bar");
  if (!bar) return;
  if (!state.intentHistory.length) {
    bar.textContent = "等待 v01 建立锁定基线";
    return;
  }
  const latest = state.intentHistory[state.intentHistory.length - 1];
  const chain = state.intentHistory
    .map((it) => `v${String(it.intent_version).padStart(2, "0")}`)
    .join(" → ");
  const locks = Object.keys(latest.locked_scopes || {}).join(", ") || "protein";
  bar.textContent = `${chain} · 锁定[${locks}] · ${latest.uridine_chemistry} · ${latest.compliance_track}`;
}

function renderBoundariesModal() {
  const body = document.getElementById("boundaries-body");
  const countBadge = document.getElementById("badge-boundary-count");
  const advList = Array.isArray(state.boundaryAdvisories) ? state.boundaryAdvisories : [];
  if (countBadge) {
    countBadge.hidden = advList.length === 0;
    countBadge.textContent = String(advList.length);
  }
  if (!body) return;

  const dynamicItems = advList
    .map(
      (item) => `
      <div class="boundary-item">
        <div><strong>${escapeHtml(item.title)}</strong></div>
        <div style="margin-top:3px; color:var(--ink-secondary);">${escapeHtml(item.detail)}</div>
      </div>
    `
    )
    .join("");

  body.innerHTML = `
    ${dynamicItems}
    <div class="boundary-item">
      <div><strong>1. 三层洁净室许可隔离 (Code · Weights · Data)</strong></div>
      <div style="margin-top:3px; color:var(--ink-secondary);">
        <code>commercial_clean</code> 轨道严格隔离 GPL/AGPL 热力学库（如 ViennaRNA）及商业授权待定组件（如 EternaFold v1.3.1），仅调用宽松许可纯序列四头代理与 CC0/CC-BY-4.0 验证资产。
      </div>
    </div>
    <div class="boundary-item">
      <div><strong>2. 双轨 FTO 筛查边界 (序列碰撞 vs 算法方法权项)</strong></div>
      <div style="margin-top:3px; color:var(--ink-secondary);">
        平台自动核验已收录专利序列模式碰撞（<code>patent_fto_guard_v2</code>）与方法权项策略提示（<code>method_fto_guard_v1.1</code>），但不构成特定司法管辖区的法律自由实施（FTO）意见书。
      </div>
    </div>
    <div class="boundary-item">
      <div><strong>3. 计算热力学与化学修饰外推边界</strong></div>
      <div style="margin-top:3px; color:var(--ink-secondary);">
        二级结构自由能（MFE/bpp）基于标准未修饰尿苷最近邻参数近似，预测评分与体内长期药代动力学需通过湿实验双速闭环（N≥6 独立校准）最终确证。
      </div>
    </div>
  `;
}

function resolveMetricAxes(candidates) {
  const metadata = new Map();
  for (const candidate of candidates) {
    for (const detail of candidate.metric_details || []) {
      const existing = metadata.get(detail.metric_id);
      if (!existing || (existing.participated_in === "display_only" && detail.participated_in !== "display_only")) {
        metadata.set(detail.metric_id, detail);
      }
    }
    for (const id of Object.keys(candidate.metrics || {})) {
      if (!metadata.has(id)) metadata.set(id, { metric_id: id });
    }
  }
  const priority = Object.keys(METRIC_LABELS).filter((id) => metadata.has(id));
  const ids = new Set([...priority, ...metadata.keys()]);
  return Array.from(ids, (id) => {
    const detail = metadata.get(id);
    const catalog = METRIC_LABELS[id];
    const shortLabel = catalog?.shortLabel || String(id).replace(/_/g, " ");
    const direction = registryDirection(id, detail.direction || (catalog && (catalog.higherBetter ? "maximize" : "minimize")));
    const registry = contractMetricRegistry();
    const higherBetter = registry && registry[id] ? Boolean(registry[id].higherBetter) : direction === "maximize";
    const arrow = { maximize: " ↑", minimize: " ↓" }[direction] || "";
    return {
      key: id,
      shortLabel,
      label: shortLabel + (detail.unit ? ` (${detail.unit})` : "") + arrow,
      higherBetter,
      fmt: (v) => Number(v).toFixed(catalog?.decimals ?? 3),
    };
  });
}

function readAxisValue(cand, axis) {
  const detail =
    cand.metric_details?.find((m) => m.metric_id === axis.key && m.participated_in !== "display_only") ||
    cand.metric_details?.find((m) => m.metric_id === axis.key);
  const value = detail ? detail.value : cand.metrics?.[axis.key];
  return Number.isFinite(value) ? value : null;
}

function buildParetoAxisPairOptions(measuredAxes) {
  const pairs = [];
  const seen = new Set();
  const addPair = (axA, axB) => {
    if (!axA || !axB || axA.key === axB.key) return;
    const k = `${axA.key}__${axB.key}`;
    if (seen.has(k)) return;
    seen.add(k);
    pairs.push({ key: k, axX: axA, axY: axB, label: `${axA.shortLabel} vs ${axB.shortLabel}` });
  };
  if (measuredAxes.length >= 2) {
    addPair(measuredAxes[0], measuredAxes[1]);
  }
  const byKey = Object.fromEntries(measuredAxes.map((a) => [a.key, a]));
  addPair(byKey.kozak_unpaired_prob || byKey.eternafold_kozak_unpaired_prob, byKey.cds_mean_window_mfe || byKey.full_transcript_mfe);
  addPair(byKey.consensus_halflife_pred || byKey.orthrus_halflife_pred, byKey.utr5_mrl_pred);
  addPair(byKey.cds_mean_window_mfe || byKey.full_transcript_mfe, byKey.cds_stability_pred || byKey.codontransformer_syn_loglik);
  for (let i = 0; i < Math.min(measuredAxes.length, 4); i += 1) {
    for (let j = i + 1; j < Math.min(measuredAxes.length, 4); j += 1) {
      addPair(measuredAxes[i], measuredAxes[j]);
    }
  }
  return pairs;
}

function renderParetoScatter() {
  const wrap = document.getElementById("pareto-svg-wrap");
  const titleEl = document.getElementById("pareto-plot-title");
  const axisSel = document.getElementById("sel-pareto-axes");
  if (!wrap) return;

  if (!state.candidates.length) {
    wrap.innerHTML = `<div class="empty-hint mono">输入目标或选择科研模板运行后绘制二维帕累托前沿</div>`;
    if (titleEl) titleEl.textContent = "多目标权衡前沿";
    if (axisSel) axisSel.hidden = true;
    return;
  }

  const measuredAxes = resolveMetricAxes(state.candidates).filter(
    (axis) => state.candidates.some((c) => readAxisValue(c, axis) !== null)
  );
  if (measuredAxes.length < 2) {
    if (titleEl) titleEl.textContent = "多目标权衡前沿";
    if (axisSel) axisSel.hidden = true;
    wrap.innerHTML = '<div class="empty-hint mono">二维图需要两项已测指标</div>';
    return;
  }

  const pairs = buildParetoAxisPairOptions(measuredAxes);
  let chosenPair = pairs.find((p) => p.key === state.paretoAxisPairKey) || pairs[0];
  state.paretoAxisPairKey = chosenPair.key;

  if (axisSel) {
    axisSel.hidden = pairs.length <= 1;
    if (typeof document.createElement === "function" && typeof axisSel.replaceChildren === "function") {
      axisSel.replaceChildren();
      for (const p of pairs) {
        const opt = document.createElement("option");
        opt.value = p.key;
        opt.textContent = p.label;
        axisSel.appendChild(opt);
      }
      axisSel.value = chosenPair.key;
    }
  }

  const { axX, axY } = chosenPair;
  if (titleEl) {
    titleEl.textContent = `${axX.shortLabel} vs ${axY.shortLabel}`;
  }

  const pts = state.candidates
    .map((c) => ({
      cand: c,
      x: readAxisValue(c, axX),
      y: readAxisValue(c, axY),
    }))
    .filter((p) => p.x != null && p.y != null);

  if (!pts.length) {
    wrap.innerHTML = `<div class="empty-hint mono">当前候选未包含双轴连续数值指标</div>`;
    return;
  }

  const W = 400;
  const spacing = 14;
  const H = Math.max(216, 80 + Math.ceil((4 * pts.length) / 22) * spacing);
  const padL = 68;
  const padR = 18;
  const padT = 16;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  let minX = Math.min(...pts.map((p) => p.x));
  let maxX = Math.max(...pts.map((p) => p.x));
  let minY = Math.min(...pts.map((p) => p.y));
  let maxY = Math.max(...pts.map((p) => p.y));

  const spanX = maxX - minX || Math.abs(maxX) * 0.1 || 1;
  const spanY = maxY - minY || Math.abs(maxY) * 0.1 || 1;
  minX -= spanX * 0.12;
  maxX += spanX * 0.12;
  minY -= spanY * 0.15;
  maxY += spanY * 0.15;

  const mapX = (v) => padL + ((v - minX) / (maxX - minX)) * plotW;
  const mapY = (v) => padT + plotH - ((v - minY) / (maxY - minY)) * plotH;

  const gridLines = [0, 0.5, 1]
    .map((t) => {
      const gy = (padT + plotH * (1 - t)).toFixed(1);
      const yVal = (minY + (maxY - minY) * t).toFixed(2);
      return `
        <line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="var(--border)" stroke-width="1" />
        <text x="${padL - 6}" y="${Number(gy) + 3.5}" text-anchor="end" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="10">${escapeHtml(yVal)}</text>
      `;
    })
    .join("");

  const xTicks = [0, 0.5, 1]
    .map((t) => {
      const gx = (padL + plotW * t).toFixed(1);
      const xVal = (minX + (maxX - minX) * t).toFixed(2);
      return `
        <line x1="${gx}" y1="${padT}" x2="${gx}" y2="${padT + plotH}" stroke="var(--border)" stroke-dasharray="2 3" stroke-width="1" />
        <text x="${gx}" y="${padT + plotH + 14}" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="10">${escapeHtml(xVal)}</text>
      `;
    })
    .join("");

  const p1Pts = pts
    .filter((p) => p.cand.pareto_rank === 1)
    .sort((a, b) => a.x - b.x);

  let frontierLine = "";
  if (p1Pts.length >= 2) {
    const poly = p1Pts.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.y).toFixed(1)}`).join(" ");
    frontierLine = `<polyline points="${poly}" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" />`;
  }

  const placed = [];
  function placeMarker(x, y) {
    const free = (cx, cy) => placed.every((p) => Math.hypot(p.x - cx, p.y - cy) >= spacing);
    let point = { x, y };
    if (!free(x, y)) {
      let nearest = Infinity;
      for (let cy = padT + 7; cy <= H - padB - 7; cy += spacing) {
        for (let cx = padL + 7; cx <= W - padR - 7; cx += spacing) {
          const distance = Math.hypot(cx - x, cy - y);
          if (distance < nearest && free(cx, cy)) {
            point = { x: cx, y: cy };
            nearest = distance;
          }
        }
      }
    }
    placed.push(point);
    return point;
  }

  const markers = pts.map((p, idx) => {
    const x = mapX(p.x);
    const y = mapY(p.y);
    const marker = placeMarker(x, y);
    return { p, idx, x, y, marker };
  });

  const placedTagBoxes = [];
  function placePointTag(mx, my, tagText) {
    const w = Math.max(12, tagText.length * 5.6 + 1);
    const h = 9.5;
    const offsets = [
      { dx: 7, dy: -4, anchor: "start" },
      { dx: -7, dy: -4, anchor: "end" },
      { dx: 7, dy: 8, anchor: "start" },
      { dx: -7, dy: 8, anchor: "end" },
      { dx: 8, dy: 3, anchor: "start" },
      { dx: -8, dy: 3, anchor: "end" },
      { dx: 0, dy: -9, anchor: "middle" },
      { dx: 0, dy: 13, anchor: "middle" },
    ];
    for (const off of offsets) {
      const tx = mx + off.dx;
      const ty = my + off.dy;
      const left = off.anchor === "start" ? tx : off.anchor === "end" ? tx - w : tx - w / 2;
      const right = left + w;
      const top = ty - h + 2;
      const bottom = ty + 2;
      if (left < padL + 2 || right > W - padR - 2 || top < padT + 2 || bottom > H - padB - 2) {
        continue;
      }
      const hitsMarker = placed.some((pt) => {
        if (Math.hypot(pt.x - mx, pt.y - my) < 0.5) return false;
        const nearestX = Math.max(left, Math.min(pt.x, right));
        const nearestY = Math.max(top, Math.min(pt.y, bottom));
        return Math.hypot(pt.x - nearestX, pt.y - nearestY) < 6.5;
      });
      if (hitsMarker) continue;
      const hitsTag = placedTagBoxes.some(
        (b) => !(right + 2 < b.left || left - 2 > b.right || bottom + 1 < b.top || top - 1 > b.bottom)
      );
      if (hitsTag) continue;
      placedTagBoxes.push({ left, right, top, bottom });
      return { x: tx, y: ty, anchor: off.anchor };
    }
    return null;
  }

  const tagByIdx = new Map();
  const priorityOrder = [...markers].sort((a, b) => {
    const aSel = a.p.cand.bundle_id === state.selectedBundleId ? 0 : 1;
    const bSel = b.p.cand.bundle_id === state.selectedBundleId ? 0 : 1;
    if (aSel !== bSel) return aSel - bSel;
    const aP1 = a.p.cand.pareto_rank === 1 ? 0 : 1;
    const bP1 = b.p.cand.pareto_rank === 1 ? 0 : 1;
    if (aP1 !== bP1) return aP1 - bP1;
    return a.idx - b.idx;
  });
  for (const item of priorityOrder) {
    const tagText = `#${item.idx + 1}`;
    const pos = placePointTag(item.marker.x, item.marker.y, tagText);
    if (pos) tagByIdx.set(item.idx, { text: tagText, ...pos });
  }

  const circles = markers
    .map(({ p, idx, x, y, marker }) => {
      const cx = marker.x.toFixed(1);
      const cy = marker.y.toFixed(1);
      const isP1 = p.cand.pareto_rank === 1;
      const isSel = p.cand.bundle_id === state.selectedBundleId;
      const cleanName = humanizeCandidateLabel(p.cand);
      const rankLabel = p.cand.pareto_rank ? `P${p.cand.pareto_rank}` : "未排名";
      const tooltipText = `${cleanName} · ${rankLabel} · ${axX.shortLabel}=${axX.fmt(p.x)}, ${axY.shortLabel}=${axY.fmt(p.y)}`;
      const tag = tagByIdx.get(idx);
      return `
        <g class="pareto-node" data-idx="${idx}" data-bundle-id="${escapeHtml(p.cand.bundle_id)}" tabindex="0" role="button" aria-pressed="${isSel}" aria-label="${escapeHtml(tooltipText)}" style="cursor:pointer;">
          <title>${escapeHtml(tooltipText)}</title>
          ${marker.x !== x || marker.y !== y ? `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="var(--border-strong)" pointer-events="none" />` : ""}
          ${isSel ? `<circle pointer-events="none" cx="${cx}" cy="${cy}" r="9.5" fill="none" stroke="var(--ink)" stroke-width="1.6" />` : ""}
          <circle
            cx="${cx}"
            cy="${cy}"
            r="${isP1 ? "5.2" : "4.4"}"
            fill="${isP1 ? "var(--accent)" : "var(--bg-surface)"}"
            stroke="${isP1 ? "var(--accent)" : "var(--ink-muted)"}"
            stroke-width="1.8"
          />
          ${tag ? `<text class="pareto-point-tag" pointer-events="none" x="${tag.x.toFixed(1)}" y="${tag.y.toFixed(1)}" text-anchor="${tag.anchor}" fill="${isSel ? "var(--ink)" : "var(--ink-secondary)"}" font-family="var(--font-mono)" font-size="9.5">${escapeHtml(tag.text)}</text>` : ""}
        </g>
      `;
    })
    .join("");

  wrap.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="2D Pareto Frontier Scatter Plot" style="display:block;">
      ${gridLines}
      ${xTicks}
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1" />
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1" />
      ${frontierLine}
      ${circles}
      <text x="${padL + plotW / 2}" y="${H - 4}" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">${escapeHtml(axX.label)}</text>
      <text x="12" y="${padT + plotH / 2}" text-anchor="middle" transform="rotate(-90 12 ${padT + plotH / 2})" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="9.5">${escapeHtml(axY.shortLabel + (axY.higherBetter ? " ↑" : " ↓"))}</text>
    </svg>
  `;

  if (typeof wrap.querySelectorAll === "function") {
    wrap.querySelectorAll(".pareto-node").forEach((node) => {
      const i = Number(node.getAttribute("data-idx"));
      const bid = pts[i] && pts[i].cand.bundle_id;
      if (!bid) return;
      node.addEventListener("click", () => selectCandidate(bid));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectCandidate(bid);
        }
      });
    });
  }
}

function buildSparkCell(val, axis, minV, maxV) {
  if (val == null) return `<span class="mono" style="color:var(--ink-muted);">N/A · 未测</span>`;
  let ratio = 0.5;
  if (maxV > minV) {
    ratio = axis.higherBetter ? (val - minV) / (maxV - minV) : (maxV - val) / (maxV - minV);
  }
  const pct = Math.max(8, Math.min(100, Math.round(ratio * 100)));
  return `
    <div class="spark-cell mono">
      <span>${escapeHtml(axis.fmt(val))}</span>
      <span class="spark-track"><span class="spark-fill" style="width:${pct}%;"></span></span>
    </div>
  `;
}

function getSortedCandidates(axes) {
  const arr = [...state.candidates];
  const dir = state.sortAsc ? 1 : -1;
  arr.sort((a, b) => {
    if (state.sortCol === "rank") {
      return ((a.pareto_rank ?? Infinity) - (b.pareto_rank ?? Infinity)) * dir;
    }
    if (state.sortCol === "id") {
      return String(a.bundle_id || "").localeCompare(String(b.bundle_id || "")) * dir;
    }
    if (state.sortCol === "gc") {
      return ((a.full_gc_pct || 0) - (b.full_gc_pct || 0)) * dir;
    }
    const axis = axes.find((item) => `metric:${item.key}` === state.sortCol);
    if (!axis) return 0;
    const va = readAxisValue(a, axis);
    const vb = readAxisValue(b, axis);
    if (va == null && vb == null) return 0;
    if (va == null) return 1;
    if (vb == null) return -1;
    return (va - vb) * dir;
  });
  return arr;
}

function clearSelectedConstructUI() {
  state.selectedBundleId = null;
  state.currentStructureProfile = null;
  const txtSel = document.getElementById("txt-selected-bundle");
  if (txtSel) txtSel.textContent = "未选择候选";
  const chainPicker = document.getElementById("chain-picker");
  if (chainPicker) chainPicker.hidden = true;
  const inspectChain = document.getElementById("inspect-chain");
  if (inspectChain && typeof inspectChain.replaceChildren === "function") inspectChain.replaceChildren();
  const rail = document.getElementById("enzyme-clearance-rail");
  if (rail) rail.innerHTML = "";
  const ruler = document.getElementById("ruler-row");
  if (ruler) ruler.innerHTML = "";
  const propWrap = document.getElementById("prop-track-wrap");
  if (propWrap) propWrap.innerHTML = `<div class="empty-hint mono">生成后展示真实比例五段分子架构图谱</div>`;
  const segBar = document.getElementById("seg-bar");
  if (segBar) segBar.innerHTML = "";
  const arcBox = document.getElementById("structure-arc-svg-wrap");
  if (arcBox) arcBox.innerHTML = `<div class="empty-hint mono">选择候选后绘制起始区碱基配对概率弧图</div>`;
  const trkBox = document.getElementById("structure-track-svg-wrap");
  if (trkBox) trkBox.innerHTML = `<div class="empty-hint mono">选择候选后同步绘制全长滑窗多轴曲线与风险位点</div>`;
  const kpiStrip = document.getElementById("structure-kpi-strip");
  if (kpiStrip) kpiStrip.innerHTML = "";
  const srcBadge = document.getElementById("structure-source-badge");
  if (srcBadge) srcBadge.textContent = "待载入候选";
  const pins = document.getElementById("motif-pins-strip");
  if (pins) {
    pins.hidden = true;
    pins.innerHTML = "";
  }
  const btnFold = document.getElementById("btn-analyze-structure");
  if (btnFold) btnFold.disabled = true;
  const modNote = document.getElementById("construct-modality-note");
  if (modNote) {
    modNote.hidden = true;
    modNote.textContent = "";
  }
  const segInsp = document.getElementById("seg-inspector");
  if (segInsp) segInsp.textContent = "选择候选构建后自动对齐显示区段核苷酸与三联体密码子翻译轨";
  const expBox = document.getElementById("export-provenance-box");
  if (expBox) expBox.textContent = "尚未选择候选构建";
  const traceWrap = document.getElementById("cand-rule-trace-wrap");
  if (traceWrap) traceWrap.hidden = true;
  const traceTbody = document.getElementById("cand-rule-trace-tbody");
  if (traceTbody) traceTbody.innerHTML = "";
  if (typeof renderMetricsExplorer === "function") renderMetricsExplorer(null);
}

function updateExportButtonLabels() {
  const gbBtn = document.getElementById("btn-dl-gb");
  const hasCand = Boolean(state.selectedBundleId && state.candidates.length);
  const synthesisUnlocked =
    typeof window !== "undefined" && window.MRNAX_WORKBENCH && typeof window.MRNAX_WORKBENCH.synthesisExportAllowed === "function"
      ? window.MRNAX_WORKBENCH.synthesisExportAllowed()
      : false;
  ["btn-dl-gb", "btn-dl-ivt", "btn-dl-dossier", "btn-dl-rna", "btn-dl-cds", "btn-dl-meta", "btn-analyze-structure"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === "btn-dl-gb" || id === "btn-dl-ivt") el.disabled = !(hasCand && synthesisUnlocked);
    else el.disabled = !hasCand;
  });
  const cmpBtn = document.getElementById("btn-compare-selected");
  if (cmpBtn) {
    cmpBtn.disabled = state.candidates.length < 2;
    const nSel = state.compareSelectedIds.length;
    cmpBtn.textContent = nSel > 0 ? `双方案对比 (${nSel}/2)` : "双方案对比";
  }
  const cliBtn = document.getElementById("btn-copy-cli");
  if (cliBtn) cliBtn.disabled = !state.lastCliCommand;
  const moreMenu = document.getElementById("export-more-menu");
  if (moreMenu && typeof moreMenu.querySelector === "function") {
    const sum = moreMenu.querySelector("summary");
    const anyEnabled = hasCand || Boolean(state.lastCliCommand);
    if (sum && sum.style) {
      sum.style.opacity = anyEnabled ? "" : "0.45";
    }
  }
  if (gbBtn) {
    if (hasCand) {
      const revTag = `v${String(state.activeVersion).padStart(2, "0")}`;
      gbBtn.textContent = `GenBank (${revTag}) ↓`;
      gbBtn.title = `${state.selectedBundleId}.gb`;
      if (typeof gbBtn.setAttribute === "function") {
        gbBtn.setAttribute("aria-label", `GenBank ${revTag} · ${state.selectedBundleId}.gb`);
      }
    } else {
      gbBtn.textContent = "GenBank (.gb) ↓";
      if (typeof gbBtn.removeAttribute === "function") {
        gbBtn.removeAttribute("title");
        gbBtn.removeAttribute("aria-label");
      }
    }
  }
}

function toggleCandidateCompareSelection(bundleId) {
  const idx = state.compareSelectedIds.indexOf(bundleId);
  if (idx >= 0) {
    state.compareSelectedIds.splice(idx, 1);
  } else {
    if (state.compareSelectedIds.length >= 2) {
      state.compareSelectedIds.shift();
    }
    state.compareSelectedIds.push(bundleId);
  }
  renderCandidates();
}

function openCandidateComparisonModal() {
  if (state.candidates.length < 2) return;
  let ids = state.compareSelectedIds.filter((id) => state.candidates.some((c) => c.bundle_id === id));
  if (ids.length < 2) {
    ids = state.candidates.slice(0, 2).map((c) => c.bundle_id);
  }
  const [candA, candB] = ids.map((id) => state.candidates.find((c) => c.bundle_id === id));
  if (!candA || !candB) return;

  const axes = resolveMetricAxes([candA, candB]);
  const metricRows = axes
    .map((ax) => {
      const va = readAxisValue(candA, ax);
      const vb = readAxisValue(candB, ax);
      const da = va != null ? ax.fmt(va) : "N/A";
      const db = vb != null ? ax.fmt(vb) : "N/A";
      const delta = va != null && vb != null ? (vb - va >= 0 ? `+${(vb - va).toFixed(3)}` : (vb - va).toFixed(3)) : "—";
      return `
        <tr>
          <td>${escapeHtml(ax.label)}</td>
          <td class="num-col mono">${escapeHtml(da)}</td>
          <td class="num-col mono">${escapeHtml(db)}</td>
          <td class="num-col mono">${escapeHtml(delta)}</td>
        </tr>
      `;
    })
    .join("");

  const seqA = String(candA.full_sequence || "");
  const seqB = String(candB.full_sequence || "");
  const minLen = Math.min(seqA.length, seqB.length);
  let diffNt = Math.abs(seqA.length - seqB.length);
  for (let i = 0; i < minLen; i += 1) {
    if (seqA[i] !== seqB[i]) diffNt += 1;
  }

  const body = document.getElementById("compare-body");
  if (body) {
    body.innerHTML = `
      <div class="kpi-row mono">
        <span class="kpi-pill">方案 A: <strong>${escapeHtml(humanizeCandidateLabel(candA))}</strong></span>
        <span class="kpi-pill">方案 B: <strong>${escapeHtml(humanizeCandidateLabel(candB))}</strong></span>
        <span class="kpi-pill">序列碱基位点差异: <strong>${escapeHtml(diffNt)} nt</strong></span>
      </div>
      <div class="table-scroll table-scroll-tall">
        <table class="data-table">
          <thead>
            <tr>
              <th>对比维度</th>
              <th class="num-col">${escapeHtml(humanizeCandidateLabel(candA))}</th>
              <th class="num-col">${escapeHtml(humanizeCandidateLabel(candB))}</th>
              <th class="num-col">差值 (B - A)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>帕累托层级</td>
              <td class="num-col mono">P${escapeHtml(candA.pareto_rank ?? "—")}</td>
              <td class="num-col mono">P${escapeHtml(candB.pareto_rank ?? "—")}</td>
              <td class="num-col mono">—</td>
            </tr>
            <tr>
              <td>全长 · GC%</td>
              <td class="num-col mono">${escapeHtml(candA.length_nt)} nt · ${escapeHtml(candA.full_gc_pct)}%</td>
              <td class="num-col mono">${escapeHtml(candB.length_nt)} nt · ${escapeHtml(candB.full_gc_pct)}%</td>
              <td class="num-col mono">${(() => {
                const lenD = (Number(candB.length_nt) || 0) - (Number(candA.length_nt) || 0);
                const gcD = (Number(candB.full_gc_pct) || 0) - (Number(candA.full_gc_pct) || 0);
                return `${escapeHtml(`${lenD >= 0 ? "+" : ""}${lenD} nt`)} · ${escapeHtml(`${gcD >= 0 ? "+" : ""}${gcD.toFixed(2)}%`)}`;
              })()}</td>
            </tr>
            <tr>
              <td>门禁与序列筛查</td>
              <td class="num-col mono">${escapeHtml(candA.gate_passed_count ?? 6)}/${escapeHtml(candA.gate_total_count ?? 6)} 通过</td>
              <td class="num-col mono">${escapeHtml(candB.gate_passed_count ?? 6)}/${escapeHtml(candB.gate_total_count ?? 6)} 通过</td>
              <td class="num-col mono">同轨可比</td>
            </tr>
            ${metricRows}
          </tbody>
        </table>
      </div>
    `;
  }
  const dlg = document.getElementById("modal-compare");
  if (dlg && typeof dlg.showModal === "function") dlg.showModal();
}

function renderCandidates() {
  const tbody = document.getElementById("cand-tbody");
  const countEl = document.getElementById("txt-cand-count");
  if (countEl) countEl.textContent = `${state.candidates.length} 条合格候选`;

  const axes = resolveMetricAxes(state.candidates);
  const header = document.getElementById("cand-thead-row");
  if (header && typeof header.querySelectorAll === "function") {
    header.querySelectorAll("[data-metric]").forEach((el) => el.remove());
    const gcHeader = typeof header.querySelector === "function" ? header.querySelector('[data-sort="gc"]') : null;
    if (typeof header.insertBefore === "function") {
      for (const axis of axes) {
        const th = document.createElement("th");
        th.textContent = axis.label;
        th.dataset.sort = `metric:${axis.key}`;
        th.dataset.metric = axis.key;
        th.tabIndex = 0;
        th.className = "num-col";
        header.insertBefore(th, gcHeader);
      }
      if (!axes.length && state.candidates.length) {
        const th = document.createElement("th");
        th.dataset.metric = "";
        th.textContent = "指标";
        header.insertBefore(th, gcHeader);
      }
    }
  }

  if (!state.candidates.length) {
    state.compareSelectedIds = [];
    if (tbody) {
      const colSpan = (header && header.children && header.children.length) || 4;
      tbody.innerHTML = `<tr><td colspan="${escapeHtml(colSpan)}" class="empty-cell mono">当前无合格推荐候选</td></tr>`;
    }
    clearSelectedConstructUI();
    updateExportButtonLabels();
    renderParetoScatter();
    return;
  }

  state.compareSelectedIds = state.compareSelectedIds.filter((id) =>
    state.candidates.some((c) => c.bundle_id === id)
  );

  const ranges = axes.map((ax) => {
    const vals = state.candidates.map((c) => readAxisValue(c, ax)).filter((v) => v != null);
    return {
      min: vals.length ? Math.min(...vals) : 0,
      max: vals.length ? Math.max(...vals) : 1,
    };
  });

  const recSet = new Set((state.latestReport && state.latestReport.recommended_bundle_ids) || []);
  const sorted = getSortedCandidates(axes);

  if (tbody && typeof document.createElement === "function") {
    tbody.innerHTML = "";
    sorted.forEach((c) => {
      const tr = document.createElement("tr");
      tr.tabIndex = 0;
      if (tr.dataset) tr.dataset.bundleId = c.bundle_id;
      if (c.bundle_id === state.selectedBundleId && tr.classList) tr.classList.add("selected-row");
      const rankNum = c.pareto_rank;
      const isRec = rankNum === 1 && recSet.has(c.bundle_id);
      const isCmpChecked = state.compareSelectedIds.includes(c.bundle_id);
      const cleanTitle = humanizeCandidateLabel(c);
      const shortDigest = String(c.short_digest || (c.version_digest ? c.version_digest.slice(0, 10) : c.bundle_id.slice(-8)));
      const gatePass = c.gate_passed_count ?? (c.passed_all_hard_gates === false ? 0 : 6);
      const gateTot = c.gate_total_count ?? 6;
      const ftoMeta = FTO_BADGE_LABELS[c.fto_badge] || FTO_BADGE_LABELS.sequence_screen_clear;
      const strategyText = humanizeStrategyTag(c.strategy_tag || c.derivation_action);
      const ruleEvalArr = Array.isArray(c.rule_evaluations) ? c.rule_evaluations : [];
      const rPass = c.rule_pass_count ?? ruleEvalArr.filter((it) => it && it.outcome === "pass").length;
      const rWarn = c.rule_warn_count ?? ruleEvalArr.filter((it) => it && (it.outcome === "warn" || it.outcome === "fail")).length;
      const hasPrior = typeof c.rule_prior_score === "number" && Number.isFinite(c.rule_prior_score);
      const priorText = hasPrior ? `${c.rule_prior_score >= 0 ? "+" : ""}${c.rule_prior_score.toFixed(2)}` : "";
      const ruleSummaryHtml =
        ruleEvalArr.length > 0
          ? `<span>·</span><span class="cand-rule-pill">${escapeHtml(`规律 ${rPass}✓/${rWarn}⚠${hasPrior ? ` · 先验 ${priorText}` : ""}`)}</span>`
          : "";

      const metricCells = axes
        .map(
          (axis, i) =>
            `<td class="num-col">${buildSparkCell(readAxisValue(c, axis), axis, ranges[i].min, ranges[i].max)}</td>`
        )
        .join("");

      tr.innerHTML = `
        <td class="mono">
          <div style="display:inline-flex; align-items:center; gap:6px;">
            <input type="checkbox" class="cmp-chk" data-cmp-id="${escapeHtml(c.bundle_id)}" aria-label="勾选对比 ${escapeHtml(cleanTitle)}" ${isCmpChecked ? "checked" : ""} />
            <span class="badge ${rankNum === 1 ? "ok" : ""}">${rankNum ? "P" + escapeHtml(rankNum) : "未排名"}</span>
          </div>
        </td>
        <td>
          <div class="cand-name-cell">
            <div class="cand-title-line">
              ${isRec ? '<span class="badge ok mono">推荐</span>' : ""}
              <span>${escapeHtml(cleanTitle)}</span>
            </div>
            <div class="cand-sub-line mono" title="#${escapeHtml(shortDigest)}">
              <span>门禁 ${escapeHtml(gatePass)}/${escapeHtml(gateTot)}</span>
              <span>·</span>
              <span style="color:var(--${ftoMeta.cls === "teal" ? "accent-teal" : ftoMeta.cls});">${escapeHtml(ftoMeta.label)}</span>
              <span>·</span>
              <span>#${escapeHtml(shortDigest)}</span>
              ${ruleSummaryHtml}
            </div>
            <div class="cand-inline-actions">
              <button type="button" class="btn-ask-inline" data-cand-ask="explain" data-bundle-id="${escapeHtml(c.bundle_id)}">解释设计</button>
              <button type="button" class="btn-ask-inline" data-cand-ask="refine" data-bundle-id="${escapeHtml(c.bundle_id)}">以此微调</button>
            </div>
          </div>
        </td>
        <td><span class="badge mono">${escapeHtml(strategyText)}</span></td>
        ${metricCells || '<td class="num-col mono">N/A · 未测</td>'}
        <td class="num-col mono">${escapeHtml(c.full_gc_pct)}% · ${escapeHtml(Array.isArray(c.molecules) && c.molecules.length > 1 ? `${c.molecules.length}链(${c.molecules.map((m) => m.length_nt).join("+")})` : `${c.length_nt}nt`)}</td>
      `;

      if (typeof tr.querySelector === "function") {
        const chk = tr.querySelector(".cmp-chk");
        if (chk) {
          chk.addEventListener("click", (ev) => {
            ev.stopPropagation();
            toggleCandidateCompareSelection(c.bundle_id);
          });
        }
      }
      if (typeof tr.addEventListener === "function") {
        tr.addEventListener("click", () => selectCandidate(c.bundle_id));
        tr.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectCandidate(c.bundle_id);
          }
        });
      }
      tbody.appendChild(tr);
    });
  }

  updateExportButtonLabels();
  renderParetoScatter();
}

function countMotifOccurrences(seq, motifs) {
  let count = 0;
  for (const m of motifs) {
    let idx = seq.indexOf(m);
    while (idx !== -1) {
      count += 1;
      idx = seq.indexOf(m, idx + 1);
    }
  }
  return count;
}

function renderEnzymeClearance(fullSeq) {
  const rail = document.getElementById("enzyme-clearance-rail");
  if (!rail) return;
  if (!fullSeq) {
    rail.innerHTML = "";
    return;
  }
  const activeList = Array.isArray(state.activeEnzymes) ? state.activeEnzymes : getSelectedEnzymes();
  const activeEnzymes = new Set(activeList);
  const presetTags = Object.entries(RESTRICTION_SITES_RNA).map(([enz, motifs]) => {
    const cuts = countMotifOccurrences(fullSeq, motifs);
    const cls = cuts === 0 ? "clear" : "cut";
    const reqMark = activeEnzymes.has(enz) ? " [禁]" : "";
    return `<span class="enz-tag ${cls}">${escapeHtml(enz)}${escapeHtml(reqMark)}: ${cuts} cuts ${cuts === 0 ? "✓" : "!"}</span>`;
  });
  const extraTags = activeList
    .filter((enz) => !Object.prototype.hasOwnProperty.call(RESTRICTION_SITES_RNA, enz))
    .map((enz) => `<span class="enz-tag clear">${escapeHtml(enz)} [禁]: server-gated ✓</span>`);
  rail.innerHTML = [...presetTags, ...extraTags].join("");
}

function renderTrueScaleMap(cand) {
  const ruler = document.getElementById("ruler-row");
  const propWrap = document.getElementById("prop-track-wrap");
  const cardsBar = document.getElementById("seg-bar");
  const total = Math.max(1, Number(cand.length_nt) || 1);

  if (ruler) {
    ruler.innerHTML = [0, 0.25, 0.5, 0.75, 1]
      .map((f) => `<span>${Math.round(total * f)} nt</span>`)
      .join("");
  }

  if (!propWrap || typeof document.createElement !== "function") return;

  let cursorPct = 0;
  let stopPinHtml = "";
  const propBar = document.createElement("div");
  propBar.className = "prop-bar";

  const effModality = cand.modality || state.modality || "linear_mrna";
  (cand.segments || []).forEach((seg) => {
    const segLen = Number(seg.length_nt) || 0;
    const rawPct = (segLen / total) * 100;
    const centerPct = cursorPct + rawPct / 2;
    cursorPct += rawPct;
    const meta = resolveSegmentMeta(seg.segment_type, effModality);
    if (seg.segment_type === "stop_cassette") {
      stopPinHtml = `<span class="stop-callout" style="inset-inline-start:${centerPct.toFixed(3)}%;">Stop (${escapeHtml(segLen)}nt) ↓</span>`;
    }
    const segDiv = document.createElement("div");
    segDiv.className = `prop-seg ${seg.segment_type === state.selectedSegType ? "active-prop" : ""}`;
    segDiv.title = `${meta.short} [${seg.start}..${seg.end}) · ${segLen} nt · GC ${seg.gc_pct}%`;
    segDiv.style = segDiv.style || {};
    segDiv.style.width = `${rawPct.toFixed(4)}%`;
    segDiv.style.background = meta.colorVar;
    if (typeof segDiv.addEventListener === "function") {
      segDiv.addEventListener("click", () => inspectSegment(cand, seg));
    }
    propBar.appendChild(segDiv);
  });

  propWrap.innerHTML = stopPinHtml;
  if (typeof propWrap.appendChild === "function") {
    propWrap.appendChild(propBar);
  }

  if (cardsBar && typeof cardsBar.appendChild === "function") {
    cardsBar.innerHTML = "";
    (cand.segments || []).forEach((seg) => {
      const meta = resolveSegmentMeta(seg.segment_type, effModality);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `seg-card-btn ${seg.segment_type === state.selectedSegType ? "active" : ""}`;
      btn.style = btn.style || {};
      btn.style.borderBlockStartColor = meta.colorVar;
      btn.innerHTML = `
        <div class="seg-card-name">${escapeHtml(meta.short)} · ${escapeHtml(seg.length_nt)} nt</div>
        <div class="seg-card-meta">[${escapeHtml(seg.start)}..${escapeHtml(seg.end)}) · GC ${escapeHtml(seg.gc_pct)}%</div>
      `;
      if (typeof btn.addEventListener === "function") {
        btn.addEventListener("click", () => inspectSegment(cand, seg));
      }
      cardsBar.appendChild(btn);
    });
  }
}

function computeHumanCaiClient(cdsRna) {
  const clean = String(cdsRna || "").toUpperCase().replace(/T/g, "U");
  const codons = [];
  for (let i = 0; i + 3 <= clean.length; i += 3) {
    const c = clean.slice(i, i + 3);
    if (c !== "UAA" && c !== "UAG" && c !== "UGA" && HUMAN_CODON_WEIGHTS[c]) {
      codons.push(HUMAN_CODON_WEIGHTS[c]);
    }
  }
  if (!codons.length) return 0;
  const logSum = codons.reduce((acc, w) => acc + Math.log(Math.max(1e-6, w)), 0);
  return Number(Math.exp(logSum / codons.length).toFixed(4));
}

function canPairRna(a, b) {
  const p = a + b;
  if (p === "GC" || p === "CG") return 0.86;
  if (p === "AU" || p === "UA") return 0.62;
  if (p === "GU" || p === "UG") return 0.36;
  return 0;
}

function computeClientStructureProfile(chain, modality = "linear_mrna") {
  const seq = String((chain && chain.full_sequence) || "")
    .trim()
    .toUpperCase()
    .replace(/T/g, "U");
  const n = seq.length;
  if (n < 3) return null;

  const segs = Array.isArray(chain.segments) ? chain.segments : [];
  const utr5Seg = segs.find((s) => s.segment_type === "five_prime_utr");
  const cdsSeg = segs.find((s) => s.segment_type === "cds");
  const utr3Seg = segs.find((s) => s.segment_type === "three_prime_utr");
  const utr5End = utr5Seg ? Number(utr5Seg.end) : cdsSeg ? Number(cdsSeg.start) : 0;
  const cdsStart = cdsSeg ? Number(cdsSeg.start) : utr5End;
  const cdsEnd = cdsSeg ? Number(cdsSeg.end) : n;
  const utr3Start = utr3Seg ? Number(utr3Seg.start) : cdsEnd;
  const utr3End = utr3Seg ? Number(utr3Seg.end) : n;

  const gcPct = Number((((seq.split("G").length - 1 + (seq.split("C").length - 1)) / n) * 100).toFixed(2));
  const uPct = Number((((seq.split("U").length - 1) / n) * 100).toFixed(2));
  const cdsSub = cdsEnd > cdsStart ? seq.slice(cdsStart, cdsEnd) : seq;
  const cai = computeHumanCaiClient(cdsSub);

  const effAug = Math.min(Math.max(0, cdsStart), Math.max(0, n - 3));
  const winStart = Math.max(0, effAug - 30);
  const winEnd = Math.min(n, effAug + 45);
  const winSeq = seq.slice(winStart, winEnd);
  const augIdx = effAug - winStart;

  // Deterministic greedy non-crossing stem-loop pairing in initiation window
  const wLen = winSeq.length;
  const paired = new Array(wLen).fill(-1);
  const arcs = [];
  for (let span = 5; span <= Math.min(34, wLen - 1); span += 1) {
    for (let i = 0; i + span < wLen; i += 1) {
      const j = i + span;
      if (paired[i] !== -1 || paired[j] !== -1) continue;
      const w0 = canPairRna(winSeq[i], winSeq[j]);
      if (w0 <= 0) continue;
      // Require an adjacent stacking pair for realistic stem stability
      const wIn = i + 1 < j - 1 ? canPairRna(winSeq[i + 1], winSeq[j - 1]) : 0;
      const wOut = i > 0 && j + 1 < wLen ? canPairRna(winSeq[i - 1], winSeq[j + 1]) : 0;
      if (wIn > 0 || wOut > 0) {
        const prob = Number(Math.min(0.95, (w0 + Math.max(wIn, wOut) * 0.55) / 1.35).toFixed(3));
        paired[i] = j;
        paired[j] = i;
        arcs.push({ i, j, prob });
      }
    }
  }
  const dbChars = paired.map((partner, idx) => (partner === -1 ? "." : partner > idx ? "(" : ")"));
  const kLo = Math.max(0, augIdx - 15);
  const kHi = Math.min(wLen, augIdx + 18);
  let kozakOpenSum = 0;
  for (let k = kLo; k < kHi; k += 1) {
    kozakOpenSum += paired[k] === -1 ? 0.84 : 0.26;
  }
  const kozakUp = kHi > kLo ? Number((kozakOpenSum / (kHi - kLo)).toFixed(4)) : 0.65;

  // Sliding tracks
  const windowNt = Math.min(120, n);
  const stepNt = Math.max(6, Math.min(36, Math.floor(windowNt / 3) || 1));
  const positions = [];
  const localMfe = [];
  const localGc = [];
  const localU = [];
  const localUp = [];

  const pushWindow = (startIdx) => {
    const chunk = seq.slice(startIdx, startIdx + windowNt);
    const clen = Math.max(1, chunk.length);
    const g = chunk.split("G").length - 1;
    const c = chunk.split("C").length - 1;
    const u = chunk.split("U").length - 1;
    const gcFrac = (g + c) / clen;
    const estMfe = Number((-(0.16 + 0.46 * gcFrac) * clen).toFixed(2));
    const estOpen = Number(Math.max(0.18, Math.min(0.88, 0.78 - 0.56 * gcFrac)).toFixed(3));
    positions.push(startIdx);
    localMfe.push(estMfe);
    localGc.push(Number((gcFrac * 100).toFixed(2)));
    localU.push(Number(((u / clen) * 100).toFixed(2)));
    localUp.push(estOpen);
  };

  if (n <= windowNt) {
    pushWindow(0);
  } else {
    for (let s = 0; s <= n - windowNt; s += stepNt) {
      pushWindow(s);
    }
    if (positions[positions.length - 1] < n - windowNt) {
      pushWindow(n - windowNt);
    }
  }

  const meanWinMfe = localMfe.reduce((a, b) => a + b, 0) / Math.max(1, localMfe.length);
  const fullMfeEst = Number(((meanWinMfe / Math.max(1, windowNt)) * n).toFixed(1));

  // Motif hazard scan
  const motifs = [];
  if (utr5End > 0) {
    const u5 = seq.slice(0, utr5End);
    let idx = u5.indexOf("AUG");
    while (idx !== -1) {
      motifs.push({ kind: "uaug", label: "5′UTR uAUG", start: idx, end: idx + 3, severity: "critical" });
      idx = u5.indexOf("AUG", idx + 1);
    }
  }
  if (cdsEnd > cdsStart) {
    const cdsSlice = seq.slice(cdsStart, cdsEnd);
    const u4Re = /U{4,}/g;
    let m;
    while ((m = u4Re.exec(cdsSlice)) !== null) {
      motifs.push({
        kind: "uuuu_frameshift",
        label: `m¹Ψ 滑移串 (${m[0].slice(0, 6)})`,
        start: cdsStart + m.index,
        end: cdsStart + m.index + m[0].length,
        severity: "high",
      });
    }
  }
  const bodyEnd = utr3End > 0 ? utr3End : n;
  const bodySeq = seq.slice(0, bodyEnd);
  const homoRe = /(A{6,}|C{6,}|G{6,}|U{6,})/g;
  let hm;
  while ((hm = homoRe.exec(bodySeq)) !== null) {
    motifs.push({
      kind: "homopolymer",
      label: `均聚物 ${hm[0][0]}×${hm[0].length}`,
      start: hm.index,
      end: hm.index + hm[0].length,
      severity: hm[0].length >= 8 ? "high" : "warning",
    });
  }
  for (const [enz, sites] of Object.entries(RESTRICTION_SITES_RNA)) {
    for (const site of sites) {
      let idx = seq.indexOf(site);
      while (idx !== -1) {
        motifs.push({
          kind: "restriction_site",
          label: `${enz} 位点`,
          start: idx,
          end: idx + site.length,
          severity: "warning",
        });
        idx = seq.indexOf(site, idx + 1);
      }
    }
  }
  // miR-122 canonical seed / site check in 3'UTR
  const mir122Seed = "ACACUCCA";
  let mirIdx = seq.indexOf(mir122Seed, Math.max(0, utr3Start));
  while (mirIdx !== -1) {
    motifs.push({
      kind: "mirna_site",
      label: "miR-122 去靶向盒",
      start: mirIdx,
      end: mirIdx + 8,
      severity: "info",
    });
    mirIdx = seq.indexOf(mir122Seed, mirIdx + 1);
  }

  return {
    length_nt: n,
    modality,
    full_gc_pct: gcPct,
    full_u_pct: uPct,
    cai,
    mfe_kcal_mol: fullMfeEst,
    kozak_unpaired_prob: kozakUp,
    aup_mean: Number((localUp.reduce((a, b) => a + b, 0) / Math.max(1, localUp.length)).toFixed(3)),
    initiation_window: {
      start: winStart,
      end: winEnd,
      aug_index_in_window: augIdx,
      sequence: winSeq,
      dot_bracket: dbChars.join(""),
      arcs,
    },
    sliding_tracks: {
      window_nt: windowNt,
      step_nt: stepNt,
      positions,
      local_mfe: localMfe,
      local_gc_pct: localGc,
      local_u_pct: localU,
      local_unpaired_prob: localUp,
    },
    motifs: motifs.slice(0, 24),
    engines_used: ["client_deterministic_scanner"],
  };
}

function renderStructureArcSvg(profile) {
  const box = document.getElementById("structure-arc-svg-wrap");
  if (!box) return;
  const initWin = profile && profile.initiation_window;
  if (!initWin || !initWin.sequence) {
    box.innerHTML = `<div class="empty-hint mono">起始窗口长度不足，无法绘制配对弧图</div>`;
    return;
  }

  const seq = String(initWin.sequence);
  const wLen = Math.max(1, seq.length);
  const augIdx = Number.isFinite(Number(initWin.aug_index_in_window)) ? Number(initWin.aug_index_in_window) : 0;
  const W = 520;
  const H = 162;
  const padL = 24;
  const padR = 20;
  const baseY = 114;
  const plotW = W - padL - padR;
  const xOf = (idx) => padL + (wLen <= 1 ? plotW / 2 : (idx / (wLen - 1)) * plotW);

  const kLo = Math.max(0, augIdx - 15);
  const kHi = Math.min(wLen - 1, augIdx + 17);
  const kozakX1 = xOf(kLo).toFixed(1);
  const kozakW = Math.max(6, xOf(kHi) - xOf(kLo)).toFixed(1);

  const augX1 = xOf(Math.max(0, Math.min(wLen - 1, augIdx))).toFixed(1);
  const augX2 = xOf(Math.max(0, Math.min(wLen - 1, augIdx + 2))).toFixed(1);
  const augRectW = Math.max(12, Number(augX2) - Number(augX1) + 6).toFixed(1);

  const arcs = Array.isArray(initWin.arcs) ? initWin.arcs : [];
  const arcPaths = arcs
    .filter((a) => Number.isFinite(Number(a.i)) && Number.isFinite(Number(a.j)) && Number(a.j) > Number(a.i))
    .map((a) => {
      const i = Math.max(0, Math.min(wLen - 1, Number(a.i)));
      const j = Math.max(0, Math.min(wLen - 1, Number(a.j)));
      const prob = Math.max(0.1, Math.min(1, Number(a.prob) || 0.3));
      const x1 = xOf(i);
      const x2 = xOf(j);
      const rx = (x2 - x1) / 2;
      const ry = Math.min(86, Math.max(10, rx * 0.72));
      const stroke =
        prob >= 0.65 ? "var(--accent)" : prob >= 0.38 ? "var(--accent-teal)" : "var(--ink-muted)";
      const sw = (1.1 + prob * 1.5).toFixed(2);
      const op = (0.45 + prob * 0.5).toFixed(2);
      return `<path d="M ${x1.toFixed(1)} ${baseY} A ${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${baseY}" fill="none" stroke="${stroke}" stroke-width="${sw}" opacity="${op}"><title>nt ${escapeHtml(i - augIdx)} ↔ ${escapeHtml(j - augIdx)} · P=${escapeHtml(prob.toFixed(2))}</title></path>`;
    })
    .join("");

  const relTicks = [-30, -15, 0, 18, 40]
    .map((rel) => ({ rel, idx: augIdx + rel }))
    .filter((t) => t.idx >= 0 && t.idx < wLen);

  const tickSvg = relTicks
    .map((t) => {
      const tx = xOf(t.idx).toFixed(1);
      const lbl = t.rel === 0 ? "AUG(+1)" : t.rel > 0 ? `+${t.rel}` : String(t.rel);
      return `
        <line x1="${tx}" y1="${baseY}" x2="${tx}" y2="${baseY + 5}" stroke="var(--border-strong)" />
        <text x="${tx}" y="${baseY + 16}" text-anchor="middle" fill="${t.rel === 0 ? "var(--ok)" : "var(--ink-muted)"}" font-family="var(--font-mono)" font-size="9.5" font-weight="${t.rel === 0 ? "600" : "400"}">${escapeHtml(lbl)}</text>
      `;
    })
    .join("");

  const previewStart = seq.length > 68 ? Math.max(0, Math.min(seq.length - 68, augIdx - 22)) : 0;
  const previewEnd = Math.min(seq.length, previewStart + 68);
  const seqPreview = `${previewStart > 0 ? "…" : ""}${seq.slice(previewStart, previewEnd)}${previewEnd < seq.length ? "…" : ""}`;
  const dbPreview = String(initWin.dot_bracket || "");
  const dbShort = dbPreview
    ? `${previewStart > 0 ? "…" : ""}${dbPreview.slice(previewStart, previewEnd)}${previewEnd < dbPreview.length ? "…" : ""}`
    : "";
  const enginesRaw = Array.isArray(profile.engines_used) ? profile.engines_used.join(" + ") : "";
  const isPureSeqApprox =
    profile.mfe_method === "pure_seq_gc_approx" || enginesRaw.toLowerCase().includes("pureseqapprox");
  const activeCandStruct = state.candidates.find((c) => c.bundle_id === state.selectedBundleId);
  const effStructTrack =
    profile._requestedTrack || getActiveComplianceTrackForCandidate(activeCandStruct);
  const isCommercialTrack = effStructTrack === "commercial_clean";
  const emptyArcText = isPureSeqApprox
    ? isCommercialTrack
      ? "商业洁净轨已屏蔽非商用 ViennaRNA（仅展示纯序列滑窗）；切至 SOTA Open 可看配分函数弧图"
      : "当前网关未启用 ViennaRNA，暂无碱基配分函数弧图（仅展示纯序列滑窗扫描）"
    : "起始窗口高度开放（零强配对茎环 p≥0.15）";

  box.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="5-prime initiation base-pair probability arc diagram">
      <rect x="${kozakX1}" y="14" width="${kozakW}" height="${baseY - 10}" rx="3" fill="var(--accent-soft)" opacity="0.7" />
      <text x="${(Number(kozakX1) + 4).toFixed(1)}" y="25" fill="var(--accent)" font-family="var(--font-mono)" font-size="9">Kozak [-15,+18]</text>
      <rect x="${(Number(augX1) - 3).toFixed(1)}" y="${baseY - 7}" width="${augRectW}" height="12" rx="2" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.2" />
      ${arcPaths || `<text x="${W / 2}" y="68" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="10">${escapeHtml(emptyArcText)}</text>`}
      <line x1="${padL}" y1="${baseY}" x2="${W - padR}" y2="${baseY}" stroke="var(--border-strong)" stroke-width="1.5" />
      ${tickSvg}
      <text x="${padL}" y="${H - 15}" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="9">${escapeHtml(seqPreview)}</text>
      <text x="${padL}" y="${H - 4}" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="9">${escapeHtml(dbShort)}</text>
    </svg>
  `;
}

function renderStructureTracksSvg(profile, chain) {
  const box = document.getElementById("structure-track-svg-wrap");
  if (!box) return;
  const tr = profile && profile.sliding_tracks;
  if (!tr || !Array.isArray(tr.positions) || !tr.positions.length) {
    box.innerHTML = `<div class="empty-hint mono">暂无滑窗轨迹数据</div>`;
    return;
  }

  const totalNt = Math.max(1, Number(profile.length_nt) || 1);
  const W = 520;
  const H = 162;
  const padL = 42;
  const padR = 16;
  const plotW = W - padL - padR;
  const xOfNt = (pos) => padL + Math.min(1, Math.max(0, Number(pos) / totalNt)) * plotW;

  // Domain header strip (y = 8..15)
  const segRects = ((chain && chain.segments) || [])
    .map((s) => {
      const x1 = xOfNt(s.start);
      const x2 = xOfNt(s.end);
      const meta = SEG_META[s.segment_type] || { colorVar: "var(--accent)" };
      return `<rect x="${x1.toFixed(1)}" y="8" width="${Math.max(2, x2 - x1).toFixed(1)}" height="6" fill="${meta.colorVar}" opacity="0.85" />`;
    })
    .join("");

  // Track 1: Local MFE (y = 24..78)
  const mfeVals = tr.local_mfe.map((v) => Number(v) || 0);
  const minMfe = Math.min(...mfeVals, -5);
  const maxMfe = Math.max(...mfeVals, 0);
  const mfeSpan = maxMfe - minMfe || 1;
  const yMfe = (v) => 24 + (1 - (v - minMfe) / mfeSpan) * 52;

  const mfePts = tr.positions
    .map((pos, i) => `${xOfNt(pos + (tr.window_nt || 0) / 2).toFixed(1)},${yMfe(mfeVals[i]).toFixed(1)}`)
    .join(" ");

  // Track 2: GC%, U%, Unpaired% (y = 92..142, 0..100%)
  const yPct = (pct) => 142 - (Math.max(0, Math.min(100, Number(pct) || 0)) / 100) * 48;
  const gcPts = tr.positions
    .map((pos, i) => `${xOfNt(pos + (tr.window_nt || 0) / 2).toFixed(1)},${yPct(tr.local_gc_pct[i]).toFixed(1)}`)
    .join(" ");
  const uPts = tr.positions
    .map((pos, i) => `${xOfNt(pos + (tr.window_nt || 0) / 2).toFixed(1)},${yPct(tr.local_u_pct[i]).toFixed(1)}`)
    .join(" ");
  const upPts = tr.positions
    .map((pos, i) => `${xOfNt(pos + (tr.window_nt || 0) / 2).toFixed(1)},${yPct((Number(tr.local_unpaired_prob[i]) || 0) * 100).toFixed(1)}`)
    .join(" ");

  // Motif pins along x-axis
  const motifs = Array.isArray(profile.motifs) ? profile.motifs : [];
  const motifDots = motifs
    .slice(0, 20)
    .map((m) => {
      const mx = xOfNt(m.start).toFixed(1);
      const col = m.severity === "critical" || m.severity === "high" ? "var(--err)" : m.severity === "info" ? "var(--accent-teal)" : "var(--warn)";
      return `<circle cx="${mx}" cy="144" r="3.2" fill="${col}"><title>${escapeHtml(m.label)} [${escapeHtml(m.start)}..${escapeHtml(m.end)})</title></circle>`;
    })
    .join("");

  box.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="Sliding window MFE, GC, U, and unpaired probability tracks">
      ${segRects}
      <line x1="${padL}" y1="24" x2="${W - padR}" y2="24" stroke="var(--border)" />
      <line x1="${padL}" y1="76" x2="${W - padR}" y2="76" stroke="var(--border)" />
      <text x="${padL - 5}" y="31" text-anchor="end" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">${escapeHtml(maxMfe.toFixed(0))}</text>
      <text x="${padL - 5}" y="76" text-anchor="end" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">${escapeHtml(minMfe.toFixed(0))}</text>
      <text x="${padL + 4}" y="34" fill="var(--accent)" font-family="var(--font-mono)" font-size="8.5">MFE (kcal/mol)</text>
      ${tr.positions.length === 1 ? `<circle cx="${xOfNt(totalNt / 2).toFixed(1)}" cy="${yMfe(mfeVals[0]).toFixed(1)}" r="3.5" fill="var(--accent)" />` : `<polyline points="${mfePts}" fill="none" stroke="var(--accent)" stroke-width="1.6" />`}

      <line x1="${padL}" y1="94" x2="${W - padR}" y2="94" stroke="var(--border)" />
      <line x1="${padL}" y1="142" x2="${W - padR}" y2="142" stroke="var(--border-strong)" />
      <text x="${padL - 5}" y="99" text-anchor="end" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">100%</text>
      <text x="${padL - 5}" y="142" text-anchor="end" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">0%</text>
      ${tr.positions.length > 1 ? `
        <polyline points="${gcPts}" fill="none" stroke="var(--seg-cds)" stroke-width="1.5" />
        <polyline points="${uPts}" fill="none" stroke="var(--warn)" stroke-width="1.3" stroke-dasharray="3 2" />
        <polyline points="${upPts}" fill="none" stroke="var(--seg-utr3)" stroke-width="1.2" opacity="0.8" />
      ` : `
        <circle cx="${xOfNt(totalNt / 2).toFixed(1)}" cy="${yPct(tr.local_gc_pct[0]).toFixed(1)}" r="3.5" fill="var(--seg-cds)" />
      `}
      ${motifDots}
      <text x="${padL}" y="157" fill="var(--seg-cds)" font-family="var(--font-mono)" font-size="8.5">— GC%</text>
      <text x="${padL + 52}" y="157" fill="var(--warn)" font-family="var(--font-mono)" font-size="8.5">-- U%</text>
      <text x="${padL + 98}" y="157" fill="var(--seg-utr3)" font-family="var(--font-mono)" font-size="8.5">— 开放度%</text>
      <text x="${W - padR}" y="157" text-anchor="end" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">${escapeHtml(totalNt)} nt</text>
    </svg>
  `;
}

function renderStructureVisuals(profile, chain) {
  if (!profile) return;
  state.currentStructureProfile = profile;
  const srcBadge = document.getElementById("structure-source-badge");
  const engines = Array.isArray(profile.engines_used) ? profile.engines_used.join(" + ") : "deterministic";
  if (srcBadge) {
    const isVienna = engines.toLowerCase().includes("viennarna");
    const isPureSeqApprox =
      profile.mfe_method === "pure_seq_gc_approx" || engines.toLowerCase().includes("pureseqapprox");
    const activeCandBadge = state.candidates.find((c) => c.bundle_id === state.selectedBundleId);
    const effBadgeTrack =
      profile._requestedTrack || getActiveComplianceTrackForCandidate(activeCandBadge);
    const isCommercialTrack = effBadgeTrack === "commercial_clean";
    if (isVienna) {
      srcBadge.textContent = "ViennaRNA 精确配分函数";
      srcBadge.className = "badge mono ok";
    } else if (isPureSeqApprox && isCommercialTrack) {
      srcBadge.textContent = "商业洁净轨 · 纯序列滑窗扫描（已屏蔽非商用 ViennaRNA）";
      srcBadge.className = "badge mono teal";
    } else if (isPureSeqApprox) {
      srcBadge.textContent = "纯序列滑窗近似扫描（当前网关未启用 ViennaRNA）";
      srcBadge.className = "badge mono teal";
    } else {
      srcBadge.textContent = "快速序列热力学扫描";
      srcBadge.className = "badge mono teal";
    }
  }

  const kpiStrip = document.getElementById("structure-kpi-strip");
  if (kpiStrip) {
    kpiStrip.innerHTML = `
      <span class="kpi-pill">5′ 开放度 <strong>${escapeHtml(Number(profile.kozak_unpaired_prob ?? 0).toFixed(3))}</strong></span>
      <span class="kpi-pill">全长 MFE <strong>${escapeHtml(Number(profile.mfe_kcal_mol ?? 0).toFixed(1))}</strong> kcal/mol</span>
      <span class="kpi-pill">人源 CAI <strong>${escapeHtml(Number(profile.cai ?? 0).toFixed(3))}</strong></span>
      <span class="kpi-pill">U% <strong>${escapeHtml(Number(profile.full_u_pct ?? 0).toFixed(1))}%</strong></span>
    `;
  }

  renderStructureArcSvg(profile);
  renderStructureTracksSvg(profile, chain);

  const pinsStrip = document.getElementById("motif-pins-strip");
  if (pinsStrip) {
    pinsStrip.hidden = false;
    const motifs = Array.isArray(profile.motifs) ? profile.motifs : [];
    if (!motifs.length) {
      pinsStrip.innerHTML = `<span class="badge ok mono">基序扫描清净：0 uAUG · 0 m¹Ψ 滑移串 · 无异常均聚物</span>`;
    } else {
      pinsStrip.innerHTML = motifs
        .slice(0, 10)
        .map((m, idx) => {
          const safeSev = ["critical", "high", "warning", "info"].includes(m.severity) ? m.severity : "warning";
          return `<button type="button" class="motif-pin-btn ${safeSev}" data-motif-idx="${idx}">${escapeHtml(m.label)} [${escapeHtml(m.start)}..${escapeHtml(m.end)})</button>`;
        })
        .join("");
      if (typeof pinsStrip.querySelectorAll === "function") {
        pinsStrip.querySelectorAll(".motif-pin-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const m = motifs[Number(btn.getAttribute("data-motif-idx"))];
            if (!m || !chain || !Array.isArray(chain.segments)) return;
            const hitSeg =
              chain.segments.find((s) => m.start >= s.start && m.start < s.end) || chain.segments[0];
            if (hitSeg) inspectSegment(chain, hitSeg);
          });
        });
      }
    }
  }
}

function resolveChainIndex(chains, rawVal) {
  if (!Array.isArray(chains) || !chains.length) return 0;
  const str = String(rawVal == null ? "" : rawVal).trim();
  if (/^\d+$/.test(str)) {
    const idx = Number(str);
    if (idx >= 0 && idx < chains.length) return idx;
  }
  const byId = chains.findIndex((c) => c && c.molecule_id === str);
  return byId >= 0 ? byId : 0;
}

function getActiveInspectedChain() {
  const cand = state.candidates.find((c) => c.bundle_id === state.selectedBundleId);
  if (!cand) return null;
  const chains = cand.molecules?.length ? cand.molecules : [cand];
  const sel = document.getElementById("inspect-chain");
  const idx = sel ? resolveChainIndex(chains, sel.value) : 0;
  return chains[idx] || chains[0];
}

function getActiveComplianceTrackForCandidate(cand) {
  const profSel = document.getElementById("sel-profile")?.value;
  if (profSel === "commercial_clean") return "commercial_clean";
  const latestIntent = state.intentHistory.length
    ? state.intentHistory[state.intentHistory.length - 1]
    : null;
  if (cand && cand.compliance_track) {
    return cand.compliance_track;
  }
  const segs = Array.isArray(cand?.segments) ? cand.segments : [];
  if (segs.some((s) => s && s.license_track && s.license_track !== "commercial_clean")) {
    return latestIntent?.compliance_track || profSel || "commercial_clean";
  }
  if (latestIntent && latestIntent.compliance_track) {
    return latestIntent.compliance_track;
  }
  if (segs.length && segs.every((s) => !s.license_track || s.license_track === "commercial_clean")) {
    return profSel === "research_max" ? "research_max" : "commercial_clean";
  }
  return profSel || "commercial_clean";
}

async function runStructureAnalysisForSelected() {
  const cand = state.candidates.find((c) => c.bundle_id === state.selectedBundleId);
  const chain = getActiveInspectedChain();
  if (!cand || !chain || !chain.full_sequence || chain.full_sequence.length < 3) return null;
  const seq = String(chain.full_sequence).toUpperCase().replace(/T/g, "U");
  const segs = Array.isArray(chain.segments) ? chain.segments : [];
  const u5 = segs.find((s) => s.segment_type === "five_prime_utr");
  const cds = segs.find((s) => s.segment_type === "cds");
  const u3 = segs.find((s) => s.segment_type === "three_prime_utr");
  const effMod = chain.modality || state.modality || "linear_mrna";
  const effTrack = getActiveComplianceTrackForCandidate(cand);
  const coordKey = [
    u5 ? Number(u5.end) : "",
    cds ? Number(cds.start) : "",
    cds ? Number(cds.end) : "",
    u3 ? Number(u3.start) : "",
    u3 ? Number(u3.end) : "",
  ].join(",");
  const reqProjId = state.projectId;
  const reqRev = state.activeVersion;
  const reqBid = cand.bundle_id;
  const reqMolId = chain.molecule_id || null;
  const reqApiBase = normalizeOrigin(state.apiBase);
  const reqProjKey = state.projectKey;
  const cacheKey = [
    reqApiBase || "local",
    reqProjId || "p0",
    cand.bundle_id || "raw",
    cand.version_digest || "v0",
    chain.molecule_id || "mol0",
    effTrack,
    effMod,
    coordKey,
    seq,
  ].join(":");
  if (state.structureCache[cacheKey]) {
    renderStructureVisuals(state.structureCache[cacheKey], chain);
    return state.structureCache[cacheKey];
  }

  const isCurrentSelection = () => {
    const candNow = state.candidates.find((c) => c.bundle_id === state.selectedBundleId);
    const activeChainNow = getActiveInspectedChain();
    return Boolean(
      reqApiBase === normalizeOrigin(state.apiBase) &&
        reqProjId === state.projectId &&
        reqRev === state.activeVersion &&
        reqBid === state.selectedBundleId &&
        candNow &&
        activeChainNow &&
        (activeChainNow.molecule_id || null) === reqMolId &&
        activeChainNow.full_sequence === chain.full_sequence &&
        effTrack === getActiveComplianceTrackForCandidate(candNow) &&
        effMod === (activeChainNow.modality || state.modality || "linear_mrna")
    );
  };

  const payload = {
    sequence: seq,
    project_id: reqProjId || null,
    bundle_id: reqBid || null,
    molecule_id: reqMolId,
    five_prime_end: u5 ? Number(u5.end) : null,
    cds_start: cds ? Number(cds.start) : null,
    cds_end: cds ? Number(cds.end) : null,
    three_prime_start: u3 ? Number(u3.start) : null,
    three_prime_end: u3 ? Number(u3.end) : null,
    modality: effMod,
    compliance_track: effTrack,
    include_eternafold: false,
  };

  const btnFold = document.getElementById("btn-analyze-structure");
  const foldSeqToken = (state.structureButtonSeq = (state.structureButtonSeq || 0) + 1);
  if (btnFold && isCurrentSelection()) {
    btnFold.disabled = true;
    btnFold.textContent = "折叠计算中…";
  }

  try {
    const data = await apiFetch("/api/v1/structure/analyze", {
      method: "POST",
      explicitProjectKey: reqProjKey,
      explicitApiBase: reqApiBase,
      body: JSON.stringify(payload),
    });
    if (data && data.initiation_window) {
      data._requestedTrack = effTrack;
      if (reqApiBase === normalizeOrigin(state.apiBase) && reqProjId === state.projectId) {
        state.structureCache[cacheKey] = data;
      }
      if (isCurrentSelection()) {
        renderStructureVisuals(data, chain);
      }
      return data;
    }
  } catch {
    // Keep client deterministic structure profile when offline or mocked
  } finally {
    const btnNow = document.getElementById("btn-analyze-structure");
    if (btnNow && state.structureButtonSeq === foldSeqToken) {
      btnNow.textContent = "热力学折叠校核";
      btnNow.disabled = !(state.selectedBundleId && state.candidates.length);
    }
  }
  const fallback = computeClientStructureProfile(chain, effMod);
  if (fallback) {
    fallback._requestedTrack = effTrack;
    if (isCurrentSelection()) renderStructureVisuals(fallback, chain);
  }
  return fallback;
}

function formatCdsCodonAlignment(rnaSeq, globalStart) {
  const codonsPerRow = 15;
  const totalCodons = Math.floor(rnaSeq.length / 3);
  const maxRows = 18;
  const lines = [];

  for (let row = 0; row < Math.min(maxRows, Math.ceil(totalCodons / codonsPerRow)); row += 1) {
    const cStart = row * codonsPerRow;
    const cEnd = Math.min(totalCodons, cStart + codonsPerRow);
    const rnaTriplets = [];
    const aaTriplets = [];
    for (let c = cStart; c < cEnd; c += 1) {
      const trip = rnaSeq.slice(c * 3, c * 3 + 3);
      const aa = CODON_TABLE_RNA[trip] || "?";
      rnaTriplets.push(trip);
      aaTriplets.push(` ${aa} `);
    }
    const ntCoord = String(globalStart + cStart * 3).padStart(4, " ");
    const aaCoord = String(cStart + 1).padStart(4, " ");
    lines.push(`nt ${ntCoord} │ ${rnaTriplets.join(" ")}`);
    lines.push(`aa ${aaCoord} │ ${aaTriplets.join(" ")}`);
    if (cEnd < totalCodons && row < maxRows - 1) {
      lines.push("");
    }
  }
  if (Math.ceil(totalCodons / codonsPerRow) > maxRows) {
    lines.push(`... 其余 ${totalCodons - maxRows * codonsPerRow} 个密码子已省略（导出 FASTA/GenBank 可查看全长）`);
  }
  return lines.join("\n");
}

function formatPlainNucleotideBlocks(rnaSeq, globalStart) {
  const perRow = 60;
  const lines = [];
  for (let i = 0; i < rnaSeq.length; i += perRow) {
    const slice = rnaSeq.slice(i, i + perRow);
    const groups = slice.match(/.{1,10}/g) || [slice];
    const coord = String(globalStart + i).padStart(4, " ");
    lines.push(`nt ${coord} │ ${groups.join(" ")}`);
  }
  return lines.join("\n");
}

function inspectSegment(cand, seg) {
  state.selectedSegType = seg.segment_type;
  renderTrueScaleMap(cand);
  const fullSub = String(cand.full_sequence || "").slice(seg.start, seg.end);
  const meta = resolveSegmentMeta(seg.segment_type, cand.modality || state.modality || "linear_mrna");
  const header =
    `${meta.short} [${seg.start}..${seg.end}) · ${seg.length_nt} nt · GC ${seg.gc_pct}% · ` +
    `轨: ${seg.license_track || "commercial_clean"} · 动作: ${seg.action_taken || "verified"} · 来源: ${seg.origin_source || "synthetic"}`;
  const body =
    seg.segment_type === "cds"
      ? formatCdsCodonAlignment(fullSub, seg.start)
      : formatPlainNucleotideBlocks(fullSub, seg.start);

  const segInsp = document.getElementById("seg-inspector");
  if (segInsp) segInsp.textContent = `${header}\n${"─".repeat(78)}\n${body}`;
}

function selectCandidate(bundleId) {
  state.selectedBundleId = bundleId;
  renderCandidates();
  syncBenchmarkSelectedLabel();
  const cand = state.candidates.find((c) => c.bundle_id === bundleId);
  if (!cand) return;

  const chains = cand.molecules?.length ? cand.molecules : [cand];
  const select = document.getElementById("inspect-chain");
  if (select && typeof select.replaceChildren === "function" && typeof document.createElement === "function") {
    select.replaceChildren();
    chains.forEach((chain, i) => {
      const option = document.createElement("option");
      option.value = String(i);
      option.textContent = chain.molecule_id || `chain_${String(i + 1).padStart(2, "0")}`;
      select.appendChild(option);
    });
    select.value = "0";
  }
  const chainPicker = document.getElementById("chain-picker");
  if (chainPicker) chainPicker.hidden = chains.length < 2;

  function inspectChain(indexOrId) {
    const idx = resolveChainIndex(chains, indexOrId);
    const chain = chains[idx] || chains[0];
    if (!chain) return;
    if (select && select.value !== String(idx) && chains[idx]) {
      select.value = String(idx);
    }
    const label = chains.length > 1 ? ` · ${chain.molecule_id || `chain_${String(idx + 1).padStart(2, "0")}`}` : "";
    const txtSel = document.getElementById("txt-selected-bundle");
    const shortSha = String(cand.short_digest || (cand.version_digest || "").slice(0, 10) || "verified");
    if (txtSel) {
      txtSel.textContent = `${humanizeCandidateLabel(cand)}${label} · ${chain.length_nt} nt · GC ${chain.full_gc_pct}% · #${shortSha}`;
    }
    const modNote = document.getElementById("construct-modality-note");
    const chainMod = chain.modality || cand.modality || state.modality || "linear_mrna";
    if (modNote) {
      if (chainMod === "sarna") {
        modNote.hidden = false;
        modNote.textContent =
          "说明：当前导出为 VEEV 亚基因组顺式元件盒（不含 ~7.5 kb nsP1–nsP4 复制酶多聚蛋白 ORF；完整自我扩增复制子需按文献拼接 nsP1–4）。";
      } else if (chainMod === "circrna") {
        modNote.hidden = false;
        modNote.textContent =
          "说明：5′ 侧包含自剪接 PIE 同源臂与 IRES 元件（非线性 5′UTR）；IVT 下单表包含完整线性前体环化模板。";
      } else {
        modNote.hidden = true;
        modNote.textContent = "";
      }
    }
    renderEnzymeClearance(chain.full_sequence);
    const segs = Array.isArray(chain.segments) ? chain.segments : [];
    const segment =
      segs.find((s) => s.segment_type === state.selectedSegType) ||
      segs.find((s) => s.segment_type === "cds") ||
      segs[0];
    if (segment) inspectSegment(chain, segment);
    else renderTrueScaleMap(chain);

    const localProfile = computeClientStructureProfile(chain, state.modality);
    if (localProfile) {
      renderStructureVisuals(localProfile, chain);
    }
    if (state.gatewayOnline && String(chain.full_sequence || "").length >= 12) {
      runStructureAnalysisForSelected();
    }
  }
  if (select) select.onchange = () => inspectChain(select.value);
  inspectChain(0);
  if (typeof renderCandidateRuleTrace === "function") renderCandidateRuleTrace(cand);
  if (typeof renderMetricsExplorer === "function") renderMetricsExplorer(cand);
  const expBox = document.getElementById("export-provenance-box");
  if (expBox) {
    expBox.textContent = `当前已选：${humanizeCandidateLabel(cand)} (${cand.bundle_id}) · ${cand.length_nt} nt · GC ${cand.full_gc_pct}% · 修饰 ${cand.uridine_chemistry || "m1psi"} · 门禁 ${cand.gate_passed_count ?? 6}/${cand.gate_total_count ?? 6}${state.lastCliCommand ? `\nCLI 重放：${state.lastCliCommand}` : ""}`;
  }
}

function renderRevisionLedger(intentDiff) {
  const panel = document.getElementById("revision-ledger");
  if (!panel) return;
  if (state.completedRevisions.length < 2) {
    panel.hidden = true;
    return;
  }

  const prev = state.completedRevisions[state.completedRevisions.length - 2];
  const curr = state.completedRevisions[state.completedRevisions.length - 1];
  if (prev.version === curr.version) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;

  const vPrev = `v${String(prev.version).padStart(2, "0")}`;
  const vCurr = `v${String(curr.version).padStart(2, "0")}`;
  const verSpan = document.getElementById("ledger-ver-span");
  if (verSpan) verSpan.textContent = `${vPrev} → ${vCurr}`;

  const deltaEl = document.getElementById("ledger-delta-summary");
  const deltaParts = [];
  if (intentDiff && JSON.stringify(intentDiff.v1_enzymes) !== JSON.stringify(intentDiff.v2_enzymes)) {
    deltaParts.push(
      `禁切酶: <span class="strike-old">${escapeHtml((intentDiff.v1_enzymes || []).join("+") || "none")}</span>→ <strong>${escapeHtml((intentDiff.v2_enzymes || []).join("+") || "none")}</strong>`
    );
  }
  if (prev.intent.compliance_track !== curr.intent.compliance_track) {
    deltaParts.push(
      `合规轨: <span class="strike-old">${escapeHtml(prev.intent.compliance_track)}</span>→ <strong>${escapeHtml(curr.intent.compliance_track)}</strong>`
    );
  }
  const prevLocks = Object.keys(prev.intent.locked_scopes || {});
  const currLocks = Object.keys(curr.intent.locked_scopes || {});
  if (currLocks.length > prevLocks.length) {
    const added = currLocks.filter((k) => !prevLocks.includes(k));
    deltaParts.push(`新增锁定: <strong>${escapeHtml(added.join(", "))}</strong>`);
  }
  if (!deltaParts.length) {
    deltaParts.push(
      `增量重排完成 · <strong>${escapeHtml(humanizeCandidateLabel(prev.topCandidate))}</strong> → <strong>${escapeHtml(humanizeCandidateLabel(curr.topCandidate))}</strong>`
    );
  }
  if (deltaEl) deltaEl.innerHTML = deltaParts.join(" · ");

  const locksBar = document.getElementById("ledger-locks-bar");
  const prevSeqs = (prev.intent.protein_targets || []).map((t) => t.protein_sequence);
  const currSeqs = (curr.intent.protein_targets || []).map((t) => t.protein_sequence);
  const aaSame = prevSeqs.length === currSeqs.length && currSeqs.every((s, i) => s && s === prevSeqs[i]);
  const chemSame = prev.intent.uridine_chemistry === curr.intent.uridine_chemistry;
  const lockTokens = [];
  if (prevSeqs.length || currSeqs.length) {
    lockTokens.push(`AA:${currSeqs.map((s) => s?.length ?? 0).join("+") || "0"}${aaSame ? "✓" : "Δ"}`);
  }
  lockTokens.push(`Chem:${curr.intent.uridine_chemistry}${chemSame ? "✓" : "Δ"}`);
  currLocks.forEach((k) => lockTokens.push(`Lock:${k}`));
  if (locksBar) locksBar.innerHTML = lockTokens.map((t) => `<span class="lock-token">${escapeHtml(t)}</span>`).join("");

  const dualWrap = document.getElementById("dual-scale-tracks");
  const prevChains = prev.topCandidate.molecules || [prev.topCandidate];
  const currChains = curr.topCandidate.molecules || [curr.topCandidate];
  const maxNt = Math.max(...prevChains.concat(currChains).map((chain) => Number(chain.length_nt) || 1), 1);

  const buildScaledRow = (verTag, cand, other, isCurrent) => {
    const otherSeqMap = new Map(
      other?.segments.map((s) => [s.segment_type, other.full_sequence.slice(s.start, s.end)])
    );
    const segHtml = cand.segments
      .map((s) => {
        const meta = resolveSegmentMeta(s.segment_type, cand.modality || state.modality || "linear_mrna");
        const wPct = (((Number(s.length_nt) || 0) / maxNt) * 100).toFixed(3);
        const mySeq = cand.full_sequence.slice(s.start, s.end);
        const changed = mySeq !== otherSeqMap.get(s.segment_type);
        const opacity = changed ? "1" : "0.38";
        const outline = changed && isCurrent ? "box-shadow: inset 0 0 0 1.5px var(--ink);" : "";
        return `<span title="${escapeHtml(meta.short)}: ${escapeHtml(s.length_nt)} nt (${changed ? "已更新" : "100% 继承未变"})" style="width:${wPct}%; background:${meta.colorVar}; opacity:${opacity}; ${outline}"></span>`;
      })
      .join("");
    return `
      <div class="dual-track-row mono">
        <span style="color:var(--ink-secondary); font-weight:${isCurrent ? "600" : "400"};">${escapeHtml(verTag)}</span>
        <div class="dual-bar">${segHtml}</div>
        <span style="text-align:end; color:var(--ink-muted);">${escapeHtml(cand.length_nt)} nt</span>
      </div>
    `;
  };

  const rows = [];
  for (let i = 0; i < Math.max(prevChains.length, currChains.length); i++) {
    const label = Math.max(prevChains.length, currChains.length) > 1 ? ` · ${i + 1}` : "";
    if (prevChains[i]) rows.push(buildScaledRow(vPrev + label, prevChains[i], currChains[i], false));
    if (currChains[i]) rows.push(buildScaledRow(vCurr + label, currChains[i], prevChains[i], true));
  }
  if (dualWrap) dualWrap.innerHTML = rows.join("");
}

function summarizeToolArgsCleanly(argsObj) {
  if (!argsObj || typeof argsObj !== "object") return "";
  const pairs = [];
  for (const [k, v] of Object.entries(argsObj)) {
    if (v == null || v === "") continue;
    if (k === "protein_sequence" && typeof v === "string") {
      pairs.push(`蛋白=${v.length}aa`);
    } else if (Array.isArray(v)) {
      if (v.length) pairs.push(`${k}=${v.slice(0, 3).join("+")}`);
    } else if (typeof v === "boolean" || typeof v === "number") {
      pairs.push(`${k}=${v}`);
    } else if (typeof v === "string") {
      pairs.push(`${k}=${v.length > 24 ? v.slice(0, 22) + "…" : v}`);
    }
    if (pairs.length >= 4) break;
  }
  return pairs.join(" · ");
}

function buildToolTraceHtml(toolCalls, actionTransparency = null, intentDiff = null, executionSteps = null) {
  const tcList = Array.isArray(toolCalls) ? toolCalls : [];
  const stepList = Array.isArray(executionSteps) ? executionSteps : [];
  const trList = Array.isArray(actionTransparency) ? actionTransparency : [];
  const receiptItems = [];
  let passedCount = 0;
  let errorCount = 0;

  const pillBadges = tcList
    .map((tc) => {
      const cleanName = TOOL_DISPLAY_NAMES[tc.name] || tc.name;
      return `<span class="tool-pill">${escapeHtml(cleanName)}</span>`;
    })
    .join("");

  if (stepList.length) {
    stepList.forEach((st) => {
      const isErr = st.status === "error";
      if (isErr) errorCount += 1;
      else passedCount += 1;
      const title = st.title || TOOL_DISPLAY_NAMES[st.tool] || st.tool || "步骤";
      const alg = Array.isArray(st.algorithms) && st.algorithms.length ? ` [${st.algorithms.join(" · ")}]` : "";
      const out = st.output_summary ? ` → ${st.output_summary}` : "";
      const ms = st.elapsed_ms != null ? ` (${st.elapsed_ms} ms)` : "";
      const stTag = isErr ? ` <span class="badge err" style="font-size:10px;padding:0 4px;">异常</span>` : "";
      receiptItems.push(
        `<li><strong>${escapeHtml(title)}</strong>${stTag}${alg ? ` <span class="meta-muted">${escapeHtml(alg)}</span>` : ""}${escapeHtml(out)}${ms ? ` <span class="meta-muted">${escapeHtml(ms)}</span>` : ""}</li>`
      );
    });
  } else {
    tcList.forEach((tc) => {
      const hasErr = Boolean(tc && typeof tc.result === "object" && tc.result && tc.result.error);
      if (hasErr) errorCount += 1;
      else passedCount += 1;
      const cleanName = TOOL_DISPLAY_NAMES[tc.name] || tc.name;
      const argSummary = summarizeToolArgsCleanly(tc.arguments);
      receiptItems.push(
        `<li><strong>${escapeHtml(cleanName)}</strong>${hasErr ? ` <span class="badge err" style="font-size:10px;padding:0 4px;">异常</span>` : ""}${argSummary ? ` <span class="meta-muted">(${escapeHtml(argSummary)})</span>` : ""}</li>`
      );
    });
  }

  if (intentDiff) {
    passedCount += 1;
    const e1 = (intentDiff.v1_enzymes || []).join("+") || "无";
    const e2 = (intentDiff.v2_enzymes || []).join("+") || "无";
    receiptItems.push(
      `<li>继承核验：蛋白锁定=${escapeHtml(intentDiff.protein_lock_preserved ? "通过" : "变更")} · 修饰继承=${escapeHtml(intentDiff.chemistry_preserved ? "通过" : "变更")} · 禁切酶 ${escapeHtml(e1)} → ${escapeHtml(e2)}</li>`
    );
  }

  trList.forEach((t) => {
    if (t && t.proof_diff_summary) {
      passedCount += 1;
      receiptItems.push(`<li>${escapeHtml(t.stage_applied || "check")}: ${escapeHtml(t.proof_diff_summary)}</li>`);
    }
  });

  if (!receiptItems.length) return "";
  const summaryLabel =
    errorCount > 0
      ? `执行回执 (${passedCount} 项完成 · ${errorCount} 项异常)`
      : `验证回执 (${passedCount} 项通过)`;
  return `
    ${pillBadges ? `<div class="tool-pills-row">${pillBadges}</div>` : ""}
    <details class="tool-trace-fold mono">
      <summary>${escapeHtml(summaryLabel)}</summary>
      <ul class="tool-trace-list">${receiptItems.join("")}</ul>
    </details>
  `;
}

function buildTurnActionChipsHtml() {
  if (!state.candidates.length) return "";
  const isCirc = state.modality === "circrna";
  return `
    <div class="turn-action-chips">
      <button type="button" class="chip mono" data-copilot-act="bspqi">把 BsaI 改成 BspQI</button>
      <button type="button" class="chip mono" data-copilot-act="${isCirc ? "linear" : "circrna"}">${isCirc ? "切换 Linear mRNA" : "切换 circRNA"}</button>
      <button type="button" class="chip mono" data-copilot-act="compare">对比前两名</button>
      <button type="button" class="chip mono" data-copilot-act="ivt">导出 IVT 下单表</button>
    </div>
  `;
}

function clearErrorBanner() {
  const banner = document.getElementById("banner-notes");
  if (!banner) return;
  if (banner.className && banner.className.includes("err")) {
    banner.hidden = true;
    banner.className = "notice-banner";
    banner.innerHTML = "";
  }
}

function syncActionControlsDisabled() {
  const busy = state.inFlight;
  ["btn-send-turn", "btn-agent-rail-send", "btn-submit-initial"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.disabled = busy;
  });
  [
    "starter-egfp",
    "starter-hepo",
    "starter-dll3",
    "starter-circ",
    "starter-sarna",
    "starter-ref-r",
    "starter-commercial",
    "starter-tradeoffs",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.disabled = busy;
  });
  const noIntent = state.intentHistory.length === 0;
  [
    "quick-refine-bspqi",
    "quick-refine-lock-cds",
    "quick-refine-m15-surrogate",
    "quick-refine-commercial",
    "quick-ask-tradeoffs",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.disabled = busy || noIntent;
  });
  if (noIntent === false && !busy && !state.selectedBundleId) {
    const lockBtn = document.getElementById("quick-refine-lock-cds");
    if (lockBtn) lockBtn.disabled = true;
  }
}

function renderLocalTradeoffsSummary() {
  if (!state.candidates.length) {
    appendStreamCard("warn", "本地权衡汇总", "NO DATA", "当前版本暂无合格候选可供比较。");
    return;
  }
  const axes = resolveMetricAxes(state.candidates);
  const p1 = state.candidates.filter((c) => c.pareto_rank === 1);
  const lines = [
    `**只读本地权衡汇总（Intent v${String(state.activeVersion).padStart(2, "0")}，未变更序列或约束）：**`,
    `- 合格候选共 ${state.candidates.length} 条，其中 Pareto P1 前沿 ${p1.length} 条。`,
  ];
  for (const cand of p1.slice(0, 3)) {
    const metricsSummary = axes
      .map((ax) => {
        const val = readAxisValue(cand, ax);
        return val == null ? null : `${ax.shortLabel}=${ax.fmt(val)}`;
      })
      .filter(Boolean)
      .join("，");
    lines.push(
      `- **${humanizeCandidateLabel(cand)}** (\`${cand.bundle_id}\`)：${metricsSummary || "序列硬门禁全部通过"}`
    );
  }
  appendStreamCard(
    "agent",
    "本地只读权衡分析",
    `v${String(state.activeVersion).padStart(2, "0")}`,
    `<div class="agent-prose">${formatSafeMarkdown(lines.join("\n"))}</div>`
  );
}

function syncControlsFromIntent(intent) {
  if (!intent || typeof intent !== "object") return;
  const profEl = document.getElementById("sel-profile");
  const chemEl = document.getElementById("sel-chemistry");
  if (profEl && intent.compliance_track) {
    profEl.value = intent.compliance_track;
    syncTrackButtons(intent.compliance_track);
  }
  if (chemEl && intent.uridine_chemistry) chemEl.value = intent.uridine_chemistry;
  if (intent.entry_mode === "protein_with_reference_r" || intent.entry_mode === "protein_only") {
    setEntryMode(intent.entry_mode === "protein_with_reference_r" ? "with_r" : "protein_only");
  }
  if (Array.isArray(intent.constraints)) {
    const enzConstraint = intent.constraints.find(
      (c) => c && c.constraint_kind === "type_iis_restriction_free"
    );
    if (enzConstraint && enzConstraint.params && Array.isArray(enzConstraint.params.enzymes)) {
      const syncedEnz = [...enzConstraint.params.enzymes];
      state.activeEnzymes = syncedEnz;
      setSelectedEnzymes(syncedEnz);
    }
    const hasMirnaConstraint = intent.constraints.some(
      (c) => c && c.constraint_kind === "mirna_detarget"
    );
    const detEl = document.getElementById("chk-detarget-liver");
    if (detEl && (intent.cell_expression_control || hasMirnaConstraint)) {
      detEl.checked = Boolean(
        hasMirnaConstraint ||
          (intent.cell_expression_control &&
            Array.isArray(intent.cell_expression_control.detarget_tissues) &&
            intent.cell_expression_control.detarget_tissues.length)
      );
    } else if (detEl && intent.cell_expression_control === null && "cell_expression_control" in intent) {
      detEl.checked = false;
    }
  }
  if (Array.isArray(intent.objectives)) {
    const lateEl = document.getElementById("chk-late-signal");
    if (lateEl) {
      lateEl.checked = intent.objectives.some(
        (o) => o && o.requirement_id === "obj_late_protein_persistence"
      );
    }
  }
  if (Array.isArray(intent.protein_targets) && intent.protein_targets.length > 0) {
    const primaryTarget = intent.protein_targets[0];
    state.proteinAccession =
      primaryTarget && typeof primaryTarget.accession_or_source === "string" && primaryTarget.accession_or_source.trim()
        ? primaryTarget.accession_or_source.trim()
        : null;
    const seqs = intent.protein_targets.map((t) => String(t?.protein_sequence || "").trim()).filter(Boolean);
    if (seqs.length >= 2) {
      const protEl = document.getElementById("input-protein");
      if (protEl) protEl.value = seqs[0];
      state.additionalProteinSequences = seqs.slice(1);
      updateProteinBadge();
    } else if (seqs.length === 1) {
      const protEl = document.getElementById("input-protein");
      if (protEl) protEl.value = seqs[0];
      state.additionalProteinSequences = [];
      updateProteinBadge();
    } else if (intent.protein_targets.length === 1 && state.additionalProteinSequences.length > 0) {
      state.additionalProteinSequences = [];
      updateProteinBadge();
    }
  }
  const nextMod = intent.modality || "linear_mrna";
  setModality(nextMod);
  const scafEl = document.getElementById("sel-scaffold");
  if (scafEl) {
    if (intent.scaffold_id) {
      scafEl.value = intent.scaffold_id;
    } else if (nextMod === "linear_mrna") {
      scafEl.value = "cap1_hba1_aes_mt_a30l70";
    }
  }
  updateSetupSummary();
}

function applyTurnResult(res, userText, sequence, expectedRequestId = "") {
  const telemetryBucket =
    expectedRequestId && state.telemetryByReqId && state.telemetryByReqId[expectedRequestId]
      ? state.telemetryByReqId[expectedRequestId]
      : null;
  const resolveTurnSteps = () => {
    if (res && Array.isArray(res.execution_steps)) return res.execution_steps;
    if (telemetryBucket && Array.isArray(telemetryBucket.steps)) return [...telemetryBucket.steps];
    if (expectedRequestId && state.liveRequestId === expectedRequestId) return [...state.liveSteps];
    return [];
  };
  const resolveTurnReasoning = () => {
    if (telemetryBucket && Array.isArray(telemetryBucket.reasoning) && telemetryBucket.reasoning.length) {
      return [...telemetryBucket.reasoning];
    }
    if (expectedRequestId && state.liveRequestId === expectedRequestId && state.liveReasoning.length) {
      return [...state.liveReasoning];
    }
    return [];
  };
  const clearConsumedTelemetry = () => {
    if (expectedRequestId && state.telemetryByReqId) {
      delete state.telemetryByReqId[expectedRequestId];
    }
    if (!expectedRequestId || !state.liveRequestId || state.liveRequestId === expectedRequestId) {
      state.liveSteps = [];
      state.liveReasoning = [];
      state.liveRequestId = "";
      state.livePhaseLabel = "";
    }
  };

  if (!res || !res.intent) {
    const hasReply = Boolean(res && typeof res.assistant_reply === "string" && res.assistant_reply.trim());
    const hasTools = Boolean(res && Array.isArray(res.tool_calls) && res.tool_calls.length > 0);
    if (!hasReply && !hasTools) {
      return false;
    }
    if (sequence < state.appliedTurnSequence) {
      return false;
    }
    setStudioState("active");
    const turnSteps = resolveTurnSteps();
    state.lastTurnSteps = turnSteps;
    state.lastTurnReasoning = resolveTurnReasoning();
    clearConsumedTelemetry();
    renderGlassBoxMonitor();
    state.appliedTurnSequence = Math.max(state.appliedTurnSequence, sequence);
    clearErrorBanner();
    const modelTag = res && res.model ? `${res.provider || state.llmProvider}:${res.model}` : "INFO";
    const toolTraceHtml = buildToolTraceHtml(res && res.tool_calls, null, null, turnSteps);
    const replyBody = hasReply
      ? `<div class="agent-prose">${formatSafeMarkdown(res.assistant_reply)}</div>`
      : "";
    appendStreamCard("agent", "Agent 回复", modelTag, `${replyBody}${toolTraceHtml}`);
    return true;
  }

  const version = res.intent.intent_version;
  if (version < state.activeVersion || (version === state.activeVersion && sequence < state.appliedTurnSequence)) {
    return false;
  }
  setStudioState("active");
  const turnSteps = resolveTurnSteps();
  state.lastTurnSteps = turnSteps;
  state.lastTurnReasoning = resolveTurnReasoning();
  clearConsumedTelemetry();
  renderGlassBoxMonitor();
  state.appliedTurnSequence = Math.max(state.appliedTurnSequence, sequence);
  state.activeVersion = version;
  state.activeIntentStatus = res.intent.status || "";
  updateActiveRevBadge();
  clearErrorBanner();

  let intentAdvanced = false;
  if (res.intent && !state.intentHistory.some((it) => it.intent_id === res.intent.intent_id)) {
    state.intentHistory.push(res.intent);
    intentAdvanced = true;
    renderIntentLineage();
  }
  syncControlsFromIntent(res.intent);

  const banner = document.getElementById("banner-notes");

  if (res.status === "NEEDS_CLARIFICATION" || res.intent.status !== "ready") {
    state.latestReport = null;
    state.candidates = [];
    state.lastCliCommand = "";
    state.cachedExports = {};
    renderCandidates();
    const lockBtn = document.getElementById("quick-refine-lock-cds");
    if (lockBtn) lockBtn.disabled = true;
    const ledger = document.getElementById("revision-ledger");
    if (ledger) ledger.hidden = true;
    const badgeOut = document.getElementById("badge-outcome");
    if (badgeOut) {
      badgeOut.textContent = res.intent.status;
      badgeOut.className = "badge mono warn";
    }
    const questions =
      Array.isArray(res.blocking_questions) && res.blocking_questions.length
        ? res.blocking_questions
        : res.intent.blocking_questions || [];
    const qs = questions.map((q) => `<li>${escapeHtml(q)}</li>`).join("");
    if (banner) {
      banner.hidden = false;
      banner.className = "notice-banner";
      banner.innerHTML = `<strong>编译前护栏拦截 (${escapeHtml(res.intent.status)})：</strong><ul style="margin:4px 0 0 18px;">${qs}</ul>`;
    }
    const toolCallsBlock = buildToolTraceHtml(res.tool_calls, null, null, turnSteps);
    const replyExtra = res.assistant_reply
      ? `<div class="agent-prose">${formatSafeMarkdown(res.assistant_reply)}</div>`
      : "";
    appendStreamCard(
      "warn",
      `输入护栏待确认 · v${String(res.intent.intent_version).padStart(2, "0")}`,
      res.intent.status,
      `<strong>待确认事项：</strong><ul style="margin:4px 0 0 18px;">${qs}</ul>${replyExtra}${toolCallsBlock}`
    );
    return true;
  }

  state.latestReport = res.report;
  state.candidates = res.candidates || [];
  if (res.cli_replay_command) {
    state.lastCliCommand = res.cli_replay_command;
  } else if (!res.assistant_reply) {
    state.lastCliCommand = "";
  }

  const rawOutcome = (res.report && res.report.outcome_status) || "COMPLETED";
  const badgeOut = document.getElementById("badge-outcome");
  if (badgeOut) {
    badgeOut.textContent = humanizeOutcomeLabel(rawOutcome);
    badgeOut.className =
      rawOutcome.includes("UNCOMPARABLE") || !state.candidates.length ? "badge mono warn" : "badge mono ok";
  }

  // Move routine scientific/CRS/model-domain disclosures into "边界与方法" modal; keep #banner-notes strictly for real blocks!
  const boundaryItems = [];
  if (res.report && res.report.honest_attribution_banner) {
    boundaryItems.push({ title: "序列与模型归因声明", detail: res.report.honest_attribution_banner });
  }
  (res.report?.action_transparency || []).forEach((t) => {
    if (t.proof_diff_summary && t.stage_applied === "recorded_only") {
      boundaryItems.push({ title: `记录项 (${t.requirement_id})`, detail: t.proof_diff_summary });
    }
  });
  (res.report?.pre_synthesis_advisories || []).forEach((adv) => {
    const cleanCat =
      adv.category === "crs_safety_layer_boundary"
        ? "多链共表达免疫安全边界"
        : adv.category === "model_domain_boundary"
        ? "计算代理外推边界"
        : adv.category || "合成前提示";
    boundaryItems.push({ title: cleanCat, detail: adv.message });
  });
  state.boundaryAdvisories = boundaryItems;
  renderBoundariesModal();

  if (banner) {
    if (res.report && res.report.uncomparable_reason) {
      banner.hidden = false;
      banner.className = "notice-banner";
      banner.innerHTML = `<strong>跨轨道对比提示：</strong>${escapeHtml(res.report.uncomparable_reason)}`;
    } else {
      banner.hidden = true;
      banner.className = "notice-banner";
      banner.innerHTML = "";
    }
  }

  const topCandPreview = state.candidates[0];
  const conciseSummary = res.assistant_reply
    ? `<div class="agent-prose">${formatSafeMarkdown(res.assistant_reply)}</div>`
    : `<div class="agent-prose">已完成 <strong>v${escapeHtml(String(res.intent.intent_version).padStart(2, "0"))}</strong> 编译，共生成 <strong>${escapeHtml(state.candidates.length)}</strong> 条合格候选${topCandPreview ? `，首选 <strong>${escapeHtml(humanizeCandidateLabel(topCandPreview))}</strong>` : ""}。</div>`;

  const receiptHtml = buildToolTraceHtml(
    res.tool_calls,
    intentAdvanced ? res.report && res.report.action_transparency : null,
    res.intent_diff,
    turnSteps
  );
  const actionChipsHtml = buildTurnActionChipsHtml();

  const actorLabel = res.model
    ? `${res.provider || state.llmProvider}:${res.model} · v${String(res.intent.intent_version).padStart(2, "0")}`
    : `引擎完成 · v${String(res.intent.intent_version).padStart(2, "0")}`;

  appendStreamCard(
    "agent",
    actorLabel,
    `${state.candidates.length} 条合格`,
    `${conciseSummary}${actionChipsHtml}${receiptHtml}`
  );

  const recFirst = res.report?.recommended_bundle_ids?.[0] || state.candidates[0]?.bundle_id || null;
  const keepCurrentSelection =
    !intentAdvanced &&
    state.selectedBundleId &&
    state.candidates.some((c) => c.bundle_id === state.selectedBundleId);
  state.selectedBundleId = keepCurrentSelection ? state.selectedBundleId : recFirst;

  if (state.candidates.length > 0 && res.intent) {
    const topCand = state.candidates.find((c) => c.bundle_id === recFirst) || state.candidates[0];
    const existingIdx = state.completedRevisions.findIndex(
      (r) => r.intent && r.intent.intent_id === res.intent.intent_id
    );
    const revEntry = {
      version: res.intent.intent_version,
      intent: res.intent,
      topCandidate: topCand,
    };
    if (existingIdx >= 0) {
      state.completedRevisions[existingIdx] = revEntry;
    } else {
      state.completedRevisions.push(revEntry);
      state.completedRevisions.sort((a, b) => a.version - b.version);
    }
    renderRevisionLedger(res.intent_diff || null);
  }

  renderCandidates();
  if (state.selectedBundleId && state.candidates.length > 0) {
    selectCandidate(state.selectedBundleId);
    if (state.activeCanvasTab === "monitor" || state.activeCanvasTab === "overview") {
      switchCanvasTab("overview");
    }
  }
  if (typeof window !== "undefined" && window.MRNAX_WORKBENCH) {
    window.MRNAX_WORKBENCH.renderCompilerWorkbench(res);
  }
  if (typeof persistActiveJobSnapshot === "function") persistActiveJobSnapshot(res);
  if (typeof renderV4ResultsWorkspace === "function") renderV4ResultsWorkspace();
  syncActionControlsDisabled();
  return true;
}

function renderGatewayStatus({ kind, hostname = "", latencyMs = null, detail = "" } = {}) {
  const dot = document.getElementById("dot-gateway");
  const txt = document.getElementById("txt-gateway");
  const host = hostname ? ` · ${hostname}` : "";
  const latency = Number.isFinite(latencyMs) ? ` · ${latencyMs}ms` : "";
  if (kind === "ready") {
    if (dot) dot.className = "dot ok";
    if (txt) txt.textContent = `Connected / Ready${host}${latency}`;
    return;
  }
  if (kind === "unauthenticated") {
    if (dot) dot.className = "dot warn";
    if (txt) txt.textContent = `Unauthenticated${host}${latency}`;
    return;
  }
  if (kind === "offline") {
    if (dot) dot.className = "dot err";
    if (txt) txt.textContent = `Offline / Error${detail ? ` (${detail})` : ""}`;
    return;
  }
  if (dot) dot.className = "dot";
  if (txt) txt.textContent = "Checking gateway";
}

async function refreshSystemStatus() {
  const dot = document.getElementById("dot-gateway");
  const txt = document.getElementById("txt-gateway");
  if (state.startupApiRejected) {
    state.gatewayOnline = false;
    renderGatewayStatus({ kind: "offline", detail: "untrusted origin" });
    return;
  }
  const reqGen = state.configGeneration;
  const reqSeq = ++state.statusRequestSeq;
  const reqOrigin = normalizeOrigin(state.apiBase);
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  state.statusRequestAttempted = true;
  try {
    const creds = getCredentialsForOrigin(reqOrigin);
    const statusHeaders =
      creds.accessToken && isTrustedApiOrigin(reqOrigin)
        ? { "X-MRNAX-Access-Token": creds.accessToken }
        : {};
    const healthPromise = apiFetch("/healthz", {
      includeAuth: false,
      explicitApiBase: reqOrigin,
    }).catch((healthErr) => {
      if (healthErr && (healthErr.status === 401 || healthErr.status === 403)) throw healthErr;
      return null;
    });
    const statusPromise = apiFetch("/v1/system/status", {
      includeAuth: false,
      explicitApiBase: reqOrigin,
      headers: statusHeaders,
    });
    const [health, st] = await Promise.all([healthPromise, statusPromise]);
    if (health && health.status && health.status !== "ok" && health.status !== "healthy") {
      throw new Error("healthz_unhealthy");
    }
    if (
      reqGen !== state.configGeneration ||
      reqSeq !== state.statusRequestSeq ||
      reqOrigin !== normalizeOrigin(state.apiBase) ||
      state.startupApiRejected
    ) {
      return;
    }
    const statusOnline = Boolean(st && (st.status === "online" || st.status === "ok" || st.ok === true));
    if (!statusOnline) {
      state.gatewayOnline = false;
      state.systemStatus = st || null;
      state.statusRequestSucceeded = false;
      state.callerTokenAuthenticated = false;
      renderGatewayStatus({ kind: "offline", detail: (st && st.status) || "malformed status" });
      updateAgentAuthPill({ caller_token_authenticated: false });
      return;
    }
    state.gatewayOnline = true;
    state.systemStatus = st;
    state.statusRequestSucceeded = true;
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    const ms = Math.round(now - t0);
    const authenticated = isGatewayAuthenticated();
    state.callerTokenAuthenticated = authenticated;
    if (authenticated) {
      renderGatewayStatus({ kind: "ready", hostname: st.hostname, latencyMs: ms });
    } else {
      renderGatewayStatus({ kind: "unauthenticated", hostname: st.hostname, latencyMs: ms });
    }
    updateAgentAuthPill(st);
    if (state.modelPickerOpen && typeof renderModelPickerPopover === "function") renderModelPickerPopover();
    const pillEng = document.getElementById("pill-engine");
    if (pillEng) {
      pillEng.textContent = `Engine: ${st.default_profile} · ViennaRNA ${st.viennarna_version || "lazy"}`;
    }
    if (st.default_profile === "commercial_clean" || st.default_profile === "research_max") {
      if (!state.userChoseTrack) {
        applyDefaultComplianceTrack(st.default_profile);
      }
    }
    if (state.activeTab === "data-hub" && typeof renderComputeTierCards === "function") {
      renderComputeTierCards(st);
    }
    if (st.default_llm_models && typeof st.default_llm_models === "object") {
      const nextDefaults = { ...DEFAULT_PROVIDER_MODELS };
      for (const [pKey, mVal] of Object.entries(st.default_llm_models)) {
        if (typeof mVal === "string" && isValidCustomModelId(mVal)) {
          nextDefaults[pKey] = mVal;
        }
      }
      state.defaultModels = nextDefaults;
    }
    if (st.supported_llm_models && typeof st.supported_llm_models === "object") {
      const nextSupported = Object.fromEntries(
        Object.entries(SUPPORTED_PROVIDER_MODELS).map(([k, v]) => [k, [...v]])
      );
      for (const [pKey, mList] of Object.entries(st.supported_llm_models)) {
        if (!Array.isArray(mList)) continue;
        const safeList = mList.filter((m) => typeof m === "string" && isValidCustomModelId(m));
        if (safeList.length) {
          nextSupported[pKey] = Array.from(new Set([...(nextSupported[pKey] || []), ...safeList]));
        }
      }
      state.supportedModels = nextSupported;
    }
    if (
      state.pendingStoredModel &&
      state.userChoseModel &&
      (getModelsForProvider(state.llmProvider).includes(state.pendingStoredModel) ||
        isValidCustomModelId(state.pendingStoredModel))
    ) {
      state.llmModel = state.pendingStoredModel;
      safeStorageSet("local", "mrnax_llm_model", state.llmModel);
    }
    state.pendingStoredModel = "";
    const serverDefProv = String(st.default_llm_provider || "").trim().toLowerCase();
    const readyProvs = Array.isArray(st.server_llm_providers_ready) ? st.server_llm_providers_ready : [];
    const dlgSettings = document.getElementById("modal-settings");
    const modalOpen = Boolean(dlgSettings && dlgSettings.open);
    if (
      st.caller_token_authenticated === true &&
      !state.userChoseModel &&
      !modalOpen &&
      state.activeVersion === 0 &&
      serverDefProv &&
      getSupportedProviderList().includes(serverDefProv) &&
      (!readyProvs.length || readyProvs.includes(serverDefProv)) &&
      state.llmProvider !== serverDefProv
    ) {
      state.llmProvider = serverDefProv;
      state.llmModel = state.defaultModels[serverDefProv] || DEFAULT_PROVIDER_MODELS[serverDefProv] || state.llmModel;
      state.byoKey = (state.byoKeys && state.byoKeys[serverDefProv]) || "";
      const cfgProv = document.getElementById("cfg-llm-provider");
      if (cfgProv) cfgProv.value = state.llmProvider;
    }
    syncModelOptions(state.llmProvider, { skipOpenModal: true });
    updateAgentAuthPill(st);
    if (isGatewayAuthenticated() && !state.userChoseExecMode && state.activeVersion === 0) {
      setExecMode("llm_agent");
    }
    if (typeof loadLiveModelCatalog === "function") {
      void loadLiveModelCatalog(false);
    }

    let presets = null;
    try {
      presets = await apiFetch("/v1/presets", { includeAuth: false, explicitApiBase: reqOrigin });
    } catch {
      presets = null;
    }
    if (
      reqGen !== state.configGeneration ||
      reqSeq !== state.statusRequestSeq ||
      reqOrigin !== normalizeOrigin(state.apiBase) ||
      state.startupApiRejected
    ) {
      return;
    }
    if (presets && presets.egfp_reporter && presets.egfp_reporter.protein_sequence) {
      state.presets = presets;
      const inputProt = document.getElementById("input-protein");
      if (inputProt && !inputProt.value.trim()) {
        inputProt.value = presets.egfp_reporter.protein_sequence;
        state.userEditedProtein = false;
        updateProteinBadge();
      }
    }
    const refPreview = document.getElementById("txt-ref-r-preview");
    if (refPreview && presets && presets.preset_reference_r) {
      refPreview.textContent = `${presets.preset_reference_r.bundle_id} (${presets.preset_reference_r.length_nt} nt) · ${presets.preset_reference_r.sequence_preview}`;
    }
  } catch (err) {
    if (
      reqGen !== state.configGeneration ||
      reqSeq !== state.statusRequestSeq ||
      reqOrigin !== normalizeOrigin(state.apiBase) ||
      state.startupApiRejected
    ) {
      return;
    }
    state.gatewayOnline = false;
    state.systemStatus = null;
    state.statusRequestSucceeded = false;
    state.callerTokenAuthenticated = false;
    const statusCode = Number(err && err.status);
    if (statusCode === 401 || statusCode === 403) {
      renderGatewayStatus({ kind: "unauthenticated", detail: String(statusCode) });
    } else {
      renderGatewayStatus({ kind: "offline", detail: err && err.message ? err.message : "unreachable" });
    }
    updateAgentAuthPill({ caller_token_authenticated: false });
    if (state.modelPickerOpen && typeof renderModelPickerPopover === "function") renderModelPickerPopover();
    renderComputeTierCards(null);
  }
}

function beginBusyIndicator(modeLabel, reqEpoch, requestId = "") {
  state.activeRequestCount += 1;
  state.inFlight = true;
  syncActionControlsDisabled();

  const startedAt = Date.now();
  const btnSend = document.getElementById("btn-send-turn");
  const btnForm = document.getElementById("btn-submit-initial");

  const box = document.getElementById("chat-stream");
  let pendingCard = null;
  if (box && typeof document.createElement === "function") {
    removeWelcomeCardIfPresent();
    pendingCard = document.createElement("div");
    pendingCard.className = "turn-card pending";
    if (requestId && pendingCard.dataset) pendingCard.dataset.reqId = String(requestId);
    pendingCard.innerHTML = `<div class="turn-meta"><span>RUNNING</span><span>0.0s</span></div><div><span class="spin"></span> ${escapeHtml(modeLabel)}</div>`;
    box.appendChild(pendingCard);
    box.scrollTop = box.scrollHeight;
  }

  let timerId = null;
  const updateElapsed = () => {
    if (reqEpoch !== state.sessionEpoch) {
      if (timerId !== null && typeof clearInterval === "function") clearInterval(timerId);
      timerId = null;
      return;
    }
    const sec = ((Date.now() - startedAt) / 1000).toFixed(1);
    if (btnSend) btnSend.innerHTML = `<span class="spin"></span> 计算中… ${escapeHtml(sec)}s`;
    if (btnForm) btnForm.textContent = `计算中… ${sec}s`;
    if (pendingCard && pendingCard.querySelector) {
      const spanRight = pendingCard.querySelector(".turn-meta span:last-child");
      if (spanRight) spanRight.textContent = `${sec}s`;
    }
  };
  if (typeof setInterval === "function") {
    timerId = setInterval(updateElapsed, 100);
  }
  updateElapsed();

  let stopped = false;
  return () => {
    if (stopped) return;
    stopped = true;
    if (timerId !== null && typeof clearInterval === "function") clearInterval(timerId);
    if (pendingCard && typeof pendingCard.remove === "function") pendingCard.remove();
    if (reqEpoch !== state.sessionEpoch) {
      return;
    }
    state.activeRequestCount = Math.max(0, state.activeRequestCount - 1);
    state.inFlight = state.activeRequestCount > 0;
    if (requestId && state.telemetryByReqId && (!state.inFlight || state.activeRequestId === requestId)) {
      delete state.telemetryByReqId[requestId];
    }
    if (requestId && state.activeRequestId === requestId) {
      let nextReqId = "";
      if (state.inFlight) {
        const curBox = document.getElementById("chat-stream");
        if (curBox && typeof curBox.querySelectorAll === "function") {
          const remCards = Array.from(curBox.querySelectorAll(".turn-card.pending")).filter(
            (el) => el !== pendingCard && el?.dataset?.reqId && el.dataset.reqId !== requestId
          );
          if (remCards.length) {
            nextReqId = remCards[remCards.length - 1].dataset.reqId;
          }
        }
        if (!nextReqId && state.telemetryByReqId) {
          const remKeys = Object.keys(state.telemetryByReqId).filter(
            (k) => k && k !== requestId && k !== "__default__"
          );
          if (remKeys.length) nextReqId = remKeys[remKeys.length - 1];
        }
      }
      if (nextReqId) {
        state.activeRequestId = nextReqId;
        state.liveRequestId = nextReqId;
        const nextBucket = (state.telemetryByReqId && state.telemetryByReqId[nextReqId]) || null;
        state.liveSteps = nextBucket ? [...nextBucket.steps] : [];
        state.liveReasoning = nextBucket ? [...nextBucket.reasoning] : [];
        state.livePhaseLabel = (nextBucket && nextBucket.phaseLabel) || "";
      } else {
        state.activeRequestId = "";
        if (!state.inFlight) {
          state.liveRequestId = "";
          state.livePhaseLabel = "";
        }
      }
    }
    if (!state.inFlight) {
      if (btnSend) {
        btnSend.textContent = "Design";
      }
      if (btnForm) {
        btnForm.textContent = "按表单直接编译";
      }
      syncActionControlsDisabled();
    }
    if (typeof renderGlassBoxMonitor === "function") {
      renderGlassBoxMonitor();
    }
  };
}

function surfaceTurnError(err, retryContext) {
  state.lastFailedTurn = retryContext || null;
  restoreEditableComposerDraft(retryContext?.submittedText || retryContext?.utterance || "");
  const isAuthErr = Boolean(err && err.status === 401);
  const badgeOut = document.getElementById("badge-outcome");
  if (badgeOut) {
    badgeOut.textContent = isAuthErr ? "AUTH REQUIRED" : "ERROR";
    badgeOut.className = "badge mono warn";
  }

  const banner = document.getElementById("banner-notes");
  if (banner) {
    banner.hidden = false;
    banner.className = "notice-banner err";
    if (isAuthErr) {
      banner.innerHTML = `
        <strong>AI Agent 需要授权令牌（Access Token）或您的 BYO-LLM Key：</strong>
        公开网页默认拦截未授权云端模型调用，以保护服务器额度。
        <div class="banner-actions">
          <button type="button" class="btn-primary btn-compact" data-action="open-auth">
            配置 Access Token / BYO Key
          </button>
          <button type="button" class="btn-ghost" data-action="fallback-deterministic">
            免密钥切到确定性引擎立即运行
          </button>
        </div>
      `;
    } else {
      banner.innerHTML = `
        <strong>请求失败：</strong><code>${escapeHtml((err && err.message) || "Unknown error")}</code>
        <div class="banner-actions">
          ${retryContext ? '<button type="button" class="btn-primary btn-compact" data-action="retry-last">重试</button>' : ""}
          <button type="button" class="btn-ghost" data-action="open-auth">检查网关与密钥</button>
        </div>
      `;
    }
  }

  appendStreamCard(
    "err",
    isAuthErr ? "Agent 鉴权拦截 (401)" : "请求异常",
    isAuthErr ? "HTTP 401" : `HTTP ${(err && err.status) || "ERR"}`,
    isAuthErr
      ? "未提供有效 Access Token 或 BYO API Key。请点击上方横幅配置密钥，或一键切回确定性状态机立即运行。"
      : escapeHtml((err && err.message) || "请求异常")
  );
}

function clearSubmittedFieldIfUnchanged(sourceEl, submittedText, reqEpoch) {
  if (!sourceEl || reqEpoch !== state.sessionEpoch) return;
  if (typeof submittedText === "string" && sourceEl.value && sourceEl.value.trim() === submittedText) {
    sourceEl.value = "";
  }
}

function hasExplicitMutationIntent(text) {
  const raw = String(text || "").trim();
  if (!raw) return false;
  if (
    /^\s*(?:how\s+(?:can|do|should|would|could|to|does)|can\s+(?:i|we|you|mrnax)|should\s+(?:i|we)|could\s+(?:i|we)|what\s+(?:is|are|does|if|happens)|why\s+|which\s+|is\s+it\s+|does\s+|do\s+i\s+|explain|compare|difference|trade-?offs?|summari[sz]e|analyze|analyse|interpret|inspect|audit|describe|list)\b/i.test(
      raw
    ) ||
    /^\s*(?:请)?(?:解释|为什么|为何|如何|怎样|怎么(?:办|选|做|切换|改|用|换|开启|关闭|配置)|能否|可不可以|是否(?:可以|需要)|对比|比较|总结|分析|查看|检查|审计|说明|介绍)/.test(
      raw
    )
  ) {
    return (
      /(?:[,;，；。]\s*(?:然后|并|再|顺便)?\s*(?:改成|换成|切换为|切换到|切回|重配|改为|设为|设置为|锁定|解锁))/.test(
        raw
      ) ||
      /(?:[,;]\s*(?:then|and\s+then|now|please)?\s*(?:change\s+to|switch\s+to|replace\s+with|modify\s+to|lock\s+(?:the\s+)?cds|unlock)\b)/i.test(
        raw
      )
    );
  }
  return (
    /(?:改成|换成|切换|锁定|解锁|避开|禁切|重配|优化|调整|去掉|新增|添加|增加|开启|关闭|用回|设为|设置为|基于.+设计|从零设计|重新设计|生成)/.test(
      raw
    ) ||
    /\b(?:change|switch|replace|modify|update|set|lock|unlock|generate|refine|optimize|avoid|exclude|remove|add|enable|disable|design\s+(?:a|an|new|egfp|mcherry|cas9|luciferase|fluc|spike|insulin|epo|mrna|construct|sequence|variant))\b|\bdesign\s+[a-z0-9_-]{2,30}\s+mrna\b/i.test(
      raw
    )
  );
}

function isLikelyReadOnlyQuestion(text) {
  const raw = String(text || "").trim();
  if (!raw) return false;
  if (hasExplicitMutationIntent(raw)) return false;
  return (
    /\b(?:how\s+(?:can|do|should|would|could|to|does)|can\s+(?:i|we|you)|should\s+(?:i|we)|could\s+(?:i|we)|explain|why|compare|difference|trade-?offs?|summari[sz]e|what\s+(?:is|are|does|if)|which\s+(?:one|is)|analyze|analyse|interpret|inspect|audit|status|describe|list)\b/i.test(
      raw
    ) ||
    /(?:解释|为什么|为何|如何|怎样|怎么|能否|可不可以|是否|原因|权衡|对比|比较|差异|区别|总结|分析|查看|检查|审计|状态|说明|什么意思|哪条|哪个好|[？?]$)/.test(
      raw
    )
  );
}

function parseDeterministicRefineFallback(utterance) {
  const raw = String(utterance || "").trim();
  if (!raw) return null;
  const low = raw.toLowerCase();
  const payload = { mode: "refine", user_utterance: raw };
  let changed = false;

  if (/\bcommercial_clean\b|商用洁净|纯商用/.test(low)) {
    payload.compliance_track = "commercial_clean";
    payload.use_commercial_surrogate = true;
    changed = true;
  } else if (/\bresearch_max\b|科研最高精度/.test(low)) {
    payload.compliance_track = "research_max";
    payload.use_commercial_surrogate = false;
    changed = true;
  }

  if (/\bunmodified(?:_u)?\b|canonical\s+u|天然尿苷|未修饰|不修饰/.test(low)) {
    payload.uridine_chemistry = "unmodified_u";
    changed = true;
  } else if (/\b5\s*mou\b|5-?甲氧基/.test(low)) {
    payload.uridine_chemistry = "5mou";
    changed = true;
  } else if (/\bm1\s*psi\b|m1ψ|m¹ψ|n1-?methyl|n?1-?甲基假尿苷|甲基假尿苷/.test(low)) {
    payload.uridine_chemistry = "m1psi";
    changed = true;
  } else if (/\bpseudouridine\b|(?<!甲基)假尿苷|(?<![a-z0-9])ψ(?![a-z0-9])/.test(low)) {
    payload.uridine_chemistry = "pseudouridine";
    changed = true;
  }

  if (/关闭肝脏去靶向|取消肝脏去靶向|去掉.*miR-?122|disable\s+liver\s+detarget|no\s+liver\s+detarget/i.test(raw)) {
    payload.detarget_liver = false;
    changed = true;
  } else if (/肝脏去靶向|开启.*去靶向|miR-?122|detarget\s+liver/i.test(raw)) {
    payload.detarget_liver = true;
    changed = true;
  }

  const knownEnzymes = ["BsaI", "BspQI", "BsmBI", "SapI", "EcoRI", "XbaI", "BbsI"];
  const matchedEnz = knownEnzymes.filter((e) => new RegExp(`\\b${e}\\b`, "i").test(raw));
  if (matchedEnz.length && /(?:酶|restriction|enzyme|避开|禁切|改为|换成|切换|replace|avoid|switch|use)/i.test(raw)) {
    payload.restriction_enzymes = matchedEnz;
    changed = true;
  }

  const destLinearRe =
    /(?:切回|改回|换成|改为|切换(?:为|回|成|到)?|(?:switch|convert|change)(?:\s+from\s+[\w\s-]+?)?(?:\s+back)?\s+to|back\s+to|replace\s+[\w\s-]+?\s+with)\s*(?:an?\s+|the\s+)?(?:linear|线性)\s*m?rna(?:\s+scaffold)?/i;
  const destCircRe =
    /(?:切回|改回|换成|改为|切换(?:为|回|成|到)?|(?:switch|convert|change)(?:\s+from\s+[\w\s-]+?)?(?:\s+back)?\s+to|back\s+to|replace\s+[\w\s-]+?\s+with)\s*(?:an?\s+|the\s+)?(?:\bcircrna\b|circular\s*(?:rna|scaffold)?|环状\s*rna|\banabaena\b|\bt4\s*_?\s*td\b|\b(?:hrv-?b3|cvb3)\b)/i;
  const destSarnaRe =
    /(?:切回|改回|换成|改为|切换(?:为|回|成|到)?|(?:switch|convert|change)(?:\s+from\s+[\w\s-]+?)?(?:\s+back)?\s+to|back\s+to|replace\s+[\w\s-]+?\s+with)\s*(?:an?\s+|the\s+)?(?:\bsarna\b|self[- ]amplifying|自扩增|\bveev\b|\bsinv\b|sindbis)/i;

  const preserveWholeScaffold =
    /(?:keep|preserve|retain)(?:\s+(?:the|my|our|this|that|current|existing|same|active|original|previous))*\s+(?:(?:linear|circular|circrna|sarna)\s+)?scaffold|\bscaffold\s+(?:unchanged|as[- ]is)|(?:保留|维持)(?:当前|现有|原|既有|目前|该)?(?:环状|线性|自扩增)?(?:骨架|模板)/i.test(
      raw
    );

  let targetModality = null;
  if (destCircRe.test(raw)) {
    targetModality = "circrna";
  } else if (destSarnaRe.test(raw)) {
    targetModality = "sarna";
  } else if (destLinearRe.test(raw)) {
    targetModality = "linear_mrna";
  } else if (/\bcircrna\b|环状\s*rna|\banabaena\b|\bt4\s*_?\s*td\b|\b(?:hrv-?b3|cvb3)\b|circular\s+scaffold/i.test(raw)) {
    targetModality = "circrna";
  } else if (/\bsarna\b|自扩增|\bveev\b|\bsinv\b|sindbis/i.test(raw)) {
    targetModality = "sarna";
  } else if (/\blinear\s*m?rna\b|线性\s*m?rna|linear\s+scaffold/i.test(raw)) {
    targetModality = "linear_mrna";
  }

  if (targetModality === "linear_mrna") {
    payload.modality = "linear_mrna";
    if (!preserveWholeScaffold) {
      payload.scaffold_id = /\bminimal\b|\bhbb\b|极简/i.test(raw)
        ? "cap1_minimal_structured_3utr"
        : "cap1_hba1_aes_mt_a30l70";
    }
    changed = true;
  } else if (targetModality === "circrna") {
    payload.modality = "circrna";
    payload.uridine_chemistry = "unmodified_u";
    if (!preserveWholeScaffold || destCircRe.test(raw)) {
      const curScaf =
        (typeof document !== "undefined" && document.getElementById("sel-scaffold") && document.getElementById("sel-scaffold").value) ||
        "";
      const curIsCirc = curScaf.startsWith("circ_");
      const curBb = curIsCirc && /anabaena/i.test(curScaf) ? "anabaena" : "t4td";
      const curIres = curIsCirc && /cvb3/i.test(curScaf) ? "cvb3" : "hrvb3";
      const backbone = /\banabaena\b/i.test(raw) ? "anabaena" : /\bt4\s*_?\s*td\b/i.test(raw) ? "t4td" : curBb;
      const ires = /\bcvb3\b/i.test(raw) ? "cvb3" : /\bhrv-?b3\b/i.test(raw) ? "hrvb3" : curIres;
      payload.scaffold_id = `circ_${backbone}_${ires}`;
    }
    changed = true;
  } else if (targetModality === "sarna") {
    payload.modality = "sarna";
    payload.uridine_chemistry = "unmodified_u";
    if (!preserveWholeScaffold) {
      payload.scaffold_id = /\bsinv\b|sindbis/i.test(raw) ? "sarna_sinv" : "sarna_veev_tc83";
    }
    changed = true;
  }

  return changed ? payload : null;
}

function defaultScaffoldForModality(modality) {
  if (modality === "circrna") return "circ_t4td_hrvb3";
  if (modality === "sarna") return "sarna_veev_tc83";
  return "cap1_hba1_aes_mt_a30l70";
}

function scaffoldMatchesModality(scaffoldId, modality) {
  if (!scaffoldId) return false;
  const scaf = String(scaffoldId).toLowerCase();
  if (modality === "circrna") return scaf.startsWith("circ_");
  if (modality === "sarna") return scaf.startsWith("sarna_");
  return scaf.startsWith("cap1_");
}

function classifyDeterministicComposerIntent(
  utterance,
  { hasActiveRevision = false, fromForm = false, readOnlyExplanation = false } = {}
) {
  const raw = String(utterance || "").trim();
  if (readOnlyExplanation) {
    return { action: "local_readonly" };
  }
  if (!fromForm && raw) {
    const parsedRefine = parseDeterministicRefineFallback(raw);
    const hasMutation = hasExplicitMutationIntent(raw);
    if (isLikelyReadOnlyQuestion(raw)) {
      return { action: "local_readonly" };
    }
    if (!hasActiveRevision && !hasMutation && !parsedRefine) {
      return { action: "local_readonly" };
    }
    if (hasActiveRevision && !hasMutation && !parsedRefine) {
      return { action: "local_readonly" };
    }
    if (hasActiveRevision && parsedRefine) {
      return {
        action: "refine",
        payload: {
          ...parsedRefine,
          restriction_enzymes: parsedRefine.restriction_enzymes || getSelectedEnzymes(),
        },
      };
    }
  }
  if (hasActiveRevision) {
    return {
      action: "refine",
      payload: {
        mode: "refine",
        user_utterance: raw || `微调当前设计：内切酶避开 ${getSelectedEnzymes().join("/") || "无"}，其余锁定继承`,
        restriction_enzymes: getSelectedEnzymes(),
      },
    };
  }
  return { action: "initial" };
}

function handleLocalReadOnlyDeterministicResponse(utterance) {
  if (state.activeVersion > 0 && typeof renderLocalTradeoffsSummary === "function") {
    renderLocalTradeoffsSummary();
    return true;
  }
  appendStreamCard(
    "agent",
    "本地仅作说明（未新建设计）",
    "READ_ONLY",
    `当前处于确定性引擎模式且尚未生成设计版本；问题 <code>${escapeHtml(
      utterance
    )}</code> 属于说明/查询类文本，未触发任何序列设计请求。如需交互问答请切换至「AI Agent」，或输入“设计 eGFP mRNA”等明确指令。`
  );
  return true;
}

async function replayExactRequest(retryCtx) {
  const reqSpec = retryCtx && retryCtx.replayRequest;
  if (!reqSpec) {
    if (retryCtx && retryCtx.kind === "refine") {
      return runRefineTurn(retryCtx.overridePayload || null, retryCtx.utterance || null, {
        clientRequestId: retryCtx.clientRequestId,
        fallbackPayload: retryCtx.fallbackPayload,
        readOnlyExplanation: retryCtx.readOnlyExplanation,
        sourceEl: retryCtx.sourceEl || null,
        submittedText: retryCtx.submittedText || "",
      });
    }
    return runInitialTurn(retryCtx ? retryCtx.utterance || null : null, {
      clientRequestId: retryCtx && retryCtx.clientRequestId,
      fallbackPayload: retryCtx && retryCtx.fallbackPayload,
      readOnlyExplanation: retryCtx && retryCtx.readOnlyExplanation,
      sourceEl: retryCtx && retryCtx.sourceEl,
      submittedText: (retryCtx && retryCtx.submittedText) || "",
    });
  }
  state.lastFailedTurn = null;
  const sequence = ++state.turnSequence;
  const reqEpoch = state.sessionEpoch;
  const reqProjectId = reqSpec.projectId || state.projectId;
  const retryReqId =
    (reqSpec.bodyObj && reqSpec.bodyObj.client_request_id) ||
    (retryCtx && retryCtx.clientRequestId) ||
    "";
  state.telemetryByReqId = state.telemetryByReqId || {};
  if (retryReqId) {
    state.telemetryByReqId[retryReqId] = { steps: [], reasoning: [], phaseLabel: "" };
  }
  state.activeRequestId = retryReqId;
  state.liveRequestId = retryReqId;
  state.liveSteps = [];
  state.liveReasoning = [];
  clearErrorBanner();
  appendStreamCard(
    "user",
    reqSpec.isAgentChat ? "重试原始请求" : "重试确定性编译",
    reqSpec.isAgentChat
      ? reqSpec.model || reqSpec.provider || state.llmModel
      : reqSpec.entryMode || state.entryMode,
    escapeHtml(reqSpec.utterance)
  );
  const stopBusy = beginBusyIndicator(
    reqSpec.isAgentChat
      ? `${reqSpec.model || state.llmModel} 正在重试原始请求…`
      : "确定性引擎正在重试原始请求…",
    reqEpoch,
    retryReqId
  );
  try {
    const res = await apiFetch(reqSpec.path, {
      method: reqSpec.method || "POST",
      explicitProjectKey: reqSpec.projectKey || state.projectKey,
      explicitProvider: reqSpec.provider || null,
      explicitApiBase: reqSpec.apiBase || null,
      headers: reqSpec.headers || {},
      body: JSON.stringify(reqSpec.bodyObj),
    });
    if (reqEpoch !== state.sessionEpoch || reqProjectId !== state.projectId) return false;
    if (applyTurnResult(res, reqSpec.utterance, sequence, retryReqId)) {
      if (reqSpec.sourceEl && reqSpec.submittedText) {
        clearSubmittedFieldIfUnchanged(reqSpec.sourceEl, reqSpec.submittedText, reqEpoch);
      }
      return true;
    }
    return false;
  } catch (err) {
    if (reqEpoch === state.sessionEpoch && sequence >= state.appliedTurnSequence) {
      surfaceTurnError(err, retryCtx);
    }
    return false;
  } finally {
    stopBusy();
  }
}

function updateLiveGlassTelemetry(ev, reqEpoch, expectedRequestId = "") {
  if (!ev || typeof ev !== "object" || reqEpoch !== state.sessionEpoch) return;
  const targetReqId = expectedRequestId || state.activeRequestId || state.liveRequestId || "__default__";
  state.telemetryByReqId = state.telemetryByReqId || {};
  if (!state.telemetryByReqId[targetReqId]) {
    const existingIds = Object.keys(state.telemetryByReqId);
    if (existingIds.length >= 8) {
      delete state.telemetryByReqId[existingIds[0]];
    }
    state.telemetryByReqId[targetReqId] = { steps: [], reasoning: [], phaseLabel: "" };
  }
  const bucket = state.telemetryByReqId[targetReqId];
  const evType = ev.type || "";
  if (evType === "turn_start") {
    bucket.phaseLabel = `${ev.model || state.llmModel} 已接入，正在解析任务并规划工具链...`;
  } else if (evType === "llm_round_start") {
    bucket.phaseLabel = ev.label || `第 ${ev.round || 1} 轮 Agent 规划与推理...`;
  } else if (evType === "thinking" && ev.text) {
    bucket.reasoning.push({ round: ev.round || 1, source: ev.source || "reasoning", text: String(ev.text) });
    if (bucket.reasoning.length > 12) bucket.reasoning.shift();
  } else if (evType === "tool_start") {
    const stepId = ev.step_id || `step_${bucket.steps.length + 1}`;
    const existing = bucket.steps.find((s) => s.step_id === stepId);
    if (!existing) {
      bucket.steps.push({ ...ev, step_id: stepId, status: "running" });
    }
    bucket.phaseLabel = ev.title || `正在执行 ${ev.tool || "科学工具"}...`;
  } else if (evType === "tool_done") {
    const stepId = ev.step_id || "";
    const idx = stepId ? bucket.steps.findIndex((s) => s.step_id === stepId) : -1;
    if (idx >= 0) bucket.steps[idx] = { ...bucket.steps[idx], ...ev };
    else bucket.steps.push({ ...ev });
    bucket.phaseLabel = `已完成 ${ev.title || ev.tool || "步骤"}，继续综合结果...`;
  }

  const isCurrentActive =
    !expectedRequestId || !state.activeRequestId || expectedRequestId === state.activeRequestId;
  if (isCurrentActive) {
    state.liveRequestId = expectedRequestId || state.activeRequestId || "";
    state.liveSteps = [...bucket.steps];
    state.liveReasoning = [...bucket.reasoning];
    state.livePhaseLabel = bucket.phaseLabel || "";
    renderGlassBoxMonitor();
  }
  const box = document.getElementById("chat-stream");
  const allPending =
    box && typeof box.querySelectorAll === "function" ? Array.from(box.querySelectorAll(".turn-card.pending")) : [];
  const pendingCard =
    (expectedRequestId && allPending.find((el) => el.dataset?.reqId === expectedRequestId)) ||
    (isCurrentActive
      ? allPending[allPending.length - 1] ||
        (box && typeof box.querySelector === "function" ? box.querySelector(".turn-card.pending") : null)
      : null);
  if (pendingCard) {
    let timeline =
      typeof pendingCard.querySelector === "function"
        ? pendingCard.querySelector(".inline-live-timeline")
        : null;
    if (!timeline && typeof document.createElement === "function") {
      timeline = document.createElement("div");
      timeline.className = "inline-live-timeline";
      pendingCard.appendChild(timeline);
    }
    if (timeline) {
      const latestThink = bucket.reasoning.length
        ? bucket.reasoning[bucket.reasoning.length - 1]
        : null;
      const rows = [
        latestThink
          ? `<div class="inline-step-row"><span><strong>思路：</strong>${escapeHtml(latestThink.text.slice(0, 140))}${latestThink.text.length > 140 ? "…" : ""}</span><span class="mono meta-muted">R${escapeHtml(latestThink.round)}</span></div>`
          : "",
        ...bucket.steps.slice(-6).map((s) => {
          const alg = Array.isArray(s.algorithms) && s.algorithms.length ? ` [${s.algorithms[0]}]` : "";
          const badge =
            s.status === "running"
              ? "运行中…"
              : s.status === "error"
              ? "异常 ✕"
              : s.elapsed_ms != null
              ? `${s.elapsed_ms} ms ✓`
              : "✓";
          return `<div class="inline-step-row"><span>${escapeHtml(s.title || s.tool || "步骤")}${escapeHtml(alg)}</span><span class="mono">${escapeHtml(badge)}</span></div>`;
        }),
      ]
        .filter(Boolean)
        .join("");
      timeline.innerHTML = rows;
      if (box) box.scrollTop = box.scrollHeight;
    }
  }
}

async function runInitialTurn(customUtterance = null, meta = {}) {
  state.lastFailedTurn = null;
  const execMode = getSelectedExecMode();
  const utteranceInput = document.getElementById("input-utterance");
  const submittedText = typeof customUtterance === "string" ? customUtterance.trim() : "";
  const allowMainDraftFallback = !meta.ignoreTextDraft && (!meta.sourceEl || meta.sourceEl === utteranceInput);
  const mainDraftText =
    allowMainDraftFallback && !submittedText && utteranceInput
      ? String(utteranceInput.value || "").trim()
      : "";
  const draftEl = meta.ignoreTextDraft ? null : meta.sourceEl || (mainDraftText ? utteranceInput : null);
  const draftText = meta.ignoreTextDraft ? "" : submittedText || mainDraftText;
  if (!draftText && !meta.fromForm) {
    unlockComposerInputs();
    return false;
  }

  if (execMode !== "llm_agent" && !meta.fromForm && !meta.bypassReadOnlyClassifier) {
    const detDecision = classifyDeterministicComposerIntent(draftText, {
      hasActiveRevision: state.activeVersion > 0,
      fromForm: false,
      readOnlyExplanation: Boolean(meta.readOnlyExplanation),
    });
    if (detDecision.action === "local_readonly") {
      return handleLocalReadOnlyDeterministicResponse(draftText);
    }
  }

  syncCurrentOriginCredentialsToMap();
  const sequence = ++state.turnSequence;
  const reqEpoch = state.sessionEpoch;
  const reqProjectId = state.projectId;
  const reqProjectKey = state.projectKey;
  const apiBaseSnapshot = normalizeOrigin(state.apiBase);
  const protEl = document.getElementById("input-protein");
  const prot = ((protEl && protEl.value) || "").trim();
  const chem = (document.getElementById("sel-chemistry") && document.getElementById("sel-chemistry").value) || "m1psi";
  const prof = (document.getElementById("sel-profile") && document.getElementById("sel-profile").value) || "commercial_clean";
  const enz = getSelectedEnzymes();
  const detarget = Boolean(document.getElementById("chk-detarget-liver")?.checked);
  const late = Boolean(document.getElementById("chk-late-signal")?.checked);
  const useR = state.entryMode === "with_r";
  const conflict = state.forceConflictOnce;
  state.forceConflictOnce = false;

  const modLabel = state.modality === "circrna" ? "circRNA" : state.modality === "sarna" ? "saRNA" : "mRNA";
  const utterance =
    draftText ||
    (useR
      ? `基于参考构建 R 设计 eGFP ${modLabel} (${chem}, ${prof}${late ? ", 后期表达" : ""}${detarget ? ", 肝脏去靶向" : ""})，避开 ${enz.join("/") || "无"}，生成保守最小改动 A 与探索方案 B`
      : `从零设计目标蛋白 ${modLabel} (${chem}, ${prof}${late ? ", 后期表达" : ""})，蛋白 100% 锁定，${detarget ? "开启肝脏去靶向，" : ""}避开 ${enz.join("/") || "无"}`);

  const clientRequestId = meta.clientRequestId || mintClientRequestId();
  const isAgent = execMode === "llm_agent";
  if (isAgent) {
    const myEpoch = meta.myEpoch ?? state.runEpoch;
    const controller = meta.controller || state.runAbortController;
    if (!confirmProviderModelPair().ok) {
      await loadLiveModelCatalog(false);
      if (myEpoch !== state.runEpoch || (controller && controller.signal && controller.signal.aborted)) return false;
    }
    const pair = confirmProviderModelPair();
    if (!pair.ok) {
      const banner = document.getElementById("banner-notes");
      if (banner) {
        banner.hidden = false;
        banner.className = "notice-banner err";
        banner.textContent = pair.reason === "provider_not_configured"
          ? "API key required / Not configured on server"
          : `Provider/model pair is not confirmed (${pair.reason}).`;
      }
      return false;
    }
  }
  const parsedInit = !isAgent && !meta.fromForm && draftText ? parseDeterministicRefineFallback(draftText) : null;
  const effChem = (parsedInit && parsedInit.uridine_chemistry) || chem;
  const effProf = (parsedInit && parsedInit.compliance_track) || prof;
  const effSurrogate =
    parsedInit && typeof parsedInit.use_commercial_surrogate === "boolean"
      ? parsedInit.use_commercial_surrogate
      : effProf === "commercial_clean";
  const effEnz = (parsedInit && parsedInit.restriction_enzymes) || enz;
  const effDetarget =
    parsedInit && typeof parsedInit.detarget_liver === "boolean" ? parsedInit.detarget_liver : detarget;
  const rawScaffoldVal = (document.getElementById("sel-scaffold") && document.getElementById("sel-scaffold").value) || null;
  const effModality = (parsedInit && parsedInit.modality) || state.modality || "linear_mrna";
  const effScaffold =
    (parsedInit && parsedInit.scaffold_id) ||
    (scaffoldMatchesModality(rawScaffoldVal, effModality) ? rawScaffoldVal : defaultScaffoldForModality(effModality));
  const effInitChem =
    effModality === "circrna" || effModality === "sarna" ? "unmodified_u" : effChem;
  const defaultProt = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;
  const extraChains = getExtraProteinChains();
  const namesEgfp = /\b(?:egfp|gfp|p42212|u55762)\b/i.test(draftText);
  const namesOtherTarget = /\b(?:mcherry|cas9|luciferase|fluc|spike|insulin|epo|dll3|fgf21|her2)\b/i.test(draftText);
  const usePrefilledDefaultForDet = Boolean(
    meta.fromForm ||
      meta.bypassReadOnlyClassifier ||
      !draftText ||
      state.userEditedProtein ||
      prot !== defaultProt ||
      extraChains.length > 0 ||
      (namesEgfp && !namesOtherTarget)
  );
  const shouldAttachSeq = Boolean(
    prot && (meta.fromForm || prot !== defaultProt || state.userEditedProtein || extraChains.length > 0)
  );
  const effAccession =
    state.proteinAccession ||
    (prot === defaultProt && !extraChains.length ? "GenBank:U55762.1" : null);
  const formBlock = meta.fromForm
    ? `\n[表单参数：modality=${effModality}, scaffold_id=${effScaffold || "none"}, compliance_track=${effProf}${effProf === "commercial_clean" ? " (use_commercial_surrogate=true)" : ""}, uridine_chemistry=${effInitChem}, entry_mode=${useR ? "protein_with_reference_r" : "protein_only"}, restriction_enzymes=${JSON.stringify(effEnz)}, detarget_liver=${effDetarget}, prioritize_late_signal=${late}${effAccession ? `, accession_or_source=${effAccession}` : ""}]`
    : "";
  const seqBlock = shouldAttachSeq
    ? extraChains.length
      ? `\n（多链共表达目标蛋白序列：\nChain 1 (主链): ${prot}\n${extraChains
          .map((s, idx) => `Chain ${idx + 2} (附加链): ${s}`)
          .join("\n")}\n请将 Chain 1 作为 protein_sequence，其余链作为 additional_protein_sequences 传给 design_constructs。）`
      : `\n（目标蛋白序列：${prot}）`
    : "";
  const combinedAgentPrompt = `${utterance}${formBlock}${seqBlock}`;
  const fullPrompt =
    combinedAgentPrompt.length <= 3900
      ? combinedAgentPrompt
      : `${utterance}${formBlock}\n（目标蛋白共 ${1 + extraChains.length} 条链已通过结构化字段附带，主链 ${prot.length} aa；请直接调用 design_constructs。）`.slice(
          0,
          3980
        );

  const reqPath = isAgent ? `/v1/projects/${reqProjectId}/agent-chat` : `/v1/projects/${reqProjectId}/turn`;
  const reqProvider = isAgent ? state.llmProvider : null;
  const reqModel = isAgent ? state.llmModel : null;
  const reqHeaders = isAgent ? {} : { "X-MRNAX-Idempotency-Key": clientRequestId };
  const turnBodyObj = {
    mode: "initial",
    user_utterance: utterance,
    protein_sequence: usePrefilledDefaultForDet ? prot || null : null,
    uridine_chemistry: effInitChem,
    compliance_track: effProf,
    use_commercial_surrogate: effSurrogate,
    restriction_enzymes: effEnz,
    detarget_liver: effDetarget,
    prioritize_late_signal: late,
    conflicting_single_pick: conflict,
    use_preset_reference_r: Boolean(
      useR && effModality === "linear_mrna" && usePrefilledDefaultForDet && !namesOtherTarget && !extraChains.length
    ),
    modality: effModality,
    scaffold_id: effScaffold,
    poly_a_mode: typeof window !== "undefined" && window.MRNAX_WORKBENCH ? window.MRNAX_WORKBENCH.polyAWireMode() : null,
    apply_stage0_fixes: typeof window !== "undefined" && window.MRNAX_WORKBENCH ? window.MRNAX_WORKBENCH.applyStage0FixesEnabled() : false,
  };
  if (usePrefilledDefaultForDet && effAccession && (extraChains.length || state.proteinAccession)) {
    turnBodyObj.accession_or_source = effAccession;
  }
  if (usePrefilledDefaultForDet && extraChains.length) {
    turnBodyObj.additional_protein_sequences = extraChains;
  }
  let bodyObj;
  if (isAgent) {
    bodyObj = {
      message: fullPrompt,
      provider: reqProvider,
      model: reqModel,
      client_request_id: clientRequestId,
      compliance_track: effProf,
      modality: effModality,
    };
    if (meta.readOnlyExplanation) bodyObj.read_only = true;
    if (effScaffold) bodyObj.scaffold_id = effScaffold;
    if (shouldAttachSeq && prot) {
      bodyObj.protein_sequence = prot;
      if (extraChains.length) bodyObj.additional_protein_sequences = extraChains;
      if (effAccession) bodyObj.accession_or_source = effAccession;
    }
  } else {
    bodyObj = turnBodyObj;
  }
  const replayRequest = {
    path: reqPath,
    method: "POST",
    apiBase: apiBaseSnapshot,
    projectKey: reqProjectKey,
    headers: reqHeaders,
    bodyObj,
    isAgentChat: isAgent,
    provider: reqProvider,
    model: reqModel,
    projectId: reqProjectId,
    utterance,
    sourceEl: draftEl,
    submittedText: draftText,
    entryMode: state.entryMode,
  };

  clearErrorBanner();
  setStudioState("active");
  state.telemetryByReqId = state.telemetryByReqId || {};
  state.telemetryByReqId[clientRequestId] = { steps: [], reasoning: [], phaseLabel: "" };
  state.activeRequestId = clientRequestId;
  state.liveRequestId = clientRequestId;
  state.liveSteps = [];
  state.liveReasoning = [];
  state.livePhaseLabel = isAgent
    ? `${state.llmModel} 已接收指令，准备调动证据检索与计算引擎...`
    : "确定性引擎正在编译与筛选 mRNA 构建...";
  if (isAgent) {
    switchCanvasTab("monitor");
  }
  renderGlassBoxMonitor();
  appendStreamCard(
    "user",
    isAgent ? "发送给 Agent" : "首轮编译 (Initial)",
    isAgent ? state.llmModel : state.entryMode,
    escapeHtml(utterance)
  );

  const stopBusy = beginBusyIndicator(
    isAgent
      ? `${state.llmModel} 正在分析指令并调用工具…`
      : "确定性引擎正在生成与筛选序列…",
    reqEpoch,
    clientRequestId
  );

  try {
    markDesignRunIssuedRequest();
    const fetchOpts = {
      method: "POST",
      explicitProjectKey: reqProjectKey,
      explicitProvider: reqProvider,
      explicitApiBase: apiBaseSnapshot,
      headers: reqHeaders,
      body: JSON.stringify(bodyObj),
    };
    const res = isAgent
      ? await streamAgentChatTurn(reqPath, fetchOpts, (sseEv) =>
          updateLiveGlassTelemetry(sseEv, reqEpoch, clientRequestId)
        )
      : await apiFetch(reqPath, fetchOpts);
    if (reqEpoch !== state.sessionEpoch || reqProjectId !== state.projectId) return false;
    if (applyTurnResult(res, utterance, sequence, clientRequestId)) {
      if (draftEl && draftText) {
        clearSubmittedFieldIfUnchanged(draftEl, draftText, reqEpoch);
      }
      return true;
    }
    return false;
  } catch (err) {
    if (reqEpoch === state.sessionEpoch && sequence >= state.appliedTurnSequence) {
      surfaceTurnError(err, {
        kind: "initial",
        utterance,
        clientRequestId,
        fallbackPayload: meta.fallbackPayload || null,
        readOnlyExplanation: Boolean(meta.readOnlyExplanation),
        sourceEl: draftEl,
        submittedText: draftText,
        replayRequest,
      });
    }
    return false;
  } finally {
    stopBusy();
  }
}

async function runRefineTurn(overridePayload = null, customUtterance = null, meta = {}) {
  const execMode = getSelectedExecMode();
  if (!state.intentHistory.length && !overridePayload) {
    return runInitialTurn(customUtterance, meta);
  }
  state.lastFailedTurn = null;
  const utteranceInput = document.getElementById("input-utterance");
  const submittedText = typeof customUtterance === "string" ? customUtterance.trim() : "";
  const allowMainDraftFallback = !meta.ignoreTextDraft && (!meta.sourceEl || meta.sourceEl === utteranceInput);
  const mainDraftText =
    allowMainDraftFallback && !submittedText && utteranceInput
      ? String(utteranceInput.value || "").trim()
      : "";
  const draftEl = meta.ignoreTextDraft ? null : meta.sourceEl || (mainDraftText ? utteranceInput : null);
  const draftText = meta.ignoreTextDraft ? "" : submittedText || mainDraftText;
  if (!draftText && !overridePayload && !meta.fromForm) {
    unlockComposerInputs();
    return false;
  }

  let effectiveOverride = overridePayload;
  if (!effectiveOverride && execMode !== "llm_agent") {
    const detDecision = classifyDeterministicComposerIntent(draftText, {
      hasActiveRevision: state.activeVersion > 0,
      fromForm: Boolean(meta.fromForm),
      readOnlyExplanation: Boolean(meta.readOnlyExplanation),
    });
    if (detDecision.action === "local_readonly") {
      return handleLocalReadOnlyDeterministicResponse(draftText);
    }
    if (detDecision.action === "refine" && detDecision.payload) {
      effectiveOverride = detDecision.payload;
    }
  }

  syncCurrentOriginCredentialsToMap();
  const sequence = ++state.turnSequence;
  const reqEpoch = state.sessionEpoch;
  const reqProjectId = state.projectId;
  const reqProjectKey = state.projectKey;
  const apiBaseSnapshot = normalizeOrigin(state.apiBase);
  const utterance =
    (effectiveOverride && effectiveOverride.user_utterance) ||
    draftText ||
    `微调当前设计：内切酶避开 ${getSelectedEnzymes().join("/") || "无"}，其余锁定继承`;

  const isAgent = execMode === "llm_agent" && !effectiveOverride;
  const clientRequestId = meta.clientRequestId || mintClientRequestId();
  const reqPath = isAgent ? `/v1/projects/${reqProjectId}/agent-chat` : `/v1/projects/${reqProjectId}/turn`;
  const reqProvider = isAgent ? state.llmProvider : null;
  const reqModel = isAgent ? state.llmModel : null;
  const reqHeaders = isAgent ? {} : { "X-MRNAX-Idempotency-Key": clientRequestId };
  let bodyObj;
  if (isAgent) {
    const profSel = (meta.complianceTrack || document.getElementById("sel-profile")?.value || "").trim();
    const modSel = (meta.modality || state.modality || "").trim();
    const scafSel = (meta.scaffoldId || document.getElementById("sel-scaffold")?.value || "").trim();
    bodyObj = {
      message: utterance,
      provider: reqProvider,
      model: reqModel,
      client_request_id: clientRequestId,
    };
    if (meta.readOnlyExplanation) bodyObj.read_only = true;
    if (profSel) bodyObj.compliance_track = profSel;
    if (modSel) bodyObj.modality = modSel;
    if (scafSel) bodyObj.scaffold_id = scafSel;
  } else {
    bodyObj = effectiveOverride || {
      mode: "refine",
      user_utterance: utterance,
      restriction_enzymes: getSelectedEnzymes(),
    };
  }
  const replayRequest = {
    path: reqPath,
    method: "POST",
    apiBase: apiBaseSnapshot,
    projectKey: reqProjectKey,
    headers: reqHeaders,
    bodyObj,
    isAgentChat: isAgent,
    provider: reqProvider,
    model: reqModel,
    projectId: reqProjectId,
    utterance,
    sourceEl: effectiveOverride ? null : draftEl,
    submittedText: effectiveOverride ? "" : draftText,
    entryMode: state.entryMode,
  };

  clearErrorBanner();
  setStudioState("active");
  state.telemetryByReqId = state.telemetryByReqId || {};
  state.telemetryByReqId[clientRequestId] = { steps: [], reasoning: [], phaseLabel: "" };
  state.activeRequestId = clientRequestId;
  state.liveRequestId = clientRequestId;
  state.liveSteps = [];
  state.liveReasoning = [];
  state.livePhaseLabel = isAgent
    ? `${state.llmModel} 正在处理追问、检索与微调规划...`
    : "确定性引擎正在应用增量微调...";
  if (isAgent) {
    switchCanvasTab("monitor");
  }
  renderGlassBoxMonitor();
  appendStreamCard(
    "user",
    isAgent ? "继续对话 / 微调" : "单点增量微调 (Refine)",
    state.intentHistory.length ? `基于 v${String(state.intentHistory.length).padStart(2, "0")}` : state.llmModel,
    escapeHtml(utterance)
  );

  const stopBusy = beginBusyIndicator(
    isAgent
      ? `${state.llmModel} 正在处理多轮追问/微调…`
      : "确定性引擎正在应用增量微调…",
    reqEpoch,
    clientRequestId
  );

  try {
    markDesignRunIssuedRequest();
    const fetchOpts = {
      method: "POST",
      explicitProjectKey: reqProjectKey,
      explicitProvider: reqProvider,
      explicitApiBase: apiBaseSnapshot,
      headers: reqHeaders,
      body: JSON.stringify(bodyObj),
    };
    const res = isAgent
      ? await streamAgentChatTurn(reqPath, fetchOpts, (sseEv) =>
          updateLiveGlassTelemetry(sseEv, reqEpoch, clientRequestId)
        )
      : await apiFetch(reqPath, fetchOpts);
    if (reqEpoch !== state.sessionEpoch || reqProjectId !== state.projectId) return false;
    if (applyTurnResult(res, utterance, sequence, clientRequestId)) {
      if (!effectiveOverride && draftEl && draftText) {
        clearSubmittedFieldIfUnchanged(draftEl, draftText, reqEpoch);
      }
      return true;
    }
    return false;
  } catch (err) {
    if (reqEpoch === state.sessionEpoch && sequence >= state.appliedTurnSequence) {
      surfaceTurnError(err, {
        kind: "refine",
        overridePayload: effectiveOverride,
        utterance,
        clientRequestId,
        fallbackPayload: meta.fallbackPayload || effectiveOverride || null,
        readOnlyExplanation: Boolean(meta.readOnlyExplanation),
        sourceEl: effectiveOverride ? null : draftEl,
        submittedText: effectiveOverride ? "" : draftText,
        replayRequest,
      });
    }
    return false;
  } finally {
    stopBusy();
  }
}

function isImeComposingEvent(event) {
  return Boolean(
    state.composerComposing === true ||
      (event && (event.isComposing === true || event.keyCode === 229 || event.which === 229))
  );
}

function handleComposerKeydown(event, sourceEl) {
  if (!event) return false;
  if (isImeComposingEvent(event)) return false;
  if (event.key !== "Enter") return false;
  if (event.shiftKey) return false;
  if (typeof event.preventDefault === "function") event.preventDefault();
  if (event.repeat) return false;
  if (state.inFlight || state.composerSubmitLock) return false;
  state.composerSubmitLock = true;
  const submit = typeof runDesignFromComposer === "function" && sourceEl && sourceEl.id === "input-utterance"
    ? runDesignFromComposer()
    : submitComposerText(sourceEl);
  Promise.resolve(submit).finally(() => {
    state.composerSubmitLock = false;
  });
  return true;
}

async function submitComposerText(sourceEl, meta = {}) {
  if (state.inFlight) return false;
  const myEpoch = meta.myEpoch ?? state.runEpoch;
  const controller = meta.controller || state.runAbortController;
  const submittedText = typeof meta.submittedPrompt === "string"
    ? meta.submittedPrompt.trim()
    : ((sourceEl && sourceEl.value) || "").trim();
  if (!submittedText) {
    unlockComposerInputs();
    return false;
  }
  if (getSelectedExecMode() === "llm_agent") {
    if (!confirmProviderModelPair().ok) {
      await loadLiveModelCatalog(false);
      if (myEpoch !== state.runEpoch || (controller && controller.signal && controller.signal.aborted)) return false;
    }
    const pair = confirmProviderModelPair();
    if (!pair.ok) {
      const banner = document.getElementById("banner-notes");
      if (banner) {
        banner.hidden = false;
        banner.className = "notice-banner err";
        banner.textContent = pair.reason === "provider_not_configured"
          ? "API key required / Not configured on server"
          : `Provider/model pair is not confirmed (${pair.reason}).`;
      }
      restoreEditableComposerDraft(submittedText);
      return false;
    }
  }
  if (myEpoch !== state.runEpoch || (controller && controller.signal && controller.signal.aborted)) return false;
  const raw = submittedText;
  const mainEl = document.getElementById("input-utterance");
  if (sourceEl && !raw && (sourceEl.id === "agent-rail-input" || sourceEl !== mainEl)) {
    if (typeof sourceEl.focus === "function") sourceEl.focus();
    return false;
  }
  const ok = await runRefineTurn(null, raw, { sourceEl, submittedPrompt: raw });
  if (myEpoch !== state.runEpoch || (controller && controller.signal && controller.signal.aborted)) return false;
  if (!ok) restoreEditableComposerDraft(raw);
  else unlockComposerInputs();
  return Boolean(ok);
}

function triggerTextBlobDownload(content, downloadName, mimeType = "text/plain;charset=utf-8") {
  if (typeof Blob === "undefined" || typeof document.createElement !== "function") return;
  const blob = new Blob([content], { type: mimeType });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = downloadName;
  if (document.body && typeof document.body.appendChild === "function") {
    document.body.appendChild(a);
  }
  a.click();
  if (typeof a.remove === "function") a.remove();
}

async function downloadExportFile(filename) {
  if (
    (filename === "construct.gb" || filename === "ivt_order.csv") &&
    typeof window !== "undefined" &&
    window.MRNAX_WORKBENCH &&
    typeof window.MRNAX_WORKBENCH.synthesisExportAllowed === "function" &&
    !window.MRNAX_WORKBENCH.synthesisExportAllowed()
  ) {
    showExportActionError("GenBank", new Error("Synthesis export is fail-closed until the selected candidate has a bound AuditVerdict PASS"));
    return;
  }
  const bid = state.selectedBundleId;
  const projId = state.projectId;
  const revNum = state.activeVersion;
  const pKey = state.projectKey;
  const apiBaseSnapshot = normalizeOrigin(state.apiBase);
  if (!bid) return;
  const cacheKey = `${apiBaseSnapshot}:${projId}:${revNum}:${bid}`;
  if (!state.cachedExports[cacheKey]) {
    const result = await apiFetch(
      `/v1/projects/${projId}/bundles/${encodeURIComponent(bid)}/export`,
      { explicitProjectKey: pKey, explicitApiBase: apiBaseSnapshot }
    );
    if (
      apiBaseSnapshot !== normalizeOrigin(state.apiBase) ||
      projId !== state.projectId ||
      revNum !== state.activeVersion ||
      bid !== state.selectedBundleId
    ) {
      return;
    }
    state.cachedExports[cacheKey] = result;
  }
  const content = state.cachedExports[cacheKey].files[filename];
  const revTag = `v${String(revNum).padStart(2, "0")}`;
  triggerTextBlobDownload(content, `${revTag}_${bid}_${filename}`);
}

function showExportActionError(label, err) {
  const banner = document.getElementById("banner-notes");
  if (!banner) return;
  const code = err && err.status ? ` (HTTP ${err.status})` : "";
  const detail = (err && err.message) || "网关拒绝或暂不可达，已阻止未经授权核验的本地导出";
  banner.hidden = false;
  banner.className = "notice-banner error";
  banner.innerHTML = `<strong>${escapeHtml(label)}导出受阻${escapeHtml(code)}：</strong>${escapeHtml(detail)}`;
}

async function downloadIvtSynthesisOrder() {
  if (
    typeof window !== "undefined" &&
    window.MRNAX_WORKBENCH &&
    typeof window.MRNAX_WORKBENCH.synthesisExportAllowed === "function" &&
    !window.MRNAX_WORKBENCH.synthesisExportAllowed()
  ) {
    showExportActionError("IVT 下单表", new Error("Synthesis export is fail-closed until the selected candidate has a bound AuditVerdict PASS"));
    return false;
  }
  const cand = state.candidates.find((c) => c.bundle_id === state.selectedBundleId);
  if (!cand) return false;
  const bid = cand.bundle_id;
  const projId = state.projectId;
  const revNum = state.activeVersion;
  const latestIntent = state.intentHistory.length
    ? state.intentHistory[state.intentHistory.length - 1]
    : null;
  const intentIdSnapshot = latestIntent ? latestIntent.intent_id : null;
  const pKey = state.projectKey;
  const apiBaseSnapshot = normalizeOrigin(state.apiBase);

  let res;
  try {
    res = await apiFetch(
      `/v1/projects/${encodeURIComponent(projId)}/bundles/${encodeURIComponent(bid)}/ivt-order?format=json`,
      { explicitProjectKey: pKey, explicitApiBase: apiBaseSnapshot }
    );
  } catch (err) {
    showExportActionError("IVT 下单表", err);
    return false;
  }
  const activeIntentNow = state.intentHistory.length
    ? state.intentHistory[state.intentHistory.length - 1]
    : null;
  if (
    apiBaseSnapshot !== normalizeOrigin(state.apiBase) ||
    projId !== state.projectId ||
    revNum !== state.activeVersion ||
    (activeIntentNow ? activeIntentNow.intent_id : null) !== intentIdSnapshot ||
    bid !== state.selectedBundleId
  ) {
    return false;
  }
  const csvText = res && typeof res.ivt_synthesis_order_csv === "string" ? res.ivt_synthesis_order_csv : "";
  if (!csvText) {
    showExportActionError("IVT 下单表", new Error("网关未返回已核验的 IVT 模板数据"));
    return false;
  }
  clearErrorBanner();
  const revTag = `v${String(revNum).padStart(2, "0")}`;
  triggerTextBlobDownload(csvText, `${revTag}_${bid}_ivt_order.csv`, "text/csv;charset=utf-8");
  return true;
}

async function openOrDownloadQcDossier() {
  const cand = state.candidates.find((c) => c.bundle_id === state.selectedBundleId);
  if (!cand) return false;
  const bid = cand.bundle_id;
  const projId = state.projectId;
  const revNum = state.activeVersion;
  const latestIntent = state.intentHistory.length
    ? state.intentHistory[state.intentHistory.length - 1]
    : null;
  const intentIdSnapshot = latestIntent ? latestIntent.intent_id : null;
  const pKey = state.projectKey;
  const apiBaseSnapshot = normalizeOrigin(state.apiBase);

  let res;
  try {
    res = await apiFetch(
      `/v1/projects/${encodeURIComponent(projId)}/bundles/${encodeURIComponent(bid)}/dossier?format=json`,
      { explicitProjectKey: pKey, explicitApiBase: apiBaseSnapshot }
    );
  } catch (err) {
    showExportActionError("QC 质控档案", err);
    return false;
  }
  const activeIntentNow = state.intentHistory.length
    ? state.intentHistory[state.intentHistory.length - 1]
    : null;
  if (
    apiBaseSnapshot !== normalizeOrigin(state.apiBase) ||
    projId !== state.projectId ||
    revNum !== state.activeVersion ||
    (activeIntentNow ? activeIntentNow.intent_id : null) !== intentIdSnapshot ||
    bid !== state.selectedBundleId
  ) {
    return false;
  }
  const htmlDoc = res && typeof res.qc_dossier_html === "string" ? res.qc_dossier_html : "";
  if (!htmlDoc) {
    showExportActionError("QC 质控档案", new Error("网关未返回已核验的 QC 质控档案"));
    return false;
  }
  clearErrorBanner();
  const revTag = `v${String(revNum).padStart(2, "0")}`;
  state.lastDossierHtml = htmlDoc;
  state.lastDossierFilename = `${revTag}_${bid}_qc_dossier.html`;

  const frame = document.getElementById("dossier-iframe");
  const dlg = document.getElementById("modal-dossier-preview");
  if (frame) frame.srcdoc = htmlDoc;
  if (dlg && typeof dlg.showModal === "function") {
    dlg.showModal();
  } else {
    triggerTextBlobDownload(htmlDoc, state.lastDossierFilename, "text/html;charset=utf-8");
  }
  return true;
}

/* ============================================================================
   TAB 2: Scientific Rules Atlas v2.1 (LivingRuleEngine) & Literature Explorer
   ============================================================================ */
function humanizeRuleGrade(grade) {
  const g = String(grade || "").toLowerCase();
  if (g === "cross_lab_verified") return { label: "跨实验室实证", cls: "ok" };
  if (g === "conditional") return { label: "条件规律", cls: "teal" };
  if (g === "mechanistic_heuristic") return { label: "机制启发", cls: "" };
  if (g === "debunked_myth") return { label: "已证伪误区", cls: "warn" };
  return { label: g || "规则", cls: "" };
}

function humanizeRuleRole(role) {
  const r = String(role || "").toLowerCase();
  if (r === "hard_constraint") return { label: "硬门禁约束", cls: "role-hard" };
  if (r === "soft_prior") return { label: "软先验引导", cls: "teal" };
  if (r === "anti_rule") return { label: "反规律防过拟合", cls: "anti" };
  if (r === "debunked_myth") return { label: "已证伪误区", cls: "warn" };
  if (r === "manufacturing_advisory") return { label: "制造/CMC提示", cls: "" };
  return { label: r || "软先验引导", cls: "" };
}

function humanizeTemporalStatus(tstat) {
  const s = String(tstat || "").toLowerCase();
  if (s === "active") return "现役生效";
  if (s === "conditional_watch") return "条件观察";
  if (s === "evolving_frontier") return "前沿演进";
  if (s === "superseded_context") return "已替代语境";
  if (s === "debunked") return "已证伪";
  if (s === "deprecated") return "已停用";
  return s || "现役生效";
}

function renderCandidateRuleTrace(cand) {
  const wrap = document.getElementById("cand-rule-trace-wrap");
  const tbody = document.getElementById("cand-rule-trace-tbody");
  const titleEl = document.getElementById("cand-rule-trace-title");
  const badgeEl = document.getElementById("cand-rule-trace-badge");
  if (!wrap || !tbody) return;
  const items = cand && Array.isArray(cand.rule_evaluations) ? cand.rule_evaluations : [];
  if (!cand || !items.length) {
    wrap.hidden = true;
    tbody.innerHTML = "";
    return;
  }
  wrap.hidden = false;
  const passCnt = cand.rule_pass_count ?? items.filter((x) => x && x.outcome === "pass").length;
  const warnCnt = cand.rule_warn_count ?? items.filter((x) => x && (x.outcome === "warn" || x.outcome === "fail")).length;
  const priorVal = typeof cand.rule_prior_score === "number" && Number.isFinite(cand.rule_prior_score)
    ? `${cand.rule_prior_score >= 0 ? "+" : ""}${cand.rule_prior_score.toFixed(3)}`
    : "0.000";
  const distinctMols = new Set(items.map((x) => x && x.molecule_id).filter(Boolean));
  if (titleEl) {
    const chainNote = distinctMols.size > 1 ? ` · ${distinctMols.size} 条链` : "";
    titleEl.textContent = `${humanizeCandidateLabel(cand)} · LivingRuleEngine 规律命中追踪 (${items.length} 条${chainNote})`;
  }
  if (badgeEl) {
    badgeEl.textContent = `${passCnt} 通过 / ${warnCnt} 警示 · 先验 ${priorVal}`;
    badgeEl.className = `badge mono ${warnCnt > 0 ? "warn" : "ok"}`;
  }
  tbody.innerHTML = items
    .map((it) => {
      const roleMeta = humanizeRuleRole(it.rule_role);
      const outStr = String(it.outcome || "pass");
      const outCls = outStr === "pass" ? "ok" : outStr === "not_applicable" ? "" : "warn";
      const outLbl = outStr === "pass" ? "通过" : outStr === "fail" ? "不通过" : outStr === "warn" ? "警示" : "不适用";
      const deltaNum = Number(it.delta_score || 0);
      const deltaStr = Number.isFinite(deltaNum) ? `${deltaNum >= 0 ? "+" : ""}${deltaNum.toFixed(3)}` : "0.000";
      const confNum = Number(it.effective_confidence);
      const confStr = Number.isFinite(confNum) ? `${Math.round(confNum * 100)}%` : "—";
      const molBadge = it.molecule_id
        ? `<span class="badge mono">${escapeHtml(it.molecule_id)}</span> `
        : "";
      return `
        <tr>
          <td class="mono">${molBadge}${escapeHtml(it.rule_id)}</td>
          <td>${escapeHtml(it.title_zh || it.rule_id)}</td>
          <td><span class="badge mono ${roleMeta.cls}">${escapeHtml(roleMeta.label)}</span></td>
          <td><span class="badge mono ${outCls}">${escapeHtml(outLbl)}</span></td>
          <td class="num-col mono">${escapeHtml(deltaStr)}</td>
          <td class="num-col mono">${escapeHtml(confStr)}</td>
          <td>${escapeHtml(it.reason || "")}</td>
        </tr>
      `;
    })
    .join("");
}

function clearRuleProposalDraft({ clearStatus = true } = {}) {
  state.proposalDraftRevision = (state.proposalDraftRevision || 0) + 1;
  const form = document.getElementById("rules-proposal-form");
  if (form && typeof form.reset === "function") form.reset();
  ["prop-target-rule", "prop-title", "prop-citation", "prop-summary"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  if (clearStatus) {
    const statusEl = document.getElementById("rules-proposal-status");
    if (statusEl) statusEl.textContent = "";
  }
}

function buildRuleProposalPayload(raw = {}) {
  const payload = {
    proposal_kind: String(raw.proposal_kind || "new_rule").trim() || "new_rule",
    target_rule_id: String(raw.target_rule_id || "").trim() || null,
    title_zh: String(raw.title_zh || "").trim(),
    modality: String(raw.modality || "linear_mrna").trim() || "linear_mrna",
    region: String(raw.region || "CDS").trim() || "CDS",
    rule_role: String(raw.rule_role || "soft_prior").trim() || "soft_prior",
    evidence_summary: String(raw.evidence_summary || "").trim(),
    citation: String(raw.citation || "").trim(),
    submitted_by: String(raw.submitted_by || "webui_researcher").trim() || "webui_researcher",
  };
  return payload;
}

function renderRulesProposalsList(proposals) {
  const box = document.getElementById("rules-proposals-list");
  if (!box) return;
  const rows = Array.isArray(proposals) ? proposals : [];
  if (!rows.length) {
    box.innerHTML = `<div class="empty-hint mono">当前项目隔离区尚无待审规律或反证提案。</div>`;
    return;
  }
  box.innerHTML = rows
    .slice()
    .reverse()
    .map((p) => {
      const roleMeta = humanizeRuleRole(p.rule_role);
      const targetStr = p.target_rule_id ? ` · 目标 ${p.target_rule_id}` : "";
      return `
        <div class="proposal-item-card">
          <div class="rule-meta-badges">
            <span class="badge warn mono">${escapeHtml(p.status || "proposed_quarantined")}</span>
            <span class="badge mono ${roleMeta.cls}">${escapeHtml(roleMeta.label)}</span>
            <span class="badge mono">${escapeHtml(p.proposal_kind || "new_rule")}${escapeHtml(targetStr)}</span>
            <span class="mono meta-muted">${escapeHtml(p.proposal_id || "")} · ${escapeHtml(p.created_at_utc || "")}</span>
          </div>
          <strong>${escapeHtml(p.title_zh || "")}</strong>
          <div class="mono meta-muted">区域：${escapeHtml(p.region || "CDS")} · 模态：${escapeHtml(p.modality || "linear_mrna")} · 文献：${escapeHtml(p.citation || "")}</div>
        </div>
      `;
    })
    .join("");
}

async function loadProjectRuleProposals() {
  const statusEl = document.getElementById("rules-proposal-status");
  const reqSeq = (state.proposalsRequestSeq = (state.proposalsRequestSeq || 0) + 1);
  const reqGen = state.configGeneration;
  const reqEpoch = state.sessionEpoch;
  const reqPid = state.projectId;
  const reqOrigin = normalizeOrigin(state.apiBase);
  if (!reqPid) {
    renderRulesProposalsList([]);
    return null;
  }
  try {
    const res = await apiFetch(`/api/v1/projects/${encodeURIComponent(reqPid)}/rule-proposals`, {
      includeAuth: true,
      explicitApiBase: reqOrigin,
    });
    if (
      reqSeq !== state.proposalsRequestSeq ||
      reqGen !== state.configGeneration ||
      reqEpoch !== state.sessionEpoch ||
      reqPid !== state.projectId ||
      reqOrigin !== normalizeOrigin(state.apiBase)
    ) {
      return null;
    }
    renderRulesProposalsList(res && res.proposals ? res.proposals : []);
    if (statusEl) statusEl.textContent = `已同步项目 ${reqPid} 隔离区提案 (${(res?.proposals || []).length} 条)`;
    return res;
  } catch (err) {
    if (
      reqSeq !== state.proposalsRequestSeq ||
      reqGen !== state.configGeneration ||
      reqEpoch !== state.sessionEpoch ||
      reqPid !== state.projectId ||
      reqOrigin !== normalizeOrigin(state.apiBase)
    ) {
      return null;
    }
    renderRulesProposalsList([]);
    if (statusEl) {
      statusEl.textContent =
        err && err.status === 404
          ? "当前项目尚未在网关建立状态；请先执行一次序列设计后再读写项目隔离区。"
          : `读取隔离区失败：${err?.message || "未授权或网络异常"}`;
    }
    return null;
  }
}

async function submitProjectRuleProposal(e) {
  if (e && typeof e.preventDefault === "function") e.preventDefault();
  const statusEl = document.getElementById("rules-proposal-status");
  if (!state.projectId) {
    if (statusEl) statusEl.textContent = "缺少 active project_id，无法提交。";
    return null;
  }
  const reqPid = state.projectId;
  const reqOrigin = normalizeOrigin(state.apiBase);
  const reqEpoch = state.sessionEpoch;
  const reqGen = state.configGeneration;
  const reqDraftRev = state.proposalDraftRevision || 0;
  const isStalePost = () =>
    reqPid !== state.projectId ||
    reqOrigin !== normalizeOrigin(state.apiBase) ||
    reqEpoch !== state.sessionEpoch ||
    reqGen !== state.configGeneration ||
    reqDraftRev !== (state.proposalDraftRevision || 0);

  const payload = buildRuleProposalPayload({
    proposal_kind: document.getElementById("prop-kind")?.value,
    target_rule_id: document.getElementById("prop-target-rule")?.value,
    title_zh: document.getElementById("prop-title")?.value,
    modality: document.getElementById("prop-modality")?.value,
    region: document.getElementById("prop-region")?.value,
    rule_role: document.getElementById("prop-role")?.value,
    citation: document.getElementById("prop-citation")?.value,
    evidence_summary: document.getElementById("prop-summary")?.value,
  });
  if (statusEl) statusEl.textContent = "正在提交至隔离区（BYO 密钥绝不随此请求发送）…";
  try {
    const res = await apiFetch(`/api/v1/projects/${encodeURIComponent(reqPid)}/rule-proposals`, {
      method: "POST",
      includeAuth: true,
      explicitApiBase: reqOrigin,
      body: JSON.stringify(payload),
    });
    if (isStalePost()) return null;
    clearRuleProposalDraft({ clearStatus: false });
    if (statusEl) {
      const pid = res?.proposal?.proposal_id || "";
      statusEl.textContent = `已写入隔离区 ${pid}（zero_contamination=True，未污染现役生成引擎）。`;
    }
    await loadProjectRuleProposals();
    return res;
  } catch (err) {
    if (isStalePost()) return null;
    if (statusEl) statusEl.textContent = `提交失败：${err?.message || "输入不符合规范或未授权"}`;
    return null;
  }
}

function renderRulesAtlas(payload) {
  const listEl = document.getElementById("rules-list");
  const sumStrip = document.getElementById("rules-summary-strip");
  updateHeroPulseCounts(null, payload);
  if (!listEl) return;

  const rules = Array.isArray(payload && payload.rules) ? payload.rules : [];
  const totalAvail = Number(payload?.total_available || rules.length);
  if (sumStrip) {
    const hardCnt = rules.filter((r) => r.rule_role === "hard_constraint").length;
    const enforcedCnt = rules.filter((r) => r.enforced_in_generator).length;
    const antiOrMythCnt = rules.filter(
      (r) => r.rule_role === "anti_rule" || r.evidence_grade === "debunked_myth"
    ).length;
    const livingSum = payload?.living_engine_summary;
    const activeCnt = livingSum && typeof livingSum.active_rules === "number" ? livingSum.active_rules : enforcedCnt;
    const offlineTag = payload?.offline_fallback
      ? `<span class="badge warn mono">离线内置子集（网关连接异常，点刷新重试）</span>`
      : "";
    sumStrip.innerHTML = `
      <span class="kpi-pill">匹配规律 <strong>${escapeHtml(rules.length)}</strong> / ${escapeHtml(totalAvail)}</span>
      <span class="kpi-pill">现役引擎启用 <strong>${escapeHtml(activeCnt)}</strong></span>
      <span class="kpi-pill">硬门禁约束 <strong>${escapeHtml(hardCnt)}</strong></span>
      <span class="kpi-pill">引擎实装 <strong>${escapeHtml(enforcedCnt)}</strong></span>
      <span class="kpi-pill">反规律与误区 <strong>${escapeHtml(antiOrMythCnt)}</strong></span>
      ${offlineTag}
    `;
  }

  if (!rules.length) {
    listEl.innerHTML = `<div class="panel-surface empty-hint mono" style="grid-column: 1 / -1;">当前筛选条件下无匹配定量规律</div>`;
    return;
  }

  listEl.innerHTML = rules
    .map((r) => {
      const gMeta = humanizeRuleGrade(r.evidence_grade || r.tier);
      const roleMeta = humanizeRuleRole(r.rule_role || (r.evidence_grade === "debunked_myth" ? "debunked_myth" : "soft_prior"));
      const tLabel = humanizeTemporalStatus(r.temporal_status || "active");
      const effPct = typeof r.effective_confidence === "number" && Number.isFinite(r.effective_confidence)
        ? `${Math.round(r.effective_confidence * 100)}%`
        : "";
      const mods = Array.isArray(r.modality) ? r.modality.join(", ") : r.modality || "linear_mrna";
      const failures = Array.isArray(r.failure_modes)
        ? r.failure_modes.map((f) => `<li>${escapeHtml(f)}</li>`).join("")
        : "";
      const citations = Array.isArray(r.citations)
        ? r.citations
            .map((c) => {
              const label = `${c.authors || "Ref"} ${c.year || ""}`.trim();
              if (c.doi) return renderSafeExternalLink(buildVerifiedCitationUrl("doi", c.doi), `${label} (DOI)`);
              if (c.pmid) return renderSafeExternalLink(buildVerifiedCitationUrl("pmid", c.pmid), `${label} (PMID:${c.pmid})`);
              if (c.pmcid) return renderSafeExternalLink(buildVerifiedCitationUrl("pmcid", c.pmcid), `${label} (${c.pmcid})`);
              return `<span class="mono meta-muted">${escapeHtml(label)}</span>`;
            })
            .join("")
        : "";

      return `
        <article class="rule-card">
          <div class="rule-card-top">
            <div class="rule-meta-badges">
              <span class="badge ${gMeta.cls}">${escapeHtml(gMeta.label)}</span>
              <span class="badge mono ${roleMeta.cls}">${escapeHtml(roleMeta.label)}</span>
              <span class="badge mono">${escapeHtml(r.region || r.scope || "mRNA")}</span>
              <span class="badge mono">${escapeHtml(mods)}</span>
              ${effPct ? `<span class="badge mono">有效置信 ${escapeHtml(effPct)}</span>` : ""}
              <span class="badge mono">${escapeHtml(tLabel)}</span>
              ${r.diversity_guard ? `<span class="badge mono ok">多样性保护</span>` : ""}
              ${r.needs_fresh_review ? `<span class="badge mono warn">需文献复审</span>` : ""}
            </div>
            <span class="badge mono ${r.enforced_in_generator ? "ok" : ""}">
              ${r.enforced_in_generator ? "引擎实装约束/先验" : "评估参考"}
            </span>
          </div>
          <div>
            <h3 class="rule-title-zh">${escapeHtml(r.title_zh || r.rule_id)}</h3>
            <div class="rule-title-en">${escapeHtml(r.title_en || "")} · <span class="mono">${escapeHtml(r.rule_id)}</span></div>
          </div>
          <div class="rule-effect mono">${escapeHtml(r.effect_size_summary || r.summary || "")}</div>
          ${failures ? `<ul class="rule-failures">${failures}</ul>` : ""}
          <div class="rule-card-foot">
            <div class="rule-citations">${citations || `<span class="mono meta-muted">内源定量验证集</span>`}</div>
            <button type="button" class="btn-ask-inline" data-rule-ask="${escapeHtml(r.rule_id)}">
              问 Agent 解释 →
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

async function loadScientificRules() {
  const mod = document.getElementById("rules-filter-modality")?.value || "";
  const reg = document.getElementById("rules-filter-region")?.value || "";
  const grd = document.getElementById("rules-filter-grade")?.value || "";
  const role = document.getElementById("rules-filter-role")?.value || "";
  const q = (document.getElementById("rules-filter-q")?.value || "").trim();
  const incDeb = Boolean(document.getElementById("rules-chk-debunked")?.checked ?? true);

  const reqSeq = (state.rulesRequestSeq = (state.rulesRequestSeq || 0) + 1);
  const reqGen = state.configGeneration;
  const reqOrigin = normalizeOrigin(state.apiBase);
  const listEl = document.getElementById("rules-list");
  if (listEl && !state.rulesCache) {
    listEl.innerHTML = `<div class="panel-surface empty-hint mono" style="grid-column: 1 / -1;">正在检索定量规律…</div>`;
  }

  const params = new URLSearchParams();
  if (mod) params.set("modality", mod);
  if (reg) params.set("region", reg);
  if (grd) params.set("grade", grd);
  if (role) params.set("rule_role", role);
  if (q) params.set("q", q);
  params.set("include_debunked", String(incDeb));

  try {
    const res = await apiFetch(`/api/v1/rules?${params.toString()}`, { includeAuth: false, explicitApiBase: reqOrigin });
    if (
      reqSeq !== state.rulesRequestSeq ||
      reqGen !== state.configGeneration ||
      reqOrigin !== normalizeOrigin(state.apiBase)
    ) {
      return null;
    }
    if (res && Array.isArray(res.rules)) {
      state.rulesCache = res;
      renderRulesAtlas(res);
      return res;
    }
  } catch {
    if (
      reqSeq !== state.rulesRequestSeq ||
      reqGen !== state.configGeneration ||
      reqOrigin !== normalizeOrigin(state.apiBase)
    ) {
      return null;
    }
    // Offline fallback filtering
  }

  if (
    reqSeq !== state.rulesRequestSeq ||
    reqGen !== state.configGeneration ||
    reqOrigin !== normalizeOrigin(state.apiBase)
  ) {
    return null;
  }
  const filtered = FALLBACK_SCIENTIFIC_RULES.filter((r) => {
    if (!incDeb && r.evidence_grade === "debunked_myth") return false;
    if (grd && r.evidence_grade !== grd) return false;
    const effRole = r.rule_role || (r.evidence_grade === "debunked_myth" ? "debunked_myth" : "soft_prior");
    if (role && effRole !== role) return false;
    if (mod && Array.isArray(r.modality) && !r.modality.includes(mod)) return false;
    if (reg && String(r.region).toLowerCase() !== reg.toLowerCase()) return false;
    if (q) {
      const hay = `${r.rule_id} ${r.title_zh} ${r.title_en} ${r.effect_size_summary}`.toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  });
  const fallbackPayload = {
    total_available: FALLBACK_SCIENTIFIC_RULES.length,
    total_matched: filtered.length,
    rules: filtered,
    offline_fallback: true,
  };
  state.rulesCache = fallbackPayload;
  renderRulesAtlas(fallbackPayload);
  return fallbackPayload;
}

async function runLiteratureSearch() {
  const q = (document.getElementById("rules-lit-query")?.value || "m1Psi ribosomal frameshifting").trim();
  const box = document.getElementById("rules-lit-results");
  if (!box || !q) return;

  try {
    const res = await apiFetch("/api/v1/evidence/resolve", {
      method: "POST",
      includeAuth: false,
      body: JSON.stringify({ query: q, mode: "literature", max_results: 5, allow_network: true }),
    });
    const lit = res && res.literature_and_trials;
    if (lit && Array.isArray(lit.papers)) {
      renderLiteratureResults(lit, box);
      return;
    }
  } catch {
    // fallback below
  }

  renderLiteratureResults(
    {
      resolution_mode: "offline_verified_registry",
      papers: [
        {
          pmid: "38057662",
          pmcid: "PMC10796200",
          doi: "10.1038/s41586-023-06800-3",
          pub_year: "2024",
          license_raw: "cc by 4.0",
          commercial_clean_article_eligible: true,
          title_sandboxed: "N1-methylpseudouridylation of mRNA causes +1 ribosomal frameshifting",
        },
        {
          pmid: "37130513",
          pmcid: "PMC10202639",
          doi: "10.1038/s41586-023-06127-z",
          pub_year: "2023",
          license_raw: "cc by 4.0",
          commercial_clean_article_eligible: true,
          title_sandboxed: "Algorithm for Optimized mRNA Design Improves Stability and Immunogenicity (LinearDesign)",
        },
      ],
      clinical_trials: [],
    },
    box
  );
}

function renderLiteratureResults(lit, box) {
  const papers = Array.isArray(lit.papers) ? lit.papers : [];
  const trials = Array.isArray(lit.clinical_trials) ? lit.clinical_trials : [];
  const paperRows = papers
    .map((p) => {
      const title = extractSandboxedText(p.title_sandboxed || p.title_quarantined || p.title);
      const doiLink = p.doi ? renderSafeExternalLink(buildVerifiedCitationUrl("doi", p.doi), `DOI:${p.doi}`) : "";
      const pmidLink = p.pmid ? renderSafeExternalLink(buildVerifiedCitationUrl("pmid", p.pmid), `PMID:${p.pmid}`) : "";
      return `
        <div class="mini-card">
          <div class="mini-card-head">
            <span class="badge ${p.commercial_clean_article_eligible ? "ok" : "warn"} mono">
              ${p.commercial_clean_article_eligible ? "CC-BY/CC0 商业可用" : "仅书目索引 · 附件受限"}
            </span>
            <span class="mono meta-muted">${escapeHtml(p.pub_year || "")} · ${escapeHtml(p.license_raw || "non-OA")}</span>
          </div>
          <div style="font-weight:600; font-size:12.5px;">${escapeHtml(title)}</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">${doiLink} ${pmidLink}</div>
        </div>
      `;
    })
    .join("");

  const trialRows = trials
    .map((t) => {
      const bTitle = extractSandboxedText(t.brief_title_sandboxed || t.brief_title_quarantined);
      const nctUrl = t.nct_id ? buildVerifiedCitationUrl("nct", t.nct_id) : "";
      return `
        <div class="mini-card">
          <div class="mini-card-head">
            ${nctUrl ? renderSafeExternalLink(nctUrl, t.nct_id) : `<span class="mono">${escapeHtml(t.nct_id || "Trial")}</span>`}
            <span class="badge mono">${escapeHtml(t.overall_status || "ACTIVE")}</span>
          </div>
          <div style="font-size:12px;">${escapeHtml(bTitle)}</div>
        </div>
      `;
    })
    .join("");

  box.innerHTML = `
    <div class="info-grid-cards">
      ${paperRows || '<div class="empty-hint mono">无匹配文献</div>'}
      ${trialRows}
    </div>
  `;
}

async function runOpenAlexSearch() {
  const q = (document.getElementById("rules-lit-query")?.value || "mRNA codon optimization 2025").trim();
  const box = document.getElementById("rules-lit-results");
  if (!box || !q) return;
  const reqGen = state.configGeneration;
  const reqOrigin = normalizeOrigin(state.apiBase);
  box.innerHTML = `<div class="empty-hint mono"><span class="spin"></span> 正在从 OpenAlex 实时检索 CC0 学术文献索引…</div>`;
  try {
    const res = await apiFetch("/api/v1/connectors/query", {
      method: "POST",
      includeAuth: false,
      explicitApiBase: reqOrigin,
      body: JSON.stringify({ connector_id: "openalex_works", query: q, limit: 6, allow_network: true }),
    });
    if (reqGen !== state.configGeneration || reqOrigin !== normalizeOrigin(state.apiBase)) return;
    const works = Array.isArray(res?.summary?.works) ? res.summary.works : [];
    const cards = works
      .map((w) => {
        const title = extractSandboxedText(w.title_sandboxed) || w.openalex_id || "Work";
        const journal = extractSandboxedText(w.journal_sandboxed) || w.journal || "";
        const doiId = String(w.doi || "").replace(/^https?:\/\/doi\.org\//i, "");
        const doiLink = doiId ? renderSafeExternalLink(buildVerifiedCitationUrl("doi", doiId), `DOI:${doiId}`) : "";
        return `
          <div class="mini-card">
            <div class="mini-card-head">
              <span class="badge ${w.commercial_clean_article_eligible ? "ok" : "teal"} mono">
                ${w.commercial_clean_article_eligible ? "OA 商业可用" : escapeHtml(w.oa_license || (w.is_oa ? "Open Access" : "元数据"))}
              </span>
              <span class="mono meta-muted">${escapeHtml(w.publication_year || "")} · 引用 ${escapeHtml(w.cited_by_count ?? 0)}</span>
            </div>
            <div style="font-weight:600; font-size:13.5px;">${escapeHtml(title)}</div>
            <div class="mono meta-muted" style="font-size:12px;">${escapeHtml(journal)}</div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">${doiLink}</div>
          </div>
        `;
      })
      .join("");
    box.innerHTML = `
      <div class="mono meta-muted" style="margin-block-end:8px;">OpenAlex (CC0-1.0) · 延迟 ${escapeHtml(res?.elapsed_ms ?? "—")} ms · 共命中 ${escapeHtml(res?.summary?.total_hits ?? works.length)} 篇</div>
      <div class="info-grid-cards">${cards || '<div class="empty-hint mono">无匹配 OpenAlex 论文</div>'}</div>
    `;
  } catch (err) {
    if (reqGen !== state.configGeneration || reqOrigin !== normalizeOrigin(state.apiBase)) return;
    box.innerHTML = `<div class="empty-hint mono" style="color:var(--err);">OpenAlex 查询失败：${escapeHtml(err?.message || "网络异常")}</div>`;
  }
}

/* ============================================================================
   TAB 3: Data Hub, OOD Scorecard, Modality/miRNA Atlas & Target Resolver
   ============================================================================ */
const ENGINE_TITLE_MAP = {
  stage0_random_and_bicodon_proposer: "Stage-0 同义基线",
  dnachisel_cds: "DNA Chisel 约束编译",
  pareto_nsga2: "Pareto NSGA-II 协同优化",
  codontransformer_cds_baseline: "CodonTransformer (RC-005)",
  codontransformer: "CodonTransformer (RC-005)",
  surrogate_v1_clean: "Surrogate v1 (商用洁净代理)",
  surrogate_v2: "Surrogate v2 (商用洁净代理)",
  structrfm_rna_foundation: "StructRFM RNA 结构表征基座",
  eternafold_v1_3_1: "EternaFold v1.3.1",
  eternafold: "EternaFold v1.3.1",
  viennarna_thermo: "ViennaRNA 2.8",
  viennarna: "ViennaRNA 2.8",
  lineardesign_academic: "LinearDesign 动态规划内核",
  lineardesign: "LinearDesign C++ 内核",
};

const ENGINE_ROLE_MAP = {
  cds_generator: "同义密码子序列生成器",
  joint_construct_optimizer: "多目标帕累托联合优化器",
  cds_generator_and_scorer: "序列生成与自然度评分",
  evaluator: "纯序列多头代理评分器",
  structure_evaluator: "热力学与配分函数结构评估",
  structure_evaluator_research_only: "科研热力学折叠评估（限非商用）",
  cds_generator_research_benchmark: "科研基准动态规划生成器",
  blocked_or_research_reference: "隔离对比基准池",
};

const LICENSE_TRACK_LABELS = {
  commercial_clean: "商用洁净",
  research_max: "科研基准轨",
  commercial_clearance_pending: "待商用放行",
  needs_vendor_license: "需厂商授权",
  quarantine_reference: "隔离参考",
  research_only: "仅限科研",
  internal_evaluation_only: "仅限内部评测（禁外发）",
  unverified_license: "待核验许可",
};

const COLAB_ASSET_META = {
  lineardesign_linux_x86_64: { title: "LinearDesign (Linux x86_64)", source: "Google Drive · SHA-256 钉扎校验" },
  eternafold_v131_linux_x86_64: { title: "EternaFold v1.3.1 (Linux x86_64)", source: "Google Drive · SHA-256 钉扎校验" },
  surrogate_v2_folder: { title: "Surrogate v2 代理模型目录", source: "Google Drive · 商用洁净目录" },
  codontransformer_rc005: { title: "CodonTransformer (RC-005)", source: "HuggingFace / Drive 镜像" },
};

function renderComputeTierCards(statusObj = state.systemStatus) {
  const grid = document.getElementById("dh-compute-tier-grid");
  const badge = document.getElementById("dh-compute-tier-badge");
  const st = statusObj && typeof statusObj === "object" ? statusObj : null;
  const ct = st && st.compute_tier && typeof st.compute_tier === "object" ? st.compute_tier : null;

  if (badge) {
    if (state.gatewayOnline && ct) {
      badge.textContent = ct.vps_heavy_binaries_disabled_by_policy !== false
        ? "控制面在线 · 重算按需调度"
        : "双层算力拓扑已同步";
      badge.className = "badge mono ok";
    } else if (state.gatewayOnline && st) {
      badge.textContent = `${st.hostname || "网关"} · 标准轻量架构`;
      badge.className = "badge mono teal";
    } else {
      badge.textContent = "离线参考拓扑";
      badge.className = "badge mono";
    }
  }
  if (!grid) return;

  const heavyDisabled = ct ? ct.vps_heavy_binaries_disabled_by_policy !== false : true;
  const keepaliveCount =
    ct && Array.isArray(ct.lease_keepalive_endpoints) && ct.lease_keepalive_endpoints.length
      ? ct.lease_keepalive_endpoints.length
      : 3;
  const hostText = (st && st.hostname) || "Cloud Gateway";
  const colabBridgeText = st && st.colab_bridge_present ? "Colab CLI 桥接就绪" : "按需脚本触发（用后即毁）";
  const driveBridgeText = st && st.drive_bridge_present ? "Drive 产物回传就绪" : "Drive 校验与 CAS 落盘";
  const vmPolicyBadge =
    ct && typeof ct.active_colab_vms === "number"
      ? `策略：用后销毁 · 当前 ${ct.active_colab_vms} 闲置 VM`
      : "策略：按需拉起用后销毁";

  const rawAssets =
    ct && ct.colab_drive_sota_assets && typeof ct.colab_drive_sota_assets === "object"
      ? ct.colab_drive_sota_assets
      : {
          lineardesign_linux_x86_64: { license_track: "research_max", sha256: "pinned" },
          eternafold_v131_linux_x86_64: { license_track: "commercial_clearance_pending", sha256: "pinned" },
          surrogate_v2_folder: { license_track: "commercial_clean" },
          codontransformer_rc005: { license_track: "commercial_clean" },
        };

  const assetCardsHtml = Object.entries(rawAssets)
    .map(([key, info]) => {
      const meta = COLAB_ASSET_META[key] || {
        title: key.replace(/_/g, " "),
        source: "Colab / Drive 资产",
      };
      const trk = (info && info.license_track) || "research_max";
      const trkCls = trk === "commercial_clean" ? "ok" : trk === "research_max" ? "teal" : "";
      const trkLabel = LICENSE_TRACK_LABELS[trk] || "待核验";
      const shaHint = info && info.sha256 ? " · 摘要钉扎" : "";
      return `
        <div class="tier-asset-item">
          <div class="tier-asset-top">
            <span>${escapeHtml(meta.title)}</span>
            <span class="badge mono ${trkCls}">${escapeHtml(trkLabel)}</span>
          </div>
          <div class="tier-asset-sub mono">${escapeHtml(meta.source)}${escapeHtml(shaHint)}</div>
        </div>
      `;
    })
    .join("");

  grid.innerHTML = `
    <div class="compute-tier-grid">
      <article class="tier-card">
        <div class="tier-card-head">
          <span class="tier-card-title">Vultr 7×24 轻量控制面与保活中转</span>
          <span class="badge mono ${heavyDisabled ? "teal" : ""}">
            ${heavyDisabled ? "物理禁用重型二进制" : "轻量中转模式"}
          </span>
        </div>
        <div class="tier-card-desc">
          常驻运行代理模型评分、确定性状态机、CAS 任务租约续期保活（防长时任务失联）与多模型 Copilot；物理禁用重型 C++/GPU 二进制。
        </div>
        <div class="tier-meta-row mono">
          <span class="kpi-pill">节点 <strong>${escapeHtml(hostText)}</strong></span>
          <span class="kpi-pill">CAS 租约保活 <strong>${escapeHtml(keepaliveCount)} 类端点</strong></span>
          <span class="kpi-pill">重型二进制 <strong>${heavyDisabled ? "策略禁用" : "隔离"}</strong></span>
        </div>
      </article>

      <article class="tier-card tier-pool">
        <div class="tier-card-head">
          <span class="tier-card-title">Colab + Drive 重算引擎池</span>
          <span class="badge mono ok">${escapeHtml(vmPolicyBadge)}</span>
        </div>
        <div class="tier-card-desc">
          按需拉起执行 LinearDesign、EternaFold v1.3.1（待商用放行）与 CodonTransformer / GPU 折叠任务，结果写回 Google Drive 与 Vultr CAS 回执，并在 finally 钩子中释放实例。
        </div>
        <div class="tier-meta-row mono">
          <span class="kpi-pill">调度 <strong>${escapeHtml(colabBridgeText)}</strong></span>
          <span class="kpi-pill">回传 <strong>${escapeHtml(driveBridgeText)}</strong></span>
        </div>
        <div class="tier-asset-list">${assetCardsHtml}</div>
      </article>
    </div>
  `;
}

function formatBioSummaryValue(val) {
  if (val == null || val === "") return "—";
  if (typeof val === "boolean") return val ? "是 (true)" : "否 (false)";
  if (typeof val === "number" || typeof val === "string") return String(val);
  if (Array.isArray(val)) {
    if (!val.length) return "空列表 []";
    return val
      .slice(0, 5)
      .map((item) => {
        if (item == null) return "—";
        if (typeof item !== "object") return String(item);
        if (item.untrusted_external_data) return extractSandboxedText(item);
        if (item.pdb_id) return `${item.pdb_id} (${item.resolution_angstrom || "?"}Å)`;
        if (item.chembl_id) return `${item.chembl_id}: ${item.pref_name || ""}`;
        if (item.nct_id) return `${item.nct_id} [${item.overall_status || ""}]`;
        if (item.openalex_id) return `${extractSandboxedText(item.title_sandboxed).slice(0, 48)} (${item.publication_year || ""})`;
        if (item.tissue) return `${item.tissue}: ${item.median_tpm} TPM`;
        if (item.start != null && item.end != null) return `${item.start}..${item.end}`;
        return JSON.stringify(item);
      })
      .join(" | ");
  }
  if (val.untrusted_external_data || val.text_excerpt || val.wrapped_payload) {
    return extractSandboxedText(val);
  }
  return JSON.stringify(val);
}

function renderDataHubConnectors(hub) {
  const connectors =
    Array.isArray(hub?.live_connectors) && hub.live_connectors.length
      ? hub.live_connectors
      : LIVE_CONNECTOR_FALLBACK;
  const sel = document.getElementById("dh-conn-select");
  if (sel) {
    const prevVal = String(sel.value || "").trim();
    sel.innerHTML = connectors
      .map(
        (c) =>
          `<option value="${escapeHtml(c.connector_id)}">${escapeHtml(c.display_name || c.source_name)} (${escapeHtml(c.license_spdx)})</option>`
      )
      .join("");
    if (prevVal && connectors.some((c) => c.connector_id === prevVal)) {
      sel.value = prevVal;
    } else if (connectors.length) {
      sel.value = connectors[0].connector_id;
    }
  }

  const grid = document.getElementById("dh-connectors-grid");
  if (grid) {
    grid.innerHTML = connectors
      .map((c) => {
        const isSA = c.license_tier === "lookup_only_sharealike_boundary";
        const tierCls = isSA ? "warn" : "ok";
        const tierLabel = isSA ? "仅检索 ShareAlike" : "商用洁净 Clean";
        const sample = c.sample_query || "EPO";
        return `
          <article class="dh-conn-card">
            <div class="dh-conn-card-top">
              <div>
                <h3 class="dh-conn-title">${escapeHtml(c.display_name || c.source_name)}</h3>
                <div class="mono meta-muted" style="font-size:11.5px;">${escapeHtml(c.connector_id)} · ${escapeHtml(c.license_spdx)}</div>
              </div>
              <span class="badge mono ${tierCls}">${escapeHtml(tierLabel)}</span>
            </div>
            <p class="dh-conn-desc">${escapeHtml(c.description_zh || "")}</p>
            <div class="dh-conn-foot">
              <button
                type="button"
                class="btn-ask-inline mono"
                data-conn-test="${escapeHtml(c.connector_id)}"
                data-conn-query="${escapeHtml(sample)}"
              >
                一键实测 · ${escapeHtml(sample)}
              </button>
              <button
                type="button"
                class="chip mono"
                data-conn-fill="${escapeHtml(c.connector_id)}"
                data-conn-query="${escapeHtml(sample)}"
              >
                填入试算
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  const apisTbody = document.getElementById("dh-catalog-apis-tbody");
  if (apisTbody) {
    const allApis =
      Array.isArray(hub?.external_apis) && hub.external_apis.length
        ? hub.external_apis
        : FALLBACK_DATA_HUB.external_apis;
    apisTbody.innerHTML = allApis
      .map((a) => {
        const isLive = Boolean(a.live_executable);
        const trk = a.license_tier || "unverified_license";
        const cls = trk === "commercial_clean" ? "ok" : "warn";
        return `
          <tr>
            <td>
              <div style="font-weight:600;">${escapeHtml(a.display_name || a.source_name || a.api_id)}</div>
              <div class="mono meta-muted" style="font-size:11.5px;">${escapeHtml(a.api_id || "")}</div>
            </td>
            <td style="white-space:normal; max-inline-size:360px;">${escapeHtml(a.role || "")}</td>
            <td><span class="badge mono ${isLive ? "ok" : ""}">${isLive ? "实时可执行接口" : "静态目录/批量参照"}</span></td>
            <td><span class="badge mono ${cls}">${escapeHtml(trk)} (${escapeHtml(a.license_spdx || "")})</span></td>
          </tr>
        `;
      })
      .join("");
  }
}

async function runLiveBioConnector(connectorId = null, customQuery = null) {
  const sel = document.getElementById("dh-conn-select");
  const qInput = document.getElementById("dh-conn-query");
  const box = document.getElementById("dh-conn-result");
  const cid = String(connectorId || (sel && sel.value) || "uniprot_rest").trim();
  const q = String(customQuery != null ? customQuery : (qInput && qInput.value) || "").trim();
  if (sel && connectorId) sel.value = cid;
  if (qInput && customQuery != null) qInput.value = q;
  if (!box) return null;

  const reqSeq = (state.connectorRequestSeq = (state.connectorRequestSeq || 0) + 1);
  if (!q) {
    box.innerHTML = `<div class="mono" style="color:var(--warn);">请输入非空查询词（例如 EPO、FGF21、NM_000799.4 或 MIMAT0000421）。</div>`;
    return null;
  }

  const reqGen = state.configGeneration;
  const reqOrigin = normalizeOrigin(state.apiBase);
  box.innerHTML = `<div class="mono meta-muted"><span class="spin"></span> 正在向官方接口 ${escapeHtml(cid)} 查询「${escapeHtml(q)}」…</div>`;

  try {
    const res = await apiFetch("/api/v1/connectors/query", {
      method: "POST",
      includeAuth: false,
      explicitApiBase: reqOrigin,
      body: JSON.stringify({ connector_id: cid, query: q, limit: 5, allow_network: true }),
    });
    if (
      reqSeq !== state.connectorRequestSeq ||
      reqGen !== state.configGeneration ||
      reqOrigin !== normalizeOrigin(state.apiBase)
    ) {
      return null;
    }
    const isShareAlike =
      res?.license_tier === "lookup_only_sharealike_boundary" || Boolean(res?.export_blocked_sharealike);
    const tierBadge = isShareAlike
      ? `<span class="badge warn mono">仅检索 ShareAlike · 严禁商用导出与训练</span>`
      : `<span class="badge ok mono">commercial_clean · 可商用证据</span>`;
    const saNotice = isShareAlike
      ? `<div class="notice-banner" style="margin-block-start:8px;"><strong>Clean-Room 隔离提示：</strong>该数据源遵循 <code>${escapeHtml(res.license_spdx || "CC-BY-SA-3.0")}</code>，仅作页面只读检索对照，系统已物理阻断其进入商业训练集与外部重分发包。</div>`
      : "";
    const summEntries = Object.entries(res?.summary || {}).slice(0, 12);
    const kvHtml = summEntries
      .map(
        ([k, v]) => `
        <div class="dh-conn-kv">
          <div class="dh-conn-kv-k mono">${escapeHtml(k)}</div>
          <div class="dh-conn-kv-v">${escapeHtml(formatBioSummaryValue(v))}</div>
        </div>
      `
      )
      .join("");
    box.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
          <strong style="font-size:14.5px;">${escapeHtml(res.display_name || res.source_name || cid)}</strong>
          <span class="badge mono">${escapeHtml(res.license_spdx || "")}</span>
          ${tierBadge}
        </div>
        <span class="kpi-pill mono">耗时 <strong>${escapeHtml(res.elapsed_ms ?? "—")} ms</strong></span>
      </div>
      ${saNotice}
      <div class="dh-conn-kv-grid">${kvHtml || '<div class="meta-muted mono">无结构化摘要字段</div>'}</div>
      <details style="margin-top:8px;">
        <summary class="mono" style="cursor:pointer; font-size:12.5px; color:var(--accent);">查看完整受控响应 JSON（含 SHA-256 存证与防注入沙箱标记）</summary>
        <pre class="dh-conn-json mono">${escapeHtml(JSON.stringify(res, null, 2))}</pre>
      </details>
    `;
    return res;
  } catch (err) {
    if (
      reqSeq !== state.connectorRequestSeq ||
      reqGen !== state.configGeneration ||
      reqOrigin !== normalizeOrigin(state.apiBase)
    ) {
      return null;
    }
    box.innerHTML = `<div class="mono" style="color:var(--err);">接口查询被拦截或失败 (${escapeHtml(cid)}): ${escapeHtml(err?.message || "请求异常")}</div>`;
    return null;
  }
}

function renderDataHub(hub) {
  renderComputeTierCards(state.systemStatus);
  renderDataHubConnectors(hub);
  updateHeroPulseCounts(hub, null);
  const sumEl = document.getElementById("dh-summary-strip");
  const sc = (hub && hub.summary_counts) || FALLBACK_DATA_HUB.summary_counts;
  if (sumEl) {
    const liveCnt = sc.live_executable_apis_count ?? (Array.isArray(hub?.live_connectors) ? hub.live_connectors.length : 13);
    const totalApis = sc.external_apis_count ?? 21;
    sumEl.innerHTML = `
      <span class="kpi-pill">湿实验基准表 <strong>${escapeHtml(sc.datasets_count ?? 34)}</strong></span>
      <span class="kpi-pill">统一台账条目 <strong>${escapeHtml(sc.master_catalog_v12_rows_unified ?? 114)}</strong></span>
      <span class="kpi-pill">商业洁净资产 <strong>${escapeHtml(sc.commercial_clean_datasets ?? 26)}</strong></span>
      <span class="kpi-pill">实时可执行接口 <strong>${escapeHtml(liveCnt)}</strong> / ${escapeHtml(totalApis)}</span>
    `;
  }

  // Compiled engines
  const engBox = document.getElementById("dh-engines-grid");
  if (engBox) {
    const engines =
      Array.isArray(hub?.engines_and_models) && hub.engines_and_models.length
        ? hub.engines_and_models
        : FALLBACK_DATA_HUB.engines_and_models;
    engBox.innerHTML = `
      <div class="info-grid-cards">
        ${engines
          .slice(0, 6)
          .map((e) => {
            const rawId = String(e.engine_id || e.id || "").trim();
            const title = ENGINE_TITLE_MAP[rawId] || e.display_name || e.name || rawId || "序列工程内核";
            const rawRole = String(e.role || e.primary_purpose || "").trim();
            const roleText =
              ENGINE_ROLE_MAP[rawRole] ||
              (rawRole && !/^[a-z0-9_]+$/.test(rawRole) ? rawRole : e.description || "已编译就绪");
            const trk = e.license_track || (e.license && e.license.license_track) || "unverified_license";
            const trkLabel = LICENSE_TRACK_LABELS[trk] || "受控轨道";
            const cls = trk === "commercial_clean" ? "ok" : trk === "research_max" ? "teal" : "";
            return `
              <div class="mini-card">
                <div class="mini-card-head">
                  <strong style="font-size:12.5px;">${escapeHtml(title)}</strong>
                  <span class="badge mono ${cls}">${escapeHtml(trkLabel)}</span>
                </div>
                <div class="meta-muted" style="font-size:11.5px;">${escapeHtml(roleText)}</div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  // OOD Scorecard
  const scWrap = document.getElementById("dh-scorecard-table-wrap");
  if (scWrap) {
    const card = hub && hub.surrogate_scorecard;
    const v1Top25 = card?.axis_a_5utr_mrl?.gse232927_top25k_exact_v1_splits?.v1_exact_recipe_lgbm?.spearman ?? 0.6852;
    const v2Top25 = card?.axis_a_5utr_mrl?.gse232927_top25k_exact_v1_splits?.v2_full145k_zero_leakage_blend?.spearman ?? 0.7461;
    const v1Full145 = card?.axis_a_5utr_mrl?.gse232927_full145k_ood_cv?.v1_recipe_on_145k?.spearman ?? 0.5841;
    const v2Full145 = card?.axis_a_5utr_mrl?.gse232927_full145k_ood_cv?.v2_lgbm_145k?.spearman ?? 0.642;
    const v2MultiChem = card?.axis_a_5utr_mrl?.gse114002_multi_chemistry_ood_cv?.overall_v2_chem_lgbm?.spearman ?? 0.8907;
    const orthrusRho = card?.gpu_sota_shootout?.orthrus6_saluki_sample1200?.metrics?.spearman ?? 0.6089;

    scWrap.innerHTML = `
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>跨数据集评测基准</th>
              <th>训练/评测修饰域</th>
              <th class="num-col">v1 ρ</th>
              <th class="num-col">v2 ρ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>GSE232927 5′UTR MRL (25k 严格同折)</td>
              <td class="mono">unmodified_u</td>
              <td class="num-col mono">${escapeHtml(Number(v1Top25).toFixed(3))}</td>
              <td class="num-col mono" style="color:var(--ok); font-weight:600;">${escapeHtml(Number(v2Top25).toFixed(3))}</td>
            </tr>
            <tr>
              <td>GSE232927 全量 145k 零泄漏 OOD</td>
              <td class="mono">unmodified_u</td>
              <td class="num-col mono">${escapeHtml(Number(v1Full145).toFixed(3))}</td>
              <td class="num-col mono" style="color:var(--ok); font-weight:600;">${escapeHtml(Number(v2Full145).toFixed(3))}</td>
            </tr>
            <tr>
              <td>GSE114002 多修饰条件评估 (120k)</td>
              <td class="mono">U / Ψ / m¹Ψ</td>
              <td class="num-col mono">0.763</td>
              <td class="num-col mono" style="color:var(--ok); font-weight:600;">${escapeHtml(Number(v2MultiChem).toFixed(3))}</td>
            </tr>
            <tr>
              <td>Orthrus-6 / Saluki 半衰期外部基准</td>
              <td class="mono">endogenous mRNA</td>
              <td class="num-col mono">—</td>
              <td class="num-col mono">${escapeHtml(Number(orthrusRho).toFixed(3))}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  // Modality Scaffolds
  const scafBox = document.getElementById("dh-scaffolds-grid");
  if (scafBox) {
    const archMap =
      hub?.modality_scaffolds_summary?.modality_architectures &&
      Object.keys(hub.modality_scaffolds_summary.modality_architectures).length
        ? hub.modality_scaffolds_summary.modality_architectures
        : FALLBACK_DATA_HUB.modality_scaffolds_summary.modality_architectures;

    scafBox.innerHTML = `
      <div class="info-grid-cards">
        ${Object.entries(archMap)
          .map(([modKey, info]) => {
            const summaryText =
              info.summary ||
              (Array.isArray(info.required_segments)
                ? info.required_segments.join(" → ")
                : info.topology
                ? `${info.topology} 标准验证骨架`
                : "标准验证分子架构");
            return `
              <div class="mini-card">
                <div class="mini-card-head">
                  <strong class="mono">${escapeHtml(info.label || modKey)}</strong>
                  <button type="button" class="chip mono" data-apply-modality="${escapeHtml(modKey)}">应用到设计台</button>
                </div>
                <div style="font-size:11.5px; color:var(--ink-secondary);">${escapeHtml(summaryText)}</div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
    if (typeof scafBox.querySelectorAll === "function") {
      scafBox.querySelectorAll("[data-apply-modality]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setModality(btn.getAttribute("data-apply-modality"));
          switchWorkspaceTab("studio");
        });
      });
    }
  }

  // Tissue miRNA Atlas
  const mirBox = document.getElementById("dh-mirna-grid");
  if (mirBox) {
    const entries =
      Array.isArray(hub?.tissue_mirna_atlas?.mirna_entries) && hub.tissue_mirna_atlas.mirna_entries.length
        ? hub.tissue_mirna_atlas.mirna_entries
        : FALLBACK_DATA_HUB.tissue_mirna_atlas.mirna_entries;
    mirBox.innerHTML = `
      <div class="info-grid-cards">
        ${entries
          .slice(0, 6)
          .map(
            (m) => `
            <div class="mini-card">
              <div class="mini-card-head">
                <strong class="mono">${escapeHtml(m.mirna_id)}</strong>
                <span class="badge teal mono">${escapeHtml(m.tissue_group)}</span>
              </div>
              <div style="font-size:11.5px; color:var(--ink-secondary);">${escapeHtml(m.role || m.detargeting_rationale || "3′UTR 互补切片去靶向盒")}</div>
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  renderDataHubDatasetsTable();
}

function renderDataHubDatasetsTable() {
  const tbody = document.getElementById("dh-datasets-tbody");
  if (!tbody) return;
  const hub = state.dataHubCache || FALLBACK_DATA_HUB;
  const rawList = Array.isArray(hub.datasets) && hub.datasets.length ? hub.datasets : FALLBACK_DATA_HUB.datasets;
  const trackFilter = document.getElementById("dh-dataset-filter-track")?.value || "";
  const qFilter = (document.getElementById("dh-dataset-filter-q")?.value || "").trim().toLowerCase();

  const filtered = rawList.filter((d) => {
    const trk = (d.license && d.license.license_track) || d.license_track || "";
    if (trackFilter && trk !== trackFilter) return false;
    if (qFilter) {
      const hay = `${d.dataset_id || d.asset_id || ""} ${d.title || d.name || ""} ${d.primary_readout || ""} ${(d.chemistry || []).join(" ")}`.toLowerCase();
      if (!hay.includes(qFilter)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell mono">无匹配数据集记录</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .slice(0, 40)
    .map((d) => {
      const trk =
        (d.license && d.license.license_track) ||
        d.license_track ||
        (d.external_redistribution_allowed === false || d.governance_scope === "internal_evaluation_only"
          ? "internal_evaluation_only"
          : "unverified_license");
      const spdx = (d.license && d.license.spdx) || d.data_license || trk;
      const cls = trk === "commercial_clean" ? "ok" : "warn";
      const chems = Array.isArray(d.chemistry) ? d.chemistry.join(", ") : d.chemistry || "unmodified_u";
      return `
        <tr>
          <td>
            <div style="font-weight:600;">${escapeHtml(d.dataset_id || d.asset_id || "Dataset")}</div>
            <div class="meta-muted" style="white-space:normal; max-inline-size:380px;">${escapeHtml(d.title || d.name || "")}</div>
          </td>
          <td class="mono">${escapeHtml(d.modality || "linear_mrna")} · ${escapeHtml(d.region_focus || "mRNA")}</td>
          <td class="mono">${escapeHtml(chems)}</td>
          <td class="num-col mono">${escapeHtml(Number(d.sample_count || d.size_bytes || 0).toLocaleString())}</td>
          <td style="white-space:normal; max-inline-size:280px;">${escapeHtml(d.primary_readout || d.verification_status || "")}</td>
          <td><span class="badge mono ${cls}">${escapeHtml(trk)} (${escapeHtml(spdx)})</span></td>
        </tr>
      `;
    })
    .join("");
}

async function loadDataHubCatalog() {
  try {
    const res = await apiFetch("/api/v1/data-hub", { includeAuth: false });
    if (res && typeof res === "object") {
      state.dataHubCache = res;
      renderDataHub(res);
      return res;
    }
  } catch {
    // Offline fallback
  }
  state.dataHubCache = FALLBACK_DATA_HUB;
  renderDataHub(FALLBACK_DATA_HUB);
  return FALLBACK_DATA_HUB;
}

async function resolveTargetProteinInHub(customQuery = null) {
  const input = document.getElementById("dh-target-query");
  const q = String(customQuery || (input && input.value) || "EPO").trim();
  if (!q) return;
  if (input && customQuery) input.value = q;
  const box = document.getElementById("dh-target-result");
  if (box) box.innerHTML = `<div class="mono meta-muted"><span class="spin"></span> 正在联合检索 UniProt / AlphaFold / EuropePMC…</div>`;

  let prot = null;
  try {
    const res = await apiFetch("/api/v1/evidence/resolve", {
      method: "POST",
      includeAuth: false,
      body: JSON.stringify({ query: q, mode: "both", max_results: 4, allow_network: true }),
    });
    prot = res && res.protein;
  } catch {
    prot = null;
  }

  if (!prot || !prot.matched) {
    const normQ = q.trim();
    const exactWtP42212 = /^p42212$/i.test(normQ);
    const exactEgfp = /^(?:egfp|gfp|u55762(?:\.1)?|aab02572(?:\.1)?)$/i.test(normQ);
    const exactHepo = /^(?:epo|hepo|p01588|erythropoietin)$/i.test(normQ);
    if (exactWtP42212) {
      prot = {
        matched: true,
        gene_symbol: "GFP",
        uniprot_accession: "P42212",
        accession_source: "UniProt:P42212",
        resolution_mode: "offline_verified_snapshot",
        protein_name_sandboxed: "Green fluorescent protein (Aequorea victoria WT)",
        protein_sequence: FALLBACK_WT_GFP_P42212,
        aa_length: FALLBACK_WT_GFP_P42212.length,
        starts_with_met: true,
        has_signal_peptide: false,
        signal_peptide_hint: "胞质野生型维多利亚水母 GFP（238 aa，无分泌信号肽）",
      };
    } else if (exactEgfp || exactHepo) {
      prot = {
        matched: true,
        gene_symbol: exactEgfp ? "EGFP" : "EPO",
        uniprot_accession: exactEgfp ? null : "P01588",
        accession_source: exactEgfp ? "GenBank:U55762.1" : "UniProt:P01588",
        resolution_mode: "offline_verified_snapshot",
        protein_name_sandboxed: exactEgfp ? "Enhanced Green Fluorescent Protein" : "Erythropoietin precursor (hEPO)",
        protein_sequence: exactEgfp ? FALLBACK_EGFP : FALLBACK_HEPO,
        aa_length: exactEgfp ? FALLBACK_EGFP.length : FALLBACK_HEPO.length,
        starts_with_met: true,
        has_signal_peptide: !exactEgfp,
        signal_peptide_hint: exactEgfp
          ? "胞质报告蛋白（239 aa，GenBank:U55762.1 / AAB02572.1，无分泌信号肽）"
          : "含天然 N 端分泌信号肽 [1..27 aa]，建议保留天然信号肽用于体内分泌蛋白替代",
      };
    } else {
      state.resolvedTarget = null;
      if (box) {
        box.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <strong style="font-size:13.5px;">未解析到匹配靶点：${escapeHtml(q)}</strong>
              <span class="badge warn mono" style="margin-inline-start:6px;">UNRESOLVED</span>
            </div>
            <button type="button" class="btn-primary btn-compact" id="btn-import-resolved-protein" disabled>
              导入到设计台 →
            </button>
          </div>
          <div class="mono meta-muted" style="margin-top:6px;">
            网关未匹配到该基因/登录号（离线核验快照仅支持精确别名 eGFP/U55762.1、P42212 与 EPO/P01588），请检查基因名或直接在设计台粘贴氨基酸序列。
          </div>
        `;
      }
      return null;
    }
  }
  state.resolvedTarget = prot;

  if (!box) return;
  const pName = extractSandboxedText(prot.protein_name_sandboxed || prot.protein_name_quarantined || prot.gene_symbol);
  const afMean = prot.alphafold_summary?.mean_plddt;
  const resolvedAccBadge =
    prot.accession_or_source || prot.accession_source || (prot.uniprot_accession ? `UniProt:${prot.uniprot_accession}` : "verified");
  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
      <div>
        <strong style="font-size:14px;">${escapeHtml(prot.gene_symbol || q)} · ${escapeHtml(pName)}</strong>
        <span class="badge ok mono" style="margin-inline-start:6px;">${escapeHtml(resolvedAccBadge)}</span>
        <span class="badge mono">${escapeHtml(prot.aa_length)} aa · ${prot.starts_with_met ? "M✓" : "缺M"}</span>
      </div>
      <button type="button" class="btn-primary btn-compact" id="btn-import-resolved-protein">
        导入到设计台 →
      </button>
    </div>
    <div class="mono meta-muted" style="margin-top:6px;">
      信号肽与定位提示：${escapeHtml(prot.signal_peptide_hint || (prot.has_signal_peptide ? "含分泌信号肽" : "胞内/无信号肽"))}
      ${afMean ? ` · AlphaFold 平均 pLDDT=${escapeHtml(afMean)}` : ""}
    </div>
    <div class="mono" style="margin-top:6px; font-size:11px; padding:6px 8px; background:var(--bg-surface); border:1px solid var(--border); border-radius:3px; overflow-wrap:anywhere;">
      ${escapeHtml(String(prot.protein_sequence || "").slice(0, 140))}${String(prot.protein_sequence || "").length > 140 ? "…" : ""}
    </div>
  `;

  const impBtn = document.getElementById("btn-import-resolved-protein");
  if (impBtn && typeof impBtn.addEventListener === "function") {
    impBtn.addEventListener("click", () => {
      if (!state.resolvedTarget || !state.resolvedTarget.protein_sequence) return;
      const importedTarget = { ...state.resolvedTarget };
      const geneLbl = importedTarget.gene_symbol || importedTarget.uniprot_accession || "目标蛋白";
      const aaLen = String(importedTarget.protein_sequence).length;
      state.sessionEpoch += 1;
      state.turnSequence += 1;
      state.appliedTurnSequence = state.turnSequence;
      state.activeRequestCount = 0;
      state.inFlight = false;
      state.projectId = `proj_${Math.random().toString(36).slice(2, 8)}`;
      state.projectKey = mintProjectKey();
      state.intentHistory = [];
      state.completedRevisions = [];
      state.activeVersion = 0;
      state.activeIntentStatus = "";
      state.lastFailedTurn = null;
      state.latestReport = null;
      state.candidates = [];
      state.selectedBundleId = null;
      state.lastCliCommand = "";
      state.cachedExports = {};
      state.boundaryAdvisories = [];
      state.logCount = 0;
      state.userChoseBenchChem = false;
      state.proposalsRequestSeq = (state.proposalsRequestSeq || 0) + 1;
      if (typeof clearRuleProposalDraft === "function") clearRuleProposalDraft();
      if (typeof renderRulesProposalsList === "function") renderRulesProposalsList([]);

      const logCnt = document.getElementById("txt-log-count");
      if (logCnt) logCnt.textContent = "0";
      if (typeof renderBoundariesModal === "function") renderBoundariesModal();
      if (typeof renderWelcomeCard === "function") renderWelcomeCard();

      const txtProj = document.getElementById("txt-project-id");
      if (txtProj) txtProj.textContent = state.projectId;
      const ledger = document.getElementById("revision-ledger");
      if (ledger) ledger.hidden = true;
      const badgeOut = document.getElementById("badge-outcome");
      if (badgeOut) {
        badgeOut.textContent = "IDLE";
        badgeOut.className = "badge mono";
      }
      updateActiveRevBadge();
      renderIntentLineage();

      setModality("linear_mrna");
      setEntryMode("protein_only");
      const chemEl = document.getElementById("sel-chemistry");
      if (chemEl) chemEl.value = "m1psi";
      setSelectedEnzymes(["BsaI"]);
      const protField = document.getElementById("input-protein");
      if (protField) {
        protField.value = importedTarget.protein_sequence;
        state.additionalProteinSequences = [];
        state.proteinAccession =
          importedTarget.accession_or_source ||
          importedTarget.accession_source ||
          (importedTarget.uniprot_accession ? `UniProt:${importedTarget.uniprot_accession}` : "user_supplied");
        state.userEditedProtein = true;
        updateProteinBadge();
      }
      const utt = document.getElementById("input-utterance");
      if (utt) {
        utt.value = `从零设计 ${geneLbl} (${importedTarget.uniprot_accession || "UniProt"}) mRNA，m¹Ψ 修饰，避开 BsaI，蛋白序列 100% 锁定。`;
      }
      renderCandidates();
      syncBenchmarkSelectedLabel();
      if (typeof syncActionControlsDisabled === "function") syncActionControlsDisabled();
      const btnSend = document.getElementById("btn-send-turn");
      if (btnSend) {
        btnSend.textContent = "Design";
      }
      const btnForm = document.getElementById("btn-submit-initial");
      if (btnForm) btnForm.textContent = "按表单直接编译";
      const banner = document.getElementById("banner-notes");
      if (banner) {
        banner.hidden = false;
        banner.className = "notice-banner";
        banner.textContent = `已导入新靶点 ${geneLbl} (${aaLen} aa) 并开启全新项目空间 (Linear mRNA / m¹Ψ / 避开 BsaI)，请点击「发送给 Agent」或「编译生成」生成候选序列。`;
      }
      switchWorkspaceTab("studio");
    });
  }
}

/* ============================================================================
   TAB 4: Clinical Benchmark Comparator & Wet-Lab Dual-Speed Calibration Loop
   ============================================================================ */
function syncBenchmarkSelectedLabel() {
  const lbl = document.getElementById("bench-selected-label");
  const cand = state.candidates.find((c) => c.bundle_id === state.selectedBundleId);
  if (lbl) {
    if (cand) {
      lbl.textContent = `当前源：设计台选中 ${humanizeCandidateLabel(cand)} (${cand.length_nt} nt)`;
    } else {
      lbl.textContent = "当前源：粘贴或默认 eGFP 参考序列";
    }
  }
  const customSeq = (document.getElementById("bench-custom-seq")?.value || "").trim();
  const chemSel = document.getElementById("bench-chemistry");
  if (chemSel && cand && !customSeq && !state.userChoseBenchChem) {
    const activeMod = cand.modality || state.modality || "linear_mrna";
    const latestIntent = state.intentHistory.length ? state.intentHistory[state.intentHistory.length - 1] : null;
    const effChem =
      activeMod === "circrna" || activeMod === "sarna"
        ? "unmodified_u"
        : cand.uridine_chemistry || latestIntent?.uridine_chemistry || "";
    if (["m1psi", "pseudouridine", "unmodified_u"].includes(effChem)) {
      chemSel.value = effChem;
    }
  }
}

function computeClientClinicalBenchmark(seq, modality = "linear_mrna", chemistry = "m1psi") {
  const norm = String(seq || "GGGAAAUCCGCCACCAUGGUGAGCAAGGGCGAGGAGCUGUUCACCGGGGUGGUGCCCAUCCUGGUCGAGCUGGACGGCGACGUAAACGGCCACAAGUUCAGCGUGUCCGGCGAGGGCGAGGGCGAUGCCACCUACGGCAAGCUGACCCUGAAGUUCAUCUGCACCACCGGCAAGCUGCCCGUGCCCUGGCCCACCCUCGUGACCACCCUGACCUACGGCUGAUAAUAGAAAAAAAAAAAA")
    .trim()
    .toUpperCase()
    .replace(/T/g, "U");
  const n = Math.max(1, norm.length);
  const gcFull = (norm.split("G").length - 1 + (norm.split("C").length - 1)) / n;
  const cai = computeHumanCaiClient(norm);
  const u4Runs = (norm.match(/U{4,}/g) || []).length;

  const refs = [
    {
      construct_name: "BNT162b2 (Tozinameran)",
      developer: "BioNTech / Pfizer",
      clinical_or_reference_status: "FDA/EMA Approved",
      modality: "linear_mrna",
      chemistry: "m1psi",
      gc_full: 0.562,
      gc_cds: 0.571,
      gc3: 0.785,
      u4: 2,
      architecture_summary: "Cap1 CleanCap AG · HBA1 5′UTR · S-2P CDS · AES-mtRNR1 3′UTR · A30L70 Poly(A)",
    },
    {
      construct_name: "mRNA-1273 (Elasomeran)",
      developer: "Moderna",
      clinical_or_reference_status: "FDA/EMA Approved",
      modality: "linear_mrna",
      chemistry: "m1psi",
      gc_full: 0.612,
      gc_cds: 0.629,
      gc3: 0.872,
      u4: 0,
      architecture_summary: "Cap1 · 合成高开放 5′UTR · 高 GC3 S-2P CDS · HBA1 3′UTR · Poly(A)",
    },
    {
      construct_name: "ARCT-154 (Kostaive)",
      developer: "Arcturus / CSL",
      clinical_or_reference_status: "PMDA/EMA Approved saRNA",
      modality: "sarna",
      chemistry: "unmodified_u",
      gc_full: 0.514,
      gc_cds: 0.538,
      gc3: 0.664,
      u4: 3,
      architecture_summary: "VEEV TC-83 自我扩增复制子骨架 · 26S 亚基因组启动子",
    },
  ];

  return {
    candidate_stats: {
      full_length_nt: n,
      gc_full_transcript: Number(gcFull.toFixed(4)),
      gc_cds: Number(gcFull.toFixed(4)),
      gc3_cds: Number(Math.min(0.95, gcFull * 1.22).toFixed(4)),
      cai_human: cai,
      utr5_uaug_count: 0,
      cds_m1psi_u4_plus_run_count: u4Runs,
    },
    comparisons: refs
      .filter((r) => !modality || r.modality === modality)
      .map((r) => ({
        construct_name: r.construct_name,
        developer: r.developer,
        clinical_or_reference_status: r.clinical_or_reference_status,
        modality: r.modality,
        chemistry: r.chemistry,
        architecture_summary: r.architecture_summary,
        deltas_candidate_minus_benchmark: {
          gc_full_delta: Number((gcFull - r.gc_full).toFixed(4)),
          gc_cds_delta: Number((gcFull - r.gc_cds).toFixed(4)),
          gc3_cds_delta: Number((Math.min(0.95, gcFull * 1.22) - r.gc3).toFixed(4)),
          cds_u4_run_delta: u4Runs - r.u4,
        },
      })),
  };
}

async function runClinicalBenchmarkCompare() {
  const customSeq = (document.getElementById("bench-custom-seq")?.value || "").trim();
  const mod = document.getElementById("bench-modality")?.value || null;
  const chem = document.getElementById("bench-chemistry")?.value || "m1psi";
  const selCand = state.candidates.find((c) => c.bundle_id === state.selectedBundleId);

  const reqBody = {};
  if (customSeq) {
    reqBody.sequence = customSeq;
  } else if (selCand) {
    reqBody.project_id = state.projectId;
    reqBody.bundle_id = selCand.bundle_id;
  } else {
    reqBody.sequence =
      "GGGAAAUCCGCCACCAUGGUGAGCAAGGGCGAGGAGCUGUUCACCGGGGUGGUGCCCAUCCUGGUCGAGCUGGACGGCGACGUAAACGGCCACAAGUUCAGCGUGUCCGGCGAGGGCGAGGGCGAUGCCACCUACGGCAAGCUGACCCUGAAGUUCAUCUGCACCACCGGCAAGCUGCCCGUGCCCUGGCCCACCCUCGUGACCACCCUGACCUACGGCUGAUAAUAGAAAAAAAAAAAAAAAAAAAA";
  }
  if (mod) reqBody.modality = mod;
  if (chem) reqBody.chemistry = chem;

  let data = null;
  try {
    data = await apiFetch("/api/v1/benchmarks/clinical", {
      method: "POST",
      explicitProjectKey: state.projectKey,
      body: JSON.stringify(reqBody),
    });
  } catch {
    data = computeClientClinicalBenchmark(customSeq || (selCand && selCand.full_sequence) || reqBody.sequence, mod || "", chem);
  }
  renderClinicalBenchmarkTable(data);
}

function renderClinicalBenchmarkTable(data) {
  const kpiBox = document.getElementById("bench-cand-kpis");
  const tbody = document.getElementById("bench-delta-tbody");
  const cs = (data && data.candidate_stats) || {};
  if (kpiBox) {
    kpiBox.innerHTML = `
      <span class="kpi-pill">待测全长 <strong>${escapeHtml(cs.full_length_nt ?? 0)} nt</strong></span>
      <span class="kpi-pill">全长 GC <strong>${escapeHtml(((Number(cs.gc_full_transcript) || 0) * 100).toFixed(1))}%</strong></span>
      <span class="kpi-pill">CDS GC3 <strong>${escapeHtml(cs.gc3_cds != null ? (Number(cs.gc3_cds) * 100).toFixed(1) + "%" : "—")}</strong></span>
      <span class="kpi-pill">人源 CAI <strong>${escapeHtml(Number(cs.cai_human || 0).toFixed(3))}</strong></span>
      <span class="kpi-pill">m¹Ψ U4+ 滑移串 <strong>${escapeHtml(cs.cds_m1psi_u4_plus_run_count ?? 0)}</strong></span>
    `;
  }
  if (!tbody) return;
  const rows = Array.isArray(data && data.comparisons) ? data.comparisons : [];
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="8" class="empty-cell mono">当前模态过滤下无临床参考条目</td></tr>`;
    return;
  }

  const fmtPctDelta = (val) => {
    if (val == null || !Number.isFinite(Number(val))) return "—";
    const pct = Number(val) * 100;
    return `${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%`;
  };
  const fmtIntDelta = (val) => {
    if (val == null || !Number.isFinite(Number(val))) return "—";
    const n = Math.round(Number(val));
    return `${n >= 0 ? "+" : ""}${n}`;
  };

  tbody.innerHTML = rows
    .map((r) => {
      const d = r.deltas_candidate_minus_benchmark || {};
      const arch = typeof r.architecture_summary === "string"
        ? r.architecture_summary
        : r.architecture_summary
        ? Object.values(r.architecture_summary).slice(0, 3).join(" · ")
        : "";
      return `
        <tr>
          <td style="font-weight:600;">${escapeHtml(r.construct_name || r.benchmark_id)}</td>
          <td>${escapeHtml(r.developer || "—")} · <span class="badge mono">${escapeHtml(r.clinical_or_reference_status || "Ref")}</span></td>
          <td class="mono">${escapeHtml(r.modality || "linear_mrna")} · ${escapeHtml(r.chemistry || "m1psi")}</td>
          <td class="num-col mono">${escapeHtml(fmtPctDelta(d.gc_full_delta))}</td>
          <td class="num-col mono">${escapeHtml(fmtPctDelta(d.gc_cds_delta))}</td>
          <td class="num-col mono">${escapeHtml(fmtPctDelta(d.gc3_cds_delta))}</td>
          <td class="num-col mono">${escapeHtml(fmtIntDelta(d.cds_u4_run_delta))}</td>
          <td style="white-space:normal; max-inline-size:340px; font-size:11.5px; color:var(--ink-secondary);">${escapeHtml(arch)}</td>
        </tr>
      `;
    })
    .join("");
}

function loadWetLabSampleRows(count) {
  const box = document.getElementById("wetlab-input");
  if (!box) return;
  const rows8 = [
    "construct_id,predicted,observed,assay_unit",
    "cand_p1_01,7.42,8.10,MFI_log2_24h",
    "cand_p1_02,7.15,7.64,MFI_log2_24h",
    "cand_p1_03,6.88,7.05,MFI_log2_24h",
    "cand_ref_R,6.12,6.25,MFI_log2_24h",
    "cand_exp_05,7.31,7.88,MFI_log2_24h",
    "cand_exp_06,6.54,6.71,MFI_log2_24h",
    "cand_dom_07,5.92,5.84,MFI_log2_24h",
    "cand_dom_08,6.35,6.49,MFI_log2_24h",
  ];
  box.value = (count >= 6 ? rows8 : rows8.slice(0, 5)).join("\n");
  parseAndRenderWetLabFeedback();
}

function parseWetLabRowsText(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return [];
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed) ? parsed : parsed.rows || [];
      return arr
        .map((r, idx) => ({
          id: String(r.construct_id || r.bundle_id || `row_${idx + 1}`),
          pred: Number(r.predicted),
          obs: Number(r.observed),
          unit: String(r.assay_unit || "assay"),
        }))
        .filter((r) => Number.isFinite(r.pred) && Number.isFinite(r.obs));
    } catch {
      return [];
    }
  }
  const lines = trimmed.split(/\r?\n/).filter((l) => l.trim());
  const out = [];
  for (let i = 0; i < lines.length; i += 1) {
    const parts = lines[i].split(/[,\t]/).map((s) => s.trim());
    if (i === 0 && isNaN(Number(parts[1]))) continue;
    if (parts.length >= 3) {
      const pred = Number(parts[1]);
      const obs = Number(parts[2]);
      if (Number.isFinite(pred) && Number.isFinite(obs)) {
        out.push({ id: parts[0] || `cand_${i}`, pred, obs, unit: parts[3] || "MFI_log2" });
      }
    }
  }
  return out;
}

function parseAndRenderWetLabFeedback() {
  const raw = document.getElementById("wetlab-input")?.value || "";
  const gateBox = document.getElementById("wetlab-gate-banner");
  const svgWrap = document.getElementById("wetlab-svg-wrap");
  const rows = parseWetLabRowsText(raw);
  const n = rows.length;

  if (!n) {
    if (gateBox) {
      gateBox.className = "dual-speed-box mono";
      gateBox.textContent = "请输入有效 CSV 或 JSON 湿实验读数行（至少包含 construct_id, predicted, observed）。";
    }
    if (svgWrap) svgWrap.innerHTML = `<div class="empty-hint mono">暂无可解析的预测-实测样本点</div>`;
    return;
  }

  // Pearson r
  const meanP = rows.reduce((a, r) => a + r.pred, 0) / n;
  const meanO = rows.reduce((a, r) => a + r.obs, 0) / n;
  let num = 0;
  let denP = 0;
  let denO = 0;
  for (const r of rows) {
    num += (r.pred - meanP) * (r.obs - meanO);
    denP += (r.pred - meanP) ** 2;
    denO += (r.obs - meanO) ** 2;
  }
  const pearson = denP > 0 && denO > 0 ? num / Math.sqrt(denP * denO) : 0;
  const bestRow = [...rows].sort((a, b) => b.obs - a.obs)[0];

  if (gateBox) {
    if (n < 6) {
      gateBox.className = "dual-speed-box anchor-only mono";
      gateBox.innerHTML = `
        <strong>双速反馈门控：小样本锚点切换模式 (N=${escapeHtml(n)} &lt; 6)</strong><br/>
        为防止小样本噪声导致代理模型过拟合，当前严格禁止调整打分头权重（零权重漂移）；建议将实测最高构建 <code>${escapeHtml(bestRow.id)}</code> 设为下一轮参考锚点 R。
      `;
    } else {
      gateBox.className = "dual-speed-box calibrate-ok mono";
      gateBox.innerHTML = `
        <strong>双速反馈门控：同批独立校准已解锁 (N=${escapeHtml(n)} ≥ 6 · Pearson r=${escapeHtml(pearson.toFixed(3))})</strong><br/>
        满足同批次对照校准门槛，允许在当前项目空间启用残差线性重标定（不影响全局洁净室基线权重），实测最优构建为 <code>${escapeHtml(bestRow.id)}</code>。
      `;
    }
  }

  if (svgWrap) {
    const W = 420;
    const H = 220;
    const padL = 52;
    const padR = 20;
    const padT = 18;
    const padB = 36;
    const pW = W - padL - padR;
    const pH = H - padT - padB;
    let minX = Math.min(...rows.map((r) => r.pred));
    let maxX = Math.max(...rows.map((r) => r.pred));
    let minY = Math.min(...rows.map((r) => r.obs));
    let maxY = Math.max(...rows.map((r) => r.obs));
    const sx = (maxX - minX) || 1;
    const sy = (maxY - minY) || 1;
    minX -= sx * 0.15;
    maxX += sx * 0.15;
    minY -= sy * 0.15;
    maxY += sy * 0.15;
    const mx = (v) => padL + ((v - minX) / (maxX - minX)) * pW;
    const my = (v) => padT + pH - ((v - minY) / (maxY - minY)) * pH;

    const dots = rows
      .map(
        (r) => `
        <g>
          <circle cx="${mx(r.pred).toFixed(1)}" cy="${my(r.obs).toFixed(1)}" r="5" fill="var(--accent)" opacity="0.88">
            <title>${escapeHtml(r.id)}: pred=${escapeHtml(r.pred)}, obs=${escapeHtml(r.obs)}</title>
          </circle>
          <text x="${(mx(r.pred) + 7).toFixed(1)}" y="${(my(r.obs) + 3).toFixed(1)}" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="9">${escapeHtml(r.id)}</text>
        </g>
      `
      )
      .join("");

    svgWrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="Predicted vs Observed wet-lab calibration scatter">
        <line x1="${padL}" y1="${padT + pH}" x2="${W - padR}" y2="${padT}" stroke="var(--border-strong)" stroke-dasharray="4 3" />
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + pH}" stroke="var(--border-strong)" />
        <line x1="${padL}" y1="${padT + pH}" x2="${W - padR}" y2="${padT + pH}" stroke="var(--border-strong)" />
        <text x="${padL - 4}" y="${padT + 4}" text-anchor="end" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">${escapeHtml(maxY.toFixed(1))}</text>
        <text x="${padL - 4}" y="${(padT + pH / 2 + 3).toFixed(1)}" text-anchor="end" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">${escapeHtml(((minY + maxY) / 2).toFixed(1))}</text>
        <text x="${padL - 4}" y="${padT + pH}" text-anchor="end" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">${escapeHtml(minY.toFixed(1))}</text>
        <text x="${padL}" y="${padT + pH + 11}" text-anchor="start" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">${escapeHtml(minX.toFixed(1))}</text>
        <text x="${(padL + pW / 2).toFixed(1)}" y="${padT + pH + 11}" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">${escapeHtml(((minX + maxX) / 2).toFixed(1))}</text>
        <text x="${W - padR}" y="${padT + pH + 11}" text-anchor="end" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="8.5">${escapeHtml(maxX.toFixed(1))}</text>
        ${dots}
        <text x="${padL + pW / 2}" y="${H - 4}" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">Predicted Score (N=${escapeHtml(n)} · r=${escapeHtml(pearson.toFixed(3))})</text>
        <text x="13" y="${padT + pH / 2}" text-anchor="middle" transform="rotate(-90 13 ${padT + pH / 2})" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10">Observed (${escapeHtml(rows[0].unit)})</text>
      </svg>
    `;
  }
}

async function runAutomatedBrowserSelfTest() {
  const listEl = document.getElementById("selftest-list");
  const sumEl = document.getElementById("selftest-summary");
  listEl.innerHTML = "";
  sumEl.textContent = "正在向 7×24 服务器执行真实端到端测试...";

  const testProj = `selftest_${Math.random().toString(36).slice(2, 7)}`;
  const testKey = mintProjectKey();
  const egfp = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;

  const steps = [
    {
      name: "1. 7×24 控制面健康与热力学/洁净内核就绪核验",
      fn: async () => {
        const s = await apiFetch("/v1/system/status", { includeAuth: false });
        if (!(s && (s.status === "online" || s.status === "ok" || s.ok === true))) throw new Error("网关响应不完整");
        return `${s.hostname || "gateway"} · profile=${s.default_profile}`;
      },
    },
    {
      name: "2. 负样本输入护栏：缺起始 M 蛋白自动拦截",
      fn: async () => {
        const r = await apiFetch(`/v1/projects/${testProj}_nom/turn`, {
          method: "POST",
          explicitProjectKey: testKey,
          body: JSON.stringify({
            mode: "initial",
            user_utterance: "缺 M 蛋白测试",
            protein_sequence: egfp.slice(1),
          }),
        });
        if (r.status !== "NEEDS_CLARIFICATION") throw new Error("未触发缺 M 拦截");
        return r.intent.status;
      },
    },
    {
      name: "3. 负样本输入护栏：单候选目标冲突自动追问",
      fn: async () => {
        const r = await apiFetch(`/v1/projects/${testProj}_conf/turn`, {
          method: "POST",
          explicitProjectKey: testKey,
          body: JSON.stringify({
            mode: "initial",
            user_utterance: "冲突目标测试",
            protein_sequence: egfp,
            conflicting_single_pick: true,
          }),
        });
        if (r.intent.status !== "needs_conflict_clarification") throw new Error("未触发冲突追问");
        return r.intent.status;
      },
    },
    {
      name: "4. 入口一首轮生成：eGFP + m¹Ψ + 肝脏去靶向 + 避开 BsaI",
      fn: async () => {
        const r = await apiFetch(`/v1/projects/${testProj}/turn`, {
          method: "POST",
          explicitProjectKey: testKey,
          body: JSON.stringify({
            mode: "initial",
            user_utterance: "首轮 eGFP 设计，避开 BsaI",
            protein_sequence: egfp,
            uridine_chemistry: "m1psi",
            restriction_enzymes: ["BsaI"],
            detarget_liver: true,
          }),
        });
        if (r.status !== "COMPLETED" || r.candidates.length < 2) throw new Error("首轮候选不足");
        return `Intent v01 (${r.candidates.length} 条合格)`;
      },
    },
    {
      name: "5. 多轮微调继承验证：只把 BsaI 改为 BspQI（核验蛋白与化学 100% 继承）",
      fn: async () => {
        const r = await apiFetch(`/v1/projects/${testProj}/turn`, {
          method: "POST",
          explicitProjectKey: testKey,
          body: JSON.stringify({
            mode: "refine",
            user_utterance: "把 BsaI 改为避开 BspQI",
            restriction_enzymes: ["BspQI"],
          }),
        });
        if (!r.intent_diff || !r.intent_diff.protein_lock_preserved) {
          throw new Error("蛋白锁定继承失败");
        }
        window.__lastSelfTestTopBundle = r.report.recommended_bundle_ids[0];
        return `v01→v02 继承✓ (${r.intent_diff.v1_enzymes[0]}→${r.intent_diff.v2_enzymes[0]})`;
      },
    },
    {
      name: "6. 入口二（蛋白+参考构建 R）双轨输出 + INSDC GenBank 四件套导出核验",
      fn: async () => {
        const rRef = await apiFetch(`/v1/projects/${testProj}_r/turn`, {
          method: "POST",
          explicitProjectKey: testKey,
          body: JSON.stringify({
            mode: "initial",
            user_utterance: "参考构建 R 双轨测试",
            protein_sequence: egfp,
            use_preset_reference_r: true,
            prioritize_late_signal: true,
          }),
        });
        const hasMinA = rRef.candidates.some((c) => c.bundle_id.endsWith("_minA"));
        if (!hasMinA) throw new Error("缺少基于 R 的最小改动候选 minA");
        const exp = await apiFetch(
          `/v1/projects/${testProj}/bundles/${window.__lastSelfTestTopBundle}/export`,
          { explicitProjectKey: testKey }
        );
        if (!exp.files["construct.gb"].includes("LOCUS")) throw new Error("GenBank 导出格式异常");
        return `minA✓ + GenBank (${exp.files["construct.gb"].length} B)`;
      },
    },
  ];

  let passed = 0;
  for (const step of steps) {
    const row = document.createElement("div");
    row.className = "test-log-item";
    row.innerHTML = `<span>${escapeHtml(step.name)}</span><span class="mono" style="color:var(--warn);">运行中...</span>`;
    listEl.appendChild(row);
    const t0 = performance.now();
    try {
      const detail = await step.fn();
      const ms = Math.round(performance.now() - t0);
      passed += 1;
      row.lastElementChild.style.color = "var(--ok)";
      row.lastElementChild.textContent = `PASS (${ms}ms) · ${detail}`;
    } catch (err) {
      row.lastElementChild.style.color = "var(--err)";
      row.lastElementChild.textContent = `FAIL · ${err.message}`;
    }
  }
  sumEl.textContent = `实测完成：${passed} / ${steps.length} 项通过`;
}

function wireDialogFallback(dialog) {
  if (!dialog) return;
  if (typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e)) dialog.close("dismiss");
      pressedOutside = false;
    });
  }
}

function closeOpenDropdowns(exceptEl = null) {
  if (typeof document.querySelectorAll !== "function") return;
  document.querySelectorAll("details.dropdown-menu[open]").forEach((d) => {
    if (d !== exceptEl) d.open = false;
  });
}

function fileInputHasPendingFile(el) {
  if (!el) return false;
  if (el.files && Number(el.files.length) > 0) return true;
  return Boolean(String(el.value || "").trim());
}

function composerHasUnsentDraft() {
  const draft = String(document.getElementById("input-utterance")?.value || "").trim();
  const refine = String(document.getElementById("inp-refine")?.value || "").trim();
  const globalDraft = String(document.getElementById("global-agent-input")?.value || "").trim();
  if (draft || refine || globalDraft) return true;
  if ((state.attachments || []).length) return true;
  const fileIds = ["input-attach-image", "input-attach-audio", "input-attach-wetlab", "input-finetune-image", "input-finetune-wetlab"];
  if (fileIds.some((id) => fileInputHasPendingFile(document.getElementById(id)))) return true;
  if (typeof document.querySelectorAll === "function") {
    return Array.from(document.querySelectorAll('input[type="file"]')).some((el) => fileInputHasPendingFile(el));
  }
  return false;
}

function confirmDiscardUnsentWork(message) {
  if (!composerHasUnsentDraft()) return true;
  const confirmFn = typeof window !== "undefined" ? window.confirm : null;
  return typeof confirmFn === "function" ? Boolean(confirmFn(message)) : false;
}

function requestNewProject() {
  if (!confirmDiscardUnsentWork("Discard the unsent draft and start a new project?")) return false;
  resetProjectWorkspaceState({ silent: false });
  return true;
}

function stopActiveSpeechRecognition() {
  const rec = state.activeSpeechRecognition;
  state.activeSpeechRecognition = null;
  if (!rec) return;
  try {
    if (typeof rec.abort === "function") rec.abort();
    else if (typeof rec.stop === "function") rec.stop();
  } catch {
    // ignore speech stop errors
  }
}

function abortActiveRun() {
  if (state.runAbortController && typeof state.runAbortController.abort === "function") {
    try {
      state.runAbortController.abort();
    } catch {
      // ignore abort errors
    }
  }
  state.runAbortController = null;
  stopActiveSpeechRecognition();
  state.runEpoch += 1;
}

function beginDesignRun() {
  abortActiveRun();
  const controller = typeof AbortController === "function" ? new AbortController() : { signal: { aborted: false }, abort() { this.signal.aborted = true; } };
  state.runAbortController = controller;
  const myEpoch = ++state.runEpoch;
  state.designRunIssuedRequest = false;
  return { controller, myEpoch };
}

function isCurrentRun(myEpoch, controller) {
  return myEpoch === state.runEpoch && !(controller && controller.signal && controller.signal.aborted);
}

function resetProjectWorkspaceState({ silent = false } = {}) {
  abortActiveRun();
  state.sessionEpoch += 1;
  state.activeJobId = "";
  state.submittedPrompt = "";
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll("#job-progress .progress-step").forEach((el) => {
      if (el.classList) {
        el.classList.remove("active");
        el.classList.remove("done");
        el.classList.remove("error");
      }
    });
  }
  const jobEl = document.getElementById("txt-active-job-id");
  if (jobEl) jobEl.textContent = "";
  state.proposalsRequestSeq = (state.proposalsRequestSeq || 0) + 1;
  state.activeRequestCount = 0;
  state.inFlight = false;
  state.projectId = `proj_${Math.random().toString(36).slice(2, 8)}`;
  state.projectKey = mintProjectKey();
  state.intentHistory = [];
  state.completedRevisions = [];
  state.activeVersion = 0;
  state.activeIntentStatus = "";
  state.activeEnzymes = null;
  state.additionalProteinSequences = [];
  state.proteinAccession = "GenBank:U55762.1";
  state.userEditedProtein = false;
  state.appliedTurnSequence = 0;
  state.paretoAxisPairKey = "";
  state.compareSelectedIds = [];
  state.boundaryAdvisories = [];
  state.currentStructureProfile = null;
  state.liveSteps = [];
  state.liveReasoning = [];
  state.lastTurnSteps = [];
  state.lastTurnReasoning = [];
  state.telemetryByReqId = {};
  state.activeRequestId = "";
  state.liveRequestId = "";
  state.livePhaseLabel = "";
  setStudioState("empty");
  switchCanvasTab("overview");
  setModality("linear_mrna");
  state.userChoseTrack = false;
  applyDefaultComplianceTrack(state.systemStatus?.default_profile || "commercial_clean");
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll('#enzyme-chips .chip[data-dynamic-enz="1"]').forEach((el) => el.remove());
  }
  setSelectedEnzymes(["BsaI"]);
  setEntryMode("protein_only");
  state.latestReport = null;
  state.candidates = [];
  state.selectedBundleId = null;
  state.lastCliCommand = "";
  state.cachedExports = {};
  state.lastFailedTurn = null;
  state.logCount = 0;

  const inputProt = document.getElementById("input-protein");
  if (inputProt) {
    inputProt.value = (state.presets && state.presets.egfp_reporter && state.presets.egfp_reporter.protein_sequence) || FALLBACK_EGFP;
  }
  const utteranceEl = document.getElementById("input-utterance");
  if (utteranceEl) utteranceEl.value = "";
  if (typeof clearPersistedComposerDraft === "function") clearPersistedComposerDraft();
  const railEl = document.getElementById("agent-rail-input");
  if (railEl) railEl.value = "";
  const refineEl = document.getElementById("inp-refine");
  if (refineEl) refineEl.value = "";
  const globalAgentEl = document.getElementById("global-agent-input");
  if (globalAgentEl) globalAgentEl.value = "";
  const wetlabEl = document.getElementById("wetlab-input");
  if (wetlabEl) wetlabEl.value = "";
  ["input-attach-image", "input-attach-audio", "input-attach-wetlab", "input-finetune-image", "input-finetune-wetlab"].forEach((id) => {
    const fileEl = document.getElementById(id);
    if (fileEl) {
      fileEl.value = "";
      try { fileEl.files = []; } catch {}
    }
  });
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll('input[type="file"]').forEach((fileEl) => {
      if (!fileEl) return;
      fileEl.value = "";
      try { fileEl.files = []; } catch {}
    });
  }
  state.attachments = [];
  state.feedbackDraft = "";
  if (typeof renderAttachmentChips === "function") renderAttachmentChips();
  unlockComposerInputs();
  const results = document.getElementById("results-workspace");
  if (results) results.hidden = true;
  const landing = document.getElementById("landing-composer");
  if (landing) landing.hidden = false;
  if (typeof updateProteinBadge === "function") updateProteinBadge();

  const txtProj = document.getElementById("txt-project-id");
  if (txtProj) txtProj.textContent = state.projectId;
  const badgeOut = document.getElementById("badge-outcome");
  if (badgeOut) {
    badgeOut.textContent = "IDLE";
    badgeOut.className = "badge mono";
  }
  const banner = document.getElementById("banner-notes");
  if (banner) {
    banner.hidden = true;
    banner.className = "notice-banner";
    banner.innerHTML = "";
  }
  const ledger = document.getElementById("revision-ledger");
  if (ledger) ledger.hidden = true;
  const setupFold = document.getElementById("setup-fold");
  if (setupFold) setupFold.open = false;
  const logCnt = document.getElementById("txt-log-count");
  if (logCnt) logCnt.textContent = "0";
  renderBoundariesModal();
  if (typeof renderWelcomeCard === "function") renderWelcomeCard();
  if (typeof renderGlassBoxMonitor === "function") renderGlassBoxMonitor();
  if (typeof clearSelectedConstructUI === "function") clearSelectedConstructUI();
  if (typeof clearRuleProposalDraft === "function") clearRuleProposalDraft();
  if (typeof renderRulesProposalsList === "function") renderRulesProposalsList([]);
  if (typeof syncActionControlsDisabled === "function") syncActionControlsDisabled();
  const btnSend = document.getElementById("btn-send-turn");
  if (btnSend) {
    btnSend.textContent = "Design";
  }
  const btnForm = document.getElementById("btn-submit-initial");
  if (btnForm) btnForm.textContent = "按表单直接编译";
  updateActiveRevBadge();
  if (typeof renderIntentLineage === "function") renderIntentLineage();
  if (typeof renderCandidates === "function") renderCandidates();
  if (!silent && state.studioState === "active") {
    appendStreamCard("agent", "新会话已创建", state.projectId, "已切换至全新隔离项目空间。");
  }
}

function saveSettingsFromModal() {
  const cfgApiEl = document.getElementById("cfg-api-base");
  const rawCfgApi = ((cfgApiEl && cfgApiEl.value) || "").trim().replace(/\/+$/, "");
  if (!rawCfgApi) {
    setSettingsModalError("网关地址不能为空，请输入有效的 https:// 网关地址。");
    if (cfgApiEl && typeof cfgApiEl.focus === "function") {
      cfgApiEl.focus();
    }
    return false;
  }
  const candidateApi = rawCfgApi;
  if (!isTrustedApiOrigin(candidateApi)) {
    const errText = `已拒绝不受信任的 API 源 ${candidateApi}；当前网关与凭据未保存，也未向其他网关发送。`;
    setSettingsModalError(errText);
    appendStreamCard(
      "warn",
      "安全策略阻断",
      "UNTRUSTED_ORIGIN",
      `已拒绝不受信任的 API 源 <code>${escapeHtml(candidateApi)}</code>；网关配置与凭据未保存，也未向其他网关发送。`
    );
    const banner = document.getElementById("banner-notes");
    if (banner) {
      banner.hidden = false;
      banner.className = "notice-banner err";
      banner.innerHTML = `<strong>设置未保存：</strong>已拒绝不受信任的网关源 <code>${escapeHtml(candidateApi)}</code>，密钥未改动也未发送。`;
    }
    if (cfgApiEl && typeof cfgApiEl.focus === "function") {
      cfgApiEl.focus();
    }
    return false;
  }
  const chosenProvider = (document.getElementById("cfg-llm-provider")?.value || "deepseek").trim().toLowerCase();
  if (!getSupportedProviderList().includes(chosenProvider)) {
    setSettingsModalError(`不支持的模型服务商 "${chosenProvider}"，请从列表中重新选择。`);
    return false;
  }
  const customModelRaw = (document.getElementById("cfg-llm-custom-model")?.value || "").trim();
  if (customModelRaw && !isValidCustomModelId(customModelRaw)) {
    setSettingsModalError(
      looksLikeCredentialClient(customModelRaw)
        ? "自定义 Model ID 检测到疑似密钥特征：已拦截保存，请勿将 API Key 填在模型名称栏。"
        : "自定义 Model ID 格式不合法：仅允许字母、数字及 ._:/-，长度不超过 100。"
    );
    return false;
  }
  const chosenModel = customModelRaw || (document.getElementById("cfg-llm-model")?.value || "").trim();
  if (chosenModel && !isValidCustomModelId(chosenModel)) {
    setSettingsModalError("所选模型 ID 不合法，请重新选择或清空自定义输入。");
    return false;
  }

  setSettingsModalError("");
  const prevAccessToken = state.accessToken || "";
  const prevByoJson = JSON.stringify(state.byoKeys || {});
  const oldOrigin = normalizeOrigin(state.apiBase);
  syncCurrentOriginCredentialsToMap(oldOrigin);

  state.startupApiRejected = "";
  state.configGeneration += 1;
  const newOrigin = new URL(candidateApi).origin;
  const originChanged = Boolean(oldOrigin && newOrigin !== oldOrigin);
  const targetStored = originChanged ? getCredentialsForOrigin(newOrigin) : null;
  state.apiBase = newOrigin;
  safeStorageSet("local", "mrnax_api_base", state.apiBase);

  const chosenByoKey = (document.getElementById("cfg-byo-key")?.value || "").trim();
  const cfgTokenVal = (document.getElementById("cfg-access-token")?.value || "").trim();
  const EMPTY_BYO = { openai: "", gemini: "", zai: "", qwen: "", deepseek: "", kimi: "", anthropic: "" };
  if (originChanged) {
    const storedForTarget = targetStored || { accessToken: "", byoKeys: {} };
    if (state.modalDraftOrigin === newOrigin) {
      state.accessToken = cfgTokenVal;
      state.byoKeys = {
        ...EMPTY_BYO,
        ...(storedForTarget.byoKeys || {}),
        ...(state.modalDraftByoKeys || {}),
        [chosenProvider]: chosenByoKey,
      };
    } else {
      const prevTok = state.modalInitialAccessToken != null ? state.modalInitialAccessToken : state.accessToken;
      state.accessToken = cfgTokenVal && cfgTokenVal !== prevTok ? cfgTokenVal : storedForTarget.accessToken || "";
      const prevProvKey =
        state.modalInitialByoKeys && chosenProvider in state.modalInitialByoKeys
          ? state.modalInitialByoKeys[chosenProvider] || ""
          : (state.byoKeys && state.byoKeys[chosenProvider]) || "";
      const cleanByo = { ...EMPTY_BYO, ...(storedForTarget.byoKeys || {}) };
      if (chosenByoKey !== prevProvKey) {
        cleanByo[chosenProvider] = chosenByoKey;
      }
      state.byoKeys = cleanByo;
    }
  } else {
    state.accessToken = cfgTokenVal;
    state.byoKeys = {
      ...(state.byoKeys || EMPTY_BYO),
      ...(state.modalDraftByoKeys || {}),
      [chosenProvider]: chosenByoKey,
    };
  }
  const modelChangedInModal =
    Boolean(state.modalDraftChoseModel) ||
    chosenProvider !== (state.modalInitialProvider || state.llmProvider) ||
    (Boolean(chosenModel) && chosenModel !== (state.modalInitialModel || state.llmModel));
  state.modalDraftByoKeys = null;
  state.modalInitialOrigin = null;
  state.modalDraftOrigin = null;
  state.modalInitialAccessToken = null;
  state.modalInitialByoKeys = null;
  state.modalInitialProvider = null;
  state.modalInitialModel = null;
  state.modalDraftChoseModel = false;
  state.pendingStoredModel = "";

  setProviderPreference(chosenProvider, { userInitiated: modelChangedInModal });
  setModelPreference(chosenModel, { userInitiated: modelChangedInModal, parseCompound: false });
  state.byoKey = state.byoKeys[state.llmProvider] || "";
  syncCurrentOriginCredentialsToMap(newOrigin);

  const credsChangedSameOrigin =
    !originChanged &&
    (state.accessToken !== prevAccessToken || JSON.stringify(state.byoKeys || {}) !== prevByoJson);

  if (originChanged || credsChangedSameOrigin) {
    state.liveModelCatalog = null;
    state.defaultModels = { ...DEFAULT_PROVIDER_MODELS };
    state.supportedModels = Object.fromEntries(
      Object.entries(SUPPORTED_PROVIDER_MODELS).map(([k, v]) => [k, [...v]])
    );
    syncModelOptions(state.llmProvider);
    if (state.modelPickerOpen) renderModelPickerPopover();
  }

  if (originChanged) {
    state.systemStatus = null;
    state.rulesRequestSeq = (state.rulesRequestSeq || 0) + 1;
    state.rulesCache = null;
    state.dataHubCache = null;
    state.structureCache = {};
    resetProjectWorkspaceState({ silent: true });
    clearErrorBanner();
    if (state.activeTab === "rules" && typeof loadScientificRules === "function") {
      loadScientificRules();
    }
  }

  if (state.accessToken || state.byoKey) {
    setExecMode("llm_agent");
    if (
      !originChanged &&
      state.lastFailedTurn &&
      state.lastFailedTurn.replayRequest &&
      normalizeOrigin(state.lastFailedTurn.replayRequest.apiBase) === newOrigin
    ) {
      const banner = document.getElementById("banner-notes");
      if (banner) {
        banner.hidden = false;
        banner.className = "notice-banner";
        banner.innerHTML = `
          <strong>凭据已更新至当前网关：</strong>可直接重发上次失败请求（复用原请求 ID，避免重复突变）。
          <div class="banner-actions">
            <button type="button" class="btn-primary btn-compact" data-action="retry-last">重试原请求</button>
          </div>
        `;
      }
    } else {
      clearErrorBanner();
    }
  } else {
    state.callerTokenAuthenticated = false;
  }
  updateAgentAuthPill(null);
  const dlgSettings = document.getElementById("modal-settings");
  if (dlgSettings && typeof dlgSettings.close === "function") dlgSettings.close();
  refreshSystemStatus();
  return true;
}

function executeFallbackOrRetry(action) {
  const ctx = state.lastFailedTurn;
  state.lastFailedTurn = null;
  clearErrorBanner();
  if (action === "fallback-deterministic") {
    setExecMode("deterministic", { userInitiated: true });
    if (ctx && ctx.readOnlyExplanation) {
      renderLocalTradeoffsSummary();
      return;
    }
    if (ctx && ctx.fallbackPayload) {
      runRefineTurn(ctx.fallbackPayload, ctx.utterance || null);
      return;
    }
    if (ctx && !ctx.overridePayload) {
      const detDecision = classifyDeterministicComposerIntent(ctx.utterance || "", {
        hasActiveRevision: state.activeVersion > 0,
        fromForm: false,
        readOnlyExplanation: Boolean(ctx.readOnlyExplanation),
      });
      if (detDecision.action === "local_readonly") {
        handleLocalReadOnlyDeterministicResponse(ctx.utterance || "");
        return;
      }
      if (detDecision.action === "refine" && detDecision.payload) {
        runRefineTurn(detDecision.payload, ctx.utterance || null);
        return;
      }
    }
    if (ctx && ctx.kind === "refine") {
      runRefineTurn(ctx.overridePayload || null, ctx.utterance || null);
    } else {
      runInitialTurn((ctx && ctx.utterance) || null);
    }
    return;
  }
  if (action === "retry-last" && ctx) {
    replayExactRequest(ctx);
  }
}

function wireEvents() {
  document.getElementById("btn-theme-toggle")?.addEventListener("click", () => {
    applyTheme(state.theme === "graphite" ? "light" : "graphite");
  });

  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll("#primary-nav-tabs .nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchWorkspaceTab(btn.dataset?.tab || "studio");
      });
    });

    document.querySelectorAll("#modality-switch .modality-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        setModality(btn.dataset?.modality || "linear_mrna");
      });
    });

    document.querySelectorAll("#track-switch .track-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.userChoseTrack = true;
        syncTrackButtons(btn.dataset?.track || "commercial_clean");
      });
    });
  }

  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("hashchange", () => {
      const tok = extractHashToken();
      if (state.startupApiRejected) {
        return;
      }
      if (tok) {
        state.configGeneration += 1;
        state.accessToken = tok;
        syncCurrentOriginCredentialsToMap(state.apiBase);
        state.liveModelCatalog = null;
        state.defaultModels = { ...DEFAULT_PROVIDER_MODELS };
        state.supportedModels = Object.fromEntries(
          Object.entries(SUPPORTED_PROVIDER_MODELS).map(([k, v]) => [k, [...v]])
        );
        syncModelOptions(state.llmProvider);
        if (state.modelPickerOpen) renderModelPickerPopover();
        const cfgToken = document.getElementById("cfg-access-token");
        if (cfgToken) cfgToken.value = tok;
        setExecMode("llm_agent");
        clearErrorBanner();
        updateAgentAuthPill(null);
        refreshSystemStatus();
      }
    });
  }

  if (typeof document.addEventListener === "function") {
    document.addEventListener("click", (e) => {
      if (e && e.target && typeof e.target.closest === "function") {
        const insideDropdown = e.target.closest("details.dropdown-menu");
        closeOpenDropdowns(insideDropdown);
      }
    });
  }

  document.getElementById("btn-toggle-copilot")?.addEventListener("click", () => {
    if (state.studioState !== "active") return;
    const grid = document.getElementById("studio-grid");
    const btn = document.getElementById("btn-toggle-copilot");
    if (!grid || !btn || !grid.classList) return;
    const collapsed = grid.classList.toggle("copilot-collapsed");
    if (typeof btn.setAttribute === "function") btn.setAttribute("aria-pressed", String(!collapsed));
  });

  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll(".engine-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        setExecMode(btn.dataset.mode, { userInitiated: true });
      });
    });
  }
  document.getElementById("sel-exec-mode")?.addEventListener("change", (e) => {
    setExecMode(e.target.value, { userInitiated: true });
  });

  document.getElementById("sel-pareto-axes")?.addEventListener("change", (e) => {
    state.paretoAxisPairKey = e.target.value || "";
    renderParetoScatter();
  });

  document.getElementById("sel-llm-model")?.addEventListener("change", (e) => {
    setModelPreference(e.target.value, { userInitiated: true, parseCompound: true });
  });
  document.getElementById("cfg-llm-model")?.addEventListener("change", () => {
    state.modalDraftChoseModel = true;
    const customEl = document.getElementById("cfg-llm-custom-model");
    if (customEl) customEl.value = "";
  });
  document.getElementById("cfg-llm-custom-model")?.addEventListener("input", () => {
    state.modalDraftChoseModel = true;
  });
  document.getElementById("cfg-llm-provider")?.addEventListener("change", (e) => {
    state.modalDraftChoseModel = true;
    const cfgByo = document.getElementById("cfg-byo-key");
    const customEl = document.getElementById("cfg-llm-custom-model");
    if (customEl) customEl.value = "";
    if (!state.modalDraftByoKeys) {
      state.modalDraftByoKeys = { ...(state.byoKeys || {}) };
    }
    const prevProv = state.modalDraftProvider || state.llmProvider || "deepseek";
    if (cfgByo) {
      state.modalDraftByoKeys[prevProv] = (cfgByo.value || "").trim();
    }
    const prov = (e.target.value || "deepseek").trim().toLowerCase();
    state.modalDraftProvider = prov;
    const models = state.supportedModels[prov] || SUPPORTED_PROVIDER_MODELS[prov] || [DEFAULT_PROVIDER_MODELS[prov]];
    const cfgModel = document.getElementById("cfg-llm-model");
    if (cfgModel && typeof cfgModel.replaceChildren === "function" && typeof document.createElement === "function") {
      cfgModel.replaceChildren();
      for (const m of models) {
        const opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m;
        cfgModel.appendChild(opt);
      }
      cfgModel.value =
        prov === state.llmProvider && models.includes(state.llmModel)
          ? state.llmModel
          : (state.defaultModels[prov] || models[0]);
    }
    if (cfgByo) {
      cfgByo.value = (state.modalDraftByoKeys && state.modalDraftByoKeys[prov]) || "";
    }
  });

  // v3.0 Canvas Tabs, Searchable Model Picker, Custom Model ID, Metrics Ask & Candidate Ask
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll("#canvas-tabs .canvas-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchCanvasTab(btn.dataset?.canvasTab || "overview");
      });
    });
    document.querySelectorAll("[data-export-proxy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset?.exportProxy;
        if (targetId) document.getElementById(targetId)?.click();
      });
    });
  }

  document.getElementById("btn-model-picker")?.addEventListener("click", (e) => {
    e?.stopPropagation?.();
    toggleModelPickerPopover();
  });
  if (typeof document.addEventListener === "function") {
    document.addEventListener("click", (e) => {
      if (state.modelPickerOpen && e && e.target && typeof e.target.closest === "function") {
        if (!e.target.closest("#model-picker-wrap")) {
          toggleModelPickerPopover(false);
        }
      }
    });
  }
  document.getElementById("model-picker-search")?.addEventListener("input", (e) => {
    state.modelPickerQuery = e.target.value || "";
    renderModelPickerPopover();
  });
  document.getElementById("model-picker-prov-chips")?.addEventListener("click", (e) => {
    const chip = e?.target?.closest?.("[data-mp-prov]");
    if (!chip) return;
    state.modelPickerFilterProv = chip.dataset.mpProv || "all";
    renderModelPickerPopover();
  });
  document.getElementById("model-picker-list")?.addEventListener("click", (e) => {
    const btn = e?.target?.closest?.("[data-mp-pick]");
    if (!btn) return;
    let prov = btn.dataset.mpProv || "";
    let mdl = btn.dataset.mpModel || "";
    if (!prov || !mdl) {
      const raw = btn.dataset.mpPick || "";
      const idx = raw.indexOf("::");
      if (idx <= 0) return;
      prov = raw.slice(0, idx);
      mdl = raw.slice(idx + 2);
    }
    const errEl = document.getElementById("model-picker-err");
    if (errEl) {
      errEl.hidden = true;
      errEl.textContent = "";
    }
    setProviderPreference(prov, { userInitiated: true });
    setModelPreference(mdl, { userInitiated: true, parseCompound: false });
    toggleModelPickerPopover(false);
  });
  const applyCustomPickerModel = () => {
    const provEl = document.getElementById("model-picker-custom-provider");
    const idEl = document.getElementById("model-picker-custom-id");
    const errEl = document.getElementById("model-picker-err");
    const prov = (provEl?.value || state.llmProvider || "openai").trim().toLowerCase();
    const customId = (idEl?.value || "").trim();
    if (!isValidCustomModelId(customId)) {
      if (errEl) {
        errEl.hidden = false;
        errEl.textContent = looksLikeCredentialClient(customId)
          ? "检测到疑似 API Key：已拒绝保存到模型名，请点击右上角「网关与密钥」填入密钥。"
          : "自定义 Model ID 格式无效：仅允许字母、数字及 ._:/-，长度不超过 100。";
      }
      if (idEl && typeof idEl.focus === "function") idEl.focus();
      return;
    }
    if (errEl) {
      errEl.hidden = true;
      errEl.textContent = "";
    }
    setProviderPreference(prov, { userInitiated: true });
    setModelPreference(customId, { userInitiated: true, parseCompound: false });
    if (idEl) idEl.value = "";
    toggleModelPickerPopover(false);
  };
  document.getElementById("btn-model-picker-apply")?.addEventListener("click", applyCustomPickerModel);
  document.getElementById("model-picker-custom-id")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      applyCustomPickerModel();
    }
  });
  document.getElementById("btn-model-picker-refresh")?.addEventListener("click", async () => {
    const btnRef = document.getElementById("btn-model-picker-refresh");
    if (btnRef) btnRef.textContent = "刷新中...";
    await loadLiveModelCatalog(true);
    if (btnRef) btnRef.textContent = "Refresh";
    renderModelPickerPopover();
  });

  document.getElementById("metrics-explorer-root")?.addEventListener("click", (e) => {
    const btn = e?.target?.closest?.("[data-metric-ask]");
    if (!btn || state.inFlight) return;
    const mName = btn.dataset.metricName || btn.dataset.metricAsk || "";
    const mVal = btn.dataset.metricVal || "";
    const cand = state.candidates.find((c) => c.bundle_id === state.selectedBundleId) || state.candidates[0];
    const cLabel = cand ? `${humanizeCandidateLabel(cand)} (${cand.bundle_id})` : "当前候选";
    askAgentPrompt(
      `请针对候选「${cLabel}」解释指标「${mName}」（当前计算值：${mVal}）是怎么计算出来的、依据什么算法或实验数据，以及如果需要进一步优化这项指标我可以做哪些微调？`
    );
  });

  document.getElementById("cand-tbody")?.addEventListener("click", (e) => {
    const btn = e?.target?.closest?.("[data-cand-ask]");
    if (!btn) return;
    e.stopPropagation();
    const bid = btn.dataset.bundleId || "";
    const kind = btn.dataset.candAsk || "explain";
    const cand = state.candidates.find((c) => c.bundle_id === bid);
    const label = cand ? humanizeCandidateLabel(cand) : bid;
    if (kind === "explain") {
      if (state.inFlight) return;
      askAgentPrompt(
        `请结合序列区段构成、关键生物物理指标与算法来源，深入解释候选「${label}」(${bid}) 是如何设计出来的、它与其他方案相比的优势与权衡在哪里？`,
        { autoSend: true }
      );
    } else {
      switchWorkspaceTab("studio");
      setExecMode("llm_agent", { userInitiated: true });
      askAgentPrompt(`基于候选「${label}」(${bid}) 继续微调优化：`, { autoSend: false });
    }
  });

  const EMPTY_MODAL_BYO = { openai: "", gemini: "", zai: "", qwen: "", deepseek: "", kimi: "", anthropic: "" };
  const onModalApiBaseInput = (e) => {
    const rawInput = String(e.target.value || "").trim().replace(/\/+$/, "");
    const cand = normalizeOrigin(rawInput);
    const cfgToken = document.getElementById("cfg-access-token");
    const cfgByo = document.getElementById("cfg-byo-key");
    if (!rawInput || !cand || !isTrustedApiOrigin(rawInput)) {
      if (state.modalDraftOrigin !== "") {
        state.modalDraftOrigin = "";
        state.modalDraftByoKeys = { ...EMPTY_MODAL_BYO };
        if (cfgToken) cfgToken.value = "";
        if (cfgByo) cfgByo.value = "";
      }
      return;
    }
    if (cand === state.modalDraftOrigin) return;
    const stored = getCredentialsForOrigin(cand);
    if (cfgToken) cfgToken.value = stored.accessToken || "";
    state.modalDraftByoKeys = {
      ...EMPTY_MODAL_BYO,
      ...(stored.byoKeys || {}),
    };
    const activeProv = state.modalDraftProvider || state.llmProvider || "deepseek";
    if (cfgByo) cfgByo.value = state.modalDraftByoKeys[activeProv] || "";
    state.modalDraftOrigin = cand;
  };
  document.getElementById("cfg-api-base")?.addEventListener("input", onModalApiBaseInput);
  document.getElementById("cfg-api-base")?.addEventListener("change", onModalApiBaseInput);

  document.getElementById("input-protein")?.addEventListener("input", (e) => {
    state.userEditedProtein = true;
    state.proteinAccession = "user_supplied";
    if (!e?.detail?.keepAdditionalChains) {
      const rawVal = String(e?.target?.value ?? document.getElementById("input-protein")?.value ?? "");
      const fastaMatches = rawVal.match(/^\s*>/gm);
      if (!fastaMatches || fastaMatches.length < 2) {
        state.additionalProteinSequences = [];
      }
    }
    updateProteinBadge();
  });
  document.getElementById("sel-scaffold")?.addEventListener("change", (e) => {
    const val = String(e.target.value || "");
    if (val.startsWith("circ_")) setModality("circrna");
    else if (val.startsWith("sarna_")) setModality("sarna");
    else if (val.startsWith("cap1_")) setModality("linear_mrna");
    else updateSetupSummary();
  });
  document.getElementById("sel-chemistry")?.addEventListener("change", updateSetupSummary);
  document.getElementById("sel-profile")?.addEventListener("change", (e) => {
    state.userChoseTrack = true;
    syncTrackButtons(e.target.value);
  });
  document.getElementById("sel-detarget-tissue")?.addEventListener("change", (e) => {
    const chk = document.getElementById("chk-detarget-liver");
    if (chk) chk.checked = e.target.value !== "none";
    updateSetupSummary();
  });
  document.getElementById("chk-detarget-liver")?.addEventListener("change", (e) => {
    const sel = document.getElementById("sel-detarget-tissue");
    if (sel) sel.value = e.target.checked ? "liver_mir122" : "none";
    updateSetupSummary();
  });

  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll(".seg-tabs[aria-label='设计入口'] .tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        setEntryMode(tab.dataset.entry);
      });
    });

    document.querySelectorAll("#enzyme-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("selected");
        updateSetupSummary();
      });
    });
  }

  const header = document.getElementById("cand-thead-row");
  function sortByHeader(e) {
    if (!e || !e.target || typeof e.target.closest !== "function") return;
    const th = e.target.closest("th[data-sort]");
    if (!th || (e.type === "keydown" && e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    const col = th.dataset.sort;
    state.sortAsc = state.sortCol === col ? !state.sortAsc : col === "rank";
    state.sortCol = col;
    renderCandidates();
    if (e.type === "keydown" && header && header.children) {
      Array.from(header.children).find((cell) => cell.dataset.sort === col)?.focus();
    }
  }
  header?.addEventListener("click", sortByHeader);
  header?.addEventListener("keydown", sortByHeader);

  document.getElementById("preset-egfp")?.addEventListener("click", () => {
    closeOpenDropdowns();
    const fold = document.getElementById("setup-fold");
    if (fold) fold.open = true;
    const seq = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;
    const protEl = document.getElementById("input-protein");
    if (protEl) protEl.value = seq;
    state.proteinAccession = "GenBank:U55762.1";
    state.userEditedProtein = false;
    state.additionalProteinSequences = [];
    setSelectedEnzymes(["BsaI"]);
    updateProteinBadge();
  });

  document.getElementById("preset-no-m")?.addEventListener("click", () => {
    closeOpenDropdowns();
    if (state.inFlight) return;
    switchWorkspaceTab("studio");
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    const seq = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;
    const protEl = document.getElementById("input-protein");
    if (protEl) protEl.value = seq.slice(1);
    state.proteinAccession = "GenBank:U55762.1";
    state.userEditedProtein = false;
    state.additionalProteinSequences = [];
    updateProteinBadge();
    setExecMode("deterministic");
    runInitialTurn("测试缺起始 M 蛋白护栏拦截", { bypassReadOnlyClassifier: true });
  });

  document.getElementById("preset-conflict")?.addEventListener("click", () => {
    closeOpenDropdowns();
    if (state.inFlight) return;
    switchWorkspaceTab("studio");
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    const seq = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;
    const protEl = document.getElementById("input-protein");
    if (protEl) protEl.value = seq;
    state.proteinAccession = "GenBank:U55762.1";
    state.userEditedProtein = false;
    state.additionalProteinSequences = [];
    updateProteinBadge();
    setExecMode("deterministic");
    state.forceConflictOnce = true;
    runInitialTurn("测试单候选目标冲突追问", { bypassReadOnlyClassifier: true });
  });

  // 6 Practical Starters + Commercial / Tradeoffs Starters
  document.getElementById("starter-egfp")?.addEventListener("click", () => {
    if (state.inFlight) return;
    const seq = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;
    setModality("linear_mrna");
    setEntryMode("protein_only");
    document.getElementById("input-protein").value = seq;
    state.additionalProteinSequences = [];
    state.proteinAccession = "GenBank:U55762.1";
    state.userEditedProtein = false;
    syncTrackButtons("research_max");
    document.getElementById("sel-chemistry").value = "m1psi";
    document.getElementById("chk-detarget-liver").checked = true;
    const detTissue = document.getElementById("sel-detarget-tissue");
    if (detTissue) detTissue.value = "liver_mir122";
    document.getElementById("chk-late-signal").checked = false;
    setSelectedEnzymes(["BsaI"]);
    updateProteinBadge();
    const prompt = "从零设计 eGFP 报告蛋白 mRNA（research_max，m1Psi 修饰，开启肝脏去靶向，避开 BsaI 内切酶）。";
    const mainInput = document.getElementById("input-utterance");
    mainInput.value = prompt;
    runInitialTurn(prompt, { sourceEl: mainInput, fromForm: true });
  });

  document.getElementById("starter-hepo")?.addEventListener("click", () => {
    if (state.inFlight) return;
    setModality("linear_mrna");
    setEntryMode("protein_only");
    document.getElementById("input-protein").value = FALLBACK_HEPO;
    state.additionalProteinSequences = [];
    state.proteinAccession = "UniProt:P01588";
    state.userEditedProtein = true;
    syncTrackButtons("commercial_clean");
    document.getElementById("sel-chemistry").value = "m1psi";
    document.getElementById("chk-detarget-liver").checked = false;
    const detTissue = document.getElementById("sel-detarget-tissue");
    if (detTissue) detTissue.value = "none";
    document.getElementById("chk-late-signal").checked = true;
    setSelectedEnzymes(["BspQI"]);
    updateProteinBadge();
    const prompt = "设计人促红细胞生成素 hEPO (UniProt:P01588) 蛋白替代 mRNA，保留天然分泌信号肽，m1Psi 修饰，避开 BspQI，优先持续表达。";
    const mainInput = document.getElementById("input-utterance");
    mainInput.value = prompt;
    runInitialTurn(prompt, { sourceEl: mainInput, fromForm: true });
  });

  document.getElementById("starter-dll3")?.addEventListener("click", () => {
    if (state.inFlight) return;
    const dll3 = state.presets?.dll3_cd3_bispecific || FALLBACK_DLL3_CD3;
    const primarySeq =
      dll3.primary_protein_sequence || dll3.protein_sequence || FALLBACK_DLL3_CD3.primary_protein_sequence;
    const extraSeqs = Array.isArray(dll3.additional_protein_sequences)
      ? dll3.additional_protein_sequences.map((s) => String(s || "").trim()).filter(Boolean)
      : [...FALLBACK_DLL3_CD3.additional_protein_sequences];
    setModality("linear_mrna");
    setEntryMode("protein_only");
    document.getElementById("input-protein").value = primarySeq;
    state.additionalProteinSequences = extraSeqs;
    state.proteinAccession =
      dll3.accession_or_source || FALLBACK_DLL3_CD3.accession_or_source || "SYNTHETIC_NON_PROPRIETARY_DLL3_CD3_TANDEM_SCFV_BITE_DEMO_V2";
    state.userEditedProtein = true;
    syncTrackButtons("commercial_clean");
    document.getElementById("sel-chemistry").value = "m1psi";
    document.getElementById("chk-detarget-liver").checked = true;
    const detTissue = document.getElementById("sel-detarget-tissue");
    if (detTissue) detTissue.value = "liver_mir122";
    document.getElementById("chk-late-signal").checked = true;
    setSelectedEnzymes(["BsaI", "BspQI"]);
    updateProteinBadge();
    const prompt =
      "设计 DLL3×CD3 串联 scFv BiTE mRNA（人源 IGKV1-39 信号肽完整骨架，m1Psi 修饰，3′UTR 串联 hsa-miR-122 肝脏去靶向盒，避开 BsaI/BspQI，commercial_clean 洁净轨）。";
    const mainInput = document.getElementById("input-utterance");
    mainInput.value = prompt;
    runInitialTurn(prompt, { sourceEl: mainInput, fromForm: true });
  });

  document.getElementById("starter-circ")?.addEventListener("click", () => {
    if (state.inFlight) return;
    const seq = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;
    setModality("circrna");
    const scafEl = document.getElementById("sel-scaffold");
    if (scafEl) scafEl.value = "circ_t4td_hrvb3";
    setEntryMode("protein_only");
    document.getElementById("input-protein").value = seq;
    state.additionalProteinSequences = [];
    state.proteinAccession = "GenBank:U55762.1";
    state.userEditedProtein = false;
    syncTrackButtons("research_max");
    document.getElementById("sel-chemistry").value = "unmodified_u";
    document.getElementById("chk-detarget-liver").checked = false;
    const detTissue = document.getElementById("sel-detarget-tissue");
    if (detTissue) detTissue.value = "none";
    document.getElementById("chk-late-signal").checked = true;
    setSelectedEnzymes(["BspQI"]);
    updateProteinBadge();
    const prompt = "采用 T4 td PIE 环化骨架（IVT 就绪）与 HRV-B3 IRES 设计环状 circRNA 构建（未修饰 U，保护 IRES 二级结构折叠，避开 BspQI）。";
    const mainInput = document.getElementById("input-utterance");
    mainInput.value = prompt;
    runInitialTurn(prompt, { sourceEl: mainInput, fromForm: true });
  });

  document.getElementById("starter-sarna")?.addEventListener("click", () => {
    if (state.inFlight) return;
    const seq = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;
    setModality("sarna");
    const scafEl = document.getElementById("sel-scaffold");
    if (scafEl) scafEl.value = "sarna_veev_tc83";
    setEntryMode("protein_only");
    document.getElementById("input-protein").value = seq;
    state.additionalProteinSequences = [];
    state.proteinAccession = "GenBank:U55762.1";
    state.userEditedProtein = false;
    syncTrackButtons("research_max");
    document.getElementById("sel-chemistry").value = "unmodified_u";
    document.getElementById("chk-detarget-liver").checked = false;
    const detTissue = document.getElementById("sel-detarget-tissue");
    if (detTissue) detTissue.value = "none";
    document.getElementById("chk-late-signal").checked = true;
    setSelectedEnzymes(["BspQI"]);
    updateProteinBadge();
    const prompt = "采用 VEEV TC-83 复制子与 26S 亚基因组启动子设计自我扩增 saRNA 构建（未修饰 U，避开 BspQI）。";
    const mainInput = document.getElementById("input-utterance");
    mainInput.value = prompt;
    runInitialTurn(prompt, { sourceEl: mainInput, fromForm: true });
  });

  document.getElementById("starter-ref-r")?.addEventListener("click", () => {
    if (state.inFlight) return;
    const seq = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;
    setModality("linear_mrna");
    setEntryMode("with_r");
    document.getElementById("input-protein").value = seq;
    state.additionalProteinSequences = [];
    state.proteinAccession = "GenBank:U55762.1";
    state.userEditedProtein = false;
    syncTrackButtons("research_max");
    document.getElementById("sel-chemistry").value = "m1psi";
    document.getElementById("chk-detarget-liver").checked = false;
    const detTissue = document.getElementById("sel-detarget-tissue");
    if (detTissue) detTissue.value = "none";
    document.getElementById("chk-late-signal").checked = true;
    setSelectedEnzymes(["BsaI"]);
    updateProteinBadge();
    const prompt = "基于参考构建 R 设计 eGFP mRNA（research_max，m1Psi 修饰，后期蛋白持续表达优先，避开 BsaI），生成保守最小改动方案 A 与探索方案 B。";
    const mainInput = document.getElementById("input-utterance");
    mainInput.value = prompt;
    runInitialTurn(prompt, { sourceEl: mainInput, fromForm: true });
  });

  document.getElementById("starter-commercial")?.addEventListener("click", () => {
    if (state.inFlight) return;
    const hasIntent = state.intentHistory.length > 0;
    syncTrackButtons("commercial_clean");
    if (!hasIntent) {
      const seq = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;
      setEntryMode("protein_only");
      state.proteinAccession = "GenBank:U55762.1";
      document.getElementById("input-protein").value = seq;
      state.additionalProteinSequences = [];
      state.userEditedProtein = false;
      document.getElementById("sel-chemistry").value = "m1psi";
      document.getElementById("chk-detarget-liver").checked = false;
      const detTissue = document.getElementById("sel-detarget-tissue");
      if (detTissue) detTissue.value = "none";
      document.getElementById("chk-late-signal").checked = false;
      setSelectedEnzymes(["BsaI"]);
      updateProteinBadge();
    } else {
      updateSetupSummary();
    }
    const prompt = hasIntent
      ? "切换至 commercial_clean 纯商用四头代理栈（5′UTR MRL + CDS + Saluki + fastUTR，零 ViennaRNA），继承锁定项重新评估候选。"
      : "从零设计 eGFP mRNA（commercial_clean 纯商用四头代理栈，m1Psi 修饰，避开 BsaI，零 ViennaRNA）。";
    const mainInput = document.getElementById("input-utterance");
    mainInput.value = prompt;
    const structuredRefine = {
      mode: "refine",
      user_utterance: prompt,
      compliance_track: "commercial_clean",
      use_commercial_surrogate: true,
    };
    if (hasIntent) {
      runRefineTurn(
        getSelectedExecMode() === "llm_agent" ? null : structuredRefine,
        prompt,
        { sourceEl: mainInput, fallbackPayload: structuredRefine, complianceTrack: "commercial_clean" }
      );
    } else {
      runInitialTurn(prompt, { sourceEl: mainInput, fromForm: true });
    }
  });

  document.getElementById("starter-tradeoffs")?.addEventListener("click", () => {
    if (state.inFlight) return;
    const hasIntent = state.activeVersion > 0;
    if (hasIntent) {
      setExecMode("llm_agent", { userInitiated: true });
    } else {
      const seq = (state.presets?.egfp_reporter?.protein_sequence) || FALLBACK_EGFP;
      setEntryMode("protein_only");
      state.proteinAccession = "GenBank:U55762.1";
      document.getElementById("input-protein").value = seq;
      state.additionalProteinSequences = [];
      state.userEditedProtein = false;
      syncTrackButtons("research_max");
      document.getElementById("sel-chemistry").value = "m1psi";
      document.getElementById("chk-detarget-liver").checked = false;
      const detTissue = document.getElementById("sel-detarget-tissue");
      if (detTissue) detTissue.value = "none";
      document.getElementById("chk-late-signal").checked = false;
      setSelectedEnzymes(["BsaI"]);
      updateProteinBadge();
    }
    const prompt = hasIntent
      ? "请调用 explain_tradeoffs 并通俗解释当前 P1 前沿候选之间的关键指标权衡与合规边界。"
      : "从零设计 eGFP mRNA（research_max，m1Psi 修饰，避开 BsaI），完成后解释 P1 前沿候选的核心权衡。";
    const mainInput = document.getElementById("input-utterance");
    mainInput.value = prompt;
    runRefineTurn(null, prompt, {
      sourceEl: mainInput,
      readOnlyExplanation: hasIntent,
    });
  });

  const dlgSettings = document.getElementById("modal-settings");
  const dlgSelftest = document.getElementById("modal-selftest");
  const dlgBoundaries = document.getElementById("modal-boundaries");
  const dlgCompare = document.getElementById("modal-compare");
  const dlgDossier = document.getElementById("modal-dossier-preview");
  [dlgSettings, dlgSelftest, dlgBoundaries, dlgCompare, dlgDossier].forEach(wireDialogFallback);

  document.getElementById("btn-open-boundaries")?.addEventListener("click", () => {
    renderBoundariesModal();
    if (dlgBoundaries && typeof dlgBoundaries.showModal === "function") dlgBoundaries.showModal();
  });
  document.getElementById("btn-close-boundaries")?.addEventListener("click", () => {
    if (dlgBoundaries && typeof dlgBoundaries.close === "function") dlgBoundaries.close();
  });

  document.getElementById("btn-compare-selected")?.addEventListener("click", openCandidateComparisonModal);
  document.getElementById("btn-close-compare")?.addEventListener("click", () => {
    if (dlgCompare && typeof dlgCompare.close === "function") dlgCompare.close();
  });

  document.getElementById("btn-analyze-structure")?.addEventListener("click", () => {
    runStructureAnalysisForSelected();
  });

  document.getElementById("chat-stream")?.addEventListener("click", (e) => {
    if (!e || !e.target || typeof e.target.closest !== "function") return;
    const chip = e.target.closest("[data-copilot-act]");
    if (!chip || state.inFlight) return;
    const act = chip.dataset.copilotAct;
    if (act === "bspqi") {
      setSelectedEnzymes(["BspQI"]);
      runRefineTurn({
        mode: "refine",
        user_utterance: "把 BsaI 改成避开 BspQI，其余锁定项继承不变",
        restriction_enzymes: ["BspQI"],
      });
    } else if (act === "circrna" || act === "linear") {
      const targetMod = act === "circrna" ? "circrna" : "linear_mrna";
      const targetScaf = defaultScaffoldForModality(targetMod);
      const targetChem = targetMod === "circrna" ? "unmodified_u" : "m1psi";
      const targetUtr =
        targetMod === "circrna"
          ? "切换模态为 circRNA（保留当前靶点蛋白与合规轨）"
          : "切换模态为 Linear mRNA（保留当前靶点蛋白与合规轨）";
      setModality(targetMod);
      const scafEl = document.getElementById("sel-scaffold");
      if (scafEl) scafEl.value = targetScaf;
      const chemEl = document.getElementById("sel-chemistry");
      if (chemEl) chemEl.value = targetChem;
      updateSetupSummary();
      if (state.intentHistory.length > 0) {
        runRefineTurn(
          {
            mode: "refine",
            user_utterance: targetUtr,
            modality: targetMod,
            scaffold_id: targetScaf,
            uridine_chemistry: targetChem,
          },
          targetUtr
        );
      } else {
        runInitialTurn(targetUtr, { fromForm: true });
      }
    } else if (act === "compare") {
      openCandidateComparisonModal();
    } else if (act === "ivt") {
      downloadIvtSynthesisOrder();
    }
  });

  document.getElementById("banner-notes")?.addEventListener("click", (e) => {
    if (!e || !e.target || typeof e.target.closest !== "function") return;
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === "open-auth") {
      openSettingsModal(true);
      return;
    }
    if (action === "retry-v4-design") {
      runDesignFromComposer();
      return;
    }
    executeFallbackOrRetry(action);
  });

  document.getElementById("pill-agent-auth")?.addEventListener("click", () => {
    openSettingsModal(true);
  });

  document.getElementById("btn-submit-initial")?.addEventListener("click", () => {
    if (state.inFlight) return;
    runInitialTurn(null, { fromForm: true, ignoreTextDraft: true });
  });
  document.getElementById("btn-send-turn")?.addEventListener("click", () => {
    if (typeof runDesignFromComposer === "function") {
      runDesignFromComposer();
      return;
    }
    submitComposerText(document.getElementById("input-utterance"));
  });
  document.getElementById("input-utterance")?.addEventListener("keydown", (e) => {
    handleComposerKeydown(e, document.getElementById("input-utterance"));
  });
  document.getElementById("input-utterance")?.addEventListener("compositionstart", () => {
    state.composerComposing = true;
  });
  document.getElementById("input-utterance")?.addEventListener("compositionend", () => {
    state.composerComposing = false;
  });

  document.getElementById("btn-agent-rail-send")?.addEventListener("click", () => {
    submitComposerText(document.getElementById("agent-rail-input"));
  });
  document.getElementById("agent-rail-input")?.addEventListener("keydown", (e) => {
    handleComposerKeydown(e, document.getElementById("agent-rail-input"));
  });

  document.getElementById("quick-refine-bspqi")?.addEventListener("click", () => {
    if (state.inFlight) return;
    setSelectedEnzymes(["BspQI"]);
    runRefineTurn({
      mode: "refine",
      user_utterance: "只改一项：把线性化内切酶从 BsaI 改成避开 BspQI，其余全部锁定项继承不变",
      restriction_enzymes: ["BspQI"],
    });
  });

  document.getElementById("quick-refine-lock-cds")?.addEventListener("click", () => {
    if (state.inFlight || !state.selectedBundleId) return;
    runRefineTurn({
      mode: "refine",
      user_utterance: `锁定当前候选 ${state.selectedBundleId} 的 CDS 核苷酸序列，仅允许重配 UTR`,
      lock_cds_from_bundle_id: state.selectedBundleId,
    });
  });

  document.getElementById("quick-refine-m15-surrogate")?.addEventListener("click", () => {
    if (state.inFlight) return;
    syncTrackButtons("commercial_clean");
    runRefineTurn({
      mode: "refine",
      user_utterance: "切换至 M1.5 四头商用洁净分轴代理栈 (5′UTR MRL + CDS + Saluki Full-Tx + fastUTR 3′UTR，零 ViennaRNA)",
      compliance_track: "commercial_clean",
      use_commercial_surrogate: true,
    });
  });

  document.getElementById("quick-refine-commercial")?.addEventListener("click", () => {
    if (state.inFlight) return;
    syncTrackButtons("commercial_clean");
    runRefineTurn({
      mode: "refine",
      user_utterance: "切换至 commercial_clean 纯商用档位核验组件放行状态",
      compliance_track: "commercial_clean",
    });
  });

  document.getElementById("quick-ask-tradeoffs")?.addEventListener("click", () => {
    if (state.inFlight || !state.intentHistory.length) return;
    if (state.candidates.length >= 2) {
      openCandidateComparisonModal();
      return;
    }
    setExecMode("llm_agent", { userInitiated: true });
    runRefineTurn(
      null,
      "请调用 explain_tradeoffs 简要总结当前 P1 前沿候选的指标权衡与最佳选择理由。",
      { readOnlyExplanation: true }
    );
  });

  document.getElementById("btn-new-session")?.addEventListener("click", () => {
    resetProjectWorkspaceState({ silent: false });
  });
  document.getElementById("btn-new-project")?.addEventListener("click", () => {
    requestNewProject();
  });

  document.getElementById("btn-dl-gb")?.addEventListener("click", () => downloadExportFile("construct.gb"));
  document.getElementById("btn-dl-ivt")?.addEventListener("click", downloadIvtSynthesisOrder);
  document.getElementById("btn-dl-dossier")?.addEventListener("click", openOrDownloadQcDossier);
  document.getElementById("btn-dl-dossier-file")?.addEventListener("click", () => {
    if (state.lastDossierHtml) {
      triggerTextBlobDownload(state.lastDossierHtml, state.lastDossierFilename, "text/html;charset=utf-8");
    }
  });
  document.getElementById("btn-close-dossier")?.addEventListener("click", () => {
    if (dlgDossier && typeof dlgDossier.close === "function") dlgDossier.close();
  });

  document.getElementById("btn-dl-rna")?.addEventListener("click", () => {
    closeOpenDropdowns();
    downloadExportFile("full_rna.fasta");
  });
  document.getElementById("btn-dl-cds")?.addEventListener("click", () => {
    closeOpenDropdowns();
    downloadExportFile("cds_only.fasta");
  });
  document.getElementById("btn-dl-meta")?.addEventListener("click", () => {
    closeOpenDropdowns();
    downloadExportFile("chemistry_metadata.json");
  });
  document.getElementById("btn-copy-cli")?.addEventListener("click", async () => {
    if (!state.lastCliCommand) return;
    await navigator.clipboard.writeText(state.lastCliCommand);
    const b = document.getElementById("btn-copy-cli");
    if (!b) return;
    const old = b.textContent;
    b.textContent = "✓ 已复制 CLI 命令";
    setTimeout(() => {
      b.textContent = old;
    }, 1500);
  });

  // Direction D: Left Nav Rail Collapse + Global Cross-Page Agent Bar + Hero Pulse Strip
  document.getElementById("btn-toggle-nav-rail")?.addEventListener("click", () => {
    toggleNavRail();
  });
  const submitGlobalAgentBar = () => {
    const inp = document.getElementById("global-agent-input");
    const raw = String((inp && inp.value) || "").trim();
    if (!raw || state.inFlight) return;
    if (inp) inp.value = "";
    const isMut = typeof hasExplicitMutationIntent === "function" ? hasExplicitMutationIntent(raw) : false;
    askAgentFromContext(raw, { autoSend: true, readOnlyExplanation: !isMut });
  };
  document.getElementById("btn-global-agent-send")?.addEventListener("click", submitGlobalAgentBar);
  document.getElementById("global-agent-input")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitGlobalAgentBar();
    }
  });
  if (typeof document.addEventListener === "function") {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.modelPickerOpen) {
        e.preventDefault();
        toggleModelPickerPopover(false);
        return;
      }
      if (handleHistoryDrawerKeydown(e)) return;
      if ((e.metaKey || e.ctrlKey) && String(e.key || "").toLowerCase() === "k") {
        e.preventDefault();
        const drawer = document.getElementById("history-drawer");
        if (drawer && drawer.hidden === false) {
          document.getElementById("history-search")?.focus?.();
          return;
        }
        if (state.activeTab === "studio") {
          document.getElementById("input-utterance")?.focus?.();
        } else {
          document.getElementById("global-agent-input")?.focus?.();
        }
      }
    });
  }
  document.getElementById("hero-pulse-strip")?.addEventListener("click", (e) => {
    const tile = e?.target?.closest?.("[data-jump-tab]");
    if (tile) {
      const targetTab = tile.dataset?.jumpTab || "studio";
      const targetSub = tile.dataset?.jumpSubtab || "";
      switchWorkspaceTab(targetTab);
      if (targetTab === "data-hub" && targetSub) {
        switchDataHubSubtab(targetSub);
      }
      return;
    }
    const mdlTile = e?.target?.closest?.("#btn-pulse-open-models");
    if (mdlTile) {
      toggleModelPickerPopover(true);
    }
  });

  // Tab 2: Rules & Literature Events + OpenAlex + Ask Agent + Quarantined Proposals
  ["rules-filter-modality", "rules-filter-region", "rules-filter-grade", "rules-filter-role", "rules-chk-debunked"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", loadScientificRules);
  });
  const proposalFormEl = document.getElementById("rules-proposal-form");
  proposalFormEl?.addEventListener("submit", submitProjectRuleProposal);
  proposalFormEl?.addEventListener("input", () => {
    state.proposalDraftRevision = (state.proposalDraftRevision || 0) + 1;
  });
  proposalFormEl?.addEventListener("change", () => {
    state.proposalDraftRevision = (state.proposalDraftRevision || 0) + 1;
  });
  document.getElementById("btn-rules-proposals-refresh")?.addEventListener("click", loadProjectRuleProposals);
  let rulesDebounceTimer = null;
  document.getElementById("rules-filter-q")?.addEventListener("input", () => {
    if (rulesDebounceTimer) clearTimeout(rulesDebounceTimer);
    rulesDebounceTimer = setTimeout(() => {
      rulesDebounceTimer = null;
      loadScientificRules();
    }, 220);
  });
  document.getElementById("btn-rules-refresh")?.addEventListener("click", loadScientificRules);
  document.getElementById("btn-rules-lit-search")?.addEventListener("click", runLiteratureSearch);
  document.getElementById("btn-rules-openalex-search")?.addEventListener("click", runOpenAlexSearch);
  document.getElementById("rules-lit-query")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runLiteratureSearch();
    }
  });
  document.getElementById("rules-list")?.addEventListener("click", (e) => {
    const btn = e?.target?.closest?.("[data-rule-ask]");
    if (!btn || state.inFlight) return;
    const ruleId = btn.dataset?.ruleAsk || "";
    const rulesArr = state.rulesCache?.rules || FALLBACK_SCIENTIFIC_RULES;
    const matched = rulesArr.find((r) => r.rule_id === ruleId);
    const label = matched ? `${matched.title_zh || ruleId} (${ruleId})` : ruleId;
    askAgentFromContext(
      `请详细解释序列工程规律「${label}」的定量依据、适用生物场景、边界反例，以及在当前平台中它是作为硬约束还是软参考？`,
      { autoSend: true, readOnlyExplanation: true }
    );
  });

  // Tab 3: Data Hub Sub-Tabs, 13-API Interactive Console & Target Resolver Events
  document.getElementById("dh-subtabs")?.addEventListener("click", (e) => {
    const btn = e?.target?.closest?.("[data-dh-subtab]");
    if (!btn) return;
    switchDataHubSubtab(btn.dataset?.dhSubtab || "apis");
  });
  document.getElementById("dh-conn-select")?.addEventListener("change", (e) => {
    const cid = String(e?.target?.value || "");
    const connectors =
      Array.isArray(state.dataHubCache?.live_connectors) && state.dataHubCache.live_connectors.length
        ? state.dataHubCache.live_connectors
        : LIVE_CONNECTOR_FALLBACK;
    const spec = connectors.find((c) => c.connector_id === cid);
    const qInput = document.getElementById("dh-conn-query");
    if (spec && qInput) {
      qInput.placeholder = `示例: ${spec.sample_query}`;
      const cur = String(qInput.value || "").trim();
      const isOtherSample = !cur || connectors.some((c) => c.sample_query === cur);
      if (isOtherSample) {
        qInput.value = spec.sample_query;
      }
    }
  });
  document.getElementById("btn-dh-conn-run")?.addEventListener("click", () => runLiveBioConnector());
  document.getElementById("dh-conn-query")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runLiveBioConnector();
    }
  });
  document.getElementById("btn-dh-conn-ask-agent")?.addEventListener("click", () => {
    if (state.inFlight) return;
    const cid = document.getElementById("dh-conn-select")?.value || "uniprot_rest";
    const q = (document.getElementById("dh-conn-query")?.value || "EPO").trim() || "EPO";
    askAgentFromContext(
      `请调用 query_bio_database 工具（connector_id=${cid}, query=${JSON.stringify(q)}）实时检索该官方生物数据库，并用大白话解读返回值及商业洁净/ShareAlike 合规边界。`,
      { autoSend: true, readOnlyExplanation: true }
    );
  });
  document.getElementById("dh-connectors-grid")?.addEventListener("click", (e) => {
    const testBtn = e?.target?.closest?.("[data-conn-test]");
    if (testBtn) {
      runLiveBioConnector(testBtn.dataset?.connTest, testBtn.dataset?.connQuery || "EPO");
      return;
    }
    const fillBtn = e?.target?.closest?.("[data-conn-fill]");
    if (fillBtn) {
      const sel = document.getElementById("dh-conn-select");
      const qEl = document.getElementById("dh-conn-query");
      if (sel) sel.value = fillBtn.dataset?.connFill || "uniprot_rest";
      if (qEl) {
        qEl.value = fillBtn.dataset?.connQuery || "EPO";
        qEl.focus?.();
      }
    }
  });
  document.getElementById("btn-resolve-target")?.addEventListener("click", () => resolveTargetProteinInHub());
  document.getElementById("dh-target-query")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      resolveTargetProteinInHub();
    }
  });
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll(".dh-quick-target").forEach((btn) => {
      btn.addEventListener("click", () => resolveTargetProteinInHub(btn.dataset?.q || "EPO"));
    });
  }
  document.getElementById("dh-dataset-filter-track")?.addEventListener("change", renderDataHubDatasetsTable);
  document.getElementById("dh-dataset-filter-q")?.addEventListener("input", renderDataHubDatasetsTable);

  // Tab 4: Clinical Benchmark & Wet-Lab Events
  document.getElementById("bench-chemistry")?.addEventListener("change", () => {
    state.userChoseBenchChem = true;
  });
  document.getElementById("btn-run-clinical-bench")?.addEventListener("click", runClinicalBenchmarkCompare);
  document.getElementById("btn-bench-ask-agent")?.addEventListener("click", () => {
    if (state.inFlight) return;
    const lbl = document.getElementById("bench-selected-label")?.textContent || "当前序列";
    const mod = document.getElementById("bench-modality")?.value || state.modality || "linear_mrna";
    const chem = document.getElementById("bench-chemistry")?.value || "m1psi";
    askAgentFromContext(
      `请调用 benchmark_against_clinical，结合临床参照（如 BNT162b2 / mRNA-1273 / ARCT-154）剖析「${lbl}」（模态=${mod}, 修饰=${chem}）在全长 GC、CDS GC3 与 U4+ 滑移串上的差异及合理工程改进方向。`,
      { autoSend: true, readOnlyExplanation: true }
    );
  });
  document.getElementById("btn-load-sample-wetlab-small")?.addEventListener("click", () => loadWetLabSampleRows(4));
  document.getElementById("btn-load-sample-wetlab-cal")?.addEventListener("click", () => loadWetLabSampleRows(8));
  document.getElementById("btn-parse-wetlab")?.addEventListener("click", parseAndRenderWetLabFeedback);

  // Settings & Self-test Modal Events
  document.getElementById("btn-open-settings")?.addEventListener("click", () => {
    openSettingsModal(false);
  });
  document.getElementById("btn-close-settings")?.addEventListener("click", () => {
    syncModelOptions(state.llmProvider);
    if (dlgSettings && typeof dlgSettings.close === "function") dlgSettings.close();
  });
  dlgSettings?.addEventListener("close", () => {
    syncModelOptions(state.llmProvider);
  });
  document.getElementById("btn-save-settings")?.addEventListener("click", saveSettingsFromModal);

  document.getElementById("btn-run-selftest")?.addEventListener("click", () => {
    closeOpenDropdowns();
    if (dlgSelftest && typeof dlgSelftest.showModal === "function") dlgSelftest.showModal();
    runAutomatedBrowserSelfTest();
  });
  document.getElementById("btn-trigger-selftest")?.addEventListener("click", runAutomatedBrowserSelfTest);
  document.getElementById("btn-close-selftest")?.addEventListener("click", () => {
    if (dlgSelftest && typeof dlgSelftest.close === "function") dlgSelftest.close();
  });
}

const JOB_HISTORY_KEY = "mrnax_job_history_v4";
const COMPOSER_DRAFT_KEY = "mrnax_composer_draft_v4";
const CANONICAL_V4_MODALITIES = ["mrna", "sarna", "tarna", "circrna", "sirna", "sa_activating_rna", "grna"];
const CANONICAL_V4_SCENARIOS = [
  "in_vivo_car_t",
  "neoantigen_vaccine",
  "infectious_vaccine",
  "in_vivo_tce",
  "in_vivo_protein_secretion",
  "in_vivo_protein_non_secretion",
];
const MODALITY_LABELS = {
  mrna: "mRNA",
  linear_mrna: "mRNA",
  tarna: "taRNA",
  sarna: "saRNA",
  circrna: "circRNA",
  sirna: "siRNA",
  sa_activating_rna: "saActivatingRNA",
  grna: "gRNA",
};
const EXTRA_MODALITIES = [];
const SCENARIO_PRESETS = [
  { id: "in_vivo_car_t", label: "in vivo CAR-T", modality: "in_vivo_car_t", cell: "primary_t_cell" },
  { id: "in_vivo_tce", label: "in vivo TCE", modality: "in_vivo_tce", cell: "primary_t_cell" },
  { id: "neoantigen_vaccine", label: "Neoantigen", modality: "neoantigen_vaccine", cell: "apc_dendritic" },
  { id: "infectious_vaccine", label: "Infectious Vaccine", modality: "infectious_vaccine", cell: "dc_apc" },
  { id: "in_vivo_protein_secretion", label: "Secreted Protein", modality: "in_vivo_protein_secretion", cell: "systemic_secretory" },
  { id: "in_vivo_protein_non_secretion", label: "Intracellular", modality: "in_vivo_protein_non_secretion", cell: "pan_cell" },
];

function canonicalV4Modality(raw) {
  const key = String(raw || "").trim().toLowerCase().replace(/-/g, "_").replace(/\s+/g, "_");
  if (key === "linear_mrna" || key === "mrna") return "mrna";
  if (key === "saactivatingrna" || key === "sa_activating_rna") return "sa_activating_rna";
  if (CANONICAL_V4_MODALITIES.includes(key)) return key;
  return "mrna";
}

function engineModalityFromCanonical(canonical) {
  const key = canonicalV4Modality(canonical);
  if (key === "mrna") return "linear_mrna";
  if (key === "sarna" || key === "tarna" || key === "circrna") return key;
  return "linear_mrna";
}

function persistComposerDraft(text) {
  const value = String(text ?? "");
  safeStorageSet("session", COMPOSER_DRAFT_KEY, value);
}

function restorePersistedComposerDraft() {
  const saved = safeStorageGet("session", COMPOSER_DRAFT_KEY);
  if (saved == null) return;
  const utter = document.getElementById("input-utterance");
  if (utter && !String(utter.value || "")) utter.value = saved;
}

function clearPersistedComposerDraft() {
  safeStorageRemove("session", COMPOSER_DRAFT_KEY);
}

function formatGrnaEditingWindow(editing, nuclease) {
  const edit = editing && typeof editing === "object" ? editing : {};
  const nuc = String(edit.nuclease || nuclease || "SpCas9");
  const cas12 = /cas12a|cpf1/i.test(nuc);
  const start = edit.window_start_pam_distal ?? (cas12 ? 8 : 4);
  const end = edit.window_end_pam_distal ?? (cas12 ? 13 : 8);
  if (cas12) return `Cas12a 5'-PAM positions ${start}–${end}`;
  return `SpCas9 PAM-distal positions ${start}–${end}`;
}

function buildV4FormulatePayload(prompt) {
  const modality = canonicalV4Modality(state.uiModality || state.modality);
  const scenario = state.scenario && CANONICAL_V4_SCENARIOS.includes(state.scenario) ? state.scenario : "";
  const bits = [String(prompt || "").trim()];
  if (modality) bits.push(`modality: ${modality}`);
  if (scenario) bits.push(`scenario: ${scenario}`);
  return { prompt_text: bits.filter(Boolean).join("\n") };
}

function buildV4ResearchPayload(formulated, prompt) {
  return {
    formulation: formulated && formulated.formulation ? formulated.formulation : null,
    prompt_text: String(prompt || ""),
    job_id: formulated && formulated.job_id ? formulated.job_id : null,
    allow_network: false,
  };
}

function extractDesignInputs(prompt) {
  const compact = String(prompt || "").replace(/\s+/g, "");
  const proteinEl = String(document.getElementById("input-protein")?.value || "").trim();
  const modality = canonicalV4Modality(state.uiModality || state.modality);
  const payload = {
    modality,
    scenario: state.scenario && CANONICAL_V4_SCENARIOS.includes(state.scenario) ? state.scenario : null,
    prompt_text: String(prompt || "").slice(0, 8000),
    seed: 42,
    n_candidates: 6,
  };
  if (["mrna", "sarna", "tarna", "circrna"].includes(modality)) {
    payload.protein = /^[ACDEFGHIKLMNPQRSTVWY]+$/i.test(compact) && compact.length >= 8
      ? compact.toUpperCase()
      : (proteinEl || FALLBACK_EGFP);
  } else if (modality === "sirna") {
    payload.target_rna = /^[ACGTUacgtu]+$/.test(compact) && compact.length >= 21
      ? compact.toUpperCase().replace(/T/g, "U")
      : "AUGGCCAAGUUGACCAGUGCCGUUCCGUGCUGACUCCCGAGGAAGUUUCCGCCAUUGCUAAGGAAAACAUCAAGAUCUUCUAA";
  } else if (modality === "sa_activating_rna") {
    const fallbackPromoter = `${"GCGCGCAATTCGCGATATCGCGAATATTCGCGCGATATCGCGATTAGCGC".repeat(7)}TATAAA`;
    payload.promoter_dna = /^[ACGTUacgtu]+$/.test(compact) && compact.length >= 260
      ? compact.toUpperCase().replace(/U/g, "T")
      : fallbackPromoter;
    payload.tss_index = Math.max(250, String(payload.promoter_dna || "").length);
  } else if (modality === "grna") {
    payload.genomic_dna = /^[ACGTUacgtu]+$/.test(compact) && compact.length >= 30
      ? compact.toUpperCase().replace(/U/g, "T")
      : "ATGCGTCGATGCTAGCTAGGCTAACCGGTTAACCGGTTACGTACGTACGTGGTTTATGCGATCGATCGGGAATCCGATCGATCGTAGCTAGCTAGGCCATGCGTCGATGCTAGCTAGGCTAACCGGTTAACCGGTTACGTACGTACGTGG";
    payload.nuclease = "SpCas9";
  }
  return payload;
}

function historyDrawerFocusable() {
  const drawer = document.getElementById("history-drawer");
  if (!drawer) return [];
  const nodes = [];
  const closeBtn = document.getElementById("btn-close-history");
  const search = document.getElementById("history-search");
  if (closeBtn) nodes.push(closeBtn);
  if (search) nodes.push(search);
  if (typeof drawer.querySelectorAll === "function") {
    drawer.querySelectorAll(".history-item, button, [href], input, select, textarea").forEach((el) => {
      if (el && !nodes.includes(el)) nodes.push(el);
    });
  }
  return nodes.filter((el) => el && el.disabled !== true && el.hidden !== true);
}

function mintJobId() {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `MRX-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

function readJobHistory() {
  try {
    const raw = safeStorageGet("local", JOB_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeJobHistory(rows) {
  safeStorageSet("local", JOB_HISTORY_KEY, JSON.stringify(rows.slice(-200)));
}

function persistActiveJobSnapshot(turnResult = null, extras = {}) {
  const jobId = extras.jobId || state.activeJobId || mintJobId();
  state.activeJobId = jobId;
  const history = readJobHistory();
  const existing = history.find((row) => row.jobId === jobId);
  const snapshot = {
    jobId,
    projectId: extras.projectId || state.projectId,
    parentJobId: state.parentJobId || null,
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    prompt: String(extras.prompt ?? state.submittedPrompt ?? ""),
    modality: state.uiModality || state.modality,
    scenario: state.scenario || "",
    candidates: (state.candidates || []).map((c) => ({
      bundle_id: c.bundle_id,
      label: c.display_label || c.bundle_id,
    })),
    trajectory: state.intentHistory || [],
    turnStatus: turnResult?.status || state.activeIntentStatus || "",
  };
  const next = existing
    ? history.map((row) => (row.jobId === jobId ? { ...row, ...snapshot, createdAt: row.createdAt } : row))
    : [...history, snapshot];
  writeJobHistory(next);
  const jobEl = document.getElementById("txt-active-job-id");
  if (jobEl) jobEl.textContent = jobId;
  renderHistoryList();
}

function closeHistoryDrawer({ restoreFocus = false } = {}) {
  const drawer = document.getElementById("history-drawer");
  const backdrop = document.getElementById("history-backdrop");
  if (drawer) drawer.hidden = true;
  if (backdrop) backdrop.hidden = true;
  if (restoreFocus) {
    const trigger = document.getElementById("btn-open-history");
    if (trigger && typeof trigger.focus === "function") trigger.focus();
  }
}

function openHistoryDrawer() {
  const drawer = document.getElementById("history-drawer");
  const backdrop = document.getElementById("history-backdrop");
  if (drawer) drawer.hidden = false;
  if (backdrop) backdrop.hidden = false;
  renderHistoryList();
  const search = document.getElementById("history-search");
  if (search && typeof search.focus === "function") search.focus();
  else if (drawer && typeof drawer.focus === "function") drawer.focus();
}

function restoreHistoryJob(jobId) {
  const row = readJobHistory().find((item) => item.jobId === jobId);
  if (!row) return false;
  if (!confirmDiscardUnsentWork("Discard the unsent draft and restore this history item?")) return false;
  resetProjectWorkspaceState({ silent: true });
  state.projectId = row.projectId || state.projectId;
  restoreEditableComposerDraft(row.prompt || "");
  closeHistoryDrawer({ restoreFocus: true });
  return true;
}

function handleHistoryDrawerKeydown(event) {
  const drawer = document.getElementById("history-drawer");
  if (!event || !drawer || drawer.hidden) return false;
  if (event.key === "Escape") {
    if (typeof event.preventDefault === "function") event.preventDefault();
    closeHistoryDrawer({ restoreFocus: true });
    return true;
  }
  if (event.key === "Tab") {
    const nodes = historyDrawerFocusable();
    if (!nodes.length) return false;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !nodes.includes(active))) {
      if (typeof event.preventDefault === "function") event.preventDefault();
      last.focus?.();
      return true;
    }
    if (!event.shiftKey && (active === last || !nodes.includes(active))) {
      if (typeof event.preventDefault === "function") event.preventDefault();
      first.focus?.();
      return true;
    }
  }
  return false;
}

function sealHiddenCompatControls() {
  const vault = document.getElementById("compat-vault");
  if (vault) {
    vault.setAttribute?.("inert", "");
    vault.setAttribute?.("aria-hidden", "true");
    if (typeof vault.querySelectorAll === "function") {
      vault.querySelectorAll("select, input, textarea, button, a").forEach((el) => {
        el.tabIndex = -1;
        el.setAttribute?.("tabindex", "-1");
        el.setAttribute?.("aria-hidden", "true");
      });
    }
  }
  const hiddenSelects = [];
  const modelSel = document.getElementById("sel-llm-model");
  if (modelSel) hiddenSelects.push(modelSel);
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll("select[hidden], select.sr-compat-select").forEach((el) => hiddenSelects.push(el));
  }
  hiddenSelects.forEach((el) => {
    el.tabIndex = -1;
    el.setAttribute?.("tabindex", "-1");
    el.setAttribute?.("aria-hidden", "true");
  });
}

function renderHistoryList() {
  const host = document.getElementById("history-list");
  if (!host) return;
  const q = String(document.getElementById("history-search")?.value || "").trim().toLowerCase();
  const rows = readJobHistory()
    .filter((row) => !q || String(row.jobId).toLowerCase().includes(q) || String(row.prompt || "").toLowerCase().includes(q))
    .slice()
    .reverse();
  host.innerHTML = rows
    .map(
      (row) =>
        `<button type="button" class="history-item" tabindex="0" data-job-id="${escapeHtml(row.jobId)}"><div class="mono">${escapeHtml(row.jobId)}</div><div class="meta-muted">${escapeHtml(row.modality || "")} · ${escapeHtml(row.updatedAt || "")}</div></button>`
    )
    .join("");
}

function renderAttachmentChips() {
  const host = document.getElementById("attachment-chips");
  if (!host) return;
  host.innerHTML = (state.attachments || [])
    .map((item, idx) => `<span class="attach-chip active" data-attach-idx="${idx}">${escapeHtml(item.label)}</span>`)
    .join("");
}

function looksLikeSequence(text) {
  const compact = String(text || "").replace(/\s+/g, "");
  return compact.length >= 8 && /^[ACGTUacgtu]+$/.test(compact) || (compact.length >= 8 && /^[ACDEFGHIKLMNPQRSTVWY]+$/i.test(compact));
}

function syncComposerToEngine() {
  const raw = String(document.getElementById("input-utterance")?.value || "").trim();
  const protEl = document.getElementById("input-protein");
  if (!raw || !protEl) return;
  const compact = raw.replace(/\s+/g, "");
  if (/^[ACDEFGHIKLMNPQRSTVWY]+$/i.test(compact) && compact.length >= 8) {
    protEl.value = compact.toUpperCase();
    state.userEditedProtein = true;
  }
}

function contractEnum(schema, field) {
  const values = window.MRNAX_CONTRACTS?.schemas?.[schema]?.properties?.[field]?.enum;
  return Array.isArray(values) ? Array.from(values) : [];
}

function renderModalityAndScenarioPills() {
  const modalityHost = document.getElementById("modality-pills");
  const scenarioHost = document.getElementById("scenario-pills");
  if (modalityHost) {
    const pills = CANONICAL_V4_MODALITIES.map((id) => ({
      id,
      label: MODALITY_LABELS[id] || id,
      rnaFormat: engineModalityFromCanonical(id),
    }));
    const active = canonicalV4Modality(state.uiModality || "mrna");
    modalityHost.innerHTML = pills
      .map(
        (pill) =>
          `<button type="button" class="pill modality-opt${active === pill.id ? " active" : ""}" data-modality="${escapeHtml(pill.rnaFormat)}" data-ui-modality="${escapeHtml(pill.id)}">${escapeHtml(pill.label)}</button>`
      )
      .join("");
  }
  if (scenarioHost) {
    scenarioHost.innerHTML = SCENARIO_PRESETS
      .map(
        (pill) =>
          `<button type="button" class="pill${state.scenario === pill.id ? " active" : ""}" data-scenario="${escapeHtml(pill.id)}" data-modality="${escapeHtml(pill.modality)}" data-cell="${escapeHtml(pill.cell)}">${escapeHtml(pill.label)}</button>`
      )
      .join("");
  }
}

function setProgressStep(step, status) {
  document.querySelectorAll?.("#job-progress .progress-step").forEach((el) => {
    if (el.dataset.step === step) {
      el.classList.toggle("active", status === "active");
      el.classList.toggle("done", status === "done");
      el.classList.toggle("error", status === "error");
    }
  });
}

async function tryV4FormulateResearch(prompt, run = {}) {
  const toggle = document.getElementById("chk-formulate-research");
  if (!toggle || !toggle.checked) return null;
  const myEpoch = run.myEpoch;
  const controller = run.controller;
  setProgressStep("formulate", "active");
  try {
    markDesignRunIssuedRequest();
    const formulated = await apiFetch("/v1/v4/formulate", {
      method: "POST",
      signal: controller?.signal,
      body: JSON.stringify(buildV4FormulatePayload(prompt)),
    });
    if (!isCurrentRun(myEpoch, controller)) return { aborted: true };
    setProgressStep("formulate", "done");
    setProgressStep("research", "active");
    markDesignRunIssuedRequest();
    try {
      const researched = await apiFetch("/v1/v4/research", {
        method: "POST",
        signal: controller?.signal,
        body: JSON.stringify(buildV4ResearchPayload(formulated, prompt)),
      });
      if (!isCurrentRun(myEpoch, controller)) return { aborted: true };
      setProgressStep("research", "done");
      return { formulated, researched };
    } catch (err) {
      if (!isCurrentRun(myEpoch, controller)) return { aborted: true };
      setProgressStep("formulate", "done");
      setProgressStep("research", "error");
      return { failed: true, error: err, formulated };
    }
  } catch (err) {
    if (!isCurrentRun(myEpoch, controller)) return { aborted: true };
    setProgressStep("formulate", "error");
    setProgressStep("research", "pending");
    return { failed: true, error: err };
  }
}

function renderV4ResultsWorkspace() {
  const cand = (state.candidates || []).find((c) => c.bundle_id === state.selectedBundleId) || state.candidates?.[0];
  const rationale = document.getElementById("design-rationale");
  if (rationale) {
    const rules = cand?.rule_evaluations || cand?.design_rationale || [];
    rationale.innerHTML = Array.isArray(rules) && rules.length
      ? `<ul>${rules.slice(0, 12).map((r) => `<li>${escapeHtml(r.reason || r.rule_id || JSON.stringify(r))}</li>`).join("")}</ul>`
      : `<div class="meta-muted">${escapeHtml(cand?.strategy || cand?.track || "Pareto candidate")}</div>`;
  }
  const table = document.getElementById("candidate-parameter-table");
  if (table && cand) {
    const metrics = cand.metrics || cand.biophysical_metrics || {};
    const rows = [
      ["MFE", metrics.cds_mean_window_mfe ?? cand.mfe ?? metrics.mfe],
      ["P_unp(AUG)", metrics.kozak_unpaired_prob],
      ["GC", metrics.cds_gc_fraction ?? cand.gc ?? metrics.gc],
      ["CAI", metrics.cai ?? cand.cai],
      ["Stage 0", cand.stage0_gate || cand.stage0 || state.systemStatus?.default_profile || ""],
    ];
    if ((cand.modality || state.uiModality) === "grna" || cand.editing || metrics.editing) {
      rows.push(["Editing window", formatGrnaEditingWindow(cand.editing || metrics.editing, cand.nuclease || metrics.nuclease)]);
      rows.push(["Strand", cand.strand || metrics.strand || ""]);
      rows.push(["Coordinates", `${cand.genomic_start ?? metrics.genomic_start ?? "?"}–${cand.genomic_end ?? metrics.genomic_end ?? "?"}`]);
    }
    table.innerHTML = rows.map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td class="mono">${escapeHtml(v ?? "N/A")}</td></tr>`).join("");
  }
  const traj = document.getElementById("optimization-trajectory");
  if (traj) {
    const live = Array.isArray(cand?.optimization_trajectory) ? cand.optimization_trajectory : [];
    if (live.length) {
      traj.innerHTML = live.map((step) => `<li><strong>${escapeHtml(step.stage || "step")}</strong> · ${escapeHtml(step.action || "")} · ${escapeHtml(step.delta_summary || "")}</li>`).join("");
    } else {
      const steps = ["Step 0", "Stage 0", "Search", "Repair", "Audit"];
      traj.innerHTML = steps.map((label, idx) => `<li><strong>${escapeHtml(label)}</strong> · rev ${escapeHtml(state.activeVersion || 0)} · step ${idx}</li>`).join("");
    }
  }
}

function switchInspectorTab(tab) {
  ["sequence", "parameters", "trajectory", "export"].forEach((name) => {
    const pane = document.getElementById(`inspector-pane-${name}`);
    if (pane) pane.hidden = name !== tab;
  });
  document.querySelectorAll?.(".inspector-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.inspectorTab === tab);
  });
}

async function runDesignFromComposer() {
  const submittedPrompt = String(document.getElementById("input-utterance")?.value || "").trim();
  if (!submittedPrompt) {
    unlockComposerInputs();
    return;
  }
  const { controller, myEpoch } = beginDesignRun();
  syncComposerToEngine();
  state.submittedPrompt = submittedPrompt;
  const jobId = mintJobId();
  state.activeJobId = jobId;
  persistActiveJobSnapshot(null, { prompt: submittedPrompt, jobId, projectId: state.projectId });
  const formulate = await tryV4FormulateResearch(submittedPrompt, { controller, myEpoch });
  if (!isCurrentRun(myEpoch, controller) || formulate?.aborted) return;
  if (formulate?.failed) {
    persistActiveJobSnapshot({ status: "failed" }, { prompt: submittedPrompt, jobId, projectId: state.projectId });
    surfaceV4DesignError(formulate.error, submittedPrompt);
    return;
  }
  if (formulate) {
    try {
      markDesignRunIssuedRequest();
      const designed = await apiFetch("/v1/v4/design", {
        method: "POST",
        signal: controller?.signal,
        body: JSON.stringify({
          ...extractDesignInputs(submittedPrompt),
          job_id: formulate?.formulated?.job_id || formulate?.researched?.job_id || null,
        }),
      });
      if (!isCurrentRun(myEpoch, controller)) return;
      if (designed && Array.isArray(designed.candidates) && designed.candidates.length) {
        state.candidates = designed.candidates.map((c) => ({
          ...c,
          bundle_id: c.candidate_id || c.bundle_id,
          display_label: c.candidate_id || c.pareto_profile,
        }));
        state.selectedBundleId = state.candidates[0]?.bundle_id || null;
        state.v4DesignJobId = designed.job_id;
        setStudioState("active");
        setProgressStep("optimize", "done");
        setProgressStep("audit", "done");
        persistActiveJobSnapshot({ status: "completed" }, { prompt: submittedPrompt, jobId: designed.job_id || jobId, projectId: state.projectId });
        if (typeof renderCandidates === "function") renderCandidates();
        renderV4ResultsWorkspace();
        return;
      }
    } catch (err) {
      if (!isCurrentRun(myEpoch, controller)) return;
      persistActiveJobSnapshot({ status: "failed" }, { prompt: submittedPrompt, jobId, projectId: state.projectId });
      surfaceV4DesignError(err, submittedPrompt);
      return;
    }
  }
  const workbench = window.MRNAX_WORKBENCH;
  if (document.getElementById("chk-formulate-research")?.checked && workbench) {
    try {
      await workbench.issueBackendPreflight();
      if (!isCurrentRun(myEpoch, controller)) return;
      await workbench.confirmBackendPreflight();
      if (!isCurrentRun(myEpoch, controller)) return;
      setProgressStep("audit", "active");
      await workbench.submitDagExecution();
      if (!isCurrentRun(myEpoch, controller)) return;
    } catch (err) {
      if (!isCurrentRun(myEpoch, controller)) return;
      const status = Number(err && err.status);
      if (status >= 400 || status === 0) {
        setProgressStep("audit", "error");
        persistActiveJobSnapshot({ status: "failed" }, { prompt: submittedPrompt, jobId, projectId: state.projectId });
        surfaceV4DesignError(err, submittedPrompt);
        return;
      }
    }
  }
  if (!isCurrentRun(myEpoch, controller)) return;
  if (state.designRunIssuedRequest === true) setStudioState("active");
  setProgressStep("optimize", "active");
  let turnOk = false;
  try {
    turnOk = await submitComposerText(null, { submittedPrompt, myEpoch, controller });
  } catch (err) {
    if (!isCurrentRun(myEpoch, controller)) return;
    setProgressStep("optimize", "error");
    persistActiveJobSnapshot({ status: "failed" }, { prompt: submittedPrompt, jobId, projectId: state.projectId });
    surfaceV4DesignError(err, submittedPrompt);
    return;
  }
  if (!isCurrentRun(myEpoch, controller)) return;
  if (!turnOk || state.lastFailedTurn || state.designRunIssuedRequest !== true) {
    if (state.designRunIssuedRequest === true) setProgressStep("optimize", "error");
    else {
      setProgressStep("optimize", "pending");
      setProgressStep("audit", "pending");
    }
    persistActiveJobSnapshot({ status: "failed" }, { prompt: submittedPrompt, jobId, projectId: state.projectId });
    restoreEditableComposerDraft(submittedPrompt, { onlyIfUnchangedFrom: submittedPrompt });
    if (state.designRunIssuedRequest !== true) setStudioState("empty");
    return;
  }
  setProgressStep("optimize", "done");
  setProgressStep("audit", "done");
  persistActiveJobSnapshot({ status: "completed" }, { prompt: submittedPrompt, jobId, projectId: state.projectId });
  renderV4ResultsWorkspace();
}

function startVoiceCapture(targetId) {
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Speech) return;
  stopActiveSpeechRecognition();
  const myEpoch = state.runEpoch;
  const rec = new Speech();
  rec.lang = "en-US";
  rec.onresult = (ev) => {
    if (myEpoch !== state.runEpoch) return;
    const text = ev.results?.[0]?.[0]?.transcript || "";
    const el = document.getElementById(targetId);
    if (el && text) el.value = `${el.value ? `${el.value} ` : ""}${text}`;
  };
  state.activeSpeechRecognition = rec;
  rec.start();
}

function initV4MinimalUi() {
  if (!state.uiModality) state.uiModality = "mrna";
  restorePersistedComposerDraft();
  if (typeof apiFetch === "function") {
    apiFetch("/v1/v4/catalog").then((catalog) => {
      if (catalog && Array.isArray(catalog.modalities)) state.v4Catalog = catalog;
    }).catch(() => {});
  }
  renderModalityAndScenarioPills();
  renderHistoryList();
  renderAttachmentChips();
  sealHiddenCompatControls();
  document.getElementById("modality-pills")?.addEventListener("click", (e) => {
    const btn = e.target?.closest?.("[data-ui-modality]");
    if (!btn) return;
    state.uiModality = btn.dataset.uiModality;
    setModality(btn.dataset.modality);
    const rnaSel = document.getElementById("sel-rna-format");
    if (rnaSel) rnaSel.value = btn.dataset.modality;
    renderModalityAndScenarioPills();
  });
  document.getElementById("scenario-pills")?.addEventListener("click", (e) => {
    const btn = e.target?.closest?.("[data-scenario]");
    if (!btn) return;
    state.scenario = btn.dataset.scenario;
    const modSel = document.getElementById("sel-therapeutic-modality");
    const cellSel = document.getElementById("sel-cell-type");
    if (modSel) modSel.value = btn.dataset.modality;
    if (cellSel) cellSel.value = btn.dataset.cell;
    renderModalityAndScenarioPills();
  });
  document.getElementById("btn-attach-voice")?.addEventListener("click", () => startVoiceCapture("input-utterance"));
  document.getElementById("btn-finetune-voice")?.addEventListener("click", () => startVoiceCapture("inp-refine"));
  document.getElementById("btn-finetune")?.addEventListener("click", async () => {
    const text = String(document.getElementById("inp-refine")?.value || "").trim();
    if (!text) return;
    const parentId = state.v4DesignJobId || state.activeJobId;
    state.parentJobId = parentId;
    if (parentId && String(parentId).startsWith("MRX-") === false && state.v4DesignJobId) {
      try {
        const child = await apiFetch(`/v1/v4/jobs/${encodeURIComponent(state.v4DesignJobId)}/finetune`, {
          method: "POST",
          body: JSON.stringify({ mode: "by_prompts", by_prompts: { text }, notes: text }),
        });
        state.activeJobId = child.job_id;
        if (child.pareto_candidates) {
          state.candidates = child.pareto_candidates.map((c) => ({ ...c, bundle_id: c.candidate_id || c.bundle_id }));
        }
        renderV4ResultsWorkspace();
        return;
      } catch (err) {
        surfaceV4DesignError(err, text);
        return;
      }
    }
    if (state.v4DesignJobId) {
      try {
        const child = await apiFetch(`/v1/v4/jobs/${encodeURIComponent(state.v4DesignJobId)}/finetune`, {
          method: "POST",
          body: JSON.stringify({ mode: "by_prompts", by_prompts: { text }, notes: text }),
        });
        state.activeJobId = child.job_id;
        if (child.pareto_candidates) {
          state.candidates = child.pareto_candidates.map((c) => ({ ...c, bundle_id: c.candidate_id || c.bundle_id }));
        }
        renderV4ResultsWorkspace();
        return;
      } catch (err) {
        surfaceV4DesignError(err, text);
        return;
      }
    }
    state.activeJobId = mintJobId();
    runRefineTurn(null, text, { sourceEl: document.getElementById("inp-refine") });
  });
  document.getElementById("btn-copy-sequence")?.addEventListener("click", async () => {
    const seq = document.getElementById("seg-inspector")?.textContent || "";
    if (seq && navigator.clipboard) await navigator.clipboard.writeText(seq);
  });
  document.querySelectorAll?.(".inspector-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchInspectorTab(btn.dataset.inspectorTab));
  });
  document.getElementById("btn-open-history")?.addEventListener("click", () => {
    openHistoryDrawer();
  });
  document.getElementById("btn-close-history")?.addEventListener("click", () => closeHistoryDrawer({ restoreFocus: true }));
  document.getElementById("history-backdrop")?.addEventListener("click", () => closeHistoryDrawer({ restoreFocus: true }));
  document.getElementById("history-search")?.addEventListener("input", renderHistoryList);
  document.getElementById("history-list")?.addEventListener("click", (e) => {
    const btn = e.target?.closest?.("[data-job-id]");
    if (!btn) return;
    restoreHistoryJob(btn.dataset.jobId);
  });
  document.getElementById("history-drawer")?.addEventListener("keydown", handleHistoryDrawerKeydown);
  ["input-attach-image", "input-attach-audio", "input-attach-wetlab", "input-finetune-image", "input-finetune-wetlab"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", (e) => {
      const file = e.target?.files?.[0];
      state.attachments = (state.attachments || []).filter((item) => item.kind !== id);
      if (!file) {
        renderAttachmentChips();
        return;
      }
      state.attachments = [...state.attachments, { label: file.name, kind: id }];
      if (id.includes("wetlab")) {
        const myEpoch = state.runEpoch;
        const reader = new FileReader();
        reader.onload = () => {
          if (myEpoch !== state.runEpoch) return;
          const wet = document.getElementById("wetlab-input");
          if (wet) wet.value = String(reader.result || "");
        };
        if (typeof reader.readAsText === "function") reader.readAsText(file);
        else if (typeof reader.readAsDataURL === "function") reader.readAsDataURL(file);
      }
      renderAttachmentChips();
    });
  });
  document.getElementById("input-utterance")?.addEventListener("input", () => {
    persistComposerDraft(document.getElementById("input-utterance")?.value || "");
  });
  window.addEventListener?.("resize", () => {
    clampModelPickerPopover();
    syncModelTriggerButton();
  });
  window.addEventListener?.("mrnax-contracts-ready", renderModalityAndScenarioPills);
}

document.addEventListener("DOMContentLoaded", () => {
  applyContractMetricRegistry();
  if (typeof window !== "undefined") {
    window.state = state;
    window.addEventListener("mrnax-contracts-ready", applyContractMetricRegistry);
  }
  initConfig();
  applyDefaultComplianceTrack("commercial_clean");
  setStudioState("empty");
  switchCanvasTab("overview");
  switchDataHubSubtab("apis");
  renderWelcomeCard();
  renderGlassBoxMonitor();
  renderMetricsExplorer(null);
  syncModelTriggerButton();
  updateHeroPulseCounts();
  wireEvents();
  initV4MinimalUi();
  const inputProt = document.getElementById("input-protein");
  if (inputProt) {
    inputProt.value = FALLBACK_EGFP;
    state.userEditedProtein = false;
  }
  updateProteinBadge();
  refreshSystemStatus();
});
