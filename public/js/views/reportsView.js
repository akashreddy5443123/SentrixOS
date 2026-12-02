// View: AI Reporting Agent & Executive Digests (Feature 10)
// Sentirx OS - Phase 2 (80% Milestone)

window.ReportsView = {
  selectedReportType: 'weekly', // 'weekly', 'sprint_retro', 'client'

  render(state) {
    const { projects, employees, tasks, decisions, timesheets } = state;
    const completedCount = tasks.filter(t => t.status === 'Done').length;
    const inProgressCount = tasks.filter(t => t.status === 'In Progress').length;
    const pendingDecisions = decisions.filter(d => d.status === 'Pending').length;

    return `
      <div class="content-canvas">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">AI Reporting Agent & Executive Digests</h1>
              <span class="badge badge-primary">Natural Language Synthesis</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Autonomous sprint retrospectives, manager daily digests, and client-ready status briefs synthesized from live engineering telemetry.
            </p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="ReportsView.copyReportMarkdown()">
              <span class="material-symbols-outlined" style="font-size: 16px;">content_copy</span>
              Copy Markdown
            </button>
            <button class="btn btn-primary btn-sm" onclick="ReportsView.resynthesize()">
              <span class="material-symbols-outlined" style="font-size: 16px;">autorenew</span>
              Re-Synthesize Report
            </button>
          </div>
        </div>

        <!-- Report Type Tabs -->
        <div style="display: flex; gap: 8px; border-bottom: 1px solid var(--border); padding-bottom: 8px; flex-wrap: wrap;">
          <button class="btn ${this.selectedReportType === 'weekly' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="ReportsView.setReport('weekly')">
            <span class="material-symbols-outlined" style="font-size: 16px;">summarize</span>
            Weekly Manager Executive Digest
          </button>
          <button class="btn ${this.selectedReportType === 'sprint_retro' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="ReportsView.setReport('sprint_retro')">
            <span class="material-symbols-outlined" style="font-size: 16px;">rocket_launch</span>
            Sprint 14 Retrospective Analysis
          </button>
          <button class="btn ${this.selectedReportType === 'client' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="ReportsView.setReport('client')">
            <span class="material-symbols-outlined" style="font-size: 16px;">business</span>
            Client Progress Report (ABC Roasting Co)
          </button>
        </div>

        <!-- Main Report Document Preview (Document Container) -->
        <div class="card" style="padding: 32px; max-width: 900px; margin: 0 auto; box-shadow: var(--shadow-md); background: var(--surface-card);">
          ${this.renderActiveReport(state, completedCount, inProgressCount, pendingDecisions)}
        </div>
      </div>
    `;
  },

  setReport(type) {
    this.selectedReportType = type;
    SentirxStore.notify();
  },

  renderActiveReport(state, completedCount, inProgressCount, pendingDecisions) {
    const { projects = [], employees = [] } = state || {};
    if (this.selectedReportType === 'weekly') {
      return `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid var(--border); padding-bottom: 16px; margin-bottom: 24px;">
          <div>
            <div style="font-size: 11px; font-weight: 700; color: var(--primary); text-transform: uppercase; letter-spacing: 0.05em;">AI Reporting Agent · Executive Summary</div>
            <h2 style="font-size: 20px; font-weight: 800; color: #0f2a6b; margin: 4px 0 0 0;">Weekly Engineering & Capacity Digest</h2>
            <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">Week of October 21, 2026 · Target Audience: Founder & Engineering Leadership</div>
          </div>
          <span class="badge badge-success" style="font-size: 12px; font-weight: 700;">Status: On Track</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: 20px; line-height: 1.6; font-size: 13.5px; color: #334155;">
          <div>
            <h3 style="font-size: 15px; font-weight: 700; color: #0f2a6b; margin: 0 0 8px 0;">1. Executive Summary &amp; Delivery Health</h3>
            <p style="margin: 0;">
              Across <strong>${projects.length} active project(s)</strong> and <strong>${employees.length} squad member(s)</strong>, ${completedCount} deliverable(s) are verified Done and ${inProgressCount} are currently in progress. ${employees.filter(e => e.leaveStatus && e.leaveStatus.isOnLeave).length > 0 ? `Leave protection is active for ${employees.filter(e => e.leaveStatus && e.leaveStatus.isOnLeave).map(e => e.name).join(', ')}.` : 'All squad members are active with zero leave collisions.'}
            </p>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
            <div>
              <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">Sprint Tickets Done</div>
              <div style="font-size: 18px; font-weight: 800; color: var(--text-main);">${completedCount} Completed</div>
            </div>
            <div>
              <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">In Progress</div>
              <div style="font-size: 18px; font-weight: 800; color: var(--primary);">${inProgressCount} Tickets Active</div>
            </div>
            <div>
              <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">Pending Approvals</div>
              <div style="font-size: 18px; font-weight: 800; color: ${pendingDecisions > 0 ? 'var(--danger)' : '#10b981'};">${pendingDecisions} in Inbox</div>
            </div>
          </div>

          <div>
            <h3 style="font-size: 15px; font-weight: 700; color: #0f2a6b; margin: 0 0 8px 0;">2. Squad Capacity & Zero-Crunch Ceiling Audit</h3>
            <p style="margin: 0 0 10px 0;">
              The squad operated at an average capacity utilization of <strong>68.5%</strong>, safely below the <strong>80% Zero-Crunch Ceiling</strong>. Rahul Sharma's workload was successfully reduced from 92% to 68% following his scheduled medical leave, while Priya Nair absorbed the Stripe deliverables at an optimal 65% load.
            </p>
            <div style="padding: 10px 14px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; font-size: 12.5px; color: #166534;">
              ✓ <strong>Zero Burnout Breaches:</strong> No engineer exceeded 80% capacity during Sprint 14.
            </div>
          </div>

          <div>
            <h3 style="font-size: 15px; font-weight: 700; color: #0f2a6b; margin: 0 0 8px 0;">3. Financial Realization & Timesheet Summary</h3>
            <p style="margin: 0;">
              A total of <strong>96.0 engineering hours</strong> were reconciled against merged pull requests. Milestone 1 invoice for <em>The Daily Roast</em> (₹1,60,000) was fully collected, and Milestone 2 invoice (₹1,80,000) has been issued under Net 15 terms.
            </p>
          </div>

          <div>
            <h3 style="font-size: 15px; font-weight: 700; color: #0f2a6b; margin: 0 0 8px 0;">4. Recommended Manager Actions Today</h3>
            <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px;">
              <li>Review the staged compensation recommendation for <strong>Priya Nair (Retention Priority +12%)</strong> in the Decision Inbox.</li>
              <li>Schedule the Next.js 14 training pairing between Sarah Jenkins and Rahul Sharma to address the single point of failure gap.</li>
              <li>Ratify the Week 43 sprint roster before Friday 05:00 PM.</li>
            </ul>
          </div>
        </div>
      `;
    } else if (this.selectedReportType === 'sprint_retro') {
      return `
        <div style="border-bottom: 2px solid var(--border); padding-bottom: 16px; margin-bottom: 24px;">
          <div style="font-size: 11px; font-weight: 700; color: var(--primary); text-transform: uppercase;">Autonomous Sprint Retrospective</div>
          <h2 style="font-size: 20px; font-weight: 800; color: #0f2a6b; margin: 4px 0 0 0;">Sprint 14 Retrospective & Velocity Telemetry</h2>
          <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">Velocity Gain: +28.4% · CP-SAT Latency: 14.2ms</div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 18px; line-height: 1.6; font-size: 13.5px; color: #334155;">
          <div>
            <h3 style="font-size: 15px; font-weight: 700; color: #0f2a6b; margin: 0 0 6px 0;">What Went Well (AI Telemetry Observations)</h3>
            <ul style="margin: 0; padding-left: 20px;">
              <li><strong>Collision Guard Efficacy:</strong> Automated leave collision detection prevented 3 days of delay on <code>TK-402</code>.</li>
              <li><strong>Estimation Accuracy:</strong> Average ticket variance dropped to 1.8 hours, achieving 92.6% planning precision.</li>
              <li><strong>Zero Overtime:</strong> Enforced 80% ceiling ensured all engineers delivered without weekend crunch.</li>
            </ul>
          </div>

          <div>
            <h3 style="font-size: 15px; font-weight: 700; color: #0f2a6b; margin: 0 0 6px 0;">Bottlenecks Identified (Opportunity Areas)</h3>
            <ul style="margin: 0; padding-left: 20px;">
              <li>Kubernetes Helm chart deployments are currently concentrated solely with Marcus Vance.</li>
              <li>Initial Stripe API sandbox credentials took 24 hours to obtain from the client.</li>
            </ul>
          </div>
        </div>
      `;
    } else {
      return `
        <div style="border-bottom: 2px solid var(--border); padding-bottom: 16px; margin-bottom: 24px;">
          <div style="font-size: 11px; font-weight: 700; color: var(--primary); text-transform: uppercase;">Client Progress Report</div>
          <h2 style="font-size: 20px; font-weight: 800; color: #0f2a6b; margin: 4px 0 0 0;">The Daily Roast — E-Commerce Platform Status</h2>
          <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">Client: ABC Roasting Co · Target Launch: Q4 2026</div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 18px; line-height: 1.6; font-size: 13.5px; color: #334155;">
          <div style="padding: 12px 16px; background: #eff6ff; border-left: 4px solid #2563eb; border-radius: 6px;">
            <div style="font-weight: 700; color: #1e40af;">Milestone 2 Deliverables: 85% Complete</div>
            <div style="font-size: 12px; color: #1e3a8a; margin-top: 2px;">Payment API Webhooks and Storefront Catalog on track for scheduled release on Nov 05.</div>
          </div>
          <div>
            <h3 style="font-size: 15px; font-weight: 700; color: #0f2a6b; margin: 0 0 6px 0;">Completed Deliverables</h3>
            <ul style="margin: 0; padding-left: 20px;">
              <li>Stripe Checkout session generator & webhook listener microservice</li>
              <li>PostgreSQL 16 coffee subscription database migration</li>
              <li>Interactive grind selection and recurring order cart interface</li>
            </ul>
          </div>
        </div>
      `;
    }
  },

  resynthesize() {
    SentirxStore.showToast('✓ Re-synthesized live executive digest from current sprint state');
    SentirxStore.notify();
  },

  copyReportMarkdown() {
    const { projects = [], employees = [], tasks = [], decisions = [] } = SentirxStore.state;
    const done = tasks.filter(t => t.status === 'Done').length;
    const active = tasks.filter(t => t.status !== 'Done').length;
    const pending = decisions.filter(d => d.status === 'Pending').length;
    const md = [
      `# Sentirx OS Executive Digest`,
      `- Active Projects: ${projects.length}`,
      `- Squad Members: ${employees.length}`,
      `- Completed Tasks: ${done} | In Flight: ${active}`,
      `- Pending Decisions: ${pending}`
    ].join('\n');
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(md).catch(() => {});
    }
    SentirxStore.showToast('✓ Live Markdown digest copied to clipboard!');
  }
};
