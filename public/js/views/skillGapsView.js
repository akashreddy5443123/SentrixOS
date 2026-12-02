// View: Skill Gap & Squad Demand Radar (Feature 18)
// Sentirx OS - Phase 2 (80% Milestone)

window.SkillGapsView = {
  selectedCategory: 'All',

  render(state) {
    const gaps = state.skillGaps || [];
    const filtered = this.selectedCategory === 'All'
      ? gaps
      : gaps.filter(g => g.category.toLowerCase().includes(this.selectedCategory.toLowerCase()));

    const totalSkillsTracked = 24;
    const bottleneckCount = gaps.filter(g => g.statusLevel === 'warning').length;
    const optimalCount = gaps.filter(g => g.statusLevel === 'success').length;

    return `
      <div class="content-canvas">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">Skill Gap & Squad Demand Radar</h1>
              <span class="badge badge-warning">Talent Depth & Risk Intelligence</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Compares upcoming client project skill demands against current squad competency to prevent delivery bottlenecks.
            </p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="SkillGapsView.reindexSquadSkills()">
              <span class="material-symbols-outlined" style="font-size: 16px;">psychology</span>
              Re-Index Squad Skills
            </button>
            <button class="btn btn-primary btn-sm" onclick="SkillGapsView.generateUpskillingProposal()">
              <span class="material-symbols-outlined" style="font-size: 16px;">school</span>
              Generate Upskilling Plan
            </button>
          </div>
        </div>

        <!-- Telemetry Summary Cards -->
        <div class="metric-grid">
          <div class="metric-card">
            <span class="metric-label">Tracked Competencies</span>
            <span class="metric-value">${totalSkillsTracked} Skills</span>
            <span class="metric-delta positive">Across 8 Squad Engineers</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Single Points of Failure</span>
            <span class="metric-value" style="color: #ef4444;">${bottleneckCount} Bottleneck</span>
            <span class="metric-delta" style="color: var(--danger);">High Priority Pairing Needed</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Optimal Depth Skills</span>
            <span class="metric-value" style="color: #10b981;">${optimalCount} Skills</span>
            <span class="metric-delta positive">2+ Proficient Engineers</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Upcoming Pipeline Fit</span>
            <span class="metric-value" style="color: #2563eb;">94.2%</span>
            <span class="metric-delta positive">Ready for Q4 Deliverables</span>
          </div>
        </div>

        <!-- Strategic Guidance Card -->
        <div class="card" style="padding: 16px 20px; background: #fffdf5; border-left: 4px solid #f59e0b; border-color: #fde68a;">
          <div style="font-size: 13px; font-weight: 700; color: #92400e; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
            <span class="material-symbols-outlined" style="font-size: 18px;">lightbulb</span>
            Engineering Leadership Insight
          </div>
          <p style="font-size: 12.5px; color: #78350f; margin: 0;">
            When an allocation fails, Sentirx OS differentiates between <em>"no engineer available due to temporary load"</em> vs <em>"structural skill shortage"</em>. This gives founders clear data on whether to pair internal engineers or hire specialists.
          </p>
        </div>

        <!-- Category Filters -->
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button class="btn ${this.selectedCategory === 'All' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="SkillGapsView.filterBy('All')">All Competencies</button>
            <button class="btn ${this.selectedCategory === 'Backend' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="SkillGapsView.filterBy('Backend')">Backend & APIs</button>
            <button class="btn ${this.selectedCategory === 'Cloud' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="SkillGapsView.filterBy('Cloud')">DevOps & Cloud</button>
            <button class="btn ${this.selectedCategory === 'Frontend' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="SkillGapsView.filterBy('Frontend')">Frontend Architecture</button>
          </div>
          <span style="font-size: 12.5px; color: var(--text-muted);">
            Showing ${filtered.length} core technology demand mappings
          </span>
        </div>

        <!-- Skill Cards Grid -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 16px;">
          ${filtered.map(g => `
            <div class="card" style="padding: 20px; border-left: 4px solid ${g.statusLevel === 'warning' ? '#f59e0b' : g.statusLevel === 'success' ? '#10b981' : '#2563eb'};">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <div>
                  <h3 style="font-size: 15px; font-weight: 700; margin: 0 0 2px 0; color: var(--text-main);">${g.skillName}</h3>
                  <span style="font-size: 11.5px; color: var(--text-muted); font-weight: 600;">${g.category}</span>
                </div>
                <span class="badge ${g.statusLevel === 'warning' ? 'badge-warning' : g.statusLevel === 'success' ? 'badge-success' : 'badge-info'}">
                  ${g.status}
                </span>
              </div>

              <!-- Demand Score Progress -->
              <div style="margin-bottom: 14px;">
                <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; margin-bottom: 4px;">
                  <span style="color: var(--text-muted);">Active Project Demand</span>
                  <span style="color: var(--primary); font-weight: 700;">${g.demandScore}% Intensity</span>
                </div>
                <div style="height: 6px; background: var(--border-subtle); border-radius: 4px; overflow: hidden;">
                  <div style="height: 100%; width: ${g.demandScore}%; background: ${g.demandScore > 85 ? 'var(--primary)' : '#10b981'};"></div>
                </div>
                <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">
                  Required by: <strong>${g.projectsRequiring.join(', ')}</strong>
                </div>
              </div>

              <!-- Squad Coverage -->
              <div style="padding: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); margin-bottom: 12px;">
                <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 4px;">
                  Proficient Squad Members (${g.squadSupplyCount})
                </div>
                <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                  ${g.proficientEngineers.map(e => `
                    <span style="font-size: 11.5px; font-weight: 600; padding: 2px 8px; background: var(--card); border: 1px solid var(--border); border-radius: 4px;">
                      ${e}
                    </span>
                  `).join('')}
                </div>
              </div>

              <!-- Recommendation -->
              <div style="font-size: 12px; color: var(--text-muted); border-top: 1px solid var(--border-subtle); padding-top: 10px;">
                <strong>Recommendation:</strong> ${g.recommendation}
              </div>

              <!-- Action -->
              <div style="margin-top: 12px; display: flex; justify-content: flex-end;">
                <button class="btn btn-secondary btn-sm" onclick="SkillGapsView.pairEngineers('${g.id}')">
                  Pair Engineers
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  filterBy(category) {
    this.selectedCategory = category;
    SentirxStore.notify();
  },

  reindexSquadSkills() {
    const emps = SentirxStore.state.employees || [];
    const gaps = SentirxStore.state.skillGaps || [];
    gaps.forEach(g => {
      const key = (g.skillName || '').split(' ')[0].toLowerCase();
      const matched = emps.filter(e => (e.skills || []).some(sk => (typeof sk === 'string' ? sk : sk.name || '').toLowerCase().includes(key)));
      if (matched.length > 0) {
        g.squadSupplyCount = matched.length;
        g.proficientEngineers = matched.map(m => `${m.name} (${m.performanceScore || 4.8})`);
        g.status = matched.length >= 2 ? 'Optimal Coverage' : 'Single Point of Failure';
        g.statusLevel = matched.length >= 2 ? 'success' : 'warning';
      }
    });
    SentirxStore.showToast(`✓ Re-indexed ${gaps.length} skill gaps against ${emps.length} active squad profiles!`);
    SentirxStore.notify();
  },

  pairEngineers(gapId) {
    const gap = (SentirxStore.state.skillGaps || []).find(g => g.id === gapId);
    if (!gap) return;
    SentirxStore.state.decisions.unshift({
      id: `DEC-SKILL-${Date.now().toString().slice(-4)}`,
      type: 'Quality',
      title: `Cross-Train Pairing: ${gap.skillName}`,
      projectName: 'Squad Upskilling',
      urgency: gap.statusLevel === 'warning' ? 'High' : 'Medium',
      status: 'Pending',
      why: `${gap.skillName} currently has ${gap.squadSupplyCount} proficient engineer(s) (${gap.status}).`,
      whatToDo: gap.recommendation,
      impact: 'Eliminates single-point-of-failure delivery risk.'
    });
    SentirxStore.addAuditLog('SKILL_PAIRING_PROPOSED', `Skill ${gap.skillName}`, gap.id, {}, { status: 'Pending' }, gap.recommendation);
    SentirxStore.showToast(`✓ Staged cross-training pairing for ${gap.skillName} in Decision Inbox!`);
    SentirxStore.notify();
  },

  generateUpskillingProposal() {
    const warnings = (SentirxStore.state.skillGaps || []).filter(g => g.statusLevel === 'warning');
    SentirxStore.addAuditLog('UPSKILLING_PLAN_GENERATED', 'Squad Skill Matrix', 'GAPS', {}, { bottlenecks: warnings.length }, `Generated upskilling plan covering ${warnings.length} bottleneck skill(s).`);
    SentirxStore.showToast(`✓ Upskilling plan logged (${warnings.length} bottleneck skill(s) prioritized)!`);
    SentirxStore.notify();
  }
};
