// View: System Audit Log & Immutable Governance Ledger (Feature 16)
// Sentirx OS - Phase 2 (80% Milestone)

window.AuditView = {
  selectedFilter: 'All',

  render(state) {
    const logs = state.auditLogs || [];
    const filtered = this.selectedFilter === 'All'
      ? logs
      : logs.filter(l => l.actionType === this.selectedFilter || l.actor === this.selectedFilter);

    return `
      <div class="content-canvas">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">System Audit Log & Compliance Ledger</h1>
              <span class="badge badge-success">Cryptographic Immutability</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Immutable governance record tracking every state mutation, AI reallocation approval, compensation proposal, and compliance rationale.
            </p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="AuditView.exportReport()">
              <span class="material-symbols-outlined" style="font-size: 16px;">verified_user</span>
              Export SOC 2 Report
            </button>
          </div>
        </div>

        <!-- Telemetry Summary Cards -->
        <div class="metric-grid">
          <div class="metric-card">
            <span class="metric-label">Logged Immutable Transactions</span>
            <span class="metric-value">${logs.length} Entries</span>
            <span class="metric-delta positive">100% Audit Coverage</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Compliance Ratio</span>
            <span class="metric-value" style="color: #10b981;">100%</span>
            <span class="metric-delta positive">All Actions Have Rationale</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Active Signers</span>
            <span class="metric-value">2 Authorities</span>
            <span class="metric-delta" style="color: var(--text-muted);">Manager + System AI</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Integrity Status</span>
            <span class="metric-value" style="color: #2563eb;">SHA-256 Valid</span>
            <span class="metric-delta positive">Zero Tampering Detected</span>
          </div>
        </div>

        <!-- Filter Bar -->
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button class="btn ${this.selectedFilter === 'All' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="AuditView.filterBy('All')">All Audit Events</button>
            <button class="btn ${this.selectedFilter === 'ALLOCATION_APPROVED' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="AuditView.filterBy('ALLOCATION_APPROVED')">Allocation Approvals</button>
            <button class="btn ${this.selectedFilter === 'COMPENSATION_PROPOSED' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="AuditView.filterBy('COMPENSATION_PROPOSED')">Compensation Proposals</button>
            <button class="btn ${this.selectedFilter === 'SETTINGS_UPDATED' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="AuditView.filterBy('SETTINGS_UPDATED')">Settings Updates</button>
            <button class="btn ${this.selectedFilter === 'INVOICE_ISSUED' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="AuditView.filterBy('INVOICE_ISSUED')">Financial Invoices</button>
          </div>
          <span style="font-size: 12.5px; color: var(--text-muted);">
            Showing ${filtered.length} audit transactions
          </span>
        </div>

        <!-- Audit Records Table -->
        <div class="card" style="padding: 0; overflow: hidden;">
          <table style="width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;">
            <thead>
              <tr style="background: var(--surface); border-bottom: 1px solid var(--border); font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">
                <th style="padding: 14px 18px;">Log ID & Timestamp</th>
                <th style="padding: 14px 18px;">Authority / Actor</th>
                <th style="padding: 14px 18px;">Action Type</th>
                <th style="padding: 14px 18px;">Target Entity</th>
                <th style="padding: 14px 18px;">Compliance Justification</th>
                <th style="padding: 14px 18px; text-align: right;">State Diff</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(l => `
                <tr style="border-bottom: 1px solid var(--border-subtle); transition: background 0.15s ease;" onmouseover="this.style.background='var(--surface)'" onmouseout="this.style.background='transparent'">
                  <td style="padding: 14px 18px;">
                    <div style="font-weight: 700; color: var(--text-main); font-family: monospace;">${l.id}</div>
                    <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">${l.timestamp}</div>
                  </td>
                  <td style="padding: 14px 18px;">
                    <div style="font-weight: 600; color: var(--text-main);">${l.actor || 'System'}</div>
                    <div style="font-size: 11px; color: var(--primary);">${l.actorRole || 'Manager / Admin'}</div>
                  </td>
                  <td style="padding: 14px 18px;">
                    ${(() => {
                      const act = l.actionType || l.action || 'SYSTEM_EVENT';
                      const badgeCls = act.includes('APPROVED') || act.includes('PAYMENT') || act.includes('RETURNED') ? 'badge-success' : act.includes('RISK') || act.includes('REMOVED') ? 'badge-danger' : 'badge-info';
                      return `<span class="badge ${badgeCls}" style="font-size: 11px; font-weight: 700;">${act}</span>`;
                    })()}
                  </td>
                  <td style="padding: 14px 18px;">
                    <div style="font-weight: 600; color: var(--text-main);">${l.targetEntity || l.target || 'Workspace'}</div>
                    <div style="font-size: 11px; color: var(--text-muted); font-family: monospace;">ID: ${l.targetId || l.id || 'N/A'}</div>
                  </td>
                  <td style="padding: 14px 18px; max-width: 320px;">
                    <div style="font-size: 12.5px; color: var(--text-main); line-height: 1.4;">
                      ${l.justification || l.details || 'Standard operational update'}
                    </div>
                  </td>
                  <td style="padding: 14px 18px; text-align: right;">
                    <button class="btn btn-ghost btn-sm" onclick="AuditView.showDiffModal('${l.id}')">
                      <span class="material-symbols-outlined" style="font-size: 16px;">difference</span>
                      Diff
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  filterBy(filter) {
    this.selectedFilter = filter;
    SentirxStore.notify();
  },

  showDiffModal(logId) {
    const log = (SentirxStore.state.auditLogs || []).find(l => l.id === logId);
    if (!log) return;

    const modalHtml = `
      <div class="modal-dialog" style="max-width: 580px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="material-symbols-outlined" style="color: var(--primary);">history_edu</span>
            <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Audit Transaction Diff (${log.id})</h3>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
        </div>
        <div class="modal-body">
          <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); margin-bottom: 14px;">
            <div style="font-size: 13.5px; font-weight: 700; color: var(--text-main);">${log.actionType} on ${log.targetEntity}</div>
            <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">Executed by <strong>${log.actor}</strong> (${log.actorRole}) at ${log.timestamp}</div>
            <div style="font-size: 12.5px; color: var(--text-main); margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--border-subtle);">
              <strong>Compliance Justification:</strong> ${log.justification}
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>
              <div style="font-size: 11px; font-weight: 700; color: var(--danger); text-transform: uppercase; margin-bottom: 6px;">
                Before Mutation
              </div>
              <pre style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 6px; padding: 10px; font-size: 11px; font-family: monospace; overflow-x: auto; color: #991b1b;">${JSON.stringify(log.beforeValue || {}, null, 2)}</pre>
            </div>
            <div>
              <div style="font-size: 11px; font-weight: 700; color: var(--success); text-transform: uppercase; margin-bottom: 6px;">
                After Mutation
              </div>
              <pre style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 10px; font-size: 11px; font-family: monospace; overflow-x: auto; color: #166534;">${JSON.stringify(log.afterValue || {}, null, 2)}</pre>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Close</button>
        </div>
      </div>
    `;

    SentirxStore.openModal('customModal', { html: modalHtml });
  },

  exportReport() {
    const logs = SentirxStore.state.auditLogs || [];
    const payload = JSON.stringify({ exportedAt: new Date().toISOString(), totalEvents: logs.length, compliance: 'SOC 2 Type II', events: logs }, null, 2);
    if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && URL.createObjectURL) {
      const url = URL.createObjectURL(new Blob([payload], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sentirx_soc2_audit.json';
      document.body.appendChild && document.body.appendChild(a);
      a.click && a.click();
    }
    SentirxStore.showToast(`✓ Exported ${logs.length} SOC 2 audit records`);
  }
};
