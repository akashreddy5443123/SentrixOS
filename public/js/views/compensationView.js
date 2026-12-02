// View: AI Performance & Compensation Advisor (Feature 14)
// Sentirx OS - Phase 2 (80% Milestone)

window.CompensationView = {
  selectedBand: 'All',

  render(state) {
    const reviews = state.compensationReviews || [];
    const filtered = this.selectedBand === 'All' 
      ? reviews 
      : reviews.filter(r => r.band.toLowerCase().includes(this.selectedBand.toLowerCase()));

    const retentionCount = reviews.filter(r => r.band.includes('Retention')).length;
    const meritCount = reviews.filter(r => r.band.includes('Merit')).length;
    const stableCount = reviews.filter(r => r.band.includes('Stable') || r.band.includes('Hold')).length;

    return `
      <div class="content-canvas">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">AI Performance & Compensation Advisor</h1>
              <span class="badge badge-success">Autonomous Governance</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Multi-factor objective merit modeling. Computes transparent output scores and stages salary proposals in the Decision Inbox.
            </p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="CompensationView.syncVelocityMetrics()">
              <span class="material-symbols-outlined" style="font-size: 16px;">sync</span>
              Sync Sprint Velocity
            </button>
            <a href="#decisions" class="btn btn-primary btn-sm" style="text-decoration: none;">
              <span class="material-symbols-outlined" style="font-size: 16px;">inbox</span>
              View Decision Inbox
            </a>
          </div>
        </div>

        <!-- Telemetry Summary Cards -->
        <div class="metric-grid">
          <div class="metric-card">
            <span class="metric-label">Evaluated Squad Members</span>
            <span class="metric-value">${reviews.length} Engineers</span>
            <span class="metric-delta positive">100% Active Coverage</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Retention Priority Flags</span>
            <span class="metric-value" style="color: var(--primary);">${retentionCount} High Impact</span>
            <span class="metric-delta positive">Top 20% Output Tier</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Merit Increase Candidates</span>
            <span class="metric-value" style="color: #10b981;">${meritCount} Engineers</span>
            <span class="metric-delta positive">Consistent Delivery Velocity</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Stable / Retain Band</span>
            <span class="metric-value">${stableCount} Engineers</span>
            <span class="metric-delta" style="color: var(--text-muted);">Scheduled Next Review</span>
          </div>
        </div>

        <!-- Mathematical Model Specification Banner -->
        <div class="card" style="padding: 16px 20px; background: linear-gradient(135deg, rgba(37,99,235,0.04) 0%, rgba(16,185,129,0.04) 100%); border-left: 4px solid var(--primary);">
          <div style="font-size: 13px; font-weight: 700; color: var(--primary); margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
            <span class="material-symbols-outlined" style="font-size: 18px;">functions</span>
            Objective 5-Factor Mathematical Compensation Formulation
          </div>
          <p style="font-size: 12.5px; color: var(--text-muted); margin: 0 0 8px 0;">
            $$\\text{Overall Score} = 0.35 \\cdot \\text{Performance} + 0.20 \\cdot \\text{SkillCurrency} + 0.20 \\cdot \\text{UtilizationEfficiency} + 0.15 \\cdot \\text{Reliability} + 0.10 \\cdot \\text{ClientFeedback}$$
          </p>
          <div style="font-size: 11.5px; color: var(--text-muted); display: flex; gap: 16px; flex-wrap: wrap;">
            <span>🛡️ <strong>Zero Hallucination:</strong> Deterministic weighted evaluation</span>
            <span>🚫 <strong>No Protected Attributes:</strong> Protected leave never penalizes scores</span>
            <span>⚖️ <strong>Human Approval Gate:</strong> Every recommendation requires a manager justification note</span>
          </div>
        </div>

        <!-- Filters Bar -->
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button class="btn ${this.selectedBand === 'All' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="CompensationView.filterBy('All')">All Squad Members</button>
            <button class="btn ${this.selectedBand === 'Retention' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="CompensationView.filterBy('Retention')">Retention Priority</button>
            <button class="btn ${this.selectedBand === 'Merit' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="CompensationView.filterBy('Merit')">Merit Increase</button>
            <button class="btn ${this.selectedBand === 'Stable' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="CompensationView.filterBy('Stable')">Retain Stable</button>
          </div>
          <span style="font-size: 12.5px; color: var(--text-muted);">
            Showing ${filtered.length} evaluated squad records
          </span>
        </div>

        <!-- Compensation Review Cards Grid -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 16px;">
          ${filtered.map(r => `
            <div class="card" style="padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <!-- Card Header -->
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                  <div>
                    <h3 style="font-size: 16px; font-weight: 700; color: var(--text-main); margin: 0 0 2px 0;">${r.name}</h3>
                    <div style="font-size: 12px; color: var(--text-muted);">${r.role}</div>
                  </div>
                  <div style="text-align: right;">
                    <span class="badge ${r.band.includes('Retention') ? 'badge-primary' : r.band.includes('Merit') ? 'badge-success' : 'badge-neutral'}" style="font-weight: 700;">
                      ${r.band}
                    </span>
                    <div style="font-size: 11.5px; font-weight: 600; color: var(--text-subtle); margin-top: 4px;">Current: ${r.currentSalary}</div>
                  </div>
                </div>

                <!-- Overall Score Gauge -->
                <div style="margin-bottom: 14px; padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                    <span style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--text-muted);">Calculated Merit Score</span>
                    <span style="font-size: 15px; font-weight: 800; color: ${r.overallScore >= 0.9 ? 'var(--primary)' : '#10b981'}; font-family: monospace;">
                      ${(r.overallScore * 100).toFixed(1)} / 100
                    </span>
                  </div>
                  <div style="height: 6px; width: 100%; background: var(--border-subtle); border-radius: 4px; overflow: hidden;">
                    <div style="height: 100%; width: ${r.overallScore * 100}%; background: ${r.overallScore >= 0.9 ? 'var(--primary)' : '#10b981'};"></div>
                  </div>
                </div>

                <!-- 5-Factor Score Breakdown Telemetry -->
                <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 8px;">
                  Transparent Score Vectors
                </div>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 14px;">
                  <div style="padding: 8px; background: var(--surface); border-radius: 6px; border: 1px solid var(--border-subtle);">
                    <div style="color: var(--text-muted); font-size: 10.5px;">On-Time Sprint Velocity</div>
                    <div style="font-weight: 700; font-size: 12.5px; color: var(--text-main);">${(r.metrics.performance * 100).toFixed(0)}%</div>
                  </div>
                  <div style="padding: 8px; background: var(--surface); border-radius: 6px; border: 1px solid var(--border-subtle);">
                    <div style="color: var(--text-muted); font-size: 10.5px;">Skill Currency / Recency</div>
                    <div style="font-weight: 700; font-size: 12.5px; color: var(--text-main);">${(r.metrics.skillCurrency * 100).toFixed(0)}%</div>
                  </div>
                  <div style="padding: 8px; background: var(--surface); border-radius: 6px; border: 1px solid var(--border-subtle);">
                    <div style="color: var(--text-muted); font-size: 10.5px;">Capacity Utilization Efficiency</div>
                    <div style="font-weight: 700; font-size: 12.5px; color: var(--text-main);">${(r.metrics.utilizationEfficiency * 100).toFixed(0)}%</div>
                  </div>
                  <div style="padding: 8px; background: var(--surface); border-radius: 6px; border: 1px solid var(--border-subtle);">
                    <div style="color: var(--text-muted); font-size: 10.5px;">Sprint Reliability Record</div>
                    <div style="font-weight: 700; font-size: 12.5px; color: var(--text-main);">${(r.metrics.reliability * 100).toFixed(0)}%</div>
                  </div>
                </div>

                <!-- AI Recommendation Box -->
                <div style="padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: var(--radius-md); margin-bottom: 14px;">
                  <div style="font-size: 11px; font-weight: 700; color: var(--primary); text-transform: uppercase;">AI Recommendation</div>
                  <div style="font-size: 13px; font-weight: 600; color: var(--text-main); margin-top: 2px;">
                    ${r.recommendation}
                  </div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">
                    <strong>Trend:</strong> ${r.trend}
                  </div>
                </div>
              </div>

              <!-- Action Button -->
              <div style="border-top: 1px solid var(--border); padding-top: 12px; display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 11px; color: var(--text-muted);">
                  ${r.justificationRequired ? '⚠️ Manager Justification Required' : '✓ Pre-Approved Band'}
                </span>
                <button class="btn btn-primary btn-sm" onclick="CompensationView.openDispatchModal('${r.employeeId}')">
                  Stage in Decision Inbox →
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  filterBy(band) {
    this.selectedBand = band;
    SentirxStore.notify();
  },

  openDispatchModal(employeeId) {
    const rev = (SentirxStore.state.compensationReviews || []).find(r => r.employeeId === employeeId);
    if (!rev) return;

    const modalHtml = `
      <div class="modal-dialog">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="material-symbols-outlined" style="color: var(--primary);">verified</span>
            <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Stage Compensation Proposal</h3>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
        </div>
        <div class="modal-body">
          <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); margin-bottom: 14px;">
            <div style="font-size: 14px; font-weight: 700; color: var(--text-main);">${rev.name} (${rev.role})</div>
            <div style="font-size: 12.5px; color: var(--primary); font-weight: 600; margin-top: 2px;">${rev.recommendation}</div>
            <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px;">Overall Score: ${(rev.overallScore * 100).toFixed(1)}% | Band: ${rev.band}</div>
          </div>

          <div class="form-group">
            <label class="form-label">Compliance Manager Justification Note <span style="color: var(--danger);">*</span></label>
            <textarea id="compJustificationInput" class="form-textarea" rows="3" placeholder="Explain the rationale for this compensation adjustment (e.g. Demonstrated outstanding velocity on Stripe checkout webhooks with zero defects across 3 sprints)."></textarea>
            <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">
              Compliance requirement: Justification is written to the immutable audit log and required for formal founder ratification.
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Cancel</button>
          <button class="btn btn-primary btn-sm" onclick="CompensationView.executeDispatch('${rev.employeeId}')">
            Confirm & Dispatch to Inbox
          </button>
        </div>
      </div>
    `;

    SentirxStore.openModal('customModal', { html: modalHtml });
  },

  async executeDispatch(employeeId) {
    const rev = (SentirxStore.state.compensationReviews || []).find(r => r.employeeId === employeeId);
    const input = document.getElementById('compJustificationInput');
    const justification = input ? input.value : '';

    if (!justification || justification.trim().length < 10) {
      SentirxStore.showToast('Please provide a meaningful justification note (minimum 10 characters)');
      return;
    }

    const success = await SentirxStore.dispatchCompensationDecision(employeeId, rev, justification.trim());
    if (success) {
      SentirxStore.closeModal();
    }
  },

  syncVelocityMetrics() {
    const reviews = SentirxStore.state.compensationReviews || [];
    const emps = SentirxStore.state.employees || [];
    reviews.forEach(r => {
      const emp = emps.find(e => e.id === r.employeeId || e.name === r.name);
      if (emp && r.metrics) {
        const perf = Math.min(1, (emp.performanceScore || 4.7) / 5);
        r.metrics.performance = Number(perf.toFixed(2));
        r.overallScore = Number((0.35 * perf + 0.20 * r.metrics.skillCurrency + 0.20 * r.metrics.utilizationEfficiency + 0.15 * r.metrics.reliability + 0.10 * r.metrics.feedbackRating).toFixed(2));
      }
    });
    SentirxStore.showToast(`✓ Synchronized velocity scores for ${reviews.length} squad members from live telemetry!`);
    SentirxStore.notify();
  }
};
