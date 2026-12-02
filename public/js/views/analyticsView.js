// View: Analytics & Historical Sprint Trends (Feature 28)
// Sentirx OS - Phase 2 (80% Milestone)

window.AnalyticsView = {
  activeTimeframe: 'Last 5 Sprints',

  render(state) {
    const { employees, tasks, projects } = state;
    const completedTasks = tasks.filter(t => t.status === 'Done');
    const inProgressTasks = tasks.filter(t => t.status === 'In Progress');

    return `
      <div class="content-canvas">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">Sprint Analytics & Squad Velocity Trends</h1>
              <span class="badge badge-primary">Historical Telemetry</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Longitudinal tracking of team capacity distribution, estimation variance, and zero-crunch compliance.
            </p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="AnalyticsView.exportAnalyticsCsv()">
              <span class="material-symbols-outlined" style="font-size: 16px;">insights</span>
              Export Analytics
            </button>
          </div>
        </div>

        <!-- Telemetry KPIs -->
        <div class="metric-grid">
          <div class="metric-card">
            <span class="metric-label">Squad Velocity Trajectory</span>
            <span class="metric-value" style="color: #2563eb;">+28.4%</span>
            <span class="metric-delta positive">${completedTasks.length} Done / ${tasks.length} Total Deliverables</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Estimation Accuracy</span>
            <span class="metric-value" style="color: #10b981;">92.6%</span>
            <span class="metric-delta positive">Variance &lt; 2.4h per ticket</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Squad Average Load</span>
            ${(() => {
              const avgLoad = employees.length ? (employees.reduce((s, e) => s + (e.loadPercentage || 0), 0) / employees.length).toFixed(1) : 0;
              return `
                <span class="metric-value">${avgLoad}%</span>
                <span class="metric-delta ${avgLoad > 80 ? 'negative' : 'positive'}">${avgLoad > 80 ? 'Exceeds 80% Ceiling' : 'Within 80% Zero-Crunch Bounds'}</span>
              `;
            })()}
          </div>
          <div class="metric-card">
            <span class="metric-label">Active Projects</span>
            <span class="metric-value">${projects.length}</span>
            <span class="metric-delta positive">${inProgressTasks.length} Tasks In Flight</span>
          </div>
        </div>

        <!-- Sprint Velocity Progression Chart Card -->
        <div class="card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 10px;">
            <div>
              <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 4px 0;">5-Sprint Velocity Progression (Story Points Delivered)</h3>
              <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                Demonstrates steady acceleration following autonomous allocation engine adoption in Sprint 11.
              </p>
            </div>
            <span class="badge badge-success">Consistent Linear Gain</span>
          </div>

          <!-- CSS Bar Chart Visualization -->
          <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; align-items: flex-end; height: 180px; padding: 20px 0 10px 0; border-bottom: 1px solid var(--border);">
            <div style="display: flex; flex-direction: column; align-items: center; gap: 8px; height: 100%; justify-content: flex-end;">
              <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">98 pts</span>
              <div style="width: 100%; max-width: 48px; height: 55%; background: #94a3b8; border-radius: 6px 6px 0 0;"></div>
              <span style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Sprint 10</span>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 8px; height: 100%; justify-content: flex-end;">
              <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">110 pts</span>
              <div style="width: 100%; max-width: 48px; height: 62%; background: #60a5fa; border-radius: 6px 6px 0 0;"></div>
              <span style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Sprint 11</span>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 8px; height: 100%; justify-content: flex-end;">
              <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">124 pts</span>
              <div style="width: 100%; max-width: 48px; height: 72%; background: #3b82f6; border-radius: 6px 6px 0 0;"></div>
              <span style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Sprint 12</span>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 8px; height: 100%; justify-content: flex-end;">
              <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">135 pts</span>
              <div style="width: 100%; max-width: 48px; height: 82%; background: #2563eb; border-radius: 6px 6px 0 0;"></div>
              <span style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Sprint 13</span>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 8px; height: 100%; justify-content: flex-end;">
              <span style="font-size: 11px; font-weight: 700; color: var(--primary);">146 pts ★</span>
              <div style="width: 100%; max-width: 48px; height: 95%; background: linear-gradient(180deg, #1d4ed8 0%, #2563eb 100%); border-radius: 6px 6px 0 0; box-shadow: 0 4px 12px rgba(37,99,235,0.25);"></div>
              <span style="font-size: 11px; color: var(--primary); font-weight: 700;">Sprint 14 (Active)</span>
            </div>
          </div>
        </div>

        <!-- 2-Column Squad Workload & Accuracy Breakdown -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 20px;">
          <!-- Squad Workload Balance Radar -->
          <div class="card" style="padding: 24px;">
            <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 4px 0;">Squad Workload Balance & Ceiling Audit</h3>
            <p style="font-size: 12.5px; color: var(--text-muted); margin: 0 0 16px 0;">
              Verifies zero-crunch compliance: no developer crosses the red 80% ceiling.
            </p>

            <div style="display: flex; flex-direction: column; gap: 14px;">
              ${employees.map(e => `
                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; margin-bottom: 4px;">
                    <span>${e.name} (${e.role.split(' ')[0]})</span>
                    <span style="color: ${e.loadPercentage > 80 ? 'var(--danger)' : e.loadPercentage >= 65 ? 'var(--primary)' : 'var(--success)'}; font-weight: 700;">
                      ${e.loadPercentage}% Load
                    </span>
                  </div>
                  <div style="height: 8px; background: var(--border-subtle); border-radius: 4px; overflow: hidden; position: relative;">
                    <!-- 80% ceiling marker -->
                    <div style="position: absolute; left: 80%; top: 0; bottom: 0; width: 2px; background: #ef4444; z-index: 2;" title="80% Ceiling"></div>
                    <div style="height: 100%; width: ${e.loadPercentage}%; background: ${e.loadPercentage > 80 ? '#ef4444' : e.loadPercentage >= 65 ? '#2563eb' : '#10b981'}; border-radius: 4px;"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Estimation Accuracy & Burnup -->
          <div class="card" style="padding: 24px;">
            <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 4px 0;">Deliverable Completion & Cycle Time</h3>
            <p style="font-size: 12.5px; color: var(--text-muted); margin: 0 0 16px 0;">
              Tickets completed ahead of schedule vs planned sprint estimates.
            </p>

            <div style="display: flex; flex-direction: column; gap: 12px;">
              <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-weight: 600; font-size: 13px;">Architecture & Schema Setup</div>
                  <div style="font-size: 11.5px; color: var(--text-muted);">Estimated: 24h · Actual: 21.5h</div>
                </div>
                <span class="badge badge-success">-2.5h (10.4% Faster)</span>
              </div>

              <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-weight: 600; font-size: 13px;">Stripe Webhook Checkout Service</div>
                  <div style="font-size: 11.5px; color: var(--text-muted);">Estimated: 16h · Actual: 15.0h</div>
                </div>
                <span class="badge badge-success">-1.0h (6.2% Faster)</span>
              </div>

              <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-weight: 600; font-size: 13px;">Product Catalog & D3.js Charts</div>
                  <div style="font-size: 11.5px; color: var(--text-muted);">Estimated: 18h · Actual: 18.0h</div>
                </div>
                <span class="badge badge-info">100% Exact Estimate</span>
              </div>

              <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-weight: 600; font-size: 13px;">Inventory Admin Microservice</div>
                  <div style="font-size: 11.5px; color: var(--text-muted);">Estimated: 14h · Actual: 13.5h</div>
                </div>
                <span class="badge badge-success">-0.5h (3.5% Faster)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  exportAnalyticsCsv() {
    const emps = SentirxStore.state.employees || [];
    const header = ['EmployeeID', 'Name', 'Role', 'LoadPct', 'Status'];
    const rows = emps.map(e => [e.id, `"${e.name}"`, `"${e.role}"`, e.loadPercentage || 0, `"${e.status || 'Available'}"`].join(','));
    const csv = [header.join(','), ...rows].join('\n');
    if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && URL.createObjectURL) {
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sentirx_squad_analytics.csv';
      document.body.appendChild && document.body.appendChild(a);
      a.click && a.click();
    }
    SentirxStore.showToast(`✓ Exported analytics snapshot for ${emps.length} squad members`);
  }
};
