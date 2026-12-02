// View: My Tasks (Focused Daily View for Employees & Developers)
// Real-time workload capacity, anti-burnout ceiling, leave protection shield, sprint board, skill radar & deep customization

window.MyTasksView = {
  activeTab: 'deliverables', // 'deliverables', 'kanban', 'skills', 'recognition', 'customization'
  activeFilter: 'all', // 'all', 'in-progress', 'done', 'critical'

  setTab(tab) {
    this.activeTab = tab;
    SentirxStore.notify();
  },

  setFilter(filter) {
    this.activeFilter = filter;
    SentirxStore.notify();
  },

  savePreferences(e) {
    if (e && e.preventDefault) e.preventDefault();
    const threshold = parseInt(document.getElementById('prefBurnoutThreshold')?.value || '80', 10);
    const focusHours = parseInt(document.getElementById('prefFocusHours')?.value || '4', 10);
    const workingStyle = document.getElementById('prefWorkingStyle')?.value || 'Deep Work Mornings';
    const autoRebalance = document.getElementById('prefAutoRebalance')?.checked ?? true;
    const autoCalendarDivert = document.getElementById('prefAutoCalendarDivert')?.checked ?? true;
    const targetSkillNodes = document.querySelectorAll('input[name="targetSkillOption"]:checked');
    const targetSkills = targetSkillNodes.length > 0 ? Array.from(targetSkillNodes).map(cb => cb.value) : ['FastAPI', 'PostgreSQL', 'Docker', 'System Architecture'];

    SentirxStore.updateEmployeePreferences({
      burnoutThreshold: threshold,
      focusHoursDaily: focusHours,
      workingStyle,
      autoRebalance,
      autoCalendarDivert,
      targetSkills
    });
  },

  render(state) {
    const { tasks, currentUser, employees } = state;
    const prefs = (SentirxStore.getEmployeePreferences && SentirxStore.getEmployeePreferences()) || {
      burnoutThreshold: 80,
      focusHoursDaily: 4,
      workingStyle: 'Deep Work Mornings',
      autoRebalance: true,
      autoCalendarDivert: true,
      targetSkills: ['FastAPI', 'PostgreSQL', 'Docker', 'System Architecture'],
      weeklyHourGoal: 40
    };
    
    // Identify active employee matching logged-in user (default to Rahul Sharma EMP-101 if viewing as Employee)
    const activeEmp = employees.find(e => e.id === currentUser.id || (e.name && e.name.toLowerCase() === (currentUser.name || '').toLowerCase()))
      || employees.find(e => e.id === 'EMP-101')
      || employees[0]
      || {};

    const empName = activeEmp.name || currentUser.name || "Rahul Sharma";
    const empId = activeEmp.id || currentUser.id || "EMP-101";
    const loadPct = activeEmp.loadPercentage || 82;
    const customThreshold = prefs.burnoutThreshold || 80;
    const isOverloaded = loadPct >= customThreshold;
    const isCriticalOverload = loadPct >= (customThreshold + 8);
    const isOnLeave = activeEmp.leaveStatus && activeEmp.leaveStatus.isOnLeave;

    // Filter tasks for this specific employee
    const allMyTasks = tasks.filter(t => 
      t.assigneeId === empId || 
      (t.assigneeName && t.assigneeName.toLowerCase().includes(empName.toLowerCase())) ||
      (currentUser.role === 'Employee' && (t.assigneeId === 'EMP-101' || (t.assigneeName && t.assigneeName.includes('Rahul'))))
    );

    const inProgressTasks = allMyTasks.filter(t => t.status !== 'Done');
    const doneTasks = allMyTasks.filter(t => t.status === 'Done');
    const criticalTasks = allMyTasks.filter(t => t.priority === 'Critical');

    let displayedTasks = allMyTasks;
    if (this.activeFilter === 'in-progress') displayedTasks = inProgressTasks;
    else if (this.activeFilter === 'done') displayedTasks = doneTasks;
    else if (this.activeFilter === 'critical') displayedTasks = criticalTasks;

    const totalEstimated = allMyTasks.reduce((sum, t) => sum + (t.estimatedHours || 0), 0);
    const totalLogged = allMyTasks.reduce((sum, t) => sum + (t.loggedHours || 0), 0);

    return `
      <div class="content-canvas" style="max-width: 1040px;">
        <!-- Top Workspace Greeting & Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">Developer Workspace</h1>
              <span class="badge" style="background: var(--primary-light); color: var(--primary); font-weight: 700;">
                💻 ${empName} (${activeEmp.role || 'Senior Engineer'})
              </span>
              <span class="status-indicator-pill">
                <span class="pulse-dot"></span>
                Sprint 3 Active
              </span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              High-autonomy deliverable hub. Real-time constraint synchronization with Manager Alex Reed.
            </p>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('requestLeaveModal', { employeeId: '${empId}', defaultType: 'Sick Leave' })">
              <span class="material-symbols-outlined" style="font-size: 16px; color: var(--danger);">sick</span>
              Report Sick / Leave
            </button>
            <button class="btn ${this.activeTab === 'customization' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="MyTasksView.setTab('customization')">
              <span class="material-symbols-outlined" style="font-size: 16px;">tune</span>
              ⚙️ Customize Workspace
            </button>
            <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#timesheet'">
              <span class="material-symbols-outlined" style="font-size: 16px;">timer</span>
              Weekly Timesheet
            </button>
            <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('newTaskModal', { employeeId: '${empId}' })">
              <span class="material-symbols-outlined" style="font-size: 16px;">add</span>
              Log Deliverable
            </button>
          </div>
        </div>

        <!-- Telemetry Status Ribbon -->
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); font-size: 12.5px; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
            <span style="display: flex; align-items: center; gap: 6px; color: var(--text-main); font-weight: 600;">
              <span class="material-symbols-outlined" style="font-size: 17px; color: var(--primary);">timer</span>
              Protected Deep Work: <strong>${prefs.focusHoursDaily || 4}h Today</strong> (${prefs.workingStyle || 'Deep Work Mornings'})
            </span>
            <span style="display: flex; align-items: center; gap: 6px; color: var(--text-muted);">
              <span class="material-symbols-outlined" style="font-size: 17px; color: #d97706;">speed</span>
              Custom Burnout Barrier: <strong>${customThreshold}% Capacity</strong>
            </span>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="badge badge-success" style="font-size: 11px;">✓ Auto-Divert Active</span>
            <span class="badge badge-info" style="font-size: 11px;">CP-SAT Sync: 14ms</span>
          </div>
        </div>

        <!-- Overload & Leave Telemetry Banners -->
        ${isOverloaded ? `
          <div class="card" style="padding: 14px 18px; background: #fffdfa; border: 1px solid #fde68a; border-left: 4px solid #d97706; border-radius: var(--radius-lg); box-shadow: var(--shadow-xs);">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 32px; height: 32px; border-radius: 8px; background: #fef3c7; color: #b45309; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  <span class="material-symbols-outlined" style="font-size: 19px;">warning</span>
                </div>
                <div>
                  <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <span style="font-size: 13.5px; font-weight: 700; color: #92400e;">
                      Anti-Burnout Ceiling Alert: At ${loadPct}% Capacity (Ceiling: ${customThreshold}%)
                    </span>
                    <span class="badge" style="background: #fef3c7; color: #92400e; font-size: 11px; font-weight: 700; border: 1px solid #fde68a;">
                      ${isCriticalOverload ? 'Critical Crunch' : 'High Load'}
                    </span>
                  </div>
                  <p style="font-size: 12px; color: #78350f; margin: 2px 0 0 0; line-height: 1.4;">
                    Your custom barrier is ${customThreshold}%. Current workload is ${loadPct}%. Click below to dispatch an automated rebalance recommendation to Manager Alex Reed.
                  </p>
                </div>
              </div>
              <button class="btn btn-secondary btn-sm" style="border-color: #fcd34d; background: #ffffff; color: #92400e; font-weight: 600; white-space: nowrap;" onclick="SentirxStore.requestSquadRebalance('${empId}')">
                <span class="material-symbols-outlined" style="font-size: 15px; color: #d97706;">bolt</span>
                Request Squad Rebalance
              </button>
            </div>
          </div>
        ` : ''}

        ${isOnLeave ? `
          <div class="card" style="padding: 14px 18px; background: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid var(--primary); border-radius: var(--radius-lg); box-shadow: var(--shadow-xs);">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 32px; height: 32px; border-radius: 8px; background: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  <span class="material-symbols-outlined" style="font-size: 19px;">event_available</span>
                </div>
                <div>
                  <div style="font-size: 13.5px; font-weight: 700; color: var(--text-main);">
                    Scheduled Leave Protected: ${activeEmp.leaveStatus.leaveType || 'Medical Leave'} (${activeEmp.leaveStatus.dates || 'Thu, Oct 24 - Fri, Oct 25'})
                  </div>
                  <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                    Hard constraint solver locks your vacation calendar. Deliverables during your leave window are automatically diverted to squad peers.
                  </div>
                </div>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#leave'">
                View Leave Details
              </button>
            </div>
          </div>
        ` : ''}

        <!-- Metric Stat Cards (Workload, Time Logged, Points & Stars, Focus Ratio) -->
        <div class="grid-cols-4">
          <div class="card" style="border-left: 4px solid ${loadPct > customThreshold ? 'var(--danger)' : loadPct > (customThreshold - 10) ? 'var(--warning)' : 'var(--success)'};">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">Current Workload</span>
              <span class="badge ${loadPct > customThreshold ? 'badge-danger' : 'badge-success'}">${loadPct}% Load</span>
            </div>
            <div style="font-size: 20px; font-weight: 800; color: var(--text-main);">
              ${(loadPct * 0.4).toFixed(1)}h <span style="font-size: 12px; font-weight: 500; color: var(--text-muted);">/ 40h</span>
            </div>
            <div class="progress-track" style="margin-top: 8px; height: 6px;">
              <div class="progress-fill ${loadPct > customThreshold ? 'danger' : 'success'}" style="width: ${loadPct}%;"></div>
            </div>
            <div style="font-size: 11px; color: var(--text-muted); margin-top: 5px;">
              Cap: <strong>${customThreshold}% max</strong>
            </div>
          </div>

          <div class="card" style="border-left: 4px solid var(--primary);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">Sprint Deliverables</span>
              <span class="badge badge-neutral">${allMyTasks.length} Assigned</span>
            </div>
            <div style="font-size: 20px; font-weight: 800; color: var(--text-main);">
              ${totalLogged}h <span style="font-size: 12px; font-weight: 500; color: var(--text-muted);">/ ${totalEstimated}h est.</span>
            </div>
            <div style="display: flex; gap: 8px; margin-top: 8px; font-size: 11.5px; color: var(--text-muted);">
              <span style="color: var(--primary); font-weight: 700;">${inProgressTasks.length} Active</span> ·
              <span style="color: var(--success); font-weight: 700;">${doneTasks.length} Done</span>
            </div>
          </div>

          <div class="card" style="border-left: 4px solid var(--gold);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">Points & Rank</span>
              ${(() => {
                const sorted = [...employees].sort((a, b) => (b.monthlyPoints || 0) - (a.monthlyPoints || 0));
                const rank = Math.max(1, sorted.findIndex(e => e.id === empId) + 1);
                return `<span class="star-badge" style="font-size: 11px;">#${rank} in Squad</span>`;
              })()}
            </div>
            <div style="font-size: 20px; font-weight: 800; color: var(--text-main);">
              ${activeEmp.monthlyPoints || 0} <span style="font-size: 12px; font-weight: 500; color: var(--text-muted);">pts</span>
            </div>
            <div style="font-size: 11px; color: var(--text-muted); margin-top: 8px; display: flex; align-items: center; gap: 4px;">
              <span style="color: var(--gold); font-weight: 700;">★ ${activeEmp.stars || 0} Stars</span> · ${(activeEmp.badges || []).length} Badges
            </div>
          </div>

          <div class="card" style="border-left: 4px solid #10b981;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-size: 12px; font-weight: 600; color: var(--text-muted);">Focus Efficiency</span>
              <span class="badge badge-success" style="font-size: 10px;">100% On-Time</span>
            </div>
            <div style="font-size: 20px; font-weight: 800; color: var(--text-main);">
              84% <span style="font-size: 12px; font-weight: 500; color: var(--text-muted);">Deep Focus</span>
            </div>
            <div style="font-size: 11px; color: var(--text-muted); margin-top: 8px;">
              0 Milestone Slip Risks
            </div>
          </div>
        </div>

        <!-- 5-Tab Multi-Dimensional Workspace Hub -->
        <div style="display: flex; gap: 8px; border-bottom: 1px solid var(--border); padding-bottom: 8px; margin-top: 10px; flex-wrap: wrap;">
          <button class="btn ${this.activeTab === 'deliverables' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="MyTasksView.setTab('deliverables')">
            <span class="material-symbols-outlined" style="font-size: 16px;">task_alt</span>
            Sprint Deliverables (${allMyTasks.length})
          </button>
          <button class="btn ${this.activeTab === 'kanban' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="MyTasksView.setTab('kanban')">
            <span class="material-symbols-outlined" style="font-size: 16px;">view_kanban</span>
            My Sprint Kanban
          </button>
          <button class="btn ${this.activeTab === 'skills' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="MyTasksView.setTab('skills')">
            <span class="material-symbols-outlined" style="font-size: 16px;">radar</span>
            Skill Radar & Growth
          </button>
          <button class="btn ${this.activeTab === 'recognition' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="MyTasksView.setTab('recognition')">
            <span class="material-symbols-outlined" style="font-size: 16px;">military_tech</span>
            Points & Stars (★ ${activeEmp.stars || 14})
          </button>
          <button class="btn ${this.activeTab === 'customization' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="MyTasksView.setTab('customization')">
            <span class="material-symbols-outlined" style="font-size: 16px;">tune</span>
            Personal Customization
          </button>
        </div>

        <!-- Tab 1: Sprint Deliverables View -->
        ${this.activeTab === 'deliverables' ? this.renderDeliverables(displayedTasks, allMyTasks, inProgressTasks, doneTasks, criticalTasks) : ''}

        <!-- Tab 2: Sprint Kanban View -->
        ${this.activeTab === 'kanban' ? this.renderKanban(allMyTasks) : ''}

        <!-- Tab 3: Skill Radar & Growth Path -->
        ${this.activeTab === 'skills' ? this.renderSkills(activeEmp, prefs) : ''}

        <!-- Tab 4: Points & Stars Recognition -->
        ${this.activeTab === 'recognition' ? this.renderRecognition(activeEmp) : ''}

        <!-- Tab 5: Workspace Customization Controls -->
        ${this.activeTab === 'customization' ? this.renderCustomization(prefs, activeEmp) : ''}
      </div>
    `;
  },

  renderDeliverables(displayedTasks, allMyTasks, inProgressTasks, doneTasks, criticalTasks) {
    return `
      <!-- Filter Chips -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0 12px 0; flex-wrap: wrap; gap: 10px;">
        <div style="display: flex; gap: 6px;">
          <button class="btn ${this.activeFilter === 'all' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="MyTasksView.setFilter('all')">
            All Tasks (${allMyTasks.length})
          </button>
          <button class="btn ${this.activeFilter === 'in-progress' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="MyTasksView.setFilter('in-progress')">
            Active / In Progress (${inProgressTasks.length})
          </button>
          <button class="btn ${this.activeFilter === 'done' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="MyTasksView.setFilter('done')">
            Completed (${doneTasks.length})
          </button>
          <button class="btn ${this.activeFilter === 'critical' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="MyTasksView.setFilter('critical')">
            Critical Priority (${criticalTasks.length})
          </button>
        </div>
        <span style="font-size: 12px; color: var(--text-muted);">
          Showing ${displayedTasks.length} of ${allMyTasks.length} assigned items
        </span>
      </div>

      <!-- Task Cards List -->
      <div style="display: flex; flex-direction: column; gap: 14px;">
        ${displayedTasks.length === 0 ? `
          <div class="card" style="padding: 40px; text-align: center;">
            <span class="material-symbols-outlined" style="font-size: 40px; color: var(--text-subtle); margin-bottom: 8px;">task_alt</span>
            <h3 style="font-size: 16px; font-weight: 700; color: var(--text-main); margin: 0;">No deliverables in this filter</h3>
            <p style="font-size: 13px; color: var(--text-muted); margin: 4px 0 0 0;">All current tasks in this state have been completed or reallocated.</p>
          </div>
        ` : displayedTasks.map(task => `
          <div class="card" style="padding: 22px; border-left: 4px solid ${task.status === 'Done' ? 'var(--success)' : task.priority === 'Critical' ? 'var(--danger)' : 'var(--primary)'};">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
              <div>
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                  <span style="font-size: 11px; font-weight: 700; color: var(--text-subtle); background: var(--surface); padding: 2px 6px; border-radius: 4px; border: 1px solid var(--border);">${task.id}</span>
                  <h3 style="font-size: 16px; font-weight: 700; margin: 0; color: var(--text-main);">${task.title}</h3>
                </div>
                <div style="font-size: 12px; color: var(--text-muted); margin-top: 3px;">
                  Project: <strong style="color: var(--text-main);">${task.projectName || 'The Daily Roast (E-commerce Platform)'}</strong>
                </div>
              </div>
              <div style="display: flex; gap: 6px; align-items: center;">
                <span class="badge ${task.status === 'Done' ? 'badge-success' : task.status === 'In Progress' ? 'badge-primary' : 'badge-neutral'}">
                  ${task.status || 'In Progress'}
                </span>
                <span class="badge ${task.priority === 'Critical' ? 'badge-danger' : task.priority === 'High' ? 'badge-warning' : 'badge-neutral'}">
                  ${task.priority} Priority
                </span>
                <span class="badge badge-neutral" style="font-size: 11px;">
                  Due ${task.deadline || 'Nov 15'}
                </span>
              </div>
            </div>

            <p style="font-size: 13.5px; color: var(--text-main); margin: 0 0 14px 0; line-height: 1.55;">
              ${task.description}
            </p>

            ${task.flagReason ? `
              <div style="padding: 10px 14px; background: var(--danger-bg); border: 1px solid var(--danger-border); border-radius: var(--radius-md); font-size: 12px; color: var(--danger); margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
                <span class="material-symbols-outlined" style="font-size: 18px;">warning</span>
                <div><strong>Blocker Flagged:</strong> ${task.flagReason}</div>
              </div>
            ` : ''}

            <!-- Task Progress Meter & Quick Hour Logger -->
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); margin-bottom: 14px; flex-wrap: wrap; gap: 10px;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <div style="font-size: 12.5px; color: var(--text-main); font-weight: 600;">
                  Hours: <span style="color: var(--primary);">${task.loggedHours || 0}h logged</span> of ${task.estimatedHours || 8}h est.
                </div>
                <div class="progress-track" style="width: 90px; height: 6px;">
                  <div class="progress-fill ${((task.loggedHours || 0) / (task.estimatedHours || 8)) >= 1 ? 'success' : 'primary'}" 
                       style="width: ${Math.min(100, Math.round(((task.loggedHours || 0) / (task.estimatedHours || 8)) * 100))}%;"></div>
                </div>
              </div>
              
              <!-- Quick Timesheet Logger Buttons -->
              <div style="display: flex; align-items: center; gap: 6px;">
                <span style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Quick Log:</span>
                <button class="btn btn-secondary btn-sm" style="padding: 3px 8px; font-size: 11px;" onclick="SentirxStore.quickLogTaskHours('${task.id}', 1)" title="Log 1 hour">+1h</button>
                <button class="btn btn-secondary btn-sm" style="padding: 3px 8px; font-size: 11px;" onclick="SentirxStore.quickLogTaskHours('${task.id}', 2)" title="Log 2 hours">+2h</button>
                <button class="btn btn-secondary btn-sm" style="padding: 3px 8px; font-size: 11px;" onclick="SentirxStore.quickLogTaskHours('${task.id}', 4)" title="Log 4 hours">+4h</button>
              </div>
            </div>

            <!-- Card Action Footer -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 14px; flex-wrap: wrap; gap: 10px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <button class="btn btn-ghost btn-sm" onclick="SentirxStore.flagTaskBlocker('${task.id}')" title="Flag milestone delay or blocker to manager" style="color: var(--danger);">
                  <span class="material-symbols-outlined" style="font-size: 15px;">flag</span>
                  Flag Blocker
                </button>
                <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openDrawer('taskDetailDrawer', { taskId: '${task.id}' })">
                  <span class="material-symbols-outlined" style="font-size: 15px;">chat</span>
                  Details & Notes
                </button>
              </div>

              <button class="btn ${task.status === 'Done' ? 'btn-ghost' : 'btn-success'} btn-sm" onclick="SentirxStore.updateTaskStatus('${task.id}', '${task.status === 'Done' ? 'In Progress' : 'Done'}')">
                <span class="material-symbols-outlined" style="font-size: 16px;">${task.status === 'Done' ? 'undo' : 'check'}</span>
                ${task.status === 'Done' ? 'Reopen Task' : 'Mark Deliverable Complete'}
              </button>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Upcoming Queued Deliverables Preview (Live To Do Items) -->
      ${(() => {
        const queued = allMyTasks.filter(t => t.status === 'To Do');
        if (queued.length === 0) return '';
        return `
          <div style="margin-top: 24px;">
            <h2 style="font-size: 15px; font-weight: 700; margin: 0 0 12px 0; color: var(--text-muted); display: flex; align-items: center; gap: 6px;">
              <span class="material-symbols-outlined" style="font-size: 18px;">next_plan</span>
              Queued Deliverables (${queued.length})
            </h2>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${queued.map(qt => `
                <div class="card" style="padding: 14px 16px; background: var(--surface);">
                  <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                    <div>
                      <span style="font-size: 11px; font-weight: 700; color: var(--text-subtle);">${qt.id}</span>
                      <div style="font-weight: 600; font-size: 13.5px; color: var(--text-main);">${qt.title}</div>
                      <div style="font-size: 12px; color: var(--text-muted);">Due: ${qt.deadline || 'This Sprint'} · Estimated: ${qt.estimatedHours || 8}h</div>
                    </div>
                    <button class="btn btn-primary btn-sm" onclick="SentirxStore.updateTaskStatus('${qt.id}', 'In Progress')">Start Task</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      })()}
    `;
  },

  renderKanban(allMyTasks) {
    const cols = [
      { id: 'todo', title: 'To Do / Backlog', status: 'To Do', color: 'var(--text-muted)' },
      { id: 'inprogress', title: 'In Progress', status: 'In Progress', color: 'var(--primary)' },
      { id: 'review', title: 'Code Review & QA', status: 'In Review', color: 'var(--warning)' },
      { id: 'done', title: 'Completed', status: 'Done', color: 'var(--success)' }
    ];

    return `
      <div style="margin-top: 16px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
          <div>
            <h3 style="font-size: 16px; font-weight: 700; margin: 0; color: var(--text-main);">Sprint 3 Deliverables Kanban</h3>
            <span style="font-size: 12px; color: var(--text-muted);">Interactive personal workflow board with direct status transitions</span>
          </div>
          <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('newTaskModal')">
            <span class="material-symbols-outlined" style="font-size: 16px;">add</span>
            + New Deliverable
          </button>
        </div>

        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; overflow-x: auto;">
          ${cols.map(c => {
            const tasksInCol = allMyTasks.filter(t => {
              if (c.id === 'todo') return t.status === 'To Do' || (!t.status || t.status === 'Pending');
              if (c.id === 'inprogress') return t.status === 'In Progress';
              if (c.id === 'review') return t.status === 'In Review';
              if (c.id === 'done') return t.status === 'Done';
              return false;
            });

            return `
              <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; min-height: 380px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 2px solid ${c.color}; padding-bottom: 8px;">
                  <span style="font-weight: 700; font-size: 13px; color: var(--text-main);">${c.title}</span>
                  <span class="badge" style="background: #ffffff; border: 1px solid var(--border); font-size: 11px; font-weight: 700;">${tasksInCol.length}</span>
                </div>

                <div style="display: flex; flex-direction: column; gap: 10px; flex: 1;">
                  ${tasksInCol.length === 0 ? `
                    <div style="text-align: center; padding: 24px 8px; color: var(--text-muted); font-size: 11.5px; border: 1px dashed var(--border); border-radius: var(--radius-md);">
                      No items
                    </div>
                  ` : tasksInCol.map(t => `
                    <div class="card" style="padding: 12px; border-left: 3px solid ${c.color}; background: #ffffff;">
                      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span style="font-size: 10.5px; font-weight: 700; color: var(--text-muted);">${t.id}</span>
                        <span class="badge ${t.priority === 'Critical' ? 'badge-danger' : 'badge-neutral'}" style="font-size: 10px;">${t.priority}</span>
                      </div>
                      <div style="font-size: 13px; font-weight: 600; color: var(--text-main); margin-bottom: 6px; line-height: 1.35;">
                        ${t.title}
                      </div>
                      <div style="font-size: 11.5px; color: var(--text-muted); margin-bottom: 8px;">
                        ${t.loggedHours || 0}h of ${t.estimatedHours || 8}h
                      </div>
                      
                      <!-- Quick Move Selector -->
                      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 6px;">
                        <button class="btn btn-ghost btn-sm" style="padding: 2px 6px; font-size: 11px;" onclick="SentirxStore.openDrawer('taskDetailDrawer', { taskId: '${t.id}' })">
                          Details
                        </button>
                        <select onchange="SentirxStore.updateTaskStatus('${t.id}', this.value)" style="font-size: 11px; padding: 2px 4px; border-radius: 4px; border: 1px solid var(--border); background: var(--surface);">
                          <option value="To Do" ${t.status === 'To Do' ? 'selected' : ''}>To Do</option>
                          <option value="In Progress" ${t.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                          <option value="In Review" ${t.status === 'In Review' ? 'selected' : ''}>In Review</option>
                          <option value="Done" ${t.status === 'Done' ? 'selected' : ''}>Done</option>
                        </select>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  renderSkills(activeEmp, prefs) {
    const rawSkills = (activeEmp && activeEmp.skills && activeEmp.skills.length > 0)
      ? activeEmp.skills
      : [{ name: "Python / FastAPI", level: "Expert", score: 92 }, { name: "PostgreSQL", level: "Advanced", score: 88 }];
    const skills = rawSkills.map(s => typeof s === 'string'
      ? { name: s, level: 85, category: activeEmp.department || 'Engineering' }
      : { name: s.name || 'Skill', level: s.score || 85, category: s.level || activeEmp.department || 'Engineering' }
    );

    return `
      <div style="margin-top: 16px; display: flex; flex-direction: column; gap: 16px;">
        <div class="card" style="padding: 22px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
            <div>
              <h3 style="font-size: 17px; font-weight: 700; margin: 0; color: var(--text-main);">My Technical Competencies & Proficiency</h3>
              <p style="font-size: 12.5px; color: var(--text-muted); margin: 3px 0 0 0;">
                Calculated from merged PRs, automated milestone velocity, and peer code reviews.
              </p>
            </div>
            <span class="badge badge-success">Senior Engineer Track (Level 4)</span>
          </div>

          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px;">
            ${skills.map(s => `
              <div style="padding: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                  <div>
                    <span style="font-size: 13.5px; font-weight: 700; color: var(--text-main);">${s.name}</span>
                    <span style="font-size: 11px; color: var(--text-muted); display: block;">${s.category}</span>
                  </div>
                  <span style="font-size: 14px; font-weight: 800; color: var(--primary);">${s.level}%</span>
                </div>
                <div class="progress-track" style="height: 6px;">
                  <div class="progress-fill primary" style="width: ${s.level}%;"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <!-- Promotion Readiness -->
          <div class="card" style="padding: 20px;">
            <h4 style="font-size: 14px; font-weight: 700; margin: 0 0 8px 0; color: var(--text-main); display: flex; align-items: center; gap: 6px;">
              <span class="material-symbols-outlined" style="color: var(--primary);">trending_up</span>
              Staff Engineer Promotion Velocity
            </h4>
            <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 10px;">
              <span style="font-size: 26px; font-weight: 800; color: var(--text-main);">88%</span>
              <span style="font-size: 12px; color: var(--success); font-weight: 700;">On Track for Q1 Cycle</span>
            </div>
            <div class="progress-track" style="height: 6px; margin-bottom: 12px;">
              <div class="progress-fill success" style="width: 88%;"></div>
            </div>
            <ul style="font-size: 12px; color: var(--text-muted); margin: 0; padding-left: 18px; line-height: 1.6;">
              <li>✓ 0 milestone slips across last 4 consecutive sprints</li>
              <li>✓ Mentored 2 junior squad members in FastAPI microservices</li>
              <li>⏳ Complete Phase 2 Payment API Architecture specification</li>
            </ul>
          </div>

          <!-- Target Learning Skills for CP-SAT -->
          <div class="card" style="padding: 20px;">
            <h4 style="font-size: 14px; font-weight: 700; margin: 0 0 8px 0; color: var(--text-main); display: flex; align-items: center; gap: 6px;">
              <span class="material-symbols-outlined" style="color: #d97706;">psychology</span>
              Target Skills for AI Allocation Engine
            </h4>
            <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 12px 0;">
              Technologies prioritized for you when customer problems are broken down into tasks:
            </p>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              ${(prefs.targetSkills || ['FastAPI', 'PostgreSQL', 'Docker', 'System Architecture']).map(ts => `
                <span class="badge" style="background: var(--primary-light); color: var(--primary); font-size: 11.5px; font-weight: 700; padding: 4px 8px;">
                  ★ ${ts}
                </span>
              `).join('')}
            </div>
            <button class="btn btn-secondary btn-sm" style="margin-top: 14px; width: 100%;" onclick="MyTasksView.setTab('customization')">
              Adjust Learning Targets in Customization →
            </button>
          </div>
        </div>
      </div>
    `;
  },

  renderRecognition(activeEmp) {
    const badges = (activeEmp && activeEmp.badges && activeEmp.badges.length > 0)
      ? activeEmp.badges.map(b => ({ name: b, desc: "Awarded for sprint excellence and delivery impact", date: "Active Sprint" }))
      : [{ name: "⚡ Squad Contributor", desc: "Active engineering deliverable contributor", date: "Active Sprint" }];
    const allEmps = SentirxStore.state.employees || [];
    const sorted = [...allEmps].sort((a, b) => (b.monthlyPoints || 0) - (a.monthlyPoints || 0));
    const myRank = Math.max(1, sorted.findIndex(e => e.id === activeEmp.id) + 1);

    return `
      <div style="margin-top: 16px; display: flex; flex-direction: column; gap: 16px;">
        <div class="card" style="padding: 22px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
            <div>
              <h3 style="font-size: 17px; font-weight: 700; margin: 0; color: var(--text-main);">Recognition Stars &amp; Squad Accolades</h3>
              <p style="font-size: 12.5px; color: var(--text-muted); margin: 3px 0 0 0;">
                Peer and manager awards reflecting milestone quality, teamwork, and code health.
              </p>
            </div>
            <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('awardStarModal')">
              <span class="material-symbols-outlined" style="font-size: 16px;">grade</span>
              ★ Award Star to Teammate
            </button>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 20px;">
            <div style="padding: 16px; background: #fffdf5; border: 1px solid #fde68a; border-radius: var(--radius-md); text-align: center;">
              <span class="material-symbols-outlined" style="font-size: 32px; color: var(--gold);">grade</span>
              <div style="font-size: 24px; font-weight: 800; color: #92400e; margin-top: 4px;">${activeEmp.stars || 0} Stars</div>
              <div style="font-size: 12px; color: #78350f;">Peer &amp; Manager Recognition</div>
            </div>
            <div style="padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); text-align: center;">
              <span class="material-symbols-outlined" style="font-size: 32px; color: var(--primary);">military_tech</span>
              <div style="font-size: 24px; font-weight: 800; color: var(--primary); margin-top: 4px;">${activeEmp.monthlyPoints || 0} pts</div>
              <div style="font-size: 12px; color: var(--text-muted);">Sprint Gamified Points</div>
            </div>
            <div style="padding: 16px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-md); text-align: center;">
              <span class="material-symbols-outlined" style="font-size: 32px; color: var(--success);">workspace_premium</span>
              <div style="font-size: 24px; font-weight: 800; color: #166534; margin-top: 4px;">Rank #${myRank}</div>
              <div style="font-size: 12px; color: #15803d;">Squad Leaderboard</div>
            </div>
          </div>

          <h4 style="font-size: 14px; font-weight: 700; margin: 0 0 12px 0; color: var(--text-main);">Earned Badges & Distinctions</h4>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
            ${badges.map(b => `
              <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; align-items: center; gap: 12px;">
                <div style="font-size: 24px;">${b.name.split(' ')[0]}</div>
                <div>
                  <div style="font-size: 13px; font-weight: 700; color: var(--text-main);">${b.name.substring(b.name.indexOf(' ') + 1)}</div>
                  <div style="font-size: 11.5px; color: var(--text-muted);">${b.desc}</div>
                  <div style="font-size: 10.5px; color: var(--primary); font-weight: 600; margin-top: 2px;">Earned ${b.date}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  renderCustomization(prefs, activeEmp) {
    const threshold = prefs.burnoutThreshold || 80;
    const focusHours = prefs.focusHoursDaily || 4;
    const workingStyle = prefs.workingStyle || 'Deep Work Mornings';

    return `
      <div style="margin-top: 16px;">
        <div class="card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border); padding-bottom: 14px;">
            <div>
              <h3 style="font-size: 18px; font-weight: 700; margin: 0; color: var(--text-main);">Personal Workspace Customization</h3>
              <p style="font-size: 13px; color: var(--text-muted); margin: 3px 0 0 0;">
                Fine-tune your personal burnout barrier, deep work focus hours, AI learning targets, and scheduling autonomy.
              </p>
            </div>
            <button class="btn btn-primary btn-sm" onclick="MyTasksView.savePreferences(event)">
              <span class="material-symbols-outlined" style="font-size: 16px;">save</span>
              Save Customizations
            </button>
          </div>

          <form onsubmit="MyTasksView.savePreferences(event)">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
              <!-- 1. Anti-Burnout Ceiling Slider -->
              <div style="padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                  <label style="font-size: 13.5px; font-weight: 700; color: var(--text-main);">
                    Anti-Burnout Capacity Limit
                  </label>
                  <span id="burnoutValDisplay" style="font-size: 14px; font-weight: 800; color: var(--primary); background: #ffffff; padding: 2px 8px; border-radius: 4px; border: 1px solid var(--border);">
                    ${threshold}%
                  </span>
                </div>
                <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 12px 0;">
                  When weekly allocated tasks push your load beyond this threshold, secondary items are flagged for rebalancing.
                </p>
                <input id="prefBurnoutThreshold" type="range" min="65" max="90" step="5" value="${threshold}" 
                       style="width: 100%; cursor: pointer;"
                       oninput="document.getElementById('burnoutValDisplay').textContent = this.value + '%'">
                <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--text-muted); margin-top: 4px;">
                  <span>65% (Conservative)</span>
                  <span>80% (Recommended)</span>
                  <span>90% (Intense)</span>
                </div>
              </div>

              <!-- 2. Protected Deep Work Hours -->
              <div style="padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
                <label style="font-size: 13.5px; font-weight: 700; color: var(--text-main); display: block; margin-bottom: 4px;">
                  Daily Deep Work Focus Time
                </label>
                <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 12px 0;">
                  Number of uninterrupted hours protected on your daily calendar for coding and technical design.
                </p>
                <select id="prefFocusHours" style="width: 100%; padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius-md); font-size: 13px; background: #ffffff; color: var(--text-main);">
                  <option value="2" ${focusHours === 2 ? 'selected' : ''}>2 Hours / day (Standard)</option>
                  <option value="3" ${focusHours === 3 ? 'selected' : ''}>3 Hours / day (Balanced)</option>
                  <option value="4" ${focusHours === 4 ? 'selected' : ''}>4 Hours / day (Recommended for Senior Devs)</option>
                  <option value="5" ${focusHours === 5 ? 'selected' : ''}>5 Hours / day (Deep Architecture Focus)</option>
                  <option value="6" ${focusHours === 6 ? 'selected' : ''}>6 Hours / day (Maximum Flow State)</option>
                </select>
              </div>

              <!-- 3. Preferred Working Schedule -->
              <div style="padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
                <label style="font-size: 13.5px; font-weight: 700; color: var(--text-main); display: block; margin-bottom: 4px;">
                  Working Style & Rhythm
                </label>
                <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 12px 0;">
                  Informs the AI scheduling engine when to plan PR reviews and asynchronous handoffs.
                </p>
                <select id="prefWorkingStyle" style="width: 100%; padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius-md); font-size: 13px; background: #ffffff; color: var(--text-main);">
                  <option value="Deep Work Mornings" ${workingStyle === 'Deep Work Mornings' ? 'selected' : ''}>Deep Work Mornings (Code 9-1, Review 2-5)</option>
                  <option value="Async & Flexible" ${workingStyle === 'Async & Flexible' ? 'selected' : ''}>Async & Flexible (Autonomous Deliverable Pushes)</option>
                  <option value="Afternoon Flow" ${workingStyle === 'Afternoon Flow' ? 'selected' : ''}>Afternoon Flow (Meetings 9-11, Deep Code 1-6)</option>
                </select>
              </div>

              <!-- 4. Autonomous Safeguard Toggles -->
              <div style="padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; gap: 10px;">
                <label style="font-size: 13.5px; font-weight: 700; color: var(--text-main); margin-bottom: 2px;">
                  Autonomous Safeguards
                </label>
                
                <label style="display: flex; align-items: flex-start; gap: 10px; cursor: pointer; font-size: 12.5px; color: var(--text-main);">
                  <input id="prefAutoRebalance" type="checkbox" ${prefs.autoRebalance ? 'checked' : ''} style="margin-top: 3px;">
                  <div>
                    <strong>Auto-Flag Overload to Manager:</strong>
                    <div style="font-size: 11.5px; color: var(--text-muted);">Automatically generate rebalance recommendations when capacity is breached.</div>
                  </div>
                </label>

                <label style="display: flex; align-items: flex-start; gap: 10px; cursor: pointer; font-size: 12.5px; color: var(--text-main);">
                  <input id="prefAutoCalendarDivert" type="checkbox" ${prefs.autoCalendarDivert ? 'checked' : ''} style="margin-top: 3px;">
                  <div>
                    <strong>Vacation Window Hard Protection:</strong>
                    <div style="font-size: 11.5px; color: var(--text-muted);">Auto-lock leave dates so zero sprint deadlines fall during approved time off.</div>
                  </div>
                </label>
              </div>
            </div>

            <!-- 5. Learning & Skill Growth Preferences -->
            <div style="margin-top: 20px; padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
              <label style="font-size: 13.5px; font-weight: 700; color: var(--text-main); display: block; margin-bottom: 4px;">
                Target Learning Technologies for Upcoming Sprints
              </label>
              <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 10px 0;">
                Tell the CP-SAT engine which skills you want to practice so customer tasks requiring these skills are preferentially routed to you:
              </p>
              <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                ${['FastAPI', 'PostgreSQL', 'Docker', 'Redis', 'Kubernetes', 'System Architecture', 'GraphQL', 'Stripe Billing', 'React 19'].map(sk => {
                  const isChecked = (prefs.targetSkills || ['FastAPI', 'PostgreSQL', 'Docker', 'System Architecture']).includes(sk);
                  return `
                    <label style="display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; cursor: pointer; border: 1px solid var(--border); background: ${isChecked ? 'var(--primary-light)' : '#ffffff'}; color: ${isChecked ? 'var(--primary)' : 'var(--text-main)'};">
                      <input type="checkbox" name="targetSkillOption" value="${sk}" ${isChecked ? 'checked' : ''} style="display: none;" onchange="this.parentElement.style.background = this.checked ? 'var(--primary-light)' : '#ffffff'; this.parentElement.style.color = this.checked ? 'var(--primary)' : 'var(--text-main)';">
                      <span>${isChecked ? '✓' : '+'}</span>
                      <span>${sk}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

            <div style="margin-top: 20px; display: flex; justify-content: flex-end; gap: 10px;">
              <button type="button" class="btn btn-secondary btn-sm" onclick="MyTasksView.setTab('deliverables')">
                Back to Deliverables
              </button>
              <button type="submit" class="btn btn-primary btn-sm">
                <span class="material-symbols-outlined" style="font-size: 16px;">save</span>
                Save Workspace Preferences
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }
};
