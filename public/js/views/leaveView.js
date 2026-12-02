// View: Leave, Sick Status & Availability Calendar (Manager & Employee)

window.LeaveView = {
  render(state) {
    const { employees = [], tasks = [], currentUser = {} } = state;
    const isManagerOrAdmin = currentUser.role === 'Manager' || currentUser.role === 'Admin';
    const onLeaveEmployees = employees.filter(e => e.leaveStatus && e.leaveStatus.isOnLeave);
    const pendingLeaves = employees.filter(e => e.leaveStatus && e.leaveStatus.approvalStatus === 'Pending');

    // Find all active deliverables assigned to employees currently sick/on leave
    const collidingTasks = tasks.filter(t => {
      if (t.status === 'Done') return false;
      const emp = employees.find(e => e.id === t.assigneeId || e.name === t.assigneeName);
      return emp && emp.leaveStatus && emp.leaveStatus.isOnLeave;
    });

    return `
      <div class="content-canvas">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">Availability, Sick &amp; Leave Calendar</h1>
              <span class="badge badge-info">${onLeaveEmployees.length} Currently Out</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Track employee sick days &amp; planned leaves with automated task collision detection and 1-click recovery or reassignment.
            </p>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${collidingTasks.length > 0 && isManagerOrAdmin ? `
              <button class="btn btn-danger btn-sm" onclick="SentirxStore.runGlobalRebalance()">
                <span class="material-symbols-outlined" style="font-size: 16px;">auto_fix_high</span>
                Auto-Reassign ${collidingTasks.length} Colliding Task(s)
              </button>
            ` : ''}
            <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('requestLeaveModal', { defaultType: 'Sick Leave' })">
              <span class="material-symbols-outlined" style="font-size: 18px;">sick</span>
              Report Sick / Request Leave
            </button>
          </div>
        </div>

        ${collidingTasks.length > 0 ? `
          <div class="card" style="padding: 16px 20px; background: #fef2f2; border: 1px solid #fecaca; border-left: 4px solid var(--danger);">
            <div style="font-size: 14px; font-weight: 700; color: #991b1b; margin-bottom: 8px;">
              ⚠️ Leave &amp; Sick Collision Alert (${collidingTasks.length} Active Deliverable${collidingTasks.length > 1 ? 's' : ''} Affected)
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${collidingTasks.map(t => `
                <div style="padding: 10px 12px; background: #ffffff; border: 1px solid #fecaca; border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
                  <div>
                    <strong style="font-size: 13px; color: var(--text-main);">${t.id}: ${t.title}</strong>
                    <div style="font-size: 12px; color: var(--danger);">Assigned to ${t.assigneeName} (Currently Out) · Est: ${t.estimatedHours || 8}h</div>
                  </div>
                  <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('reassignModal', { taskId: '${t.id}' })">
                    Reassign Deliverable →
                  </button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 20px;" class="grid-cols-2">
          <!-- Calendar Matrix Grid -->
          <div class="card" style="padding: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
              <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Team Availability Schedule (Mon – Fri)</h3>
              <span style="font-size: 12px; color: var(--text-muted);">Live Sprint Capacity</span>
            </div>

            <table style="width: 100%; border-collapse: collapse; text-align: center; font-size: 12.5px;">
              <thead>
                <tr style="border-bottom: 2px solid var(--border); color: var(--text-muted);">
                  <th style="text-align: left; padding: 10px 8px;">ENGINEER</th>
                  <th style="padding: 10px 4px;">MON</th>
                  <th style="padding: 10px 4px;">TUE</th>
                  <th style="padding: 10px 4px;">WED</th>
                  <th style="padding: 10px 4px;">THU</th>
                  <th style="padding: 10px 4px;">FRI</th>
                  ${isManagerOrAdmin ? '<th style="text-align: right; padding: 10px 8px;">ACTION</th>' : ''}
                </tr>
              </thead>
              <tbody>
                ${employees.map(e => {
                  const onLeave = !!(e.leaveStatus && e.leaveStatus.isOnLeave);
                  const leaveLabel = e.leaveStatus && e.leaveStatus.leaveType ? e.leaveStatus.leaveType.split(' ')[0] : 'Leave';
                  const datesStr = ((e.leaveStatus && e.leaveStatus.dates) || '').toLowerCase();
                  const isFullWeek = onLeave && !datesStr.includes('thu') && !datesStr.includes('fri');
                  return `
                    <tr style="border-bottom: 1px solid var(--border-subtle);">
                      <td style="text-align: left; padding: 12px 8px; font-weight: 600;">
                        <div>${e.name}</div>
                        <div style="font-size: 11px; color: var(--text-muted); font-weight: 400;">${e.loadPercentage || 0}% load</div>
                      </td>
                      <td style="padding: 8px; ${isFullWeek ? 'background: var(--danger-bg);' : ''}">
                        ${isFullWeek ? `<span class="badge badge-danger" style="padding: 2px 6px;">${leaveLabel}</span>` : '<span class="badge badge-success" style="padding: 2px 6px;">8h</span>'}
                      </td>
                      <td style="padding: 8px; ${isFullWeek ? 'background: var(--danger-bg);' : ''}">
                        ${isFullWeek ? `<span class="badge badge-danger" style="padding: 2px 6px;">${leaveLabel}</span>` : '<span class="badge badge-success" style="padding: 2px 6px;">8h</span>'}
                      </td>
                      <td style="padding: 8px; ${isFullWeek ? 'background: var(--danger-bg);' : ''}">
                        ${isFullWeek ? `<span class="badge badge-danger" style="padding: 2px 6px;">${leaveLabel}</span>` : '<span class="badge badge-success" style="padding: 2px 6px;">8h</span>'}
                      </td>
                      <td style="padding: 8px; ${onLeave ? 'background: var(--danger-bg);' : ''}">
                        ${onLeave ? `<span class="badge badge-danger" style="padding: 2px 6px;">${leaveLabel}</span>` : '<span class="badge badge-success" style="padding: 2px 6px;">8h</span>'}
                      </td>
                      <td style="padding: 8px; ${onLeave ? 'background: var(--danger-bg);' : ''}">
                        ${onLeave ? `<span class="badge badge-danger" style="padding: 2px 6px;">${leaveLabel}</span>` : '<span class="badge badge-success" style="padding: 2px 6px;">8h</span>'}
                      </td>
                      ${isManagerOrAdmin ? `
                        <td style="padding: 8px; text-align: right;">
                          ${onLeave ? `
                            <button class="btn btn-ghost btn-sm" style="color: var(--success); font-size: 11.5px;" onclick="SentirxStore.markEmployeeReturned('${e.id}')">✓ Back Active</button>
                          ` : `
                            <button class="btn btn-ghost btn-sm" style="color: var(--danger); font-size: 11.5px;" onclick="SentirxStore.openModal('requestLeaveModal', { employeeId: '${e.id}', defaultType: 'Sick Leave' })">Mark Out</button>
                          `}
                        </td>
                      ` : ''}
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <!-- Active & Pending Leave Records -->
          <div class="card" style="padding: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
              <h3 style="font-size: 15px; font-weight: 700; margin: 0;">Sick &amp; Leave Records</h3>
              <span class="badge badge-neutral">${onLeaveEmployees.length + pendingLeaves.length} Total</span>
            </div>
            <div style="display: flex; flex-direction: column; gap: 12px;">
              ${pendingLeaves.map(emp => `
                <div style="padding: 14px; background: var(--warning-bg); border: 1px solid var(--warning-border); border-radius: var(--radius-md);">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                    <span style="font-weight: 700; font-size: 13.5px; color: #92400e;">${emp.name}</span>
                    <span class="badge badge-warning">Pending Approval</span>
                  </div>
                  <div style="font-size: 12px; color: var(--text-main);">${emp.leaveStatus.leaveType} (${emp.leaveStatus.dates})</div>
                  ${emp.leaveStatus.reason ? `<div style="font-size: 11.5px; color: var(--text-muted); margin-top: 3px;">"${emp.leaveStatus.reason}"</div>` : ''}
                  ${isManagerOrAdmin ? `
                    <div style="display: flex; gap: 6px; margin-top: 8px;">
                      <button class="btn btn-primary btn-sm" onclick="SentirxStore.approveLeaveRequest('${emp.id}')">Approve</button>
                      <button class="btn btn-ghost btn-sm" onclick="SentirxStore.rejectLeaveRequest('${emp.id}')">Decline</button>
                    </div>
                  ` : ''}
                </div>
              `).join('')}

              ${onLeaveEmployees.map(emp => `
                <div style="padding: 14px; background: var(--danger-bg); border: 1px solid var(--danger-border); border-radius: var(--radius-md);">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                    <span style="font-weight: 700; font-size: 13.5px; color: var(--danger);">${emp.name}</span>
                    <span class="badge badge-danger">Active Out</span>
                  </div>
                  <div style="font-size: 12px; color: var(--text-main);">${emp.leaveStatus.leaveType} (${emp.leaveStatus.dates})</div>
                  <div style="font-size: 11.5px; color: var(--danger); margin-top: 4px;">
                    Return Date: ${emp.leaveStatus.returnDate || 'Next Sprint'} · Collision guard active.
                  </div>
                  ${isManagerOrAdmin ? `
                    <div style="display: flex; gap: 6px; margin-top: 8px;">
                      <button class="btn btn-secondary btn-sm" onclick="SentirxStore.markEmployeeReturned('${emp.id}')">✓ Mark Returned / Healthy</button>
                    </div>
                  ` : ''}
                </div>
              `).join('')}

              ${onLeaveEmployees.length === 0 && pendingLeaves.length === 0 ? `
                <div style="padding: 18px; background: var(--success-bg); border: 1px solid var(--success-border); border-radius: var(--radius-md); text-align: center; font-size: 12.5px; color: var(--success); font-weight: 600;">
                  ✓ 100% Squad Attendance — Zero active sick or leave absences.
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
