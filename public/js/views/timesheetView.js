// View: Timesheet & Time Tracking (Dynamic Multi-Role Synchronization)

window.TimesheetView = {
  render(state) {
    const { timesheets, currentUser, tasks } = state;
    const isManagerOrAdmin = currentUser && (currentUser.role === 'Manager' || currentUser.role === 'Admin');
    const userName = (currentUser && currentUser.name) || 'Engineer';

    // Get user-specific assigned deliverables for the timesheet matrix
    const myTasks = (tasks || []).filter(t => 
      t.assigneeId === (currentUser && currentUser.id) || 
      (t.assigneeName && currentUser && t.assigneeName.toLowerCase().includes((currentUser.name || '').toLowerCase())) ||
      (currentUser && currentUser.role === 'Employee' && (t.assigneeId === 'EMP-101' || (t.assigneeName && t.assigneeName.includes('Rahul'))))
    );
    const tasksToDisplay = myTasks.length > 0 ? myTasks : (tasks || []).slice(0, 3);

    return `
      <div class="content-canvas">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">Timesheets & Time Tracking</h1>
              <span class="badge badge-info">Sprint 3 · Week 42</span>
              ${isManagerOrAdmin ? `<span class="badge" style="background: var(--primary-light); color: var(--primary); font-weight: 700;">Governance Active</span>` : ''}
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Log actual engineering hours against estimated task allocations. Feeds autonomous utilization scoring and invoice generation.
            </p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-primary btn-sm" onclick="TimesheetView.submitCurrentGrid()">
              <span class="material-symbols-outlined" style="font-size: 16px;">send</span>
              Submit My Weekly Timesheet
            </button>
          </div>
        </div>

        <!-- Weekly Entry Grid Card -->
        <div class="card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
            <div>
              <h3 style="font-size: 16px; font-weight: 700; margin: 0; color: var(--text-main);">My Weekly Time Entry (${userName})</h3>
              <span style="font-size: 12px; color: var(--text-muted);">Synchronized with active sprint task commitments</span>
            </div>
            <span class="badge badge-success">✓ Auto-Draft Active</span>
          </div>

          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: center; font-size: 13px;">
              <thead>
                <tr style="border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 12px; font-weight: 600;">
                  <th style="text-align: left; padding: 10px 12px;">TASK ALLOCATION</th>
                  <th style="padding: 10px 8px;">MON</th>
                  <th style="padding: 10px 8px;">TUE</th>
                  <th style="padding: 10px 8px;">WED</th>
                  <th style="padding: 10px 8px;">THU</th>
                  <th style="padding: 10px 8px;">FRI</th>
                  <th style="padding: 10px 12px; font-weight: 700;">TOTAL</th>
                </tr>
              </thead>
              <tbody>
                ${tasksToDisplay.map((t, idx) => {
                  const monH = idx === 0 ? 4.0 : 3.0;
                  const tueH = idx === 0 ? 4.0 : 3.0;
                  const wedH = idx === 0 ? 4.0 : 2.0;
                  const thuH = 0.0;
                  const friH = 0.0;
                  const rowTotal = (monH + tueH + wedH + thuH + friH).toFixed(1);
                  return `
                    <tr style="border-bottom: 1px solid var(--border-subtle);">
                      <td style="text-align: left; padding: 12px; font-weight: 600;">
                        <div>${t.title}</div>
                        <div style="font-size: 11px; color: var(--text-muted); font-weight: normal;">${t.id} · Est: ${t.estimatedHours || 8}h · ${t.status || 'Active'}</div>
                      </td>
                      <td style="padding: 8px;"><input type="number" step="0.5" min="0" max="24" class="form-input ts-hour-input" style="width: 58px; text-align: center; padding: 4px;" value="${monH.toFixed(1)}"></td>
                      <td style="padding: 8px;"><input type="number" step="0.5" min="0" max="24" class="form-input ts-hour-input" style="width: 58px; text-align: center; padding: 4px;" value="${tueH.toFixed(1)}"></td>
                      <td style="padding: 8px;"><input type="number" step="0.5" min="0" max="24" class="form-input ts-hour-input" style="width: 58px; text-align: center; padding: 4px;" value="${wedH.toFixed(1)}"></td>
                      <td style="padding: 8px;"><input type="number" step="0.5" min="0" max="24" class="form-input ts-hour-input" style="width: 58px; text-align: center; padding: 4px;" value="${thuH.toFixed(1)}"></td>
                      <td style="padding: 8px;"><input type="number" step="0.5" min="0" max="24" class="form-input ts-hour-input" style="width: 58px; text-align: center; padding: 4px;" value="${friH.toFixed(1)}"></td>
                      <td style="padding: 12px; font-weight: 700; color: var(--primary);">${rowTotal}h</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Team Submissions & Governance Table -->
        <div class="card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
            <div>
              <h3 style="font-size: 16px; font-weight: 700; margin: 0; color: var(--text-main);">Squad Weekly Submissions & Approvals</h3>
              <span style="font-size: 12px; color: var(--text-muted);">
                ${isManagerOrAdmin ? '1-Click ratification authorized for Manager & Admin roles' : 'Live visibility into squad delivery velocity'}
              </span>
            </div>
            ${isManagerOrAdmin ? `
              <button class="btn btn-secondary btn-sm" onclick="SentirxStore.approveAllTimesheets()">
                <span class="material-symbols-outlined" style="font-size: 16px;">done_all</span>
                Approve All Pending
              </button>
            ` : ''}
          </div>

          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;">
            <thead>
              <tr style="border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 12px; font-weight: 600;">
                <th style="padding: 10px 12px;">ENGINEER</th>
                <th style="padding: 10px 12px;">LOGGED HOURS</th>
                <th style="padding: 10px 12px;">WEEK NOTE</th>
                <th style="padding: 10px 12px;">STATUS</th>
                <th style="padding: 10px 12px; text-align: right;">ACTION</th>
              </tr>
            </thead>
            <tbody>
              ${(timesheets || []).map(t => `
                <tr style="border-bottom: 1px solid var(--border-subtle);">
                  <td style="padding: 12px; font-weight: 600;">${t.employeeName}</td>
                  <td style="padding: 12px; font-weight: 700; color: var(--primary);">${t.totalHours} hrs</td>
                  <td style="padding: 12px; color: var(--text-muted);">${t.notes}</td>
                  <td style="padding: 12px;">
                    <span class="badge ${t.status === 'Approved' ? 'badge-success' : 'badge-warning'}">
                      ${t.status}
                    </span>
                  </td>
                  <td style="padding: 12px; text-align: right;">
                    ${isManagerOrAdmin ? (
                      t.status !== 'Approved' ? `
                        <button class="btn btn-primary btn-sm" onclick="SentirxStore.approveTimesheet(${t.id})">
                          Approve
                        </button>
                      ` : '<span style="color: var(--success); font-weight: 600;">✓ Ratified</span>'
                    ) : (
                      t.status === 'Approved' ? '<span style="color: var(--success); font-weight: 600;">✓ Approved</span>' : '<span style="color: var(--warning); font-weight: 600;">⏳ Pending</span>'
                    )}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  submitCurrentGrid() {
    const inputs = typeof document !== 'undefined' ? document.querySelectorAll('.ts-hour-input') : [];
    let total = 0;
    inputs.forEach(inp => {
      total += parseFloat(inp.value || '0') || 0;
    });
    SentirxStore.submitTimesheet(total > 0 ? total : 28);
  }
};
