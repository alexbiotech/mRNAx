/* Wave 1 Track C compiler workbench. contracts.generated.js is the only enum/schema source. */
(function (root) {
  const POLY_A_UI = {
    homopolymer: { value: "homopolymer_A100", wire: "homopolymer", label: "homopolymer_A100 · 连续 A100" },
    segmented: { value: "segmented_A30_L10_A70", wire: "segmented", label: "segmented_A30_L10_A70 · A30-L10-A70" },
  };

  const workbenchState = {
    contractsReady: false,
    preflight: null,
    preflightConfirmed: false,
    preflightRequest: null,
    stage0: null,
    audit: null,
    auditBinding: null,
    lastDesignSpec: null,
    lineage: [],
    dagExecutionId: null,
    dagLastEventId: 0,
    dagTerminal: false,
    dagNodes: {},
    dagBudget: null,
    exportUnlockVerified: false,
  };

  function contracts() {
    return root.MRNAX_CONTRACTS || null;
  }

  function requireContracts() {
    const doc = contracts();
    workbenchState.contractsReady = Boolean(doc && doc.schemas && doc.metric_registry);
    const host = el("compiler-workbench");
    if (host) host.dataset.contracts = workbenchState.contractsReady ? "ready" : "missing";
    return workbenchState.contractsReady;
  }

  function metricRegistry() {
    return root.METRIC_REGISTRY || (contracts() && contracts().metric_registry) || {};
  }

  function schemaEnum(schemaName, field) {
    const schema = contracts()?.schemas?.[schemaName];
    const prop = schema?.properties?.[field] || schema?.$defs?.[schemaName]?.properties?.[field];
    if (prop && Array.isArray(prop.enum)) return prop.enum.slice();
    const nested = schema?.$defs?.[field]?.properties ? null : null;
    void nested;
    return [];
  }

  function schemaDefEnum(schemaName, defName, field) {
    const values = contracts()?.schemas?.[schemaName]?.$defs?.[defName]?.properties?.[field]?.enum;
    return Array.isArray(values) ? values.slice() : [];
  }

  function arenaTracks() {
    const items = contracts()?.schemas?.AuditFailureMask?.properties?.failed_tracks?.items?.enum;
    return Array.isArray(items) ? items.slice() : [];
  }

  function polyAModes() {
    return schemaDefEnum("OrderExportV2", "SegmentedPolyASpec", "mode");
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function el(id) {
    return typeof document !== "undefined" ? document.getElementById(id) : null;
  }

  function metricMeta(metricId) {
    const meta = metricRegistry()[metricId];
    if (!meta) return null;
    return {
      metric_id: metricId,
      direction: meta.direction,
      higherBetter: Boolean(meta.higherBetter),
      unit: meta.unit || "",
    };
  }

  function metricDirectionLabel(metricId) {
    const meta = metricMeta(metricId);
    if (!meta) return "方向未知";
    if (meta.direction === "minimize" || meta.higherBetter === false) return "越低越好 ↓";
    if (meta.direction === "target_band") return "目标区间";
    return "越高越好 ↑";
  }

  function assertMetricDirectionConsistency() {
    const registry = metricRegistry();
    const problems = [];
    for (const [metricId, meta] of Object.entries(registry)) {
      if (meta.direction === "maximize" && meta.higherBetter !== true) {
        problems.push(`${metricId}: maximize must be higherBetter=true`);
      }
      if (meta.direction === "minimize" && meta.higherBetter !== false) {
        problems.push(`${metricId}: minimize must be higherBetter=false`);
      }
    }
    return problems;
  }

  function fillSelect(select, values, selected) {
    if (!select) return;
    const current = selected || select.value;
    select.innerHTML = values
      .map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`)
      .join("");
    if (values.includes(current)) select.value = current;
    else if (values.length) select.value = values[0];
  }

  function setWorkbenchEnabled(enabled) {
    const rootEl = el("v3-contract-controls");
    if (rootEl) rootEl.dataset.disabled = enabled ? "false" : "true";
    [
      "sel-therapeutic-modality",
      "sel-rna-format",
      "sel-v3-chemistry",
      "sel-cell-type",
      "sel-license-track",
      "sel-poly-a-mode",
      "sel-hard-pin-kind",
      "sel-order-vendor",
      "btn-issue-preflight",
      "btn-confirm-preflight",
      "btn-submit-dag",
    ].forEach((id) => {
      const node = el(id);
      if (node) node.disabled = !enabled;
    });
  }

  function populateContractControls() {
    if (!requireContracts()) {
      setWorkbenchEnabled(false);
      const badge = el("badge-contracts-sha");
      if (badge) badge.textContent = "contracts missing";
      return false;
    }
    setWorkbenchEnabled(true);
    fillSelect(el("sel-therapeutic-modality"), schemaEnum("DesignSpec", "therapeutic_modality"));
    fillSelect(el("sel-rna-format"), schemaEnum("DesignSpec", "rna_format"), root.state?.modality);
    fillSelect(el("sel-v3-chemistry"), schemaEnum("DesignSpec", "chemistry"), el("sel-chemistry")?.value);
    fillSelect(el("sel-cell-type"), schemaEnum("DesignSpec", "cell_type"));
    fillSelect(
      el("sel-license-track"),
      schemaEnum("DesignSpec", "license_track"),
      el("sel-profile")?.value
    );
    fillSelect(el("sel-hard-pin-kind"), schemaDefEnum("DesignSpec", "UserHardPin", "pin_kind"));
    fillSelect(el("sel-order-vendor"), schemaEnum("OrderExportV2", "vendor"));
    const polySel = el("sel-poly-a-mode");
    if (polySel) {
      const modes = polyAModes();
      polySel.innerHTML = modes
        .map((mode) => {
          const ui = POLY_A_UI[mode] || { value: mode, label: mode };
          return `<option value="${escapeHtml(ui.value)}">${escapeHtml(ui.label)}</option>`;
        })
        .join("");
      syncPolyAForLicenseTrack();
    }
    const badge = el("badge-contracts-sha");
    if (badge) {
      badge.textContent = root.MRNAX_CONTRACTS_SHA256
        ? `contracts ${String(root.MRNAX_CONTRACTS_SHA256).slice(0, 12)}`
        : "contracts ready";
    }
    const delivery = el("design-spec-delivery-note");
    if (delivery) {
      delivery.textContent =
        "DesignSpec 无独立 delivery/platform 字段；交付形态由 rna_format × chemistry × license_track 表达。";
    }
    return true;
  }

  function currentLicenseTrack() {
    return el("sel-license-track")?.value || el("sel-profile")?.value || "";
  }

  function syncPolyAForLicenseTrack() {
    const polySel = el("sel-poly-a-mode");
    const note = el("poly-a-track-note");
    if (!polySel) return;
    const commercial = currentLicenseTrack() === "commercial_clean";
    for (const option of Array.from(polySel.options || [])) {
      if (String(option.value).includes("segmented")) option.disabled = commercial;
    }
    if (commercial && String(polySel.value).includes("segmented")) {
      polySel.value = POLY_A_UI.homopolymer.value;
    }
    if (note) {
      note.textContent = commercial
        ? "commercial_clean 锁定 homopolymer_A100；分段 Poly(A) 属 BioNTech 51220548 隔离属。"
        : "research_max 可选 segmented_A30_L10_A70 或 homopolymer_A100。";
    }
  }

  function selectedHardPins() {
    const pins = [];
    const kinds = schemaDefEnum("DesignSpec", "UserHardPin", "pin_kind");
    if (el("chk-pin-veev-tc83")?.checked) {
      pins.push({
        pin_kind: kinds.includes("backbone") ? "backbone" : kinds[0],
        pin_value: "VEEV TC-83",
        reason: "User locked VEEV TC-83 backbone",
        locked: true,
      });
    }
    const extra = (el("input-hard-pin-value")?.value || "").trim();
    if (extra) {
      const kind = el("sel-hard-pin-kind")?.value;
      if (!kinds.includes(kind)) throw new Error(`Unsupported pin_kind ${kind}`);
      pins.push({
        pin_kind: kind,
        pin_value: extra.slice(0, 120),
        reason: (el("input-hard-pin-reason")?.value || "User hard pin").slice(0, 400),
        locked: true,
      });
    }
    return pins;
  }

  function assertEnum(schemaName, field, value) {
    const allowed = schemaEnum(schemaName, field);
    if (!allowed.includes(value)) {
      throw new Error(`${field}=${value} is not in contracts.generated.js ${schemaName}`);
    }
    return value;
  }

  function buildDesignSpecFromForm() {
    if (!requireContracts()) throw new Error("contracts.generated.js is required");
    const protein = (el("input-protein")?.value || "").replace(/\s+/g, "");
    const spec = {
      spec_id: `spec_${(root.state && root.state.projectId) || "local"}`.slice(0, 80),
      spec_version: 1,
      therapeutic_modality: assertEnum("DesignSpec", "therapeutic_modality", el("sel-therapeutic-modality")?.value),
      rna_format: assertEnum("DesignSpec", "rna_format", el("sel-rna-format")?.value),
      chemistry: assertEnum("DesignSpec", "chemistry", el("sel-v3-chemistry")?.value),
      cell_type: assertEnum("DesignSpec", "cell_type", el("sel-cell-type")?.value),
      license_track: assertEnum("DesignSpec", "license_track", currentLicenseTrack()),
      user_hard_pins: selectedHardPins(),
      protein_sequence: protein || null,
      notes: `poly_a_mode=${polyAWireMode()}`,
    };
    workbenchState.lastDesignSpec = spec;
    return spec;
  }

  function polyAWireMode() {
    const ui = el("sel-poly-a-mode")?.value || "";
    if (ui === POLY_A_UI.segmented.value || ui === "segmented") return "segmented";
    return "homopolymer";
  }

  function applyStage0FixesEnabled() {
    return Boolean(el("chk-apply-stage0-fixes")?.checked);
  }

  async function sha256Hex(text) {
    const encoder = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;
    if (root.crypto?.subtle && encoder) {
      const digest = await root.crypto.subtle.digest("SHA-256", encoder.encode(text));
      return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
    }
    if (typeof require === "function") {
      return require("node:crypto").createHash("sha256").update(text).digest("hex");
    }
    throw new Error("SHA-256 unavailable");
  }

  function canonicalJson(value) {
    if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
    if (value && typeof value === "object") {
      return `{${Object.keys(value)
        .sort()
        .map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`)
        .join(",")}}`;
    }
    return JSON.stringify(value);
  }

  function normalizeRna(sequence) {
    return String(sequence || "").toUpperCase().replace(/T/g, "U").replace(/\s+/g, "");
  }

  async function moleculeSequenceSha256(sequence) {
    return sha256Hex(normalizeRna(sequence));
  }

  async function auditedBundleSha256(candidateId, molecules, licenseTrack, bundleKind) {
    const pairs = molecules
      .map((mol) => ({
        molecule_id: String(mol.molecule_id),
        canonical_sequence: normalizeRna(mol.sequence_rna || mol.sequence || mol.full_sequence || ""),
      }))
      .sort((a, b) => (a.molecule_id < b.molecule_id ? -1 : 1));
    return sha256Hex(
      canonicalJson({
        bundle_kind: bundleKind || "single_molecule",
        candidate_id: candidateId,
        license_track: licenseTrack,
        molecules: pairs,
      })
    );
  }

  async function computeVerdictId(candidateId, bundleDigest, licenseTrack) {
    const digest = await sha256Hex(
      canonicalJson({
        audited_bundle_sha256: bundleDigest,
        candidate_id: candidateId,
        license_track: licenseTrack,
      })
    );
    return `aud_${digest.slice(0, 76)}`;
  }

  function accessToken() {
    return root.state?.accessToken || "";
  }

  async function controlPlaneJson(path, body) {
    if (typeof root.apiFetch === "function") {
      return root.apiFetch(path, { method: "POST", body: JSON.stringify(body) });
    }
    const base = root.state?.apiBase || "";
    const headers = { "Content-Type": "application/json" };
    if (accessToken()) headers["X-MRNAX-Access-Token"] = accessToken();
    const resp = await (root.fetch || fetch)(`${base}${path}`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.detail || `HTTP ${resp.status}`);
    return data;
  }

  async function controlPlaneGet(path) {
    if (typeof root.apiFetch === "function") {
      return root.apiFetch(path, { method: "GET" });
    }
    const base = root.state?.apiBase || "";
    const headers = {};
    if (accessToken()) headers["X-MRNAX-Access-Token"] = accessToken();
    const resp = await (root.fetch || fetch)(`${base}${path}`, { method: "GET", headers });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.detail || `HTTP ${resp.status}`);
    return data;
  }

  function currentDesignInputs() {
    return {
      design_spec: buildDesignSpecFromForm(),
      poly_a_mode: polyAWireMode(),
      apply_stage0_fixes: applyStage0FixesEnabled(),
    };
  }

  function frozenRequestInputs(snapshot) {
    if (!snapshot) return null;
    return {
      design_spec: snapshot.design_spec,
      poly_a_mode: snapshot.poly_a_mode,
      apply_stage0_fixes: snapshot.apply_stage0_fixes,
    };
  }

  function designInputsChanged(snapshot) {
    return canonicalJson(currentDesignInputs()) !== canonicalJson(frozenRequestInputs(snapshot));
  }

  function preflightPayload() {
    const spec = buildDesignSpecFromForm();
    return {
      task_type: `compile_${spec.rna_format}`,
      design_spec: spec,
      request: {
        design_spec: spec,
        poly_a_mode: polyAWireMode(),
        apply_stage0_fixes: applyStage0FixesEnabled(),
        stage0_gate: workbenchState.stage0?.gate_decision || "PASS_WITH_USER_ACK",
      },
    };
  }

  function invalidatePreflightAndAudit() {
    workbenchState.preflight = null;
    workbenchState.preflightConfirmed = false;
    workbenchState.preflightRequest = null;
    workbenchState.audit = null;
    workbenchState.auditBinding = null;
    workbenchState.exportUnlockVerified = false;
    renderPreflightReceipt(null);
    renderAuditShield(null);
  }

  async function issueBackendPreflight() {
    if (!requireContracts()) throw new Error("contracts.generated.js is required");
    if (!accessToken() && typeof root.apiFetch !== "function") {
      throw new Error("Authenticated /v1/preflight requires X-MRNAX-Access-Token");
    }
    const payload = preflightPayload();
    const receipt = await controlPlaneJson("/v1/preflight", payload);
    workbenchState.preflight = receipt;
    workbenchState.preflightRequest = payload.request;
    workbenchState.preflightConfirmed = false;
    renderPreflightReceipt(receipt);
    renderDesignSpecPreview(payload.design_spec);
    return receipt;
  }

  async function confirmBackendPreflight() {
    const receipt = workbenchState.preflight;
    if (!receipt) throw new Error("Issue a backend PreflightReceipt first");
    if (designInputsChanged(workbenchState.preflightRequest)) {
      invalidatePreflightAndAudit();
      throw new Error("Design inputs changed after preflight issue; re-issue the receipt");
    }
    const confirmed = await controlPlaneJson(`/v1/preflight/${encodeURIComponent(receipt.preflight_id)}/confirm`, {
      request: workbenchState.preflightRequest,
    });
    workbenchState.preflight = confirmed;
    workbenchState.preflightConfirmed = confirmed.phase === "confirmed";
    renderPreflightReceipt(confirmed);
    renderStage0Panel(workbenchState.stage0 || previewStage0FromProtein(el("input-protein")?.value));
    return confirmed;
  }

  function previewStage0FromProtein(sequence) {
    const protein = String(sequence || "").replace(/\s+/g, "").toUpperCase();
    if (!protein) return null;
    const findings = [];
    if (!/^[ACDEFGHIKLMNPQRSTVWY]+$/.test(protein)) {
      findings.push({
        finding_id: "ILLEGAL_RESIDUE",
        gate_color: "red",
        priority: "P0",
        message: "Protein contains non-standard residues.",
        recommendation: "Provide a standard amino-acid sequence before compilation.",
      });
    }
    if (!protein.startsWith("M")) {
      findings.push({
        finding_id: "MISSING_START_MET",
        gate_color: "red",
        priority: "P0",
        message: "Protein does not start with initiator methionine.",
        recommendation: "Restore the N-terminal methionine before Stage 1 compilation.",
      });
    }
    const color = findings.some((item) => item.gate_color === "red")
      ? "red"
      : !workbenchState.preflightConfirmed
      ? "yellow"
      : "green";
    return {
      envelope_id: "s0_local_preview",
      protein_sequence_sha256: "",
      gate_color: color,
      gate_decision: { red: "HARD_BLOCK", yellow: "PASS_WITH_USER_ACK", green: "PASS" }[color],
      findings:
        findings.length > 0
          ? findings
          : [
              {
                finding_id: "LOCAL_PREFLIGHT_CLEAR",
                gate_color: color,
                priority: "P2",
                message:
                  color === "green"
                    ? "Local Stage 0 preview is clear and PreflightReceipt is confirmed."
                    : "Confirm the backend PreflightReceipt to acknowledge Stage 0.",
                recommendation: "Independent Stage 0 envelope from the compiler replaces this preview when present.",
              },
            ],
      fix_proposals: protein.startsWith("M")
        ? []
        : [
            {
              proposal_id: "fix_restore_start_met",
              kind: "opt_in",
              summary: "Restore initiator methionine",
              proposed_sequence: `M${protein}`,
              requires_user_ack: true,
            },
          ],
      signal_peptide_candidates: [],
      context_complete: true,
      sp_policy: "auto_pool",
    };
  }

  function normalizeStage0(raw) {
    if (!raw || typeof raw !== "object") return null;
    if (raw.gate_color && raw.gate_decision) return raw;
    const color = raw.gate_color || raw.gate_status || "yellow";
    const decision =
      raw.gate_decision ||
      { red: "HARD_BLOCK", yellow: "PASS_WITH_USER_ACK", green: "PASS" }[color] ||
      "PASS_WITH_USER_ACK";
    return {
      envelope_id: raw.envelope_id || "s0_live",
      protein_sequence_sha256: raw.protein_sequence_sha256 || raw.sequence_sha256 || "",
      gate_color: color,
      gate_decision: decision,
      findings: (raw.findings || []).map((finding, idx) => ({
        finding_id: finding.finding_id || finding.rule_id || `finding_${idx + 1}`,
        gate_color: finding.gate_color || (finding.severity === "red" || finding.severity === "block" ? "red" : "yellow"),
        priority: finding.priority || (finding.severity === "red" ? "P0" : "P1"),
        message: finding.message || "",
        recommendation: finding.recommendation || "",
      })),
      fix_proposals: (raw.fix_proposals || raw.proposed_candidates || []).map((item, idx) => ({
        proposal_id: item.proposal_id || item.candidate_id || `fix_${idx + 1}`,
        kind: item.kind || "opt_in",
        summary: item.summary || item.label || item.recommendation || "Stage 0 fix preview",
        proposed_sequence: item.proposed_sequence || item.sequence || raw.ready_to_apply_sequence || null,
        requires_user_ack: item.requires_user_ack !== false,
      })),
      signal_peptide_candidates: raw.signal_peptide_candidates || [],
      context_complete: raw.context_complete !== false,
      sp_policy: raw.sp_policy || "auto_pool",
    };
  }

  function renderStage0Panel(envelope) {
    const host = el("stage0-findings");
    const light = el("stage0-gate-light");
    if (!host) return;
    const data = normalizeStage0(envelope);
    workbenchState.stage0 = data;
    if (!data) {
      if (light) {
        light.dataset.color = "pending";
        light.textContent = "PENDING";
      }
      host.innerHTML = `<div class="empty-hint mono">提交参数确认后显示 Stage 0 红 / 黄 / 绿门禁。</div>`;
      return;
    }
    if (light) {
      light.dataset.color = data.gate_color;
      light.textContent = `${String(data.gate_color).toUpperCase()} · ${data.gate_decision}`;
    }
    const findings = (data.findings || [])
      .map(
        (finding) => `<article class="gate-finding" data-color="${escapeHtml(finding.gate_color)}">
          <header><strong>${escapeHtml(finding.finding_id)}</strong> <span class="mono">${escapeHtml(finding.priority)}</span></header>
          <p>${escapeHtml(finding.message)}</p>
          <p class="meta-muted">${escapeHtml(finding.recommendation || "")}</p>
        </article>`
      )
      .join("");
    const fixes = (data.fix_proposals || [])
      .map(
        (fix) => `<article class="fix-preview">
          <strong>${escapeHtml(fix.proposal_id)}</strong>
          <p>${escapeHtml(fix.summary)}</p>
          <pre class="mono">${escapeHtml((fix.proposed_sequence || "无序列预览").slice(0, 240))}</pre>
          <button type="button" class="btn-ghost mono" data-apply-stage0-fix="${escapeHtml(fix.proposal_id)}">应用该修复预览</button>
        </article>`
      )
      .join("");
    host.innerHTML = `${findings || `<div class="empty-hint mono">无 Stage 0 finding</div>`}
      <div class="fix-preview-list">${fixes || `<div class="empty-hint mono">无一键修复提案</div>`}</div>`;
    if (typeof host.querySelectorAll === "function") {
      host.querySelectorAll("[data-apply-stage0-fix]").forEach((btn) => {
        btn.addEventListener("click", () => applyStage0Fix(btn.dataset.applyStage0Fix));
      });
    }
  }

  function applyStage0Fix(proposalId) {
    const proposal = (workbenchState.stage0?.fix_proposals || []).find((item) => item.proposal_id === proposalId);
    if (!proposal?.proposed_sequence) return;
    const input = el("input-protein");
    if (input) input.value = proposal.proposed_sequence;
    const box = el("chk-apply-stage0-fixes");
    if (box) box.checked = true;
    invalidatePreflightAndAudit();
    renderStage0Panel(previewStage0FromProtein(proposal.proposed_sequence));
  }

  function renderPreflightReceipt(receipt) {
    const host = el("preflight-receipt-card");
    if (!host) return;
    if (!receipt) {
      host.innerHTML = `<div class="empty-hint mono">尚未向 /v1/preflight 签发 PreflightReceipt。</div>`;
      return;
    }
    host.innerHTML = `<dl class="receipt-grid mono">
      <div><dt>preflight_id</dt><dd>${escapeHtml(receipt.preflight_id)}</dd></div>
      <div><dt>phase</dt><dd>${escapeHtml(receipt.phase)}</dd></div>
      <div><dt>task_type</dt><dd>${escapeHtml(receipt.task_type)}</dd></div>
      <div><dt>request_digest</dt><dd>${escapeHtml(receipt.request_digest)}</dd></div>
      <div><dt>expires_at_ms</dt><dd>${escapeHtml(receipt.expires_at_ms)}</dd></div>
      <div><dt>design_spec_id</dt><dd>${escapeHtml(receipt.design_spec_id || "—")}</dd></div>
    </dl>`;
    const confirmBtn = el("btn-confirm-preflight");
    if (confirmBtn) confirmBtn.disabled = receipt.phase === "confirmed";
  }

  function renderDesignSpecPreview(spec) {
    const host = el("design-spec-preview");
    if (!host || !spec) return;
    host.textContent = canonicalJson(spec);
  }

  function canonicalDagNodes() {
    return contracts()?.canonical_dag?.nodes || [];
  }

  function renderDagPanel() {
    const host = el("dag-node-list");
    const budgetHost = el("dag-budget-telemetry");
    if (!host) return;
    const nodes = canonicalDagNodes();
    host.innerHTML = nodes
      .map((node) => {
        const state = workbenchState.dagNodes[node.node_id] || { status: "pending" };
        return `<article class="dag-node" data-node="${escapeHtml(node.node_id)}" data-status="${escapeHtml(state.status)}">
          <strong>${escapeHtml(node.node_id)}</strong>
          <span>${escapeHtml(node.name)}</span>
          <span class="mono">${escapeHtml(state.status)}</span>
        </article>`;
      })
      .join("");
    if (budgetHost) {
      const budget = workbenchState.dagBudget || contracts()?.canonical_dag?.budget || {};
      budgetHost.textContent = canonicalJson({
        execution_id: workbenchState.dagExecutionId,
        last_event_id: workbenchState.dagLastEventId,
        budget,
      });
    }
  }

  function applyDagEvent(event) {
    if (!event) return;
    if (event.seq != null) workbenchState.dagLastEventId = Number(event.seq) || workbenchState.dagLastEventId;
    if (["completed", "failed", "partial", "terminal", "result", "error"].includes(String(event.type || ""))) {
      workbenchState.dagTerminal = true;
    }
    if (String(event.type || "") === "buffer_limit") {
      workbenchState.dagTerminal = false;
    }
    const nodeId = event.node_id || event.payload?.node_id;
    if (nodeId) {
      workbenchState.dagNodes[nodeId] = {
        status: event.ok === false || event.payload?.ok === false ? "failed" : "ok",
        payload: event.payload || event,
      };
    }
    if (event.budget) workbenchState.dagBudget = event.budget;
    const verdict = event.audit_verdict || event.payload?.audit_verdict || event.payload?.audit;
    if (verdict) bindAuditVerdict(verdict, event.audit_receipt || event.payload?.audit_receipt || null);
    renderDagPanel();
  }

  async function streamDagEvents(executionId, lastEventId) {
    const base = typeof root.normalizeOrigin === "function" ? root.normalizeOrigin(root.state?.apiBase) : root.state?.apiBase;
    const headers = { Accept: "text/event-stream" };
    if (accessToken()) headers["X-MRNAX-Access-Token"] = accessToken();
    if (lastEventId) headers["Last-Event-ID"] = String(lastEventId);
    const resp = await (root.fetch || fetch)(`${base}/v1/dag/executions/${encodeURIComponent(executionId)}/events`, {
      method: "GET",
      headers,
    });
    if (!resp.ok) throw new Error(`DAG SSE HTTP ${resp.status}`);
    const reader = resp.body?.getReader ? resp.body.getReader() : null;
    const decoder = typeof TextDecoder !== "undefined" ? new TextDecoder() : null;
    let buffer = "";
    const consume = (chunk) => {
      buffer += chunk;
      const frames = buffer.split("\n\n");
      buffer = frames.pop() || "";
      for (const frame of frames) {
        const idLine = frame.split("\n").find((line) => line.startsWith("id:"));
        const dataLine = frame.split("\n").find((line) => line.startsWith("data:"));
        if (idLine) workbenchState.dagLastEventId = Number(idLine.slice(3).trim()) || workbenchState.dagLastEventId;
        if (dataLine) {
          try {
            applyDagEvent(JSON.parse(dataLine.slice(5).trim()));
          } catch {
            /* ignore malformed frames */
          }
        }
      }
    };
    if (reader && decoder) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        consume(decoder.decode(value, { stream: true }));
      }
    } else {
      consume(await resp.text());
    }
    if (buffer.trim()) consume("\n\n");
    return workbenchState.dagTerminal === true;
  }

  async function resumeDagEventsUntilTerminal(executionId) {
    let attempts = 0;
    while (attempts < 4 && !workbenchState.dagTerminal) {
      attempts += 1;
      try {
        const terminal = await streamDagEvents(executionId, workbenchState.dagLastEventId || 0);
        if (terminal) return;
      } catch (err) {
        if (attempts >= 4) throw err;
      }
    }
  }

  async function submitDagExecution() {
    if (!workbenchState.preflightConfirmed || !workbenchState.preflight) {
      throw new Error("Confirmed PreflightReceipt is required before DAG execution");
    }
    if (workbenchState.stage0?.gate_color === "red" && !applyStage0FixesEnabled()) {
      throw new Error("Stage 0 HARD_BLOCK prevents DAG compilation");
    }
    if (designInputsChanged(workbenchState.preflightRequest)) {
      invalidatePreflightAndAudit();
      throw new Error("Design inputs changed after preflight confirmation");
    }
    invalidateAuditOnly();
    const spec = workbenchState.lastDesignSpec || buildDesignSpecFromForm();
    const submitted = await controlPlaneJson("/v1/dag/executions", {
      submission_id: `sub_${Date.now()}`,
      intent_id: spec.spec_id,
      request: workbenchState.preflightRequest,
      preflight_id: workbenchState.preflight.preflight_id,
      license_track: spec.license_track,
    });
    workbenchState.dagExecutionId = submitted.execution_id;
    workbenchState.dagLastEventId = 0;
    workbenchState.dagTerminal = false;
    workbenchState.dagNodes = {};
    renderDagPanel();
    await resumeDagEventsUntilTerminal(submitted.execution_id);
    try {
      const result = await controlPlaneGet(`/v1/dag/executions/${encodeURIComponent(submitted.execution_id)}`);
      if (result?.candidates && root.state) {
        root.state.candidates = result.candidates;
        if (result.candidates[0]?.bundle_id) root.state.selectedBundleId = result.candidates[0].bundle_id;
      }
      const verdict = result?.audit_verdict || null;
      const receipt = result?.audit_receipt || null;
      if (verdict) await bindAuditVerdict(verdict, receipt);
      renderCompilerWorkbench(result);
    } catch {
      /* SSE already delivered compact audit fields when present */
    }
    return submitted;
  }

  function candidateMetric(candidate, metricId) {
    const detail = (candidate.metric_details || []).find((item) => item.metric_id === metricId);
    if (detail && detail.value != null && Number.isFinite(Number(detail.value))) return Number(detail.value);
    const raw = candidate.metrics?.[metricId];
    if (raw == null) return null;
    return Number.isFinite(Number(raw)) ? Number(raw) : null;
  }

  function classifyTrack(candidate) {
    const allowed = arenaTracks();
    const explicit = candidate?.track || candidate?.arena_track || candidate?.generation_track;
    if (explicit && allowed.includes(explicit)) return explicit;
    return "unknown";
  }

  function slidingGcCurve(sequence, windowSize = 30) {
    const seq = String(sequence || "").toUpperCase().replace(/T/g, "U");
    if (seq.length < 2) return [];
    const win = Math.max(8, Math.min(windowSize, seq.length));
    const points = [];
    for (let i = 0; i <= seq.length - win; i += Math.max(1, Math.floor(win / 3))) {
      const slice = seq.slice(i, i + win);
      const gc = (slice.split("").filter((ch) => ch === "G" || ch === "C").length / slice.length) * 100;
      points.push({ x: i, gc });
    }
    return points;
  }

  function renderGcCurve(sequence) {
    const host = el("arena-gc-curve");
    if (!host) return;
    const points = slidingGcCurve(sequence);
    if (!points.length) {
      host.innerHTML = `<div class="empty-hint mono">选择候选后绘制滑窗 GC / 折叠曲线</div>`;
      return;
    }
    const w = 640;
    const h = 240;
    const padL = 48;
    const padR = 16;
    const padT = 28;
    const padB = 36;
    const maxX = Math.max(...points.map((p) => p.x), 1);
    const path = points
      .map((p, idx) => {
        const x = padL + (p.x / maxX) * (w - padL - padR);
        const y = h - padB - (p.gc / 100) * (h - padT - padB);
        return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    host.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="sliding GC curve">
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="currentColor" stroke-opacity="0.35"></line>
      <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="currentColor" stroke-opacity="0.35"></line>
      <text x="${padL}" y="16" font-size="14">GC% · 滑窗组成</text>
      <text x="8" y="${padT + 4}" font-size="12">100</text>
      <text x="16" y="${h - padB}" font-size="12">0</text>
      <text x="${padL}" y="${h - 10}" font-size="12">5′</text>
      <text x="${w - 36}" y="${h - 10}" font-size="12">3′</text>
      <path d="${path}" fill="none" stroke="currentColor" stroke-width="2"></path>
    </svg>`;
  }

  function renderConstructBundle(candidate) {
    const host = el("arena-construct-bundle");
    if (!host) return;
    const molecules = candidate?.molecules || [];
    const kinds = schemaEnum("OrderExportV2", "bundle_kind");
    const kind =
      candidate?.bundle_kind && kinds.includes(candidate.bundle_kind)
        ? candidate.bundle_kind
        : molecules.length === 2
        ? kinds.includes("taRNA_pair") && String(candidate?.rna_format || candidate?.modality) === "tarna"
          ? "taRNA_pair"
          : "dual_mRNA"
        : "single_molecule";
    if (!molecules.length) {
      host.innerHTML = `<div class="empty-hint mono">尚无 ConstructBundle</div>`;
      return;
    }
    host.innerHTML =
      `<div class="bundle-kind mono">${escapeHtml(kind)}</div>` +
      molecules
        .map((mol, idx) => {
          const ratio = candidate.target_stoichiometry?.[mol.molecule_id] ?? mol.molar_ratio ?? 1;
          return `<article class="bundle-mol">
            <strong>${escapeHtml(mol.molecule_id || `mol_${idx + 1}`)}</strong>
            <span class="mono">${escapeHtml(mol.modality || candidate.modality || "")} · ${escapeHtml(String(mol.length_nt || (mol.full_sequence || "").length))} nt · ratio ${escapeHtml(ratio)}</span>
          </article>`;
        })
        .join("");
  }

  function renderArenaPanel(candidates) {
    const host = el("arena-track-grid");
    if (!host) return;
    const list = Array.isArray(candidates) ? candidates : [];
    const tracks = [...arenaTracks(), "unknown"];
    const grouped = Object.fromEntries(tracks.map((id) => [id, []]));
    list.forEach((cand) => grouped[classifyTrack(cand)].push(cand));
    const metricIds = Array.from(
      new Set(
        list.flatMap((cand) => [
          ...((cand.metric_details || []).map((item) => item.metric_id).filter(Boolean)),
          ...Object.keys(cand.metrics || {}),
        ])
      )
    ).slice(0, 6);
    const headers = tracks
      .map((trackId) => {
        const cand = grouped[trackId][0];
        return `<div class="arena-card" data-track="${escapeHtml(trackId)}"><strong>${escapeHtml(trackId)}</strong><div class="mono metric-name">${escapeHtml(cand?.bundle_id || "无该轨候选")}</div></div>`;
      })
      .join("");
    const rows = (metricIds.length ? metricIds : Object.keys(metricRegistry()).slice(0, 2))
      .map((metricId) => {
        const cells = tracks
          .map((trackId) => {
            const cand = grouped[trackId][0];
            const value = cand ? candidateMetric(cand, metricId) : null;
            return `<span class="mono arena-track-value"><span class="track-tag">${escapeHtml(trackId)}</span> ${
              value == null ? "N/A" : Number(value).toFixed(3)
            }</span>`;
          })
          .join("");
        return `<div class="arena-compare-row"><span class="metric-name">${escapeHtml(metricId)}</span>${cells}<span class="dir-pill">${escapeHtml(metricDirectionLabel(metricId))}</span></div>`;
      })
      .join("");
    host.innerHTML = `<div class="arena-compare-head"><span></span>${headers}<span></span></div>${rows}`;
    const selected = list.find((cand) => cand.bundle_id === root.state?.selectedBundleId) || list[0] || null;
    renderGcCurve(selected?.full_sequence || selected?.molecules?.[0]?.full_sequence || "");
    renderConstructBundle(selected);
    renderUnifiedPareto(list);
  }

  function renderUnifiedPareto(candidates) {
    const host = el("arena-pareto-svg");
    if (!host) return;
    const xId = "kozak_unpaired_prob";
    const yId = "cds_mean_window_mfe";
    const xMeta = metricMeta(xId);
    const yMeta = metricMeta(yId);
    const points = candidates
      .map((cand) => ({ cand, x: candidateMetric(cand, xId), y: candidateMetric(cand, yId) }))
      .filter((pt) => pt.x != null && pt.y != null);
    if (!points.length) {
      host.innerHTML = `<div class="empty-hint mono">统一方向 Pareto 需要候选指标</div>`;
      return;
    }
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const w = 640;
    const h = 300;
    const padL = 64;
    const padR = 24;
    const padT = 36;
    const padB = 52;
    const xSpan = maxX === minX ? 1 : maxX - minX;
    const ySpan = maxY === minY ? 1 : maxY - minY;
    const dots = points
      .map((pt) => {
        const nx = (pt.x - minX) / xSpan;
        const ny = (pt.y - minY) / ySpan;
        const px = padL + 10 + (xMeta?.higherBetter === false ? 1 - nx : nx) * (w - padL - padR - 20);
        const py = h - padB - 10 - (yMeta?.higherBetter === false ? 1 - ny : ny) * (h - padT - padB - 20);
        return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5"></circle>`;
      })
      .join("");
    host.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="unified direction Pareto">
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="currentColor" stroke-opacity="0.35"></line>
      <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="currentColor" stroke-opacity="0.35"></line>
      <text x="${padL}" y="18" font-size="14">${escapeHtml(xId)} · ${escapeHtml(metricDirectionLabel(xId))}</text>
      <text x="${padL}" y="${h - 28}" font-size="12">${minX.toFixed(3)}</text>
      <text x="${w - 72}" y="${h - 28}" font-size="12">${maxX.toFixed(3)}</text>
      <text x="8" y="${h - 10}" font-size="14">${escapeHtml(yId)} · ${escapeHtml(metricDirectionLabel(yId))}</text>
      ${dots}
    </svg>`;
  }

  function snapshotLineage(candidates, version) {
    const selected =
      (candidates || []).find((cand) => cand.bundle_id === root.state?.selectedBundleId) || (candidates || [])[0];
    if (!selected) return;
    const entry = {
      version: version || root.state?.activeVersion || workbenchState.lineage.length + 1,
      bundle_id: selected.bundle_id,
      parent_bundle_id: selected.parent_bundle_id || workbenchState.lineage.at(-1)?.bundle_id || null,
      sequence: selected.full_sequence || selected.molecules?.[0]?.full_sequence || "",
      metrics: selected.metrics || {},
    };
    const last = workbenchState.lineage.at(-1);
    if (last && last.version === entry.version) workbenchState.lineage[workbenchState.lineage.length - 1] = entry;
    else workbenchState.lineage.push(entry);
    renderLineagePanel();
  }

  function diffSequences(parentSeq, childSeq) {
    const a = String(parentSeq || "");
    const b = String(childSeq || "");
    const n = Math.max(a.length, b.length);
    const marks = [];
    for (let i = 0; i < n; i += 1) {
      if (a[i] !== b[i]) marks.push({ index: i, from: a[i] || "∅", to: b[i] || "∅" });
    }
    return marks;
  }

  function renderLineagePanel() {
    const host = el("lineage-diff-panel");
    if (!host) return;
    if (workbenchState.lineage.length < 2) {
      host.innerHTML = `<div class="empty-hint mono">完成至少两轮编译后显示父子谱系 Diff。</div>`;
      return;
    }
    const child = workbenchState.lineage.at(-1);
    const parent = workbenchState.lineage.at(-2);
    const marks = diffSequences(parent.sequence, child.sequence);
    const metricIds = Array.from(new Set([...Object.keys(parent.metrics || {}), ...Object.keys(child.metrics || {})]));
    const metricRows = metricIds
      .slice(0, 8)
      .map((metricId) => {
        const before = parent.metrics?.[metricId];
        const after = child.metrics?.[metricId];
        return `<article class="lineage-metric-row">
          <strong>${escapeHtml(metricId)}</strong>
          <span class="mono">${escapeHtml(before ?? "—")} → ${escapeHtml(after ?? "—")}</span>
          <span class="dir-pill">${escapeHtml(metricDirectionLabel(metricId))}</span>
        </article>`;
      })
      .join("");
    host.innerHTML = `<div class="lineage-head mono">v${escapeHtml(parent.version)} → v${escapeHtml(child.version)}</div>
      <p class="mono lineage-ids">${escapeHtml(parent.bundle_id)} → ${escapeHtml(child.bundle_id)}</p>
      <p>序列差异 ${marks.length} 处${
        marks.length ? ` · 首位 ${escapeHtml(marks[0].index)}:${escapeHtml(marks[0].from)}→${escapeHtml(marks[0].to)}` : ""
      }</p>
      <div class="lineage-metric-list">${metricRows}</div>`;
  }

  function extractAuditVerdict(payload) {
    if (!payload) return null;
    return payload.audit_verdict || payload.audit || payload.zero_trust_audit || null;
  }

  function selectedCandidate() {
    const candidates = root.state?.candidates || [];
    return candidates.find((cand) => cand.bundle_id === root.state?.selectedBundleId) || null;
  }

  function candidateMolecules(candidate) {
    if (!candidate) return [];
    if (candidate.molecules && candidate.molecules.length) {
      return candidate.molecules.map((mol, idx) => ({
        molecule_id: mol.molecule_id || `mol_${idx + 1}`,
        sequence_rna: mol.full_sequence || mol.sequence || "",
        molar_ratio: candidate.target_stoichiometry?.[mol.molecule_id] || mol.molar_ratio || 1,
      }));
    }
    return [
      {
        molecule_id: candidate.molecule_id || "mol_primary",
        sequence_rna: candidate.full_sequence || "",
        molar_ratio: 1,
      },
    ];
  }

  function auditAllowsExport(verdict) {
    return Boolean(
      verdict &&
        verdict.verdict_id &&
        verdict.candidate_id &&
        verdict.outcome === "PASS" &&
        verdict.order_export_unlocked === true &&
        verdict.independent_code_path !== false &&
        !(verdict.failure_mask && (verdict.failure_mask.failed_checks || []).length)
    );
  }

  function invalidateAuditOnly() {
    workbenchState.audit = null;
    workbenchState.auditBinding = null;
    workbenchState.exportUnlockVerified = false;
    renderAuditShield(null);
  }

  function receiptIsComplete(receipt) {
    return Boolean(
      receipt &&
        receipt.candidate_id &&
        receipt.license_track &&
        receipt.audited_bundle_sha256 &&
        String(receipt.audited_bundle_sha256).length === 64 &&
        receipt.passed === true &&
        receipt.order_export_unlocked === true &&
        receipt.bundle_kind
    );
  }

  async function bindAuditVerdict(verdict, receipt) {
    workbenchState.audit = verdict || null;
    workbenchState.auditBinding = receipt || null;
    workbenchState.exportUnlockVerified = false;
    renderAuditShield(verdict);
    await refreshExportUnlock();
  }

  async function assertExportBinding(vendor) {
    const verdict = workbenchState.audit;
    const receipt = workbenchState.auditBinding;
    if (!auditAllowsExport(verdict)) {
      throw new Error("Synthesis order export is fail-closed until AuditVerdict PASS");
    }
    if (!receiptIsComplete(receipt)) {
      throw new Error("Synthesis order export is fail-closed: audit_receipt is required");
    }
    const selected = selectedCandidate();
    if (!selected) throw new Error("No candidate selected");
    const candidateId = selected.bundle_id || selected.candidate_id;
    if (verdict.candidate_id !== candidateId || receipt.candidate_id !== candidateId) {
      throw new Error("AuditVerdict candidate_id does not match the selected candidate");
    }
    const license = currentLicenseTrack();
    if (receipt.license_track !== license) {
      throw new Error("license_track changed after audit");
    }
    const molecules = candidateMolecules(selected);
    if (!molecules.length || molecules.some((mol) => !normalizeRna(mol.sequence_rna))) {
      throw new Error("Audited candidate is missing sequence data");
    }
    const kinds = schemaEnum("OrderExportV2", "bundle_kind");
    const bundleKind =
      selected.bundle_kind && kinds.includes(selected.bundle_kind)
        ? selected.bundle_kind
        : molecules.length === 2
          ? "taRNA_pair"
          : "single_molecule";
    if (receipt.bundle_kind && receipt.bundle_kind !== bundleKind) {
      throw new Error("bundle_kind does not match the audited receipt");
    }
    const digest = await auditedBundleSha256(candidateId, molecules, license, receipt.bundle_kind || bundleKind);
    if (receipt.audited_bundle_sha256 !== digest) {
      throw new Error("Sequence digest does not match the audited receipt");
    }
    const expectedVerdict = await computeVerdictId(candidateId, digest, license);
    if (verdict.verdict_id !== expectedVerdict) {
      throw new Error("verdict_id is not bound to candidate, sequence digest, and license_track");
    }
    if (receipt.verdict && receipt.verdict.verdict_id && receipt.verdict.verdict_id !== verdict.verdict_id) {
      throw new Error("audit_receipt verdict_id does not match AuditVerdict");
    }
    if (license === "commercial_clean" && polyAWireMode() === "segmented") {
      throw new Error("segmented Poly(A) is blocked on commercial_clean");
    }
    void vendor;
    return { verdict, selected, candidateId, license, molecules, digest };
  }

  async function refreshExportUnlock() {
    workbenchState.exportUnlockVerified = false;
    try {
      await assertExportBinding(el("sel-order-vendor")?.value || "Twist");
      workbenchState.exportUnlockVerified = true;
    } catch {
      workbenchState.exportUnlockVerified = false;
    }
    const unlocked = workbenchState.exportUnlockVerified === true;
    ["btn-export-synthesis-order", "btn-export-checksum-bundle", "btn-export-genbank"].forEach((id) => {
      const btn = el(id);
      if (btn) btn.disabled = !unlocked;
    });
    return unlocked;
  }

  function renderAuditShield(verdict) {
    const host = el("audit-shield-card");
    const unlocked = workbenchState.exportUnlockVerified === true;
    ["btn-export-synthesis-order", "btn-export-checksum-bundle", "btn-export-genbank"].forEach((id) => {
      const btn = el(id);
      if (btn) btn.disabled = !unlocked;
    });
    if (!host) return;
    if (!verdict) {
      host.dataset.outcome = "LOCKED";
      host.innerHTML = `<strong>AUDIT LOCKED</strong><p>独立 AuditVerdict 尚未返回。合成订单导出保持关闭。</p>`;
      return;
    }
    host.dataset.outcome = verdict.outcome || "FAIL";
    const reported = verdict.optimizer_reported_metrics || {};
    const recomputed = verdict.recomputed_metrics || {};
    const keys = Array.from(new Set([...Object.keys(reported), ...Object.keys(recomputed)]));
    const rows = keys
      .map(
        (key) =>
          `<tr><td>${escapeHtml(key)}</td><td class="mono">${escapeHtml(reported[key] ?? "—")}</td><td class="mono">${escapeHtml(recomputed[key] ?? "—")}</td></tr>`
      )
      .join("");
    const mask = verdict.failure_mask
      ? `<p class="mono">failure_mask ${escapeHtml(verdict.failure_mask.mask_id || "")} · ${(verdict.failure_mask.failed_checks || []).map(escapeHtml).join(", ")}</p>`
      : "";
    host.innerHTML = `<strong>AUDIT ${escapeHtml(verdict.outcome)}</strong>
      <p class="mono">${escapeHtml(verdict.verdict_id || "")} · candidate ${escapeHtml(verdict.candidate_id || "—")} · export ${
        unlocked ? "UNLOCKED" : "FAIL-CLOSED"
      }</p>
      ${mask}
      <div class="table-scroll"><table class="data-table"><thead><tr><th>metric</th><th>optimizer</th><th>independent</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  function csvEscape(value) {
    const text = String(value ?? "");
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }

  function polyASpecForSequence(rna) {
    const seq = normalizeRna(rna);
    const match = seq.match(/A+$/);
    const tail = match ? match[0] : polyAWireMode() === "segmented" ? "A".repeat(30) + "GCAUAUGACU" + "A".repeat(70) : "A".repeat(100);
    if (polyAWireMode() === "segmented") {
      return { mode: "segmented", sequence: tail.includes("GCAUAUGACU") ? tail : "A".repeat(30) + "GCAUAUGACU" + "A".repeat(70), linker: "GCAUAUGACU" };
    }
    return { mode: "homopolymer", sequence: match ? match[0] : "A".repeat(100), linker: null };
  }

  async function buildOrderExport(vendor) {
    const allowedVendors = schemaEnum("OrderExportV2", "vendor");
    if (!allowedVendors.includes(vendor)) throw new Error(`Unsupported vendor ${vendor}`);
    const bound = await assertExportBinding(vendor);
    const molecules = bound.molecules.map((mol) => {
      const dna = normalizeRna(mol.sequence_rna).replace(/U/g, "T");
      return {
        molecule_id: mol.molecule_id,
        vendor_name: `${vendor}_${mol.molecule_id}`.slice(0, 120),
        sequence_dna: dna,
        length_nt: dna.length,
        molar_ratio: mol.molar_ratio,
        poly_a: polyASpecForSequence(mol.sequence_rna),
      };
    });
    const kinds = schemaEnum("OrderExportV2", "bundle_kind");
    const bundleKind =
      molecules.length === 2
        ? bound.selected.bundle_kind && kinds.includes(bound.selected.bundle_kind)
          ? bound.selected.bundle_kind
          : "dual_mRNA"
        : "single_molecule";
    const orderId = `ord_${bound.verdict.verdict_id}`.slice(0, 80);
    const csv = [
      "order_id,vendor,molecule_id,vendor_name,sequence_dna,length_nt,molar_ratio,poly_a_mode,poly_a_sequence,poly_a_linker",
      ...molecules.map((row) =>
        [orderId, vendor, row.molecule_id, row.vendor_name, row.sequence_dna, row.length_nt, row.molar_ratio, row.poly_a.mode, row.poly_a.sequence, row.poly_a.linker || ""]
          .map(csvEscape)
          .join(",")
      ),
    ].join("\n");
    const checksum = await sha256Hex(csv);
    const order = {
      order_id: orderId,
      vendor,
      license_track: bound.license,
      bundle_kind: bundleKind,
      molecules,
      tarna_molar_mix:
        bundleKind === "taRNA_pair"
          ? molecules.map((row) => ({ molecule_id: row.molecule_id, molar_ratio: row.molar_ratio }))
          : null,
      checksum_bundle: { algorithm: "SHA-256", files: { "order_sheet.csv": checksum } },
      audit_verdict_id: bound.verdict.verdict_id,
      offline_only: true,
    };
    order.csv = csv;
    return order;
  }

  function formatGenbankOrigin(sequenceDna) {
    const seq = String(sequenceDna || "").toLowerCase();
    const lines = [];
    for (let i = 0; i < seq.length; i += 60) {
      const blocks = seq.slice(i, i + 60).match(/.{1,10}/g) || [];
      lines.push(`${String(i + 1).padStart(9, " ")} ${blocks.join(" ")}`);
    }
    return lines.join("\n");
  }

  function buildGenbank(order) {
    return order.molecules
      .map((row) => {
        const name = row.molecule_id.slice(0, 16);
        const locus = `LOCUS       ${name.padEnd(28, " ")}${String(row.length_nt).padStart(7, " ")} bp    DNA     linear   SYN 01-JAN-2027`;
        return `${locus}\nDEFINITION  mRNAx OrderExportV2 ${row.molecule_id}\nACCESSION   ${row.molecule_id.slice(0, 16)}\nVERSION     ${row.molecule_id.slice(0, 16)}\nKEYWORDS    .\nSOURCE      synthetic construct\n  ORGANISM  synthetic construct\nFEATURES             Location/Qualifiers\n     source          1..${row.length_nt}\n                     /mol_type=\"other DNA\"\n                     /organism=\"synthetic construct\"\nORIGIN\n${formatGenbankOrigin(row.sequence_dna)}\n//`;
      })
      .join("\n");
  }

  function downloadText(filename, text, mime) {
    if (typeof document === "undefined" || typeof Blob === "undefined") return;
    const blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function exportSynthesisOrder() {
    const vendor = el("sel-order-vendor")?.value;
    const order = await buildOrderExport(vendor);
    await assertExportBinding(vendor);
    downloadText(`${order.order_id}_${vendor}.csv`, order.csv, "text/csv;charset=utf-8");
    const box = el("order-export-preview");
    if (box) box.textContent = JSON.stringify({ ...order, csv: undefined }, null, 2);
    return order;
  }

  async function exportChecksumBundle() {
    const vendor = el("sel-order-vendor")?.value;
    const order = await buildOrderExport(vendor);
    await assertExportBinding(vendor);
    downloadText(`${order.order_id}_sha256.json`, JSON.stringify(order.checksum_bundle, null, 2), "application/json");
    return order.checksum_bundle;
  }

  async function exportGenbank() {
    const vendor = el("sel-order-vendor")?.value;
    const order = await buildOrderExport(vendor);
    await assertExportBinding(vendor);
    const gb = buildGenbank(order);
    downloadText(`${order.order_id}.gb`, gb, "chemical/x-genbank");
    return gb;
  }

  function synthesisExportAllowed() {
    const verdict = workbenchState.audit;
    const receipt = workbenchState.auditBinding;
    const selected = selectedCandidate();
    if (!auditAllowsExport(verdict) || !receiptIsComplete(receipt) || !selected) return false;
    if (verdict.candidate_id !== selected.bundle_id || receipt.candidate_id !== selected.bundle_id) return false;
    if (receipt.license_track !== currentLicenseTrack()) return false;
    return workbenchState.exportUnlockVerified === true;
  }

  function syncLegacyControlsFromV3() {
    const rna = el("sel-rna-format")?.value;
    if (rna && root.state) {
      root.state.modality = rna;
      if (typeof document.querySelectorAll === "function") {
        document.querySelectorAll(".modality-opt").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.modality === rna);
        });
      }
    }
    const track = currentLicenseTrack();
    const profile = el("sel-profile");
    if (profile && track && profile.value !== track) profile.value = track;
    const chem = el("sel-v3-chemistry")?.value;
    const chemSel = el("sel-chemistry");
    const note = el("chemistry-compat-note");
    if (chem && chemSel) {
      const supported = Array.from(chemSel.options).some((opt) => opt.value === chem);
      if (supported) chemSel.value = chem;
      if (note) {
        note.textContent = supported
          ? ""
          : `chemistry=${chem} 仅进入 v3 DesignSpec/preflight；legacy turn 选择器不包含该值，不会静默改写为 m1psi。`;
      }
    }
    if (el("chk-pin-veev-tc83")?.checked) {
      const scaffold = el("sel-scaffold");
      if (scaffold) scaffold.value = "sarna_veev_tc83";
    }
    syncPolyAForLicenseTrack();
  }

  function renderCompilerWorkbench(turnResult) {
    populateContractControls();
    if (turnResult) invalidateAuditOnly();
    const stage0 = normalizeStage0(
      turnResult?.stage0_envelope || turnResult?.stage0 || turnResult?.report?.stage0 || workbenchState.stage0 || previewStage0FromProtein(el("input-protein")?.value)
    );
    renderStage0Panel(stage0);
    const candidates = turnResult?.candidates || root.state?.candidates || [];
    renderArenaPanel(candidates);
    snapshotLineage(candidates, turnResult?.intent?.intent_version);
    const verdict =
      extractAuditVerdict(turnResult) ||
      extractAuditVerdict(candidates.find((cand) => cand.bundle_id === root.state?.selectedBundleId));
    if (verdict) bindAuditVerdict(verdict, turnResult?.audit_receipt || null);
    else renderAuditShield(workbenchState.audit);
    renderDagPanel();
  }

  function wireWorkbenchEvents() {
    [
      "sel-license-track",
      "sel-poly-a-mode",
      "sel-therapeutic-modality",
      "sel-rna-format",
      "sel-v3-chemistry",
      "sel-cell-type",
      "chk-pin-veev-tc83",
      "chk-apply-stage0-fixes",
      "input-hard-pin-value",
    ].forEach((id) => {
      el(id)?.addEventListener("change", () => {
        if (id === "sel-poly-a-mode" && el("sel-poly-a-mode")) el("sel-poly-a-mode").dataset.userChose = "1";
        syncLegacyControlsFromV3();
        invalidatePreflightAndAudit();
        refreshExportUnlock();
        renderDesignSpecPreview(buildDesignSpecFromForm());
      });
    });
    el("btn-issue-preflight")?.addEventListener("click", () => {
      issueBackendPreflight().catch((err) => {
        const host = el("preflight-receipt-card");
        if (host) host.textContent = String(err.message || err);
      });
    });
    el("btn-confirm-preflight")?.addEventListener("click", () => {
      confirmBackendPreflight().catch((err) => {
        const host = el("preflight-receipt-card");
        if (host) host.textContent = String(err.message || err);
      });
    });
    el("btn-submit-dag")?.addEventListener("click", () => {
      submitDagExecution().catch((err) => {
        const host = el("dag-budget-telemetry");
        if (host) host.textContent = String(err.message || err);
      });
    });
    el("btn-preview-stage0-fix")?.addEventListener("click", () => {
      const first = workbenchState.stage0?.fix_proposals?.[0];
      if (first) applyStage0Fix(first.proposal_id);
    });
    el("btn-export-synthesis-order")?.addEventListener("click", () => {
      exportSynthesisOrder().catch((err) => {
        const box = el("order-export-preview");
        if (box) box.textContent = String(err.message || err);
      });
    });
    el("btn-export-checksum-bundle")?.addEventListener("click", () => {
      exportChecksumBundle().catch((err) => {
        const box = el("order-export-preview");
        if (box) box.textContent = String(err.message || err);
      });
    });
    el("btn-export-genbank")?.addEventListener("click", () => {
      exportGenbank().catch((err) => {
        const box = el("order-export-preview");
        if (box) box.textContent = String(err.message || err);
      });
    });
  }

  function initCompilerWorkbench() {
    populateContractControls();
    wireWorkbenchEvents();
    renderCompilerWorkbench(null);
    try {
      renderDesignSpecPreview(buildDesignSpecFromForm());
    } catch {
      /* contracts may still be loading */
    }
  }

  const api = {
    metricMeta,
    metricDirectionLabel,
    assertMetricDirectionConsistency,
    schemaEnum,
    schemaDefEnum,
    populateContractControls,
    buildDesignSpecFromForm,
    polyAWireMode,
    applyStage0FixesEnabled,
    normalizeStage0,
    auditAllowsExport,
    synthesisExportAllowed,
    slidingGcCurve,
    diffSequences,
    classifyTrack,
    candidateMetric,
    renderCompilerWorkbench,
    renderAuditShield,
    renderStage0Panel,
    issueBackendPreflight,
    confirmBackendPreflight,
    submitDagExecution,
    streamDagEvents,
    refreshExportUnlock,
    receiptIsComplete,
    applyDagEvent,
    buildOrderExport,
    buildGenbank,
    bindAuditVerdict,
    invalidatePreflightAndAudit,
    auditedBundleSha256,
    computeVerdictId,
    initCompilerWorkbench,
    workbenchState,
  };

  root.MRNAX_WORKBENCH = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  if (typeof document !== "undefined") {
    const boot = () => initCompilerWorkbench();
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
    root.addEventListener?.("mrnax-contracts-ready", () => {
      populateContractControls();
      renderCompilerWorkbench(null);
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
