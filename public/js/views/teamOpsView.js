// View: Team Progress, Health & Resource Command Hub (Manager Central Control)
// Allows Managers to inspect every employee's task progress, capacity, sick/leave status,
// assign/reassign deliverables, mark sick or recovered, and edit resource profiles.

window.TeamOpsView = {
  filterStatus: 'all', // 'all', 'healthy', 'sick', 'overloaded', 'free'
  searchQuery: '',

  setFilter(f) {
    this.filterStatus = f;
    SentirxStore.notify();
  },

  setSearch(q) {
    this.searchQuery = (q || '').toLowerCase();
    SentirxStore.notify();
  },

  async quickMarkSick(empId) {
    SentirxStore.openModal('requestLeaveModal', { employeeId: empId, defaultType: 'Sick Leave' });
  },

  async autoReassignEmployeeTasks(empId) {
    const { tasks = [], employees = [] } = SentirxStore.state;
    const emp = employees.find(e => e.id === empId);
    if (!emp) return;

    const activeTasks = tasks.filter(t => (t.assigneeId === empId || t.assigneeName === emp.name) && t.status !== 'Done');
    let moved = 0;
    for (const t of activeTasks) {
      const best = SentirxStore.findBestReplacement(empId, t.requiredSkill);
      if (best) {
        await SentirxStore.reassignTask(t.id, best.employee.id, `Auto-reallocated while ${emp.name} is on ${emp.leaveStatus?.leaveType || 'Sick Leave'}`);
        moved++;
      }
    }
    if (moved > 0) {
      SentirxStore.showToast(`✓ Reassigned ${moved} task(s) from ${emp.name} to healthy squad members!`);
    } else {
      SentirxStore.showToast(`No eligible healthy replacements under 85% capacity found.`);
    }
  },

  render(state) {
    const { employees = [], tasks = [], projects = [] } = state;

    const onLeaveEmps = employees.filter(e => e.leaveStatus && e.leaveStatus.isOnLeave);
    const healthyEmps = employees.filter(e => !(e.leaveStatus && e.leaveStatus.isOnLeave));
    const overloadedEmps = employees.filter(e => (e.loadPercentage || 0) > 80);

    const totalTasks = tasks.length;
    const doneTasks = tasks.filter(t => t.status === 'Done').length;
    const overallCompletion = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
    const totalLogged = tasks.reduce((s, t) => s + (Number(t.loggedHours) || 0), 0);
    const totalEst = tasks.reduce((s, t) => s + (Number(t.estimatedHours) || 0), 0);

    const unassignedTasks = tasks.filter(t =>
      t.status !== 'Done' && (
        !t.assigneeId ||
        t.assigneeId === 'UNASSIGNED' ||
        (t.assigneeName && t.assigneeName.includes('Unassigned'))
      )
    );

    const sickCollidingTasks = tasks.filter(t => {
      if (t.status === 'Done') return false;
      const owner = employees.find(e => e.id === t.assigneeId || e.name === t.assigneeName);
      return owner && owner.leaveStatus && owner.leaveStatus.isOnLeave;
    });

    const filteredEmps = employees.filter(e => {
      const isOnLeave = !!(e.leaveStatus && e.leaveStatus.isOnLeave);
      const load = e.loadPercentage || 0;
      if (this.filterStatus === 'sick' && !isOnLeave) return false;
      if (this.filterStatus === 'healthy' && isOnLeave) return false;
      if (this.filterStatus === 'overloaded' && load <= 80) return false;
      if (this.filterStatus === 'free' && (isOnLeave || load >= 70)) return false;

      if (this.searchQuery) {
        const empTasks = tasks.filter(t => t.assigneeId === e.id || t.assigneeName === e.name);
        const matchesEmp =
          (e.name || '').toLowerCase().includes(this.searchQuery) ||
          (e.role || '').toLowerCase().includes(this.searchQuery) ||
          (e.department || '').toLowerCase().includes(this.searchQuery) ||
          (e.skills || []).some(sk => (sk.name || sk || '').toString().toLowerCase().includes(this.searchQuery));
        const matchesTask = empTasks.some(t => (t.title || '').toLowerCase().includes(this.searchQuery) || (t.id || '').toLowerCase().includes(this.searchQuery));
        if (!matchesEmp && !matchesTask) return false;
      }
      return true;
    });

    return `
      <div class="content-canvas">
        <!-- Header & Manager Quick Controls -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <h1 style="font-size: 24px; font-weight: 800; color: var(--text-main); margin: 0;">Team Progress & Resource Command</h1>
              <span class="badge badge-ai">Manager Full Control</span>
              <span class="status-indicator-pill">
                <span class="pulse-dot"></span>
                Live Squad Telemetry
              </span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Track every engineer's live task progress, manage sick or medical leave collisions, adjust capacity, and assign or rebalance workloads in 1 click.
            </p>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('requestLeaveModal', { defaultType: 'Sick Leave' })">
              <span class="material-symbols-outlined" style="font-size: 16px; color: var(--danger);">sick</span>
              Report Sick / Leave
            </button>
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('addEmployeeModal')">
              <span class="material-symbols-outlined" style="font-size: 16px;">person_add</span>
              + Add Member
            </button>
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('newTaskModal')">
              <span class="material-symbols-outlined" style="font-size: 16px;">add_task</span>
              + New Task
            </button>
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('smartAssignModal')">
              <span class="material-symbols-outlined" style="font-size: 16px;">assignment_ind</span>
              ⚡ Assign Task
            </button>
            <button class="btn btn-primary btn-sm" onclick="SentirxStore.runGlobalRebalance()">
              <span class="material-symbols-outlined" style="font-size: 16px;">auto_fix_high</span>
              Auto-Rebalance All
            </button>
          </div>
        </div>

        <!-- 4 Live KPI Cards -->
        <div class="grid-cols-4">
          <div class="card" style="padding: 16px; border-left: 4px solid var(--success);">
            <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Active & Healthy</div>
            <div style="font-size: 24px; font-weight: 800; color: var(--text-main); margin-top: 4px;">
              ${healthyEmps.length} <span style="font-size: 13px; font-weight: 500; color: var(--text-muted);">/ ${employees.length} Engineers</span>
            </div>
            <div style="font-size: 11.5px; color: var(--success); font-weight: 600; margin-top: 4px;">
              ${employees.filter(e => !(e.leaveStatus && e.leaveStatus.isOnLeave) && (e.loadPercentage || 0) < 70).length} with &gt;30% free capacity
            </div>
          </div>

          <div class="card" style="padding: 16px; border-left: 4px solid ${onLeaveEmps.length > 0 ? 'var(--danger)' : 'var(--success)'};">
            <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Sick / On Leave</div>
            <div style="font-size: 24px; font-weight: 800; color: ${onLeaveEmps.length > 0 ? 'var(--danger)' : 'var(--success)'}; margin-top: 4px;">
              ${onLeaveEmps.length} <span style="font-size: 13px; font-weight: 500; color: var(--text-muted);">Out</span>
            </div>
            <div style="font-size: 11.5px; color: ${sickCollidingTasks.length > 0 ? 'var(--danger)' : 'var(--text-muted)'}; font-weight: 600; margin-top: 4px;">
              ${sickCollidingTasks.length > 0 ? `⚠️ ${sickCollidingTasks.length} active task(s) colliding!` : (onLeaveEmps.length > 0 ? onLeaveEmps.map(e => e.name.split(' ')[0]).join(', ') : 'All squad members active')}
            </div>
          </div>

          <div class="card" style="padding: 16px; border-left: 4px solid var(--primary);">
            <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Sprint Deliverable Progress</div>
            <div style="font-size: 24px; font-weight: 800; color: var(--primary); margin-top: 4px;">
              ${overallCompletion}% <span style="font-size: 13px; font-weight: 500; color: var(--text-muted);">(${doneTasks}/${totalTasks} Done)</span>
            </div>
            <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px;">
              Logged: <strong>${totalLogged}h</strong> / ${totalEst}h est. across ${projects.length} projects
            </div>
          </div>

          <div class="card" style="padding: 16px; border-left: 4px solid ${overloadedEmps.length + unassignedTasks.length > 0 ? 'var(--warning)' : 'var(--success)'};">
            <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Burnout & Orphan Guard</div>
            <div style="font-size: 24px; font-weight: 800; color: ${overloadedEmps.length + unassignedTasks.length > 0 ? '#b45309' : 'var(--success)'}; margin-top: 4px;">
              ${overloadedEmps.length} <span style="font-size: 13px; font-weight: 500; color: var(--text-muted);">Overloaded (&gt;80%)</span>
            </div>
            <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px;">
              ${unassignedTasks.length} unassigned deliverable(s)
            </div>
          </div>
        </div>

        <!-- Unassigned / Sick Colliding Alert Banner -->
        ${(sickCollidingTasks.length > 0 || unassignedTasks.length > 0) ? `
          <div class="card" style="padding: 16px 20px; background: #fef2f2; border: 1px solid #fecaca; border-left: 4px solid var(--danger); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
            <div>
              <div style="font-size: 14px; font-weight: 800; color: #991b1b; display: flex; align-items: center; gap: 6px;">
                <span class="material-symbols-outlined" style="font-size: 20px;">warning</span>
                Immediate Resource Action Required: ${sickCollidingTasks.length} Sick/Leave Task Collision(s) · ${unassignedTasks.length} Unassigned Task(s)
              </div>
              <div style="font-size: 12.5px; color: #7f1d1d; margin-top: 3px;">
                Active deliverables are assigned to employees currently marked sick/on leave or unassigned. Reassign manually or run 1-click Auto-Rebalance.
              </div>
            </div>
            <button class="btn btn-danger btn-sm" onclick="SentirxStore.runGlobalRebalance()">
              ⚡ 1-Click Auto-Rebalance Conflicts
            </button>
          </div>
        ` : ''}

        <!-- Unassigned Tasks Queue (If Any) -->
        ${unassignedTasks.length > 0 ? `
          <div class="card" style="padding: 18px 22px; border-left: 4px solid var(--warning);">
            <h3 style="font-size: 15px; font-weight: 700; margin: 0 0 12px 0; color: var(--text-main);">
              Unassigned Deliverables Queue (${unassignedTasks.length})
            </h3>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${unassignedTasks.map(t => {
                const best = SentirxStore.findBestReplacement(null, t.requiredSkill);
                return `
                  <div style="padding: 12px 14px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                    <div>
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <span class="badge badge-danger">${t.id}</span>
                        <strong style="font-size: 13.5px;">${t.title}</strong>
                        <span class="badge badge-neutral">${t.estimatedHours || 8}h est.</span>
                      </div>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 3px;">${t.flagReason || 'Awaiting engineer assignment'}</div>
                    </div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                      ${best ? `
                        <button class="btn btn-primary btn-sm" onclick="SentirxStore.reassignTask('${t.id}', '${best.employee.id}', 'Auto-assigned from Team Ops Queue')">
                          ⚡ Assign to ${best.employee.name} (${best.employee.loadPercentage}% load)
                        </button>
                      ` : ''}
                      <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('reassignModal', { taskId: '${t.id}' })">
                        Pick Engineer
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Filter & Search Bar -->
        <div class="card" style="padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button class="btn ${this.filterStatus === 'all' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="TeamOpsView.setFilter('all')">All (${employees.length})</button>
            <button class="btn ${this.filterStatus === 'healthy' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="TeamOpsView.setFilter('healthy')">Active & Healthy (${healthyEmps.length})</button>
            <button class="btn ${this.filterStatus === 'sick' ? 'btn-danger' : 'btn-ghost'} btn-sm" onclick="TeamOpsView.setFilter('sick')">🤒 Sick / On Leave (${onLeaveEmps.length})</button>
            <button class="btn ${this.filterStatus === 'overloaded' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="TeamOpsView.setFilter('overloaded')">⚠️ Overloaded (${overloadedEmps.length})</button>
            <button class="btn ${this.filterStatus === 'free' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="TeamOpsView.setFilter('free')">✓ Free Capacity (&lt;70%)</button>
          </div>
          <div style="position: relative; min-width: 240px;">
            <span class="material-symbols-outlined" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); font-size: 18px; color: var(--text-subtle);">search</span>
            <input type="text" class="form-input" style="padding-left: 34px; font-size: 12.5px;" placeholder="Filter by engineer, skill, or task..."
                   value="${this.searchQuery}" oninput="TeamOpsView.setSearch(this.value)">
          </div>
        </div>

        <!-- Employee Progress & Resource Cards -->
        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${filteredEmps.length === 0 ? `
            <div class="card" style="padding: 40px; text-align: center;">
              <p style="font-size: 14px; color: var(--text-muted); margin: 0;">No team members match the selected filter.</p>
            </div>
          ` : filteredEmps.map(emp => {
            const isOnLeave = !!(emp.leaveStatus && emp.leaveStatus.isOnLeave);
            const isPendingLeave = !!(emp.leaveStatus && emp.leaveStatus.approvalStatus === 'Pending');
            const load = emp.loadPercentage || 0;
            const capHours = emp.capacityHours || 40;
            const allocatedHours = Math.round((load / 100) * capHours);
            const freeHours = Math.max(0, capHours - allocatedHours);
            const empTasks = tasks.filter(t => t.assigneeId === emp.id || t.assigneeName === emp.name);
            const empActiveTasks = empTasks.filter(t => t.status !== 'Done');
            const empDoneTasks = empTasks.filter(t => t.status === 'Done');
            const empLogged = empTasks.reduce((s, t) => s + (Number(t.loggedHours) || 0), 0);
            const empEst = empTasks.reduce((s, t) => s + (Number(t.estimatedHours) || 0), 0);
            const empPct = empEst > 0 ? Math.min(100, Math.round((empLogged / empEst) * 100)) : (empDoneTasks.length > 0 ? 100 : 0);

            return `
              <div class="card" style="padding: 20px; border-left: 4px solid ${isOnLeave ? 'var(--danger)' : load > 80 ? 'var(--warning)' : 'var(--primary)'};">
                <!-- Employee Header Row -->
                <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 14px; padding-bottom: 14px; border-bottom: 1px solid var(--border-subtle);">
                  <div style="display: flex; align-items: center; gap: 12px;">
                    <div class="brand-icon" style="width: 44px; height: 44px; font-size: 14px; font-weight: 800; background: ${isOnLeave ? 'var(--danger-bg)' : 'var(--primary-light)'}; color: ${isOnLeave ? 'var(--danger)' : 'var(--primary)'};">
                      ${emp.initials || (emp.name || 'EM').slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                        <h3 style="font-size: 16px; font-weight: 700; margin: 0; color: var(--text-main);">${emp.name}</h3>
                        <span class="badge badge-neutral" style="font-size: 10.5px;">${emp.id}</span>
                        ${isOnLeave ? `
                          <span class="badge badge-danger" style="font-size: 11px;">
                            🤒 ${emp.leaveStatus.leaveType || 'Sick Leave'} (${emp.leaveStatus.dates || 'Active'})
                          </span>
                        ` : isPendingLeave ? `
                          <span class="badge badge-warning" style="font-size: 11px;">
                            ⏳ Leave Requested (${emp.leaveStatus.dates})
                          </span>
                        ` : load > 80 ? `
                          <span class="badge badge-warning" style="font-size: 11px;">⚠️ High Load (${load}%)</span>
                        ` : `
                          <span class="badge badge-success" style="font-size: 11px;">✓ Active & Healthy</span>
                        `}
                      </div>
                      <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 3px;">
                        ${emp.role} · ${emp.department || 'Engineering'} · Capacity: <strong>${capHours}h/wk</strong> · $${emp.hourlyRate || 95}/hr
                      </div>
                      <div style="display: flex; gap: 4px; flex-wrap: wrap; margin-top: 6px;">
                        ${(emp.skills || []).slice(0, 4).map(sk => `
                          <span class="badge-tag" style="font-size: 10.5px;">${sk.name || sk}${sk.score ? ` (${sk.score}%)` : ''}</span>
                        `).join('')}
                      </div>
                    </div>
                  </div>

                  <!-- Manager Quick Controls for this Employee -->
                  <div style="display: flex; gap: 6px; flex-wrap: wrap; align-items: center;">
                    ${isOnLeave ? `
                      <button class="btn btn-primary btn-sm" style="background: var(--success); border-color: var(--success);" onclick="SentirxStore.markEmployeeReturned('${emp.id}')">
                        <span class="material-symbols-outlined" style="font-size: 15px;">health_and_safety</span>
                        Mark Back Healthy
                      </button>
                      ${empActiveTasks.length > 0 ? `
                        <button class="btn btn-danger btn-sm" onclick="TeamOpsView.autoReassignEmployeeTasks('${emp.id}')">
                          <span class="material-symbols-outlined" style="font-size: 15px;">swap_horiz</span>
                          Auto-Reassign (${empActiveTasks.length})
                        </button>
                      ` : ''}
                    ` : `
                      <button class="btn btn-secondary btn-sm" onclick="TeamOpsView.quickMarkSick('${emp.id}')">
                        <span class="material-symbols-outlined" style="font-size: 15px; color: var(--danger);">sick</span>
                        Mark Sick / Leave
                      </button>
                    `}
                    ${isPendingLeave ? `
                      <button class="btn btn-primary btn-sm" onclick="SentirxStore.approveLeaveRequest('${emp.id}')">Approve Leave</button>
                      <button class="btn btn-ghost btn-sm" onclick="SentirxStore.rejectLeaveRequest('${emp.id}')">Decline</button>
                    ` : ''}
                    <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('smartAssignModal', { employeeId: '${emp.id}' })">
                      ⚡ Assign Task
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('editEmployeeModal', { employeeId: '${emp.id}' })">
                      ✏️ Manage Resource
                    </button>
                    <button class="btn btn-ghost btn-sm" onclick="SentirxStore.openModal('awardStarModal', { employeeId: '${emp.id}' })">
                      ★ ${emp.stars || 0}
                    </button>
                    <button class="btn btn-ghost btn-sm" onclick="window.location.hash='#profile?id=${emp.id}'">
                      Profile →
                    </button>
                  </div>
                </div>

                <!-- Capacity & Progress Telemetry Bars -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 12px 0;">
                  <div style="padding: 10px 14px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
                    <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 6px;">
                      <span style="font-weight: 600; color: var(--text-muted);">Resource Workload & Availability</span>
                      <span style="font-weight: 700; color: ${load > 80 ? 'var(--danger)' : 'var(--text-main)'};">
                        ${load}% (${allocatedHours}h used · ${freeHours}h free)
                      </span>
                    </div>
                    <div class="progress-track" style="height: 7px;">
                      <div class="progress-fill ${load > 80 ? 'danger' : load > 65 ? 'warning' : 'success'}" style="width: ${Math.min(100, load)}%;"></div>
                    </div>
                  </div>

                  <div style="padding: 10px 14px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
                    <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 6px;">
                      <span style="font-weight: 600; color: var(--text-muted);">Deliverable Execution Progress</span>
                      <span style="font-weight: 700; color: var(--primary);">
                        ${empPct}% (${empLogged}h / ${empEst}h · ${empDoneTasks.length}/${empTasks.length} Done)
                      </span>
                    </div>
                    <div class="progress-track" style="height: 7px;">
                      <div class="progress-fill primary" style="width: ${empPct}%;"></div>
                    </div>
                  </div>
                </div>

                <!-- Assigned Tasks Progress Breakdown -->
                <div>
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <span style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">
                      Assigned Deliverables (${empTasks.length})
                    </span>
                    <button class="btn btn-ghost btn-sm" style="font-size: 11.5px; padding: 2px 8px;" onclick="SentirxStore.openModal('newTaskModal', { employeeId: '${emp.id}' })">
                      + Add Task for ${emp.name.split(' ')[0]}
                    </button>
                  </div>

                  ${empTasks.length === 0 ? `
                    <div style="padding: 10px 14px; border: 1px dashed var(--border); border-radius: var(--radius-md); font-size: 12px; color: var(--text-muted);">
                      No active deliverables assigned. Ready for allocation (${freeHours}h free).
                    </div>
                  ` : `
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 10px;">
                      ${empTasks.map(t => {
                        const tEst = Number(t.estimatedHours) || 8;
                        const tLog = Number(t.loggedHours) || 0;
                        const tPct = Math.min(100, Math.round((tLog / tEst) * 100));
                        const isRisk = t.status === 'Needs Attention' || t.status === 'Blocked' || !!t.flagReason || (isOnLeave && t.status !== 'Done');
                        return `
                          <div style="padding: 10px 12px; background: ${isRisk ? '#fef2f2' : 'var(--surface-card)'}; border: 1px solid ${isRisk ? '#fecaca' : 'var(--border)'}; border-radius: var(--radius-md); display: flex; flex-direction: column; gap: 6px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                              <span style="font-size: 11px; font-weight: 700; color: ${isRisk ? 'var(--danger)' : 'var(--text-subtle)'};">${t.id}</span>
                              <span class="badge ${t.status === 'Done' ? 'badge-success' : isRisk ? 'badge-danger' : t.status === 'In Progress' ? 'badge-info' : 'badge-neutral'}" style="font-size: 10px;">
                                ${t.status}
                              </span>
                            </div>
                            <div style="font-size: 13px; font-weight: 600; color: var(--text-main); cursor: pointer;" onclick="SentirxStore.openDrawer('taskDetailDrawer', { taskId: '${t.id}' })">
                              ${t.title}
                            </div>
                            <div style="display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--text-muted);">
                              <div class="progress-track" style="flex: 1; height: 5px;">
                                <div class="progress-fill ${t.status === 'Done' ? 'success' : isRisk ? 'danger' : 'primary'}" style="width: ${tPct}%;"></div>
                              </div>
                              <span style="font-weight: 700;">${tLog}h/${tEst}h (${tPct}%)</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px; padding-top: 4px;">
                              <span style="font-size: 10.5px; color: var(--text-muted);">Due: ${t.deadline || 'Sprint'} · ${t.priority || 'Normal'}</span>
                              <div style="display: flex; gap: 4px;">
                                ${t.status !== 'Done' ? `
                                  <button class="btn btn-ghost btn-sm" style="padding: 2px 6px; font-size: 10.5px;" onclick="SentirxStore.quickLogTaskHours('${t.id}', 2)">+2h</button>
                                  <button class="btn btn-ghost btn-sm" style="padding: 2px 6px; font-size: 10.5px; color: var(--primary);" onclick="SentirxStore.openModal('reassignModal', { taskId: '${t.id}' })">Reassign</button>
                                ` : ''}
                                <button class="btn btn-ghost btn-sm" style="padding: 2px 6px; font-size: 10.5px;" onclick="SentirxStore.openDrawer('taskDetailDrawer', { taskId: '${t.id}' })">Inspect</button>
                              </div>
                            </div>
                          </div>
                        `;
                      }).join('')}
                    </div>
                  `}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }
};

if (typeof globalThis !== 'undefined') {
  globalThis.TeamOpsView = window.TeamOpsView;
}
