// View: Team Allocation & Resource Optimization Agent (Core Module)

window.AllocationView = {
  render(state) {
    const { employees, projects } = state;
    const project = projects[0] || {};

    return `
      <div class="content-canvas">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">${project.name} — Team Allocation</h1>
              <span class="badge badge-ai">OR-Tools / CP-SAT Optimization</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              AI multi-resource scheduling matching skill proficiency, live capacity, deadline slack, and leave calendars.
            </p>
          </div>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('addEmployeeModal')">
              <span class="material-symbols-outlined" style="font-size: 16px;">person_add</span>
              + Add Member
            </button>
            <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('smartAssignModal')">
              <span class="material-symbols-outlined" style="font-size: 16px;">assignment_ind</span>
              ⚡ Assign People
            </button>
            <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#planner'">
              <span class="material-symbols-outlined" style="font-size: 16px;">psychology</span>
              Customer AI Planner
            </button>
            <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#board'">
              <span class="material-symbols-outlined" style="font-size: 16px;">view_kanban</span>
              Task Board
            </button>
            <button class="btn ${state.rosterApproved ? 'btn-success' : 'btn-primary'} btn-sm" onclick="SentirxStore.approveRoster()">
              <span class="material-symbols-outlined" style="font-size: 18px;">${state.rosterApproved ? 'check_circle' : 'verified'}</span>
              ${state.rosterApproved ? `Roster Approved (${state.rosterApprovedAt || 'Locked'})` : 'Approve Team Roster'}
            </button>
          </div>
        </div>

        <!-- Manager Reminder Banner: Dynamic Overload & Leave Collision Guard -->
        ${(() => {
          const conflicts = (state.tasks || []).filter(t => {
            if (t.status === 'Done') return false;
            const emp = employees.find(e => e.id === t.assigneeId || e.name === t.assigneeName);
            return t.assigneeId === 'UNASSIGNED' || t.flagReason || (emp && ((emp.leaveStatus && emp.leaveStatus.isOnLeave) || (emp.loadPercentage || 0) > 85));
          });
          if (conflicts.length > 0) {
            return `
              <div class="card" style="border-left: 4px solid var(--warning); background: #fffdf5; padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div style="display: flex; align-items: flex-start; gap: 12px;">
                  <span class="material-symbols-outlined" style="color: var(--warning); font-size: 24px;">psychology_alt</span>
                  <div>
                    <h4 style="font-size: 14px; font-weight: 700; color: #92400e; margin: 0;">
                      Manager Collision Guard Active (${conflicts.length} Conflict${conflicts.length > 1 ? 's' : ''})
                    </h4>
                    <p style="font-size: 13px; color: #78350f; margin: 4px 0 0 0;">
                      Deliverables such as <strong>${conflicts[0].id} (${conflicts[0].title})</strong> are assigned to overloaded or on-leave engineers. Rebalance to protect sprint deadlines.
                    </p>
                  </div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="SentirxStore.runGlobalRebalance()">
                  ⚡ Auto-Rebalance Conflicts
                </button>
              </div>
            `;
          } else {
            return `
              <div class="card" style="border-left: 4px solid var(--success); background: #f0fdf4; padding: 16px 20px;">
                <div style="display: flex; align-items: flex-start; gap: 12px;">
                  <span class="material-symbols-outlined" style="color: var(--success); font-size: 24px;">check_circle</span>
                  <div>
                    <h4 style="font-size: 14px; font-weight: 700; color: #166534; margin: 0;">
                      Collision Guard: 100% Conflict Free
                    </h4>
                    <p style="font-size: 13px; color: #15803d; margin: 4px 0 0 0;">
                      All active deliverables are safely allocated with zero leave conflicts or overload risks.
                    </p>
                  </div>
                </div>
              </div>
            `;
          }
        })()}

        <!-- AI Recommended Team Summary Card -->
        <div class="card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; flex-wrap: wrap; gap: 12px;">
            <div>
              <h2 style="font-size: 17px; font-weight: 700; margin: 0;">AI Recommended Team Roster</h2>
              <span style="font-size: 12.5px; color: var(--text-muted);">Optimal 4-person combination computed with zero milestone risk</span>
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-ghost btn-sm" onclick="SentirxStore.recalculateAllocation()">
                <span class="material-symbols-outlined" style="font-size: 16px;">refresh</span>
                Re-calculate
              </button>
              <button class="btn btn-primary btn-sm" onclick="SentirxStore.lockRoster()">
                ${state.rosterApproved ? '✓ Roster Locked' : 'Lock Roster'}
              </button>
            </div>
          </div>

          <div class="grid-cols-4">
            ${employees.slice(0, 4).map(emp => {
              const isOut = !!(emp.leaveStatus && emp.leaveStatus.isOnLeave);
              const load = emp.loadPercentage || 0;
              const isHigh = load > 80;
              const activeEmpTasks = (state.tasks || []).filter(t => (t.assigneeId === emp.id || t.assigneeName === emp.name) && t.status !== 'Done');
              const cardBorder = isOut || isHigh ? 'var(--danger-border)' : 'var(--success-border)';
              const cardBg = isOut ? '#fffcfc' : '#fcfdfc';
              return `
                <div class="card" style="padding: 16px; border: 1.5px solid ${cardBorder}; background: ${cardBg};">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span class="badge badge-info" style="font-size: 11px;">${emp.department || 'Engineering'}</span>
                    ${isOut ? `<span class="badge badge-danger" style="font-size: 11px;">${emp.leaveStatus.leaveType || 'On Leave'}</span>` : isHigh ? `<span class="badge badge-warning" style="font-size: 11px;">High Load</span>` : `<span class="star-badge" style="font-size: 11px;">${Math.round((emp.performanceScore || 4.8) * 20)}% Fit</span>`}
                  </div>
                  <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                    <div class="brand-icon" style="width: 36px; height: 36px; background: ${isOut ? 'var(--danger-bg)' : 'var(--primary-light)'}; color: ${isOut ? 'var(--danger)' : 'var(--primary)'}; font-size: 12px;">
                      ${emp.initials || (emp.name || 'EM').slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div style="font-weight: 700; font-size: 14px;">${emp.name}</div>
                      <div style="font-size: 11.5px; color: ${isOut || isHigh ? 'var(--danger)' : 'var(--success)'}; font-weight: 600;">
                        ${isOut ? `${load}% Load + Leave` : `${load}% Load (${activeEmpTasks.length} active)`}
                      </div>
                    </div>
                  </div>
                  <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 10px 0;">
                    ${(emp.skills || []).slice(0, 3).map(s => s.name || s).join(', ') || emp.role}
                  </p>
                  ${isOut && activeEmpTasks.length > 0 ? `
                    <button class="btn btn-danger btn-sm" style="width: 100%;" onclick="SentirxStore.openModal('reassignModal', { taskId: '${activeEmpTasks[0].id}' })">
                      Reassign Task →
                    </button>
                  ` : `
                    <button class="btn btn-secondary btn-sm" style="width: 100%;" onclick="SentirxStore.openModal('smartAssignModal', { employeeId: '${emp.id}' })">
                      Adjust Workload
                    </button>
                  `}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Live AI Agent Availability Radar -->
        ${(() => {
          const report = (window.SentirxStore && SentirxStore.evaluateSquadAvailability)
            ? SentirxStore.evaluateSquadAvailability()
            : { available: [], unavailable: [], conflicts: [], ceiling: 85 };
          return `
            <div class="card" style="padding: 20px; border-left: 4px solid var(--primary);">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;">
                <div>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="material-symbols-outlined" style="color: var(--primary); font-size: 20px;">radar</span>
                    <h3 style="font-size: 15.5px; font-weight: 800; margin: 0; color: var(--text-main);">AI Agent Real-Time Availability Check</h3>
                    <span class="badge badge-success">${report.available.length} Available</span>
                    <span class="badge ${report.unavailable.length > 0 ? 'badge-danger' : 'badge-neutral'}">${report.unavailable.length} Unavailable</span>
                  </div>
                  <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                    Continuously audits sick leaves, planned holidays, and ${report.ceiling}% capacity limits before any task assignment.
                  </div>
                </div>
                <button class="btn btn-secondary btn-sm" onclick="SentirxStore.runAgentAvailabilityScan(false)">
                  <span class="material-symbols-outlined" style="font-size: 16px;">sync</span>
                  Run Agent Availability Check
                </button>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="padding: 12px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-md);">
                  <div style="font-size: 11.5px; font-weight: 700; color: #166534; text-transform: uppercase; margin-bottom: 6px;">✓ Available For Assignment (${report.available.length})</div>
                  <div style="display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: #15803d;">
                    ${report.available.length === 0 ? '<span>No members currently under ceiling.</span>' : report.available.map(a => `
                      <div>• <strong>${a.employee.name}</strong> — ${a.load}% load (${a.freeHours}h free)</div>
                    `).join('')}
                  </div>
                </div>
                <div style="padding: 12px; background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md);">
                  <div style="font-size: 11.5px; font-weight: 700; color: #991b1b; text-transform: uppercase; margin-bottom: 6px;">✕ Unavailable / Protected (${report.unavailable.length})</div>
                  <div style="display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: #991b1b;">
                    ${report.unavailable.length === 0 ? '<span style="color: #166534;">✓ Everyone is available right now.</span>' : report.unavailable.map(u => `
                      <div>• <strong>${u.employee.name}</strong> — ${u.reason}</div>
                    `).join('')}
                  </div>
                </div>
              </div>
            </div>
          `;
        })()}

        <!-- Candidate Matching & Cross-Project Resource Sharing Deep Dive -->
        <div class="card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 8px;">
            <div>
              <h2 style="font-size: 17px; font-weight: 700; margin: 0;">Cross-Project Resource Sharing & Candidate Matching</h2>
              <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 2px;">
                Balancing free time, heavy workloads (80% ceiling), and holiday calendars across all squads
              </div>
            </div>
            <span class="badge badge-ai">CP-SAT Multi-Project Optimizer</span>
          </div>
          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;">
              <thead>
                <tr style="border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 12px; font-weight: 600;">
                  <th style="padding: 10px 12px;">ENGINEER</th>
                  <th style="padding: 10px 12px;">ACTIVE PROJECT & SHARING</th>
                  <th style="padding: 10px 12px;">MATCH SCORE</th>
                  <th style="padding: 10px 12px;">CAPACITY & FREE TIME</th>
                  <th style="padding: 10px 12px;">HOLIDAY & OVERLOAD GUARD</th>
                  <th style="padding: 10px 12px; text-align: right;">ACTION</th>
                </tr>
              </thead>
              <tbody>
                ${employees.map(emp => {
                  const hasConflict = emp.leaveStatus && emp.leaveStatus.isOnLeave;
                  const isHeavy = emp.loadPercentage > 85;
                  return `
                    <tr style="border-bottom: 1px solid var(--border-subtle);">
                      <td style="padding: 12px;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                          <div class="brand-icon" style="width: 28px; height: 28px; font-size: 11px; background: var(--primary-light); color: var(--primary);">
                            ${emp.initials}
                          </div>
                          <div>
                            <div style="font-weight: 600; color: var(--text-main);">${emp.name}</div>
                            <div style="font-size: 11.5px; color: var(--text-muted);">${emp.role}</div>
                          </div>
                        </div>
                      </td>
                      <td style="padding: 12px;">
                        <span class="badge-tag" style="background: var(--surface); color: var(--text-main); border: 1px solid var(--border); font-weight: 600;">
                          ${emp.name.includes('Priya') || emp.name.includes('Rahul') ? 'The Daily Roast (Core)' : 'Cross-Project Shared Pool'}
                        </span>
                      </td>
                      <td style="padding: 12px;">
                        <span class="star-badge">★ ${(emp.performanceScore * 20).toFixed(0)}% Fit</span>
                      </td>
                      <td style="padding: 12px;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                          <div class="progress-track" style="width: 60px;">
                            <div class="progress-fill ${isHeavy ? 'danger' : 'success'}" style="width: ${emp.loadPercentage}%;"></div>
                          </div>
                          <span style="font-weight: 600; color: ${isHeavy ? 'var(--danger)' : 'var(--text-main)'};">${emp.loadPercentage}% (${100 - emp.loadPercentage}% Free)</span>
                        </div>
                      </td>
                      <td style="padding: 12px;">
                        ${hasConflict 
                          ? `<span class="badge badge-danger">✕ Unavailable: ${emp.leaveStatus.leaveType || 'On Leave'} (${emp.leaveStatus.dates || 'Active'})</span>` 
                          : isHeavy 
                          ? `<span class="badge badge-warning">Heavy Work (80% Ceiling Protected)</span>` 
                          : `<span class="badge badge-success">✓ Available (${Math.max(0, 100 - (emp.loadPercentage || 0))}% Free)</span>`}
                      </td>
                      <td style="padding: 12px; text-align: right;">
                        <button class="btn ${hasConflict ? 'btn-danger' : 'btn-secondary'} btn-sm" onclick="SentirxStore.openModal('smartAssignModal', { employeeId: '${emp.id}' })">
                          ${hasConflict ? 'Resolve' : 'Assign'}
                        </button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }
};
